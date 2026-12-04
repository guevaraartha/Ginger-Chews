import { en, type Dictionary } from "@/content/en";
import { fill } from "@/lib/utils";
import { inquiryRules, type InquiryErrorCode, type InquiryField } from "@/lib/validation";

type FieldMessages = Partial<Record<"required" | "invalid" | "tooShort", string>>;

/**
 * Map a validation code from lib/validation.ts to the copy in `contact.form.validation`.
 * Falls back to the generic summary line so a missing key never renders blank.
 */
export function inquiryErrorMessage(
  field: InquiryField,
  code: InquiryErrorCode,
  dict: Dictionary = en,
): string {
  const v = dict.contact.form.validation;
  if (code === "tooLong") return fill(v.tooLong, { max: inquiryRules[field].max });
  const messages = v[field] as FieldMessages;
  if (code === "tooShort") {
    const min = "min" in inquiryRules[field] ? (inquiryRules[field] as { min: number }).min : 0;
    return fill(messages.tooShort ?? v.summary, { min });
  }
  return messages[code] ?? v.summary;
}
