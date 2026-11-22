"use client";

import React from "react";
import { motion } from "framer-motion";

const TECH_ITEMS = [
  {
    name: "Figma",
    color: "#F24E1E",
    bg: "rgba(242, 78, 30, 0.08)",
    svg: (
      <svg className="w-6 h-6" viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE"/>
        <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83"/>
        <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262"/>
        <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E"/>
        <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF"/>
      </svg>
    ),
  },
  {
    name: "React",
    color: "#61DAFB",
    bg: "rgba(97, 218, 251, 0.08)",
    svg: (
      <svg className="w-6 h-6 text-[#61DAFB]" viewBox="0 0 115.3 100" fill="currentColor">
        <path d="M57.65 65.05c-8.2 0-14.85-6.65-14.85-14.85s6.65-14.85 14.85-14.85 14.85 6.65 14.85 14.85-6.65 14.85-14.85 14.85z"/>
        <path d="M57.65 0C25.75 0 0 11.25 0 25.1c0 10.95 16.05 20.3 39.1 23.6-1.35-3.3-2.1-6.8-2.1-10.45 0-7.85 3.3-15.05 8.7-20.25C37.8 11.35 25.4 7.6 15.65 7.6c-4.9 0-7.55 1.55-7.55 4.5 0 7.85 22.3 22.65 49.55 22.65 27.25 0 49.55-14.8 49.55-22.65 0-2.95-2.65-4.5-7.55-4.5-9.75 0-22.15 3.75-30.05 10.4 5.4 5.2 8.7 12.4 8.7 20.25 0 3.65-.75 7.15-2.1 10.45 23.05-3.3 39.1-12.65 39.1-23.6C115.3 11.25 89.55 0 57.65 0z" fill="none" stroke="currentColor" strokeWidth="6"/>
      </svg>
    ),
  },
  {
    name: "Next.js",
    color: "#000000",
    bg: "rgba(139, 0, 245, 0.06)",
    svg: (
      <span className="font-extrabold text-lg text-[#111126] dark:text-white">N</span>
    ),
  },
  {
    name: "TypeScript",
    color: "#3178C6",
    bg: "rgba(49, 120, 198, 0.08)",
    svg: (
      <span className="font-black text-sm text-[#3178C6] bg-blue-50 dark:bg-blue-950 px-1.5 py-0.5 rounded">TS</span>
    ),
  },
  {
    name: "Python",
    color: "#3776AB",
    bg: "rgba(55, 118, 171, 0.08)",
    svg: (
      <span className="font-black text-sm text-[#3776AB] bg-amber-50 dark:bg-amber-950 px-1.5 py-0.5 rounded">Py</span>
    ),
  },
  {
    name: "Tailwind CSS",
    color: "#06B6D4",
    bg: "rgba(6, 182, 212, 0.08)",
    svg: (
      <svg className="w-6 h-6 text-[#06B6D4]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C9.637,13.382,8.276,12,6.001,12z"/>
      </svg>
    ),
  },
  {
    name: "Node.js",
    color: "#5FA04E",
    bg: "rgba(95, 160, 78, 0.08)",
    svg: (
      <span className="font-black text-sm text-[#5FA04E] bg-emerald-50 dark:bg-emerald-950 px-1.5 py-0.5 rounded">Node</span>
    ),
  },
  {
    name: "MongoDB",
    color: "#47A248",
    bg: "rgba(71, 162, 72, 0.08)",
    svg: (
      <span className="font-black text-sm text-[#47A248] bg-green-50 dark:bg-green-950 px-1.5 py-0.5 rounded">DB</span>
    ),
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="py-10 sm:py-14 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-6 sm:mb-8 text-left">
          <div className="text-xs font-bold tracking-[2px] text-[#8B00F5] dark:text-[#c084fc] uppercase mb-2">
            TOOLS &amp; SKILLS
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#111126] dark:text-white tracking-tight">
            Technologies I Use
          </h2>
        </div>

        {/* Clean Row of Rounded Square Frosted Tiles matching Reference Image */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3.5 sm:gap-4">
          {TECH_ITEMS.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="p-4 rounded-2xl border border-[#E9DDFB] dark:border-purple-400/20 bg-white dark:bg-[#120a24]/85 backdrop-blur-xl shadow-xs hover:shadow-md hover:border-[#8B00F5]/50 hover:-translate-y-1 transition-all duration-300 flex flex-col items-center justify-center gap-2.5 text-center group cursor-default"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: item.bg }}
              >
                {item.svg}
              </div>
              <span className="text-xs font-semibold text-[#111126] dark:text-purple-100/90 group-hover:text-[#8B00F5] dark:group-hover:text-[#c084fc] transition-colors duration-200">
                {item.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
