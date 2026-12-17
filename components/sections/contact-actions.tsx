"use client";

import { Check, Copy, Mail, Send, XIcon } from "lucide-react";
import { Dialog as DialogPrimitive } from "radix-ui";
import { useState, type ReactNode } from "react";

type ContactActionsProps = {
  email: string | null;
  formSlot: ReactNode;
};

/**
 * Interactive 1-click email copy + clean borderless "Send a message" dialog
 * preserving the real Cloudflare Turnstile + Resend ContactForm without heavy chrome.
 */
function ContactActions({ email, formSlot }: ContactActionsProps) {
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
      <DialogPrimitive.Root>
        <DialogPrimitive.Trigger asChild>
          <button
            type="button"
            data-contact-form-trigger=""
            className="bg-amber text-bg shadow-pixel-amber hover:brightness-105 ease-pixel inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-3 font-mono text-xs font-medium tracking-wider uppercase transition-all duration-300"
          >
            <Send aria-hidden="true" className="size-3.5" />
            Send a message
          </button>
        </DialogPrimitive.Trigger>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="bg-bg/80 data-[state=open]:animate-fade-in fixed inset-0 z-300 backdrop-blur-md" />
          <DialogPrimitive.Content className="border-border-strong bg-panel shadow-dock data-[state=open]:animate-rise-in fixed top-1/2 left-1/2 z-300 max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] max-w-xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl border p-6 md:p-8">
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <DialogPrimitive.Title className="font-display text-2xl font-semibold text-white">
                  Send a message
                </DialogPrimitive.Title>
                <DialogPrimitive.Description className="text-muted mt-1 text-sm">
                  Typically replies within 1–2 business days.
                </DialogPrimitive.Description>
              </div>
              <DialogPrimitive.Close
                aria-label="Close message form"
                className="border-border-strong text-muted hover:border-amber hover:text-white inline-flex size-10 items-center justify-center rounded-full border transition-colors"
              >
                <XIcon aria-hidden="true" className="size-4" />
              </DialogPrimitive.Close>
            </div>
            {formSlot}
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>

      {email ? (
        <button
          type="button"
          onClick={copyEmail}
          className="border-border-strong bg-panel text-white hover:border-amber hover:bg-elevated ease-pixel inline-flex min-h-11 items-center gap-2 rounded-full border px-5 py-3 font-mono text-xs transition-colors duration-300"
        >
          {copied ? (
            <>
              <Check aria-hidden="true" className="text-green size-3.5" />
              Copied email
            </>
          ) : (
            <>
              <Mail aria-hidden="true" className="text-muted size-3.5" />
              <span>Copy email</span>
              <Copy aria-hidden="true" className="text-muted size-3" />
            </>
          )}
        </button>
      ) : null}
    </div>
  );
}

export { ContactActions };
