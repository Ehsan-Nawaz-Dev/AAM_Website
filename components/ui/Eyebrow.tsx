import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Swoosh } from "./Swoosh";

type EyebrowProps = {
  children: ReactNode;
  className?: string;
  /** Extra attributes such as data-reveal. */
  reveal?: string;
  as?: "p" | "span";
};

export function Eyebrow({ children, className, reveal, as: Tag = "p" }: EyebrowProps) {
  return (
    <Tag className={cn("eyebrow text-light-secondary", className)} data-reveal={reveal}>
      <Swoosh className="h-[0.7rem] w-9" />
      <span>{children}</span>
    </Tag>
  );
}
