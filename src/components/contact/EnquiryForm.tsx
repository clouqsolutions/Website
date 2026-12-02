"use client";

import { useActionState, useRef, useState, startTransition } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Loader2, Mail, MessageCircle } from "lucide-react";
import { submitEnquiry } from "@/app/contact/actions";
import { budgets, buildTypes, businessTypes } from "@/data/content";
import { contactCopy } from "@/data/clouqs";
import {
  enquiryMailto,
  enquiryText,
  enquiryWhatsApp,
  validateEnquiry,
  type Enquiry,
  type EnquiryErrors,
  type EnquiryState,
} from "@/lib/enquiry";
import { site } from "@/lib/site";

const empty: Enquiry = { name: "", phone: "", email: "", businessType: "", buildType: "", budget: "", message: "" };
const order: (keyof Enquiry)[] = ["name", "phone", "email", "businessType", "buildType", "budget", "message"];

/** Enquiry form with the same fields and options as the live clouqs.in form. */
export function EnquiryForm({ defaultBuild = "" }: { defaultBuild?: string }) {
  const [state, formAction, pending] = useActionState<EnquiryState, FormData>(submitEnquiry, { status: "idle" });
  const [values, setValues] = useState<Enquiry>({ ...empty, buildType: defaultBuild });
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [lastState, setLastState] = useState(state);
  const formRef = useRef<HTMLFormElement>(null);

  if (state !== lastState) {
    setLastState(state);
    if (state.status === "invalid") setErrors(state.errors);
  }

  const set = (k: keyof Enquiry) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validateEnquiry(values);
    setErrors(found);
    const first = order.find((k) => found[k]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const fd = new FormData(e.currentTarget);
    startTransition(() => formAction(fd));
  };

  if (state.status === "sent") {
    return (
      <motion.div role="status" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-[1.25rem] bg-ink p-8 text-fog md:p-12">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-olive text-ink">
          <Check className="h-5 w-5" />
        </span>
        <h2 className="t-h2 mt-8">Thank you — your inquiry is with us.</h2>
        <p className="pretty mt-4 max-w-md leading-relaxed text-mute">
          We review every brief personally and will contact you on <span className="text-fog">{values.phone}</span>{" "}
          within a few hours.
        </p>
      </motion.div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="text-ink">
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
        <Field id="name" label="Your Name" error={errors.name} required>
          <input id="name" name="name" autoComplete="name" value={values.name} onChange={set("name")} {...aria("name", errors)} className="field" placeholder="Your name" />
        </Field>
        <Field id="phone" label="Phone / WhatsApp" hint="Primary contact" error={errors.phone} required>
          <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" value={values.phone} onChange={set("phone")} {...aria("phone", errors)} className="field" placeholder="+91" />
        </Field>
        <Field id="email" label="Email Address" hint="Optional" error={errors.email}>
          <input id="email" name="email" type="email" inputMode="email" autoComplete="email" value={values.email} onChange={set("email")} {...aria("email", errors)} className="field" placeholder="you@company.com" />
        </Field>
        <Field id="businessType" label="Business Type" error={errors.businessType} required>
          <Select id="businessType" value={values.businessType} onChange={set("businessType")} errors={errors} placeholder="Select an option" options={businessTypes} />
        </Field>
        <Field id="buildType" label="What are you looking to build?" error={errors.buildType} required>
          <Select id="buildType" value={values.buildType} onChange={set("buildType")} errors={errors} placeholder="Select an option" options={buildTypes} />
        </Field>
        <Field id="budget" label="Target Budget" hint="Optional" error={errors.budget}>
          <Select id="budget" value={values.budget} onChange={set("budget")} errors={errors} placeholder="Select budget range" options={budgets} optional />
        </Field>
        <Field id="message" label="Project Details / Notes" hint="Optional" error={errors.message} className="sm:col-span-2">
          <textarea
            id="message"
            name="message"
            rows={4}
            value={values.message}
            onChange={set("message")}
            {...aria("message", errors)}
            className="field resize-y"
            placeholder="Tell us briefly what you have in mind."
          />
        </Field>
      </div>

      <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-sm text-mute-dark">{contactCopy.guarantee}</p>
        <button
          type="submit"
          disabled={pending}
          className="group inline-flex items-center justify-center gap-3 rounded-full bg-ink px-8 py-4 font-medium text-fog transition-colors hover:bg-leaf hover:text-ink disabled:cursor-wait disabled:opacity-70"
        >
          {pending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Sending…
            </>
          ) : (
            <>
              Send Inquiry
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </>
          )}
        </button>
      </div>

      <AnimatePresence>
        {(state.status === "not_configured" || state.status === "error") && (
          <Fallback key="fallback" values={state.values} reason={state.status} />
        )}
      </AnimatePresence>
    </form>
  );
}

