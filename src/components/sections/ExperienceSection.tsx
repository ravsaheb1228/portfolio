"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { experienceData } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollSection } from "@/components/ui/ScrollSection";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { Badge } from "@/components/ui/Badge";
import {
  Palette,
  Code2,
  CheckCircle2,
  ArrowRight,
  Briefcase,
  Layers,
} from "lucide-react";

export function ExperienceSection() {
  const [activeTab, setActiveTab] = useState<"ALL" | "UIUX" | "DEV">("ALL");

  const filteredItems =
    activeTab === "ALL"
      ? experienceData
      : activeTab === "UIUX"
      ? experienceData.filter((i) => i.category === "UI/UX Design")
      : experienceData.filter((i) => i.category === "Software Development");

  const tabs = [
    { id: "ALL" as const, label: "All Experience", count: experienceData.length },
    { id: "UIUX" as const, label: "UI/UX Design Practice", count: 2 },
    { id: "DEV" as const, label: "Software Engineering", count: 2 },
  ];

  return (
    <ScrollSection surface="surface" prevSurface="base" accent="indigo">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8 sm:mb-10">
        <SectionHeading
          badge="Experience"
          title="Professional Practice & Expertise"
          subtitle="Applied engineering, product design architecture, and enterprise software execution."
          className="mb-0 md:mb-0"
        />

        <AnimatedReveal direction="left" delay={0.1}>
          <Link
            href="/experience"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700"
          >
            <span>Complete Experience Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </AnimatedReveal>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2 scrollbar-none">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                isActive
                  ? "bg-[#0a0f1d] text-white dark:bg-white dark:text-[#0a0f1d] shadow-xs"
                  : "bg-white/70 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/80 hover:bg-white"
              }`}
            >
              <span>{tab.label}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${isActive ? "bg-white/20 dark:bg-black/20" : "bg-slate-200 dark:bg-slate-700"}`}>
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Experience Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, idx) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35 }}
              className="rounded-3xl border border-white/90 dark:border-white/10 bg-white/75 dark:bg-slate-900/70 backdrop-blur-2xl p-6 sm:p-7 shadow-[0_10px_30px_-5px_rgba(15,23,42,0.04)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <Badge variant="glass" size="sm" className="font-mono text-indigo-600 dark:text-indigo-400">
                    {item.category}
                  </Badge>
                  <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500">
                    {item.period}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#0a0f1d] dark:text-white mb-1">
                  {item.title}
                </h3>
                <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 mb-3">
                  {item.role} • {item.organization}
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  {item.description}
                </p>

                {/* Focus Areas */}
                <div className="space-y-1.5 pt-3 border-t border-slate-200/60 dark:border-slate-800">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">
                    Key Competencies
                  </div>
                  {item.focusAreas.slice(0, 3).map((area, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <CheckCircle2 className="w-3.5 h-3.5 text-indigo-500 shrink-0 mt-0.5" />
                      <span>{area}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies Pill list */}
              <div className="mt-5 pt-4 border-t border-slate-200/60 dark:border-slate-800 flex flex-wrap gap-1.5">
                {item.technologies.map((tech, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-0.5 rounded-full text-[11px] bg-white/90 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700/60 shadow-2xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ScrollSection>
  );
}
