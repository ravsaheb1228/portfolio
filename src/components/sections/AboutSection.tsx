"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const STATS = [
  { value: "3+", label: "Years Experience" },
  { value: "15+", label: "Projects Completed" },
  { value: "100%", label: "Happy Clients" },
];

export function AboutSection() {
  return (
    <section id="about" className="py-12 sm:py-16 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Sleek White Card Container matching Reference Image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-[32px] border border-[#E9DDFB] dark:border-purple-400/20 bg-white/95 dark:bg-[#120a24]/85 backdrop-blur-2xl p-7 sm:p-11 shadow-[0_12px_45px_rgba(139,0,245,0.06)] dark:shadow-[0_16px_40px_-8px_rgba(0,0,0,0.6)]"
        >
          {/* Label Tag */}
          <div className="text-xs font-bold tracking-[2px] text-[#8B00F5] dark:text-[#c084fc] uppercase mb-3">
            ABOUT ME
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: Heading & 3 Stat Blocks */}
            <div className="lg:col-span-6 space-y-6">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#111126] dark:text-white tracking-tight leading-tight">
                Designing with Empathy<br />
                Building with <span className="text-[#8B00F5] dark:text-[#c084fc]">Purpose</span>
              </h2>

              {/* 3 Stat Boxes in Row */}
              <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-1">
                {STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="p-3.5 sm:p-4 rounded-2xl bg-[#FAF8FF] dark:bg-[#180e30]/80 border border-[#E9DDFB] dark:border-purple-400/20 shadow-xs text-center hover:-translate-y-1 hover:shadow-md hover:border-[#8B00F5]/40 transition-all duration-300"
                  >
                    <div className="text-xl sm:text-2xl font-black text-[#8B00F5] dark:text-purple-300 tracking-tight">
                      {stat.value}
                    </div>
                    <div className="text-[11px] font-semibold text-[#45445A] dark:text-purple-200/70 mt-1 leading-tight">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Concise Bio & Action Button */}
            <div className="lg:col-span-6 space-y-5 lg:pl-6 lg:border-l border-[#E9DDFB] dark:border-purple-500/20">
              <p className="text-sm sm:text-base text-[#45445A] dark:text-purple-100/80 leading-relaxed">
                I&apos;m a digital product designer with 3+ years of experience turning complex problems into simple, intuitive and engaging experiences. I believe in user-centered design, clean aesthetics and thoughtful details.
              </p>

              <div>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white dark:bg-[#180e30] text-[#111126] dark:text-purple-100 hover:text-[#8B00F5] dark:hover:text-[#c084fc] border border-[#E9DDFB] dark:border-purple-400/30 hover:border-[#8B00F5] text-xs sm:text-sm font-semibold shadow-xs hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 cursor-pointer"
                >
                  <span>More About Me</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2.2] text-[#8B00F5] dark:text-[#c084fc]" />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
