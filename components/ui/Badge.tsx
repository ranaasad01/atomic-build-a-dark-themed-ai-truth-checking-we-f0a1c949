import React from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "established" | "measured" | "contested" | "opinion" | "unsupported" | "accent" | "default";

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  established: "tier-established",
  measured: "tier-measured",
  contested: "tier-contested",
  opinion: "tier-opinion",
  unsupported: "tier-unsupported",
  accent: "bg-accent/20 text-accent border-accent/30",
  default: "bg-surface-3 text-text-secondary border-border",
};

export function Badge({ variant = "default", children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
