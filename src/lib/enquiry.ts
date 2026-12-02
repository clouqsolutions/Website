import { budgets, buildTypes, businessTypes } from "@/data/content";
import { site } from "./site";

/** Fields match the live clouqs.in enquiry form. */
export type Enquiry = {
  name: string;
  phone: string;
  email: string;
  businessType: string;
  buildType: string;
  budget: string;
  message: string;
};

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

export type EnquiryState =
  | { status: "idle" }
  | { status: "invalid"; errors: EnquiryErrors; values: Enquiry }
  | { status: "sent" }
  | { status: "not_configured"; values: Enquiry }
  | { status: "error"; values: Enquiry; message: string };

export function readEnquiry(fd: FormData): Enquiry {
  const s = (k: string) => String(fd.get(k) ?? "").trim();
  return {
    name: s("name"),
    phone: s("phone"),
    email: s("email"),
    businessType: s("businessType"),
    buildType: s("buildType"),
    budget: s("budget"),
    message: s("message"),
  };
}

/** Shared by the browser (instant feedback) and the server (source of truth). */
export function validateEnquiry(v: Enquiry): EnquiryErrors {
  const e: EnquiryErrors = {};
  if (v.name.length < 2) e.name = "Please enter your name.";
  else if (v.name.length > 100) e.name = "100 characters max.";
  if (!/^[+()\d\s-]{7,20}$/.test(v.phone) || v.phone.replace(/\D/g, "").length < 7)
    e.phone = "Please enter a valid phone / WhatsApp number.";
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) e.email = "Please enter a valid email, or leave it blank.";
  if (!businessTypes.includes(v.businessType as (typeof businessTypes)[number])) e.businessType = "Please choose your business type.";
  if (!buildTypes.includes(v.buildType as (typeof buildTypes)[number])) e.buildType = "Please choose what you're looking to build.";
  if (v.budget && !budgets.includes(v.budget as (typeof budgets)[number])) e.budget = "Please choose a budget range.";
  if (v.message.length > 4000) e.message = "Please keep it under 4,000 characters.";
  return e;
}

export function enquiryText(v: Enquiry) {
  return [
    `Name: ${v.name}`,
    `Phone / WhatsApp: ${v.phone}`,
    `Email: ${v.email || "—"}`,
    `Business type: ${v.businessType}`,
    `Looking to build: ${v.buildType}`,
    `Target budget: ${v.budget || "—"}`,
    "",
    "Project details / notes:",
    v.message || "—",
  ].join("\n");
}

const trim = (s: string) => (s.length > 1800 ? s.slice(0, 1800) + "\n…" : s);

/** Pre-filled email used when online sending isn't available. */
export function enquiryMailto(v: Enquiry) {
  const subject = `Project enquiry — ${v.buildType} — ${v.businessType}`;
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(trim(enquiryText(v)))}`;
}

/** Pre-filled WhatsApp message to the primary number. */
export function enquiryWhatsApp(v: Enquiry) {
  const tel = site.phones[0].tel.replace(/\D/g, "");
  return `https://wa.me/${tel}?text=${encodeURIComponent(trim(`Hi ClouQ, new project enquiry:\n\n${enquiryText(v)}`))}`;
}
