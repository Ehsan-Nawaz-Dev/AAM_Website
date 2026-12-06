import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Swoosh } from "./Swoosh";

type EyebrowProps = {
  children: ReactNode;
  className?: string;
  /** Extra attributes such as data-reveal. */
  reveal?: string;
  as?: "p" | "span";
  /** Text colour class (defaults to the brand crimson). */
  color?: string;
};

export function Eyebrow({ children, className, reveal, as: Tag = "p", color = "text-light-secondary" }: EyebrowProps) {
  return (
    <Tag className={cn("eyebrow", color, className)} data-reveal={reveal}>
      <Swoosh className="h-[0.7rem] w-9" />
      <span>{children}</span>
    </Tag>
  );
}
