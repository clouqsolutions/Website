"use server";

import { enquiryText, readEnquiry, validateEnquiry, type EnquiryState } from "@/lib/enquiry";
import { site } from "@/lib/site";

/**
 * Handles the project enquiry form.
 *
 * Delivery uses the Resend email API (https://resend.com) over plain HTTP, so
 * no SDK is required. Configure in .env.local / your host:
 *   RESEND_API_KEY       – required to send
 *   CONTACT_TO_EMAIL     – inbox that receives enquiries (default clouqsolutions@gmail.com)
 *   CONTACT_FROM_EMAIL   – verified sender, e.g. "ClouQ Website <website@clouqs.in>"
 *
 * Without RESEND_API_KEY the action returns `not_configured`, and the form
 * offers the visitor a pre-filled email instead of pretending it was sent.
 */
export async function submitEnquiry(_prev: EnquiryState, fd: FormData): Promise<EnquiryState> {
  // Honeypot: real visitors never fill this hidden field.
  if (String(fd.get("website") ?? "")) return { status: "sent" };

  const values = readEnquiry(fd);
  const errors = validateEnquiry(values);
  if (Object.keys(errors).length) return { status: "invalid", errors, values };

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("[contact] RESEND_API_KEY is not set — enquiry not sent; visitor offered mailto fallback.");
    return { status: "not_configured", values };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL ?? "ClouQ Website <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO_EMAIL ?? site.email],
        ...(values.email ? { reply_to: values.email } : {}),
        subject: `New enquiry: ${values.buildType} — ${values.businessType} — ${values.name}`,
        text: enquiryText(values),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("[contact] Resend responded", res.status, await res.text());
      return { status: "error", values, message: "We couldn't send your message just now." };
    }
    return { status: "sent" };
  } catch (err) {
    console.error("[contact] send failed", err);
    return { status: "error", values, message: "We couldn't send your message just now." };
  }
}
