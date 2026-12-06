"use client";

import { useState, type FormEvent } from "react";
import { catalog } from "@/data/products";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/Icon";
import { buttonPrimary } from "@/components/ui/button-styles";
import { composeMessage, openWhatsApp } from "@/lib/whatsapp";
import { control, fieldLabel, formCard, labelText } from "./form-styles";

const roles = ["Workshop Mechanic", "Spare Parts Shop", "Motorcycle Rider", "Other"];
const partNames = catalog.map((item) => item.name);

/**
 * "Submit Part Feedback" (design: aam_power_feedback → "Feedback Form"). The
 * feedback opens in WhatsApp, ready for the visitor to send.
 */
export function FeedbackForm() {
  const [rating, setRating] = useState(5);
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const field = (name: string) => String(data.get(name) ?? "");
    openWhatsApp(
      composeMessage(
        "Hello AAM POWER, here is my feedback.",
        [
          ["Name", field("name")],
          ["Role", field("role")],
          ["Part", field("part")],
          ["City", field("city")],
          ["Rating", `${rating} / 5`],
        ],
        field("comments"),
      ),
    );
    setSent(true);
  };

  return (
    <section aria-labelledby="feedback-title" className={`${formCard} lg:col-span-7`} data-reveal>
      <span aria-hidden="true" className="brand-stripe absolute inset-x-0 top-0 h-1" />
      <h2 id="feedback-title" className="mb-gutter-md font-headline text-headline-md text-light-on-surface">
        Submit Part Feedback
      </h2>

      <div role="status" aria-live="polite">
        {sent ? (
          <p className="mb-gutter-md flex items-center gap-gutter-sm rounded border border-light-primary bg-light-surface-container-low p-gutter-md font-label text-label-lg text-light-primary">
            <Icon name="check" className="shrink-0 text-[20px]" />
            Thank you! WhatsApp opened with your feedback. Press send there to share it with us.
          </p>
        ) : null}
      </div>

      <form onSubmit={onSubmit} className="flex flex-col gap-gutter-md">
        <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
          <label className={fieldLabel}>
            <span className={labelText}>Your Name</span>
            <input name="name" type="text" required autoComplete="name" placeholder="Your name" className={control} />
          </label>
          <label className={fieldLabel}>
            <span className={labelText}>Role</span>
            <select name="role" className={control} defaultValue={roles[0]}>
              {roles.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
          <label className={fieldLabel}>
            <span className={labelText}>Part</span>
            <input name="part" type="text" list="feedback-parts" placeholder="e.g. Brake Shoe" className={control} />
            <datalist id="feedback-parts">
              {partNames.map((name) => (
                <option key={name} value={name} />
              ))}
            </datalist>
          </label>
          <label className={fieldLabel}>
            <span className={labelText}>City</span>
            <input name="city" type="text" autoComplete="address-level2" placeholder="e.g. Multan" className={control} />
          </label>
        </div>

        <fieldset className="flex flex-col gap-gutter-xs">
          <legend className={cn(labelText, "mb-gutter-xs")}>Rating</legend>
          <div className="flex items-center gap-gutter-xs">
            {[1, 2, 3, 4, 5].map((n) => (
              <label
                key={n}
                className={cn(
                  "cursor-pointer rounded p-1 text-[26px] transition-colors duration-120 ease-state-change has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-light-primary",
                  n <= rating ? "text-gold-500" : "text-light-outline-variant hover:text-gold-300",
                )}
              >
                <input type="radio" name="rating" value={n} checked={rating === n} onChange={() => setRating(n)} className="sr-only" />
                <Icon name="star" />
                <span className="sr-only">
                  {n} {n === 1 ? "star" : "stars"}
                </span>
              </label>
            ))}
            <span className="ml-2 font-mono text-mono-sm text-light-on-surface-variant" aria-hidden="true">
              {rating} / 5
            </span>
          </div>
        </fieldset>

        <label className={fieldLabel}>
          <span className={labelText}>Your Comments</span>
          <textarea
            name="comments"
            rows={4}
            required
            placeholder="Tell us how the part performed on installation or how we can improve..."
            className={`${control} min-h-28 resize-y`}
          />
        </label>
        <div className="flex flex-col gap-gutter-sm sm:flex-row sm:items-center sm:gap-gutter-md">
          <button type="submit" className={`${buttonPrimary} self-start`}>
            Submit Feedback
            <Icon name="send" className="text-[18px]" />
          </button>
          <span className="font-body text-body-md text-light-on-surface-variant">Opens WhatsApp with your feedback ready to send.</span>
        </div>
      </form>
    </section>
  );
}
