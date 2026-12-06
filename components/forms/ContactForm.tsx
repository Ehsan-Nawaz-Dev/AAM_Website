"use client";

import { useId, useState, type FormEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { buttonPrimary } from "@/components/ui/button-styles";
import { cn } from "@/lib/cn";
import { composeMessage, openWhatsApp } from "@/lib/whatsapp";
import { control, fieldLabel, formCard, labelText } from "./form-styles";

/** Contact page topics. */
export const contactTopics = ["Part availability", "Bulk / wholesale order", "Product information", "Become a dealer", "Distributor inquiry", "Other"];

/** Dealer & distributor inquiry topics (home page "Grow Your Business" form). */
export const businessTopics = ["Become a dealer", "Distributor inquiry", "Bulk / wholesale order"];

type ContactFormProps = {
  title?: string;
  /** First line of the WhatsApp message. */
  intro?: string;
  topics?: string[];
  /** Adds business name and city fields (dealer / distributor inquiries). */
  business?: boolean;
  messagePlaceholder?: string;
  className?: string;
};

/**
 * "Send an Inquiry" (design: aam_power_contact_us → "Inquiry Form"). The
 * message opens in WhatsApp, ready for the visitor to send.
 */
export function ContactForm({
  title = "Send an Inquiry",
  intro = "Hello AAM POWER, I have an inquiry.",
  topics = contactTopics,
  business = false,
  messagePlaceholder = "Tell us the part names, quantities or the city you are inquiring from...",
  className = "lg:col-span-7",
}: ContactFormProps) {
  const titleId = useId();
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const field = (name: string) => String(data.get(name) ?? "");
    openWhatsApp(
      composeMessage(
        intro,
        [
          ["Name", field("name")],
          ["Business", field("business")],
          ["City", field("city")],
          ["Phone", field("phone")],
          ["Topic", field("topic")],
        ],
        field("message"),
      ),
    );
    setSent(true);
  };

  return (
    <section aria-labelledby={titleId} className={cn(formCard, className)} data-reveal>
      <span aria-hidden="true" className="brand-stripe absolute inset-x-0 top-0 h-1" />
      <h2 id={titleId} className="mb-gutter-md font-headline text-headline-md text-light-on-surface">
        {title}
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
          {business ? (
            <>
              <label className={fieldLabel}>
                <span className={labelText}>Shop or Business Name</span>
                <input name="business" type="text" required autoComplete="organization" placeholder="Your shop or company" className={control} />
              </label>
              <label className={fieldLabel}>
                <span className={labelText}>City</span>
                <input name="city" type="text" required autoComplete="address-level2" placeholder="Your city" className={control} />
              </label>
            </>
          ) : null}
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
          <textarea name="message" rows={4} required placeholder={messagePlaceholder} className={`${control} min-h-28 resize-y`} />
        </label>
        <div className="flex flex-col gap-gutter-sm sm:flex-row sm:items-center sm:gap-gutter-md">
          <button type="submit" className={`${buttonPrimary} shrink-0 self-start whitespace-nowrap`}>
            Send on WhatsApp
            <Icon name="send" className="text-[18px]" />
          </button>
          <span className="font-body text-body-md text-light-on-surface-variant">Opens WhatsApp with your message ready to send.</span>
        </div>
      </form>
    </section>
  );
}
