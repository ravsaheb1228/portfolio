import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "accent" | "secondary" | "outline" | "ghost" | "glass";
  size?: "sm" | "md" | "lg";
  href?: string;
  external?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      href,
      external,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium transition-all duration-200 rounded-full focus-visible:outline-2 focus-visible:outline-(--accent) disabled:opacity-50 disabled:pointer-events-none select-none cursor-pointer";

    const sizeStyles = {
      sm: "text-xs px-4 py-2 gap-1.5",
      md: "text-sm px-5 py-2.5 gap-2 font-medium",
      lg: "text-sm sm:text-base px-6 py-3 gap-2.5 font-semibold",
    };

    const variantStyles = {
      primary:
        "bg-gradient-to-r from-[#8B00F5] to-[#A855F7] hover:from-[#7900d6] hover:to-[#9333ea] text-white shadow-md shadow-purple-500/20 hover:shadow-lg hover:shadow-purple-500/30 active:scale-[0.98]",
      accent:
        "bg-gradient-to-r from-[#8B00F5] to-[#A855F7] hover:from-[#7900d6] hover:to-[#9333ea] text-white shadow-md shadow-purple-500/25 hover:shadow-lg active:scale-[0.98]",
      secondary:
        "bg-white hover:bg-[#FAF8FF] text-[#111126] border border-[#E9DDFB] hover:border-[#8B00F5]/50 shadow-xs dark:bg-slate-800/80 dark:text-white dark:border-purple-400/20 active:scale-[0.99]",
      glass:
        "bg-white/80 dark:bg-purple-950/40 backdrop-blur-xl text-(--text-primary) border border-[#E9DDFB] dark:border-purple-400/20 shadow-xs hover:border-[#8B00F5]/40 active:scale-[0.99]",
      outline:
        "bg-transparent text-(--text-primary) border border-[#E9DDFB] hover:border-[#8B00F5] hover:text-[#8B00F5] dark:border-purple-500/30 dark:hover:border-purple-400 dark:hover:text-purple-300 active:scale-[0.99]",
      ghost:
        "bg-transparent text-(--text-secondary) hover:text-[#8B00F5] hover:bg-purple-50/60 dark:hover:bg-purple-950/40",
    };

    const combinedClassName = cn(
      baseStyles,
      sizeStyles[size],
      variantStyles[variant],
      className
    );

    if (href) {
      if (external) {
        return (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={combinedClassName}
          >
            {children}
          </a>
        );
      }
      return (
        <Link href={href} className={combinedClassName}>
          {children}
        </Link>
      );
    }

    return (
      <button ref={ref} className={combinedClassName} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
