import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Peaks } from "@/components/ui/Peaks";

type PageHeaderProps = {
  /** Crimson pill above the title (design: "ABOUT AAM POWER"). */
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  /** Buttons; shown beside the title, or under it when there is an aside. */
  actions?: ReactNode;
  /** Optional right-hand column (e.g. a photo), as on the About page. */
  aside?: ReactNode;
};

/**
 * Title block for inner pages, in the design's type and spacing, on a tinted
 * band with the same soft colour glows and peaks drawing as the home hero.
 */
export function PageHeader({ eyebrow, title, description, actions, aside }: PageHeaderProps) {
  return (
    <section className="relative isolate overflow-hidden border-b border-light-outline-variant bg-[#eceff4]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(120%_140%_at_78%_0%,#fbfbfd_0%,#f0f2f6_48%,#e5e8ee_100%)]" />
        <div className="glow tone-azure right-[-12%] top-[-70%] size-[38rem] animate-drift opacity-[0.34]" />
        <div className="glow tone-gold bottom-[-80%] left-[-10%] size-[34rem] animate-drift-slow opacity-[0.36]" />
        <div className="glow tone-crimson left-[34%] top-[-50%] size-[24rem] opacity-[0.1]" />
        <Peaks className="absolute bottom-[-30%] right-[-6%] w-[58%] max-w-[46rem] text-light-primary/[0.07]" strokeWidth={1.4} />
      </div>

      <div
        className={cn(
          "page-container py-gutter-xl md:py-10",
          aside ? "grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12" : "flex flex-col justify-between gap-gutter-md md:flex-row md:items-end",
        )}
      >
        <div className={cn("flex flex-col gap-gutter-sm", aside ? "lg:col-span-6" : undefined)} data-reveal>
          <span className="inline-flex self-start rounded-full bg-light-secondary px-gutter-sm py-gutter-xs font-label text-label-sm uppercase text-light-on-secondary">
            {eyebrow}
          </span>
          <h1 className="text-balance font-display text-display-lg-mobile text-light-primary md:text-display-lg">{title}</h1>
          <p className="max-w-prose text-pretty font-body text-body-lg text-light-on-surface-variant">{description}</p>
          {aside && actions ? <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">{actions}</div> : null}
        </div>

        {aside ? (
          <div className="lg:col-span-6" data-reveal>
            {aside}
          </div>
        ) : actions ? (
          <div className="flex shrink-0 flex-wrap gap-gutter-sm" data-reveal>
            {actions}
          </div>
        ) : null}
      </div>
    </section>
  );
}
