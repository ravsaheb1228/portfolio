import React from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverEffect?: boolean;
  variant?: "glass" | "solid" | "subtle";
}

export function Card({
  className,
  hoverEffect = false,
  variant = "glass",
  children,
  ...props
}: CardProps) {
  const variantStyles = {
    glass:
      "bg-white/90 dark:bg-slate-900/70 backdrop-blur-xl border border-[#E9DDFB] dark:border-white/10 shadow-[0_10px_30px_-5px_rgba(139,0,245,0.05),0_2px_8px_-2px_rgba(17,17,38,0.03)] dark:shadow-2xl",
    solid:
      "bg-(--bg-surface) border border-(--border) shadow-(--card-shadow)",
    subtle:
      "bg-[#FAF8FF] dark:bg-slate-900/40 backdrop-blur-md border border-[#E9DDFB] dark:border-slate-800/50",
  };

  return (
    <div
      className={cn(
        "rounded-2xl sm:rounded-3xl text-(--text-primary) transition-all duration-300",
        variantStyles[variant],
        hoverEffect &&
          "hover:border-[#8B00F5]/45 hover:shadow-[0_20px_40px_-10px_rgba(139,0,245,0.12)] hover:-translate-y-1 dark:hover:border-purple-500/40",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
