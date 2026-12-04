"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type InputHTMLAttributes,
} from "react";
import { AnimatePresence, motion, useAnimate } from "motion/react";
import { ChevronDown, CircleAlert } from "lucide-react";
import { en } from "@/content/en";
import { anchors } from "@/lib/sections";
import { dur, ease, easeInOut, exitDuration } from "@/lib/motion";
import { useMotionPrefs } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import {
  HONEYPOT_FIELD,
  INQUIRY_FIELDS,
  emptyInquiry,
  inquiryRules,
  normalizeValue,
  sanitizeErrors,
  validateField,
  validateInquiry,
  type InquiryApiResponse,
  type InquiryErrors,
  type InquiryField,
  type InquiryValues,
} from "@/lib/validation";
import { Button } from "@/components/ui/Button";
import { useScrollToSection } from "@/components/layout/SmoothScroll";
import { FormField, controlClass, type FieldControlProps } from "./FormField";
import { InquirySuccess } from "./InquirySuccess";
import { inquiryErrorMessage } from "./messages";

type Status = "idle" | "sending" | "success" | "error";
/** Which error copy to show: rate limit (429), form not configured (503) or anything else. */
type ErrorKind = "generic" | "rateLimited" | "unavailable";

function errorKindOf(status: number, body: InquiryApiResponse | null): ErrorKind {
  const code = body?.error;
  if (code === "rate_limited" || (!code && status === 429)) return "rateLimited";
  if (code === "not_configured" || (!code && status === 503)) return "unavailable";
  return "generic";
}

const REQUEST_TIMEOUT_MS = 20_000;
const SUMMARY_ID = "inquiry-errors";

const copy = en.contact.form;
const fields = copy.fields;

/** Text-like inputs, in form order (businessType and message render their own controls). */
const textInputs: Partial<
  Record<InquiryField, Pick<InputHTMLAttributes<HTMLInputElement>, "type" | "autoComplete" | "inputMode">>
> = {
  fullName: { type: "text", autoComplete: "name" },
  companyName: { type: "text", autoComplete: "organization" },
  email: { type: "email", autoComplete: "email", inputMode: "email" },
  phone: { type: "tel", autoComplete: "tel", inputMode: "tel" },
  country: { type: "text", autoComplete: "country-name" },
  subject: { type: "text", autoComplete: "off" },
};

/** Fields that take the full row from md up. */
const fullRow: ReadonlySet<InquiryField> = new Set(["subject", "message"]);

/**
 * Business inquiry form (spec §4.5). The first field is `#fullName` (contract with every
 * "Become Our Partner" CTA). Validation rules are shared with /api/inquiry (lib/validation.ts):
 * on blur after typing, live once a field shows an error, and everything again on submit.
 */
