"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { businessSolutionsData } from "@/data/businessSolutions";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollSection } from "@/components/ui/ScrollSection";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { DashboardMockup } from "@/components/projects/DashboardMockup";
import {
  AlertCircle,
  CheckCircle2,
  TrendingUp,
  ArrowRight,
  Briefcase,
  Layers,
} from "lucide-react";

export function BusinessSolutionsSection() {
  const [activeSolutionIndex, setActiveSolutionIndex] = useState(0);
  const activeSolution = businessSolutionsData[activeSolutionIndex];

  return (
    <ScrollSection surface="base" prevSurface="surface" accent="emerald">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 sm:mb-12">
        <SectionHeading
          badge="Enterprise Architecture"
          title="Engineered Business Solutions"
          subtitle="Specialized software systems designed to solve concrete operational bottlenecks and automate high-volume workflows."
          className="mb-0 md:mb-0"
        />

        <AnimatedReveal direction="left" delay={0.1}>
          <Button
            href="/business-solutions"
            variant="outline"
            size="md"
            className="shrink-0 self-start md:self-auto gap-2"
          >
            <span>All Solutions</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </AnimatedReveal>
      </div>

      {/* Interactive Solution Explorer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Solution Selector Sidebar */}
        <div className="lg:col-span-5 space-y-2.5">
          <div className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold mb-3 px-1 flex items-center gap-1.5">
            <Briefcase className="w-3.5 h-3.5 text-indigo-500" />
            <span>Select Solution Domain</span>
          </div>

          <div className="space-y-2 max-h-[520px] overflow-y-auto pr-1">
            {businessSolutionsData.slice(0, 6).map((sol, idx) => {
              const isSelected = activeSolutionIndex === idx;
              return (
                <button
                  key={sol.id}
                  type="button"
                  onClick={() => setActiveSolutionIndex(idx)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "border-indigo-500/50 bg-white/95 dark:bg-slate-800/90 shadow-md shadow-indigo-500/10 -translate-y-0.5"
                      : "border-white/80 dark:border-white/10 bg-white/60 dark:bg-slate-900/50 hover:bg-white/90 hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[11px] font-mono text-indigo-600 dark:text-indigo-400 font-semibold">
                      {sol.category}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">
                      0{idx + 1}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-[#0a0f1d] dark:text-white line-clamp-1">
                    {sol.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                    {sol.summary}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Solution Showcase (Glass Card Display) */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSolution.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-3xl border border-white/90 dark:border-white/10 bg-white/80 dark:bg-slate-900/75 backdrop-blur-2xl p-6 sm:p-8 shadow-[0_16px_40px_-8px_rgba(15,23,42,0.06)] overflow-hidden space-y-6"
            >
              {/* Solution Header */}
              <div className="flex items-center justify-between flex-wrap gap-2">
                <Badge variant="glass" size="sm" className="font-mono text-indigo-600 dark:text-indigo-400 font-semibold">
                  {activeSolution.category}
                </Badge>
                <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Production Architecture Ready</span>
                </span>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#0a0f1d] dark:text-white">
                  {activeSolution.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {activeSolution.summary}
                </p>
              </div>

              {/* Dynamic Interactive Mockup Visual */}
              <div className="p-3 bg-slate-50 dark:bg-slate-950/70 rounded-2xl border border-slate-200/60 dark:border-slate-800">
                <DashboardMockup
                  type={activeSolution.mockupType}
                  title={activeSolution.title}
                  badge="Verified Workflow"
                />
              </div>

              {/* Key Features & Operational ROI */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-white/70 dark:bg-slate-800/60 border border-white/80 dark:border-white/10 space-y-2">
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-indigo-500" />
                    <span>Key Features</span>
                  </div>
                  <ul className="space-y-1.5">
                    {activeSolution.keyFeatures.slice(0, 3).map((feat, i) => (
                      <li key={i} className="text-xs text-slate-600 dark:text-slate-300 line-clamp-1">
                        • {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-2xl bg-white/70 dark:bg-slate-800/60 border border-white/80 dark:border-white/10 space-y-2">
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold flex items-center gap-1.5">
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Operational ROI</span>
                  </div>
                  <ul className="space-y-1.5">
                    {activeSolution.operationalBenefits.slice(0, 3).map((ben, i) => (
                      <li key={i} className="text-xs text-slate-600 dark:text-slate-300 line-clamp-1">
                        ✓ {ben}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between">
                <Button
                  href={`/business-solutions`}
                  variant="primary"
                  size="sm"
                  className="gap-1.5 shadow-xs"
                >
                  <span>Request System Blueprint</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </ScrollSection>
  );
}
