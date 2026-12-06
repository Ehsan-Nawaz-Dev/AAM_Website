import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Eyebrow } from "@/components/ui/Eyebrow";

type SectionHeadingProps = {
  id: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  /** Link or buttons shown at the end of the heading row. */
  action?: ReactNode;
  /** Light text for dark (navy) sections. */
  dark?: boolean;
  align?: "start" | "center";
  className?: string;
};

/** Shared home-page section heading: swoosh eyebrow, display title, intro and optional action. */
export function SectionHeading({ id, eyebrow, title, description, action, dark, align = "start", className }: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div
      className={cn(
        "mb-gutter-xl flex flex-col gap-gutter-md",
        centered ? "items-center text-center" : "lg:flex-row lg:items-end lg:justify-between",
        className,
      )}
      data-reveal
    >
      <div className={cn("flex max-w-2xl flex-col gap-gutter-sm", centered && "items-center")}>
        <Eyebrow color={dark ? "text-gold-300" : undefined}>{eyebrow}</Eyebrow>
        <h2
          id={id}
          className={cn(
            "text-balance font-display text-headline-lg-mobile md:text-display-lg",
            dark ? "text-white" : "text-light-primary",
          )}
        >
          {title}
        </h2>
        {description ? (
          <p className={cn("text-pretty font-body text-body-lg", dark ? "text-white/75" : "text-light-on-surface-variant")}>{description}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
