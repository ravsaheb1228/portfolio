"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  badge,
  title,
  subtitle,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col mb-10 md:mb-14",
        align === "center"
          ? "items-center text-center max-w-2xl mx-auto"
          : "items-start text-left max-w-2xl",
        className
      )}
    >
      {badge && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="w-fit inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#E9DDFB] dark:border-purple-800/50 bg-[#FAF8FF] dark:bg-purple-950/60 backdrop-blur-md text-[#8B00F5] dark:text-purple-300 text-[11px] font-bold uppercase tracking-wider mb-3 shadow-xs"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#8B00F5] animate-pulse" />
          <span>{badge}</span>
        </motion.div>
      )}

      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-(--text-primary) leading-tight"
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 text-sm sm:text-base text-(--text-secondary) leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
