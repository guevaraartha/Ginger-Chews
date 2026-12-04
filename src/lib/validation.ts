/**
 * Business inquiry validation, shared by the contact form (client) and /api/inquiry (server).
 *
 * Pure TypeScript: no React, no copy. It returns error CODES; the form maps them to the
 * messages in `en.contact.form.validation` (see components/contact/messages.ts).
 * The server is the authority: the client runs the same rules only for fast feedback.
 */

export const INQUIRY_FIELDS = [
  "fullName",
  "companyName",
  "email",
  "phone",
  "country",
  "businessType",
  "subject",
  "message",
] as const;
export type InquiryField = (typeof INQUIRY_FIELDS)[number];

/** Must match the option values in `en.contact.form.fields.businessType.options`. */
export const BUSINESS_TYPES = ["distributor", "importer", "retailer", "wholesaler", "reseller", "other"] as const;
export type BusinessType = (typeof BUSINESS_TYPES)[number];

export type InquiryErrorCode = "required" | "invalid" | "tooLong" | "tooShort";
export const INQUIRY_ERROR_CODES: readonly InquiryErrorCode[] = ["required", "invalid", "tooLong", "tooShort"];

export type FieldRule = {
  required: boolean;
  /** Max length in UTF-16 code units (same unit as the HTML `maxLength` attribute). */
  max: number;
  /** Min length after trimming (message only). */
  min?: number;
  /** Multi-line fields keep their line breaks; single-line fields collapse whitespace. */
  multiline?: boolean;
};

export const inquiryRules = {
  fullName: { required: true, max: 100 },
  companyName: { required: false, max: 120 },
  email: { required: true, max: 254 },
  phone: { required: false, max: 32 },
  country: { required: true, max: 80 },
  businessType: { required: true, max: 20 },
  subject: { required: true, max: 150 },
  message: { required: true, max: 2000, min: 20, multiline: true },
} as const satisfies Record<InquiryField, FieldRule>;

/** Name of the hidden anti-spam field. Real people never fill it. */
export const HONEYPOT_FIELD = "website";

/** Raw (normalised) form values, every field a string. */
export type InquiryValues = Record<InquiryField, string>;

/** Values after a successful validation. */
export type InquiryData = Omit<InquiryValues, "businessType"> & { businessType: BusinessType };

export type InquiryErrors = Partial<Record<InquiryField, InquiryErrorCode>>;

export type InquiryValidationResult =
  | { ok: true; data: InquiryData }
  | { ok: false; errors: InquiryErrors; values: InquiryValues };

/** JSON contract of POST /api/inquiry. */
export type InquiryApiResponse = {
  ok: boolean;
  /** Machine-readable reason when ok is false (never user input). */
  error?:
    | "unsupported_media_type"
    | "payload_too_large"
    | "invalid_json"
    | "forbidden"
    | "validation"
    | "rate_limited"
    | "not_configured"
    | "delivery_failed";
  /** Field error codes when error === "validation". */
  fields?: InquiryErrors;
  /** false when the inquiry was only logged (development without a webhook). */
  delivered?: boolean;
};

export function emptyInquiry(): InquiryValues {
  return {
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    country: "",
    businessType: "",
    subject: "",
    message: "",
  };
}

// C0 control characters except tab (\u0009) and line feed (\u000A), plus DEL.
const CONTROL_CHARS = /[\u0000-\u0008\u000B-\u001F\u007F]/g;

// Pragmatic email check: one @, no spaces, a dot in the domain, 2+ char TLD, no ".." anywhere.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/;

// Digits, spaces, dashes, dots, parentheses, one optional leading +.
const PHONE_CHARS = /^\+?[\d\s().-]+$/;

/** Trim, strip control characters; collapse whitespace on single-line fields. */
export function normalizeValue(field: InquiryField, raw: unknown): string {
  if (typeof raw !== "string") return "";
  const rule: FieldRule = inquiryRules[field];
  if (rule.multiline) {
    return raw.replace(/\r\n?/g, "\n").replace(CONTROL_CHARS, "").replace(/\n{3,}/g, "\n\n").trim();
  }
  return raw.replace(CONTROL_CHARS, " ").replace(/\s+/g, " ").trim();
}

/** Pick the known fields from any input (unknown keys and non-strings are dropped). */
export function normalizeInquiry(input: unknown): InquiryValues {
  const source = isRecord(input) ? input : {};
  const values = emptyInquiry();
  for (const field of INQUIRY_FIELDS) values[field] = normalizeValue(field, source[field]);
  return values;
}

export function isBusinessType(value: string): value is BusinessType {
  return (BUSINESS_TYPES as readonly string[]).includes(value);
}

/** Validate one (already normalised) value. Returns null when valid. */
export function validateField(field: InquiryField, value: string): InquiryErrorCode | null {
  const rule: FieldRule = inquiryRules[field];

  if (!value) return rule.required ? "required" : null;
  if (value.length > rule.max) return "tooLong";

  switch (field) {
    case "email":
      return EMAIL.test(value) && !value.includes("..") ? null : "invalid";
    case "phone": {
      if (!PHONE_CHARS.test(value)) return "invalid";
      const digits = value.replace(/\D/g, "").length;
      // E.164 allows up to 15 digits; fewer than 7 is not a reachable number.
      return digits >= 7 && digits <= 15 ? null : "invalid";
    }
    case "businessType":
      return isBusinessType(value) ? null : "invalid";
    default:
      return rule.min !== undefined && value.length < rule.min ? "tooShort" : null;
  }
}

/** Normalise + validate a whole submission (client form state or a parsed JSON body). */
export function validateInquiry(input: unknown): InquiryValidationResult {
  const values = normalizeInquiry(input);
  const errors: InquiryErrors = {};
  for (const field of INQUIRY_FIELDS) {
    const code = validateField(field, values[field]);
    if (code) errors[field] = code;
  }
  if (Object.keys(errors).length > 0) return { ok: false, errors, values };
  return { ok: true, data: { ...values, businessType: values.businessType as BusinessType } };
}

/** True when the honeypot carries anything (bot). */
export function isHoneypotFilled(input: unknown): boolean {
  if (!isRecord(input)) return false;
  const value = input[HONEYPOT_FIELD];
  return typeof value === "string" ? value.trim().length > 0 : value !== undefined && value !== null;
}

/** Keep only known field names with known codes (e.g. when reading a server response). */
export function sanitizeErrors(input: unknown): InquiryErrors {
  if (!isRecord(input)) return {};
  const errors: InquiryErrors = {};
  for (const field of INQUIRY_FIELDS) {
    const code = input[field];
    if (typeof code === "string" && (INQUIRY_ERROR_CODES as readonly string[]).includes(code)) {
      errors[field] = code as InquiryErrorCode;
    }
  }
  return errors;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
