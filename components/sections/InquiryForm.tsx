"use client";

import { useId, useState, type FormEvent } from "react";
import { products, range } from "@/data/products";
import { company, whatsappLink } from "@/data/company";
import { Icon } from "@/components/ui/Icon";

const OTHER = "Other / not sure";

/**
 * Product inquiry form. There is no backend: on submit it composes a
 * WhatsApp message to the verified AAM POWER number and opens the chat.
 */
export function InquiryForm() {
  const id = useId();
  const [error, setError] = useState<string | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const city = String(data.get("city") ?? "").trim();
    const product = String(data.get("product") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name) {
      setError("Please enter your name.");
      (e.currentTarget.elements.namedItem("name") as HTMLInputElement | null)?.focus();
      return;
    }
    setError(null);

    const lines = [
      `Hello ${company.name}, I have a product inquiry.`,
      `Name: ${name}`,
      city ? `City: ${city}` : null,
      product ? `Product: ${product}` : null,
      message ? `Message: ${message}` : null,
    ].filter(Boolean);
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  const field =
    "mt-2 block w-full rounded-sm border-0 bg-surface-low px-4 py-3.5 text-[0.95rem] text-ink ring-1 ring-inset ring-navy-900/10 transition placeholder:text-ink-faint focus:bg-white focus:outline-none focus:ring-2 focus:ring-crimson-600";
  const label = "font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-navy-900";

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-labelledby={`${id}-title`}
      className="relative bg-white p-7 text-ink shadow-[0_50px_100px_-40px_rgb(0_0_0/0.6)] chamfer-tr [--cut-x:1.75rem] [--cut-y:3rem] sm:p-10"
    >
      <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-crimson-600">Product Inquiry</p>
      <h3 id={`${id}-title`} className="mt-3 font-display text-[1.9rem] leading-tight text-navy-900">
        Tell us what you need
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">Your message opens in WhatsApp, ready to send to {company.name}.</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className={label}>
            Your name <span className="text-crimson-600">*</span>
          </label>
          <input
            id={`${id}-name`}
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${id}-error` : undefined}
            className={field}
            placeholder="Full name"
          />
        </div>
        <div>
          <label htmlFor={`${id}-city`} className={label}>
            City
          </label>
          <input id={`${id}-city`} name="city" type="text" autoComplete="address-level2" className={field} placeholder="e.g. Multan" />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor={`${id}-product`} className={label}>
          Product
        </label>
        <div className="relative">
          <select id={`${id}-product`} name="product" defaultValue="" className={`${field} appearance-none pr-10`}>
            <option value="">Select a product</option>
            <optgroup label="Featured product lines">
              {products.map((p) => (
                <option key={p.slug} value={p.name}>
                  {p.name}
                </option>
              ))}
            </optgroup>
            <optgroup label="More from the range">
              {range.map((r) => (
                <option key={r.name} value={r.name}>
                  {r.name}
                </option>
              ))}
            </optgroup>
            <option value={OTHER}>{OTHER}</option>
          </select>
          <Icon name="chevronDown" className="pointer-events-none absolute right-4 top-1/2 mt-1 -translate-y-1/2 text-lg text-navy-900" />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor={`${id}-message`} className={label}>
          Message
        </label>
        <textarea
          id={`${id}-message`}
          name="message"
          rows={4}
          className={`${field} resize-y`}
          placeholder="Your motorcycle model, quantity or any other details"
        />
      </div>

      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-4 text-sm font-medium text-crimson-600">
          {error}
        </p>
      ) : null}

      <button type="submit" className="btn btn-primary mt-7 w-full sm:w-auto">
        <Icon name="whatsapp" className="btn-icon" />
        <span>Send via WhatsApp</span>
      </button>
    </form>
  );
}
