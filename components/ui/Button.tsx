import React from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "accent" | "outline" | "ghost" | "danger" | "success";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  children: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  accent:
    "bg-accent hover:bg-accent-hover text-white shadow-accent-sm hover:shadow-accent transition-all duration-200",
  outline:
    "border border-border-bright text-text-primary hover:border-accent hover:text-accent bg-transparent transition-all duration-200",
  ghost:
    "text-text-secondary hover:text-text-primary hover:bg-surface-3 bg-transparent transition-all duration-200",
  danger:
    "bg-danger/20 border border-danger/40 text-danger hover:bg-danger/30 transition-all duration-200",
  success:
    "bg-success/20 border border-success/40 text-success hover:bg-success/30 transition-all duration-200",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-sm rounded-lg",
  md: "px-5 py-2.5 text-sm rounded-xl",
  lg: "px-7 py-3.5 text-base rounded-xl",
};

export function Button({
  variant = "accent",
  size = "md",
  loading,
  children,
  className,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={cn(
        "font-medium inline-flex items-center justify-center gap-2 select-none",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {loading && (
        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      )}
      {children}
    </button>
  );
}
