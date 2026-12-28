"use client";

import { Check, Copy, Mail, Send } from "lucide-react";
import dynamic from "next/dynamic";
import { useState } from "react";

import { useIdDict } from "@/lib/i18n/locale";

const LazyContactMessageDialog = dynamic(
  () => import("./contact-message-dialog").then((m) => m.ContactMessageDialog),
  { ssr: false },
);

type ContactActionsProps = {
  email: string | null;
  fallbackEmail: string | null;
};

/**
 * Interactive 1-click email copy + clean borderless "Send a message" dialog
 * preserving the real Cloudflare Turnstile + Resend ContactForm without heavy chrome.
 */
function ContactActions({ email, fallbackEmail }: ContactActionsProps) {
  const idDict = useIdDict();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback: open mailto if clipboard API is unavailable.
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3 pt-2">
      <button
        type="button"
        onClick={() => setOpen(true)}
        data-contact-form-trigger=""
        aria-expanded={open}
        className="bg-amber text-bg shadow-pixel-amber ease-pixel inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-6 py-3 font-mono text-xs font-medium tracking-wider uppercase transition-all duration-300 hover:brightness-105"
      >
        <Send aria-hidden="true" className="size-3.5" />
        {idDict?.contact.sendMessage ?? "Send a message"}
      </button>

      {open ? (
        <LazyContactMessageDialog
          open={open}
          onOpenChange={setOpen}
          fallbackEmail={fallbackEmail}
        />
      ) : null}

      {email ? (
        <button
          type="button"
          onClick={copyEmail}
          className="border-border-strong bg-panel hover:border-amber hover:bg-elevated ease-pixel inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-5 py-3 font-mono text-xs text-white transition-colors duration-300"
        >
          {copied ? (
            <>
              <Check aria-hidden="true" className="text-green size-3.5" />
              {idDict?.contact.copiedEmail ?? "Copied email"}
            </>
          ) : (
            <>
              <Mail aria-hidden="true" className="text-muted size-3.5" />
              <span>{idDict?.contact.copyEmail ?? "Copy email"}</span>
              <Copy aria-hidden="true" className="text-muted size-3" />
            </>
          )}
        </button>
      ) : null}
    </div>
  );
}

export { ContactActions };
