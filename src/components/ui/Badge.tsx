import React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "accent" | "success" | "warning" | "neutral" | "outline" | "glass";
  size?: "sm" | "md";
}

export function Badge({
  className,
  variant = "default",
  size = "md",
  children,
  ...props
}: BadgeProps) {
  const baseStyles =
    "inline-flex items-center font-medium rounded-full tracking-wide";

  const sizeStyles = {
    sm: "text-[11px] px-2.5 py-0.5",
    md: "text-xs px-3 py-1",
  };

  const variantStyles = {
    default:
      "bg-slate-100 dark:bg-slate-800 text-(--text-secondary) border border-slate-200 dark:border-slate-700",
    glass:
      "bg-white/70 dark:bg-slate-800/60 backdrop-blur-md text-(--text-primary) border border-white/80 dark:border-white/10 shadow-[0_2px_8px_rgba(0,0,0,0.02)]",
    accent:
      "bg-purple-50 dark:bg-purple-950/50 text-[#8B00F5] dark:text-purple-300 border border-[#E9DDFB] dark:border-purple-800/50",
    success:
      "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-200/80 dark:border-emerald-800/40",
    warning:
      "bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border border-amber-200/80 dark:border-amber-800/40",
    neutral:
      "bg-white dark:bg-slate-900 text-(--text-primary) border border-slate-200 dark:border-slate-800 shadow-xs",
    outline:
      "bg-transparent text-(--text-secondary) border border-slate-300 dark:border-slate-700",
  };

  return (
    <span
      className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
      {...props}
    >
      {children}
    </span>
  );
}
