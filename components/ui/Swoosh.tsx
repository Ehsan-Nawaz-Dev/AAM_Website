import { cn } from "@/lib/cn";

/** The tapered red stroke from the AAM POWER logo, used as an accent mark. */
export function Swoosh({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 12" className={cn("shrink-0", className)} fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M0 11.2C13.5 10.9 29 7.6 48 .4v2.3C30.4 9.2 14.6 12 0 12v-.8Z" />
    </svg>
  );
}