function aria(k: keyof Enquiry, errors: EnquiryErrors) {
  return {
    "aria-invalid": errors[k] ? (true as const) : undefined,
    "aria-describedby": errors[k] ? `${k}-error` : undefined,
  };
}

function Select({
  id,
  value,
  onChange,
  errors,
  placeholder,
  options,
  optional,
}: {
  id: keyof Enquiry;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  errors: EnquiryErrors;
  placeholder: string;
  options: readonly string[];
  optional?: boolean;
}) {
  return (
    <select id={id} name={id} value={value} onChange={onChange} {...aria(id, errors)} className={`field ${value ? "" : "text-[#8d9188]"}`}>
      <option value="" disabled={!optional}>
        {placeholder}
      </option>
      {options.map((o) => (
        <option key={o} value={o} className="text-ink">
          {o}
        </option>
      ))}
    </select>
  );
}

function Field({
  id,
  label,
  error,
  required,
  hint,
  className = "",
  children,
}: {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  hint?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="t-label flex items-center justify-between gap-3 text-mute-dark">
        <span>
          {label}
          {required && <span aria-hidden className="text-leaf-deep"> *</span>}
        </span>
        {hint && <span className="normal-case tracking-normal">{hint}</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-[#a1452f]">
          {error}
        </p>
      )}
    </div>
  );
}

/** Shown when online delivery isn't available: real, working alternatives. */
function Fallback({ values, reason }: { values: Enquiry; reason: "not_configured" | "error" }) {
  const [copied, setCopied] = useState(false);
  return (
    <motion.div
      role="alert"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="mt-8 rounded-[1.25rem] border border-olive-deep/40 bg-paper-2 p-6 md:p-8"
    >
      <p className="t-label text-olive-deep">Your inquiry has not been sent yet</p>
      <p className="pretty mt-3 max-w-xl leading-relaxed">
        {reason === "not_configured"
          ? "Online sending isn't available on this site right now."
          : "Something went wrong while sending your message."}{" "}
        Send it to us on WhatsApp or by email instead — your details are already filled in.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={enquiryWhatsApp(values)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-olive-deep px-6 py-3 text-sm font-medium text-fog hover:bg-ink"
        >
          <MessageCircle className="h-4 w-4" aria-hidden /> Send on WhatsApp
        </a>
        <a href={enquiryMailto(values)} className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-fog hover:bg-ink-3">
          <Mail className="h-4 w-4" aria-hidden /> Send by email
        </a>
        <button
          type="button"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(enquiryText(values));
              setCopied(true);
              setTimeout(() => setCopied(false), 2500);
            } catch {
              setCopied(false);
            }
          }}
          className="inline-flex items-center gap-2 rounded-full border border-line-dark px-6 py-3 text-sm font-medium hover:border-ink"
        >
          {copied ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
          {copied ? "Copied" : "Copy inquiry"}
        </button>
      </div>
      <p className="mt-4 text-sm text-mute-dark">WhatsApp goes to {site.phones[0].display}; email to {site.email}.</p>
    </motion.div>
  );
}
