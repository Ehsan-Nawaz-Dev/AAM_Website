"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { buttonPrimary } from "@/components/ui/button-styles";
import { composeMessage, openWhatsApp } from "@/lib/whatsapp";
import { control, fieldLabel, formCard, labelText } from "./form-styles";

const topics = ["Part availability", "Bulk / wholesale order", "Product information", "Other"];

/**
 * "Send an Inquiry" (design: aam_power_contact_us → "Inquiry Form"). The
 * message opens in WhatsApp, ready for the visitor to send.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const field = (name: string) => String(data.get(name) ?? "");
    openWhatsApp(
      composeMessage(
        "Hello AAM POWER, I have an inquiry.",
        [
          ["Name", field("name")],
          ["Phone", field("phone")],
          ["Topic", field("topic")],
        ],
        field("message"),
      ),
    );
    setSent(true);
  };

  return (
    <section aria-labelledby="inquiry-title" className={`${formCard} lg:col-span-7`} data-reveal>
      <span aria-hidden="true" className="brand-stripe absolute inset-x-0 top-0 h-1" />
      <h2 id="inquiry-title" className="mb-gutter-md font-headline text-headline-md text-light-on-surface">
        Send an Inquiry
      </h2>

      <div role="status" aria-live="polite">
        {sent ? (
          <p className="mb-gutter-md flex items-center gap-gutter-sm rounded border border-light-primary bg-light-surface-container-low p-gutter-md font-label text-label-lg text-light-primary">
            <Icon name="check" className="shrink-0 text-[20px]" />
            WhatsApp opened with your message. Press send there to reach us.
          </p>
        ) : null}
      </div>

      <form onSubmit={onSubmit} className="flex flex-col gap-gutter-md">
        <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
          <label className={fieldLabel}>
            <span className={labelText}>Full Name</span>
            <input name="name" type="text" required autoComplete="name" placeholder="Your name" className={control} />
          </label>
          <label className={fieldLabel}>
            <span className={labelText}>
              Phone or WhatsApp <span className="font-body text-body-md text-light-on-surface-variant">(optional)</span>
            </span>
            <input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="03xx xxxxxxx" className={control} />
          </label>
        </div>
        <label className={fieldLabel}>
          <span className={labelText}>Inquiry Topic</span>
          <select name="topic" className={control} defaultValue={topics[0]}>
            {topics.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label className={fieldLabel}>
          <span className={labelText}>Message</span>
          <textarea
            name="message"
            rows={4}
            required
            placeholder="Tell us the part names, quantities or the city you are inquiring from..."
            className={`${control} min-h-28 resize-y`}
          />
        </label>
        <div className="flex flex-col gap-gutter-sm sm:flex-row sm:items-center sm:gap-gutter-md">
          <button type="submit" className={`${buttonPrimary} self-start`}>
            Send on WhatsApp
            <Icon name="send" className="text-[18px]" />
          </button>
          <span className="font-body text-body-md text-light-on-surface-variant">Opens WhatsApp with your message ready to send.</span>
        </div>
      </form>
    </section>
  );
}