export function InquiryForm() {
  const prefs = useMotionPrefs();
  const scrollToSection = useScrollToSection();
  const [scope, animate] = useAnimate<HTMLFormElement>();

  const [values, setValues] = useState<InquiryValues>(emptyInquiry);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [showSummary, setShowSummary] = useState(false);
  /** Bumped on every failed submit: drives focus + shake after the errors render. */
  const [failedSubmits, setFailedSubmits] = useState(0);
  const [successHeight, setSuccessHeight] = useState<number>();
  const [errorKind, setErrorKind] = useState<ErrorKind>("generic");

  const dirty = useRef(new Set<InquiryField>());
  const honeypotRef = useRef<HTMLInputElement>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<AbortController | null>(null);
  const focusFirstFieldOnReturn = useRef(false);

  const sending = status === "sending";
  const errorFields = INQUIRY_FIELDS.filter((f) => errors[f]);

  // Abort an in-flight request if the component unmounts.
  useEffect(() => () => requestRef.current?.abort(), []);

  // After a failed submit: bring the summary into view, focus it, shake the invalid fields.
  useEffect(() => {
    if (failedSubmits === 0) return;
    // Align the card top under the navbar (header + summary in view), then focus the summary.
    scrollToSection(anchors.inquiryForm, { focusSelector: `#${SUMMARY_ID}`, updateHash: false });
    if (!prefs.reduced && scope.current) {
      animate('[data-invalid="true"]', { x: [0, -6, 6, -4, 4, 0] }, { duration: 0.4, ease: easeInOut });
    }
    // Only when a new failed submit happens.
  }, [failedSubmits]); // eslint-disable-line react-hooks/exhaustive-deps

  // Server/network error: move focus to the banner so it is announced and the user stays in place.
  useEffect(() => {
    if (status === "error") bannerRef.current?.focus({ preventScroll: true });
  }, [status]);

  /**
   * Ref of the form block. With AnimatePresence mode="wait" the form mounts only after the success
   * panel has exited, so "Send another inquiry" moves focus here, once the fields exist.
   */
  const setContentRef = (node: HTMLDivElement | null) => {
    contentRef.current = node;
    if (node && focusFirstFieldOnReturn.current) {
      focusFirstFieldOnReturn.current = false;
      node.querySelector<HTMLElement>(`#${anchors.firstField}`)?.focus({ preventScroll: true });
    }
  };

  const setFieldError = (field: InquiryField, raw: string) => {
    const code = validateField(field, normalizeValue(field, raw));
    setErrors((prev) => {
      if ((prev[field] ?? null) === code) return prev;
      const next = { ...prev };
      if (code) next[field] = code;
      else delete next[field];
      return next;
    });
  };

  const onChange =
    (field: InquiryField) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const value = event.target.value;
      dirty.current.add(field);
      setValues((prev) => ({ ...prev, [field]: value }));
      // Live re-check only once the field already shows an error, so it clears as soon as it is fixed.
      if (errors[field]) setFieldError(field, value);
      if (status === "error") setStatus("idle");
    };

  const onBlur = (field: InquiryField) => () => {
    if (dirty.current.has(field) || errors[field]) setFieldError(field, values[field]);
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;

    const result = validateInquiry(values);
    if (!result.ok) {
      setErrors(result.errors);
      setShowSummary(true);
      setFailedSubmits((n) => n + 1);
      return;
    }

    setErrors({});
    setShowSummary(false);
    setStatus("sending");

    const controller = new AbortController();
    requestRef.current = controller;
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...result.data, [HONEYPOT_FIELD]: honeypotRef.current?.value ?? "" }),
        signal: controller.signal,
      });
      const body = (await res.json().catch(() => null)) as InquiryApiResponse | null;

      if (res.ok && body?.ok) {
        setSuccessHeight(contentRef.current?.offsetHeight);
        setValues(emptyInquiry());
        dirty.current.clear();
        setStatus("success");
        return;
      }
      if (res.status === 422 && body?.fields) {
        const serverErrors = sanitizeErrors(body.fields);
        if (Object.keys(serverErrors).length > 0) {
          setErrors(serverErrors);
          setShowSummary(true);
          setStatus("idle");
          setFailedSubmits((n) => n + 1);
          return;
        }
      }
      setErrorKind(errorKindOf(res.status, body));
      setStatus("error");
    } catch {
      setErrorKind("generic");
      setStatus("error");
    } finally {
      clearTimeout(timer);
      if (requestRef.current === controller) requestRef.current = null;
    }
  };

  const onAgain = () => {
    focusFirstFieldOnReturn.current = true;
    setStatus("idle");
  };

  const message = (field: InquiryField) => {
    const code = errors[field];
    return code ? inquiryErrorMessage(field, code) : undefined;
  };

  const renderControl = (field: InquiryField, control: FieldControlProps) => {
    const invalid = Boolean(errors[field]);
    const common = {
      ...control,
      name: field,
      value: values[field],
      onChange: onChange(field),
      onBlur: onBlur(field),
    };

    if (field === "businessType") {
      return (
        <div className="relative">
          <select
            {...common}
            autoComplete="off"
            className={controlClass(invalid, cn("h-13 cursor-pointer appearance-none pr-12", !values.businessType && "text-charcoal/55"))}
          >
            <option value="" disabled>
              {fields.businessType.placeholder}
            </option>
            {fields.businessType.options.map((option) => (
              <option key={option.value} value={option.value} className="text-charcoal">
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden
            className="pointer-events-none absolute right-4 top-1/2 size-[18px] -translate-y-1/2 text-charcoal/75"
            strokeWidth={1.75}
          />
        </div>
      );
    }

    if (field === "message") {
      return (
        <textarea
          {...common}
          maxLength={inquiryRules[field].max}
          rows={6}
          placeholder={fields.message.placeholder}
          className={controlClass(invalid, "min-h-40 resize-y py-3")}
        />
      );
    }

    return (
      <input
        {...common}
        maxLength={inquiryRules[field].max}
        {...textInputs[field]}
        placeholder={fields[field].placeholder}
        className={controlClass(invalid, "h-13")}
      />
    );
  };

  const errorCopy =
    errorKind === "rateLimited"
      ? copy.error.rateLimited
      : errorKind === "unavailable"
        ? copy.error.unavailable
        : { title: copy.error.title, text: copy.error.text };

  const liveStatus =
    status === "sending" ? copy.sending : status === "success" ? copy.success.title : status === "error" ? errorCopy.title : "";

  return (
    <>
      <p className="sr-only" role="status" aria-live="polite">
        {liveStatus}
      </p>

      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <InquirySuccess key="success" minHeight={successHeight} onAgain={onAgain} />
        ) : (
          <motion.div
            key="form"
            ref={setContentRef}
            initial={{ opacity: 0, y: prefs.reduced ? 0 : 16 }}
            animate={{ opacity: 1, y: 0, transition: { duration: dur.base, ease } }}
            exit={{ opacity: 0, y: prefs.reduced ? 0 : -8, transition: { duration: 0.25, ease } }}
          >
            <h3 className="text-h3 text-charcoal">{en.contact.headline}</h3>
            <p className="mt-3 max-w-measure text-body text-charcoal/75">{en.contact.subheadline}</p>
            <p className="mt-2 text-small text-charcoal/75">{copy.requiredNote}</p>

            <AnimatePresence initial={false}>
              {showSummary && errorFields.length > 0 ? (
                <motion.div
                  key="summary"
                  id={SUMMARY_ID}
                  tabIndex={-1}
                  aria-labelledby={`${SUMMARY_ID}-title`}
                  className="mt-6 rounded-field border border-ginger bg-ginger/5 p-4 text-small focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, transition: { duration: dur.fast } }}
                  exit={{ opacity: 0, transition: { duration: exitDuration(dur.fast) } }}
                >
                  <p id={`${SUMMARY_ID}-title`} className="flex items-start gap-2 font-semibold text-charcoal">
                    <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0 text-ginger" strokeWidth={1.75} />
                    {copy.validation.summary}
                  </p>
                  <ul className="mt-2 space-y-1.5 pl-6">
                    {errorFields.map((field) => (
                      <li key={field}>
                        <a
                          href={`#${field}`}
                          data-focus-target={`#${field}`}
                          className="text-charcoal underline decoration-ginger/60 underline-offset-4 transition-colors hover:decoration-ginger"
                        >
                          {fields[field].label}: {message(field)}
                        </a>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ) : null}
            </AnimatePresence>

            <form
              ref={scope}
              noValidate
              aria-label={copy.ariaLabel}
              onSubmit={onSubmit}
              className="mt-8"
            >
              <fieldset disabled={sending} className="m-0 min-w-0 border-0 p-0">
                <div className="grid grid-cols-1 gap-y-5 md:grid-cols-2 md:gap-x-5 md:gap-y-6">
                  {INQUIRY_FIELDS.map((field) => (
                    <FormField
                      key={field}
                      id={field}
                      label={fields[field].label}
                      required={inquiryRules[field].required}
                      error={message(field)}
                      className={cn(fullRow.has(field) && "md:col-span-2")}
                      aside={field === "message" ? `${values.message.length} / ${inquiryRules.message.max}` : undefined}
                      asideId={field === "message" ? "message-count" : undefined}
                    >
                      {(control) => renderControl(field, control)}
                    </FormField>
                  ))}
                </div>

                {/* Honeypot: off-screen, skipped by keyboard and assistive tech. Bots fill it. */}
                <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
                  <label htmlFor={HONEYPOT_FIELD}>{fields.honeypot.label}</label>
                  <input
                    ref={honeypotRef}
                    id={HONEYPOT_FIELD}
                    name={HONEYPOT_FIELD}
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    defaultValue=""
                  />
                </div>
              </fieldset>

              <AnimatePresence initial={false}>
                {status === "error" ? (
                  <motion.div
                    key="error"
                    ref={bannerRef}
                    role="alert"
                    tabIndex={-1}
                    className="mt-8 flex gap-3 rounded-field border border-ginger bg-ginger/5 p-4 text-small focus:outline-none"
                    initial={{ opacity: 0, y: prefs.reduced ? 0 : -4 }}
                    animate={{ opacity: 1, y: 0, transition: { duration: dur.fast, ease } }}
                    exit={{ opacity: 0, transition: { duration: exitDuration(dur.fast) } }}
                  >
                    <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0 text-ginger" strokeWidth={1.75} />
                    <div>
                      <p className="font-semibold text-charcoal">{errorCopy.title}</p>
                      <p className="mt-1 text-charcoal/75">{errorCopy.text}</p>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>

              <div className="mt-8">
                <Button
                  type="submit"
                  size="md"
                  trailingArrow
                  loading={sending}
                  loadingLabel={copy.sending}
                  className="w-full sm:w-auto"
                >
                  {copy.submit}
                </Button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
