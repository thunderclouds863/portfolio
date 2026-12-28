"use client";

import { XIcon } from "lucide-react";
import { Dialog as DialogPrimitive } from "radix-ui";

import { useIdDict } from "@/lib/i18n/locale";

import { ContactForm } from "./contact-form";

type ContactMessageDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  fallbackEmail: string | null;
};

/**
 * Lazy-loaded message modal for ContactActions so Radix Dialog and ContactForm
 * stay out of the initial / bundle until opened.
 */
function ContactMessageDialog({ open, onOpenChange, fallbackEmail }: ContactMessageDialogProps) {
  const idDict = useIdDict();
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="bg-bg/80 data-[state=open]:animate-fade-in fixed inset-0 z-300 backdrop-blur-md" />
        <DialogPrimitive.Content className="border-border-strong bg-panel shadow-dock data-[state=open]:animate-rise-in fixed top-1/2 left-1/2 z-300 max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] max-w-xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl border p-6 md:p-8">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <DialogPrimitive.Title className="font-display text-2xl font-semibold text-white">
                {idDict?.contact.dialogTitle ?? "Send a message"}
              </DialogPrimitive.Title>
              <DialogPrimitive.Description className="text-muted mt-1 text-sm">
                {idDict?.contact.dialogDesc ?? "Typically replies within 1–2 business days."}
              </DialogPrimitive.Description>
            </div>
            <DialogPrimitive.Close
              aria-label="Close message form"
              className="border-border-strong text-muted hover:border-amber inline-flex size-10 items-center justify-center rounded-full border transition-colors hover:text-white"
            >
              <XIcon aria-hidden="true" className="size-4" />
            </DialogPrimitive.Close>
          </div>
          <ContactForm fallbackEmail={fallbackEmail} />
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

export { ContactMessageDialog };
