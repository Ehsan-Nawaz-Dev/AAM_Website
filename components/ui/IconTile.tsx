import { cn } from "@/lib/cn";
import { toneClass, type Tone } from "@/lib/tones";
import { Icon, type IconName } from "./Icon";

type IconTileProps = {
  icon: IconName;
  tone: Tone;
  /** solid: tone fill with a white icon; soft: tinted fill with a dark tone icon. */
  variant?: "solid" | "soft";
  size?: "md" | "lg";
  className?: string;
};

/** Square icon badge from the design cards (w-10 / w-11), coloured by tone. */
export function IconTile({ icon, tone, variant = "soft", size = "md", className }: IconTileProps) {
  return (
    <span
      className={cn(
        toneClass[tone],
        "inline-flex shrink-0 items-center justify-center rounded",
        size === "lg" ? "size-11 text-[24px]" : "size-10 text-[20px]",
        variant === "solid" ? "bg-(--tone-strong) text-white" : "bg-(--tone-soft) text-(--tone-ink)",
        className,
      )}
    >
      <Icon name={icon} />
    </span>
  );
}
