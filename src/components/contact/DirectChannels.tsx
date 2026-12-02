"use client";

import { useState } from "react";
import { Check, Copy, MessageCircle, Phone } from "lucide-react";
import { contactCopy } from "@/data/clouqs";
import { site, whatsapp } from "@/lib/site";

/** "Or reach us directly": email + call/WhatsApp numbers with copy buttons. */
export function DirectChannels({ tone = "light" }: { tone?: "light" | "dark" }) {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      setCopied(null);
    }
  };
  const muted = tone === "dark" ? "text-mute" : "text-mute-dark";
  const line = tone === "dark" ? "border-line" : "border-line-dark";

  return (
    <div>
      <p className={`t-label ${muted}`}>{contactCopy.direct}</p>
      <div className={`mt-5 border-t ${line} pt-5`}>
        <p className={`t-label text-[0.62rem] ${muted}`}>Direct Email</p>
        <div className="mt-2 flex items-center justify-between gap-3">
          <a href={`mailto:${site.email}`} className="break-all font-display text-xl font-semibold tracking-[-0.02em] hover:text-leaf">
            {site.email}
          </a>
          <CopyButton done={copied === "email"} line={line} label="Copy email address" onClick={() => copy("email", site.email)} />
        </div>
      </div>
      <div className={`mt-5 border-t ${line} pt-5`}>
        <p className={`t-label text-[0.62rem] ${muted}`}>Call / WhatsApp</p>
        <ul className="mt-2 space-y-3">
          {site.phones.map((p) => (
            <li key={p.tel} className="flex items-center justify-between gap-3">
              <a href={`tel:${p.tel}`} className="flex items-center gap-2 font-display text-xl font-semibold tracking-[-0.02em] hover:text-leaf">
                <Phone className="h-4 w-4 opacity-60" aria-hidden />
                {p.display}
              </a>
              <span className="flex gap-2">
                <a
                  href={whatsapp(p.tel)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp ${p.display}`}
                  className={`flex h-9 w-9 items-center justify-center rounded-full border ${line} transition-colors hover:border-olive-deep hover:text-olive-deep`}
                >
                  <MessageCircle className="h-4 w-4" aria-hidden />
                </a>
                <CopyButton done={copied === p.tel} line={line} label={`Copy ${p.display}`} onClick={() => copy(p.tel, p.display)} />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function CopyButton({ done, line, label, onClick }: { done: boolean; line: string; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${line} transition-colors hover:border-leaf hover:text-leaf`}
    >
      {done ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
    </button>
  );
}
