import { cn } from "@/lib/cn";

/**
 * Line drawing of the two "A" peaks from the AAM POWER mark.
 * `draw` lets the hero animate the strokes in (see globals.css).
 */
export function Peaks({ className, draw = false, strokeWidth = 1.2 }: { className?: string; draw?: boolean; strokeWidth?: number }) {
  return (
    <svg
      viewBox="0 0 1200 600"
      className={cn("pointer-events-none select-none", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinejoin="miter"
      aria-hidden="true"
      focusable="false"
      data-peaks={draw ? "draw" : undefined}
    >
      <g>
        <path pathLength={1} d="M24 580 314 24l290 556" />
        <path pathLength={1} d="M596 580 886 24l290 556" />
        <path pathLength={1} d="M150 488h196M722 488h196" />
      </g>
      <g opacity="0.55">
        <path pathLength={1} d="M108 580 314 184l206 396" />
        <path pathLength={1} d="M680 580 886 184l206 396" />
      </g>
      <g opacity="0.3">
        <path pathLength={1} d="M192 580 314 344l122 236" />
        <path pathLength={1} d="M764 580 886 344l122 236" />
      </g>
    </svg>
  );
}
