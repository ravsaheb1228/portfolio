"use client";

import React from "react";
import { whyWorkWithMeData } from "@/data/whyWorkWithMe";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollSection } from "@/components/ui/ScrollSection";
import { StaggerContainer, StaggerItem } from "@/components/ui/AnimatedReveal";
import {
  Compass,
  TrendingUp,
  Code,
  ShieldCheck,
  MessageSquare,
  CheckCircle2,
} from "lucide-react";

export function WhyWorkWithMeSection() {
  const getIcon = (name: string) => {
    switch (name) {
      case "Compass":
        return <Compass className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />;
      case "TrendingUp":
        return <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case "Code":
        return <Code className="w-5 h-5 text-blue-600 dark:text-blue-400" />;
      case "ShieldCheck":
        return <ShieldCheck className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />;
      case "MessageSquare":
        return <MessageSquare className="w-5 h-5 text-violet-600 dark:text-violet-400" />;
      case "CheckCircle2":
      default:
        return <CheckCircle2 className="w-5 h-5 text-purple-600 dark:text-purple-400" />;
    }
  };

  return (
    <ScrollSection surface="surface" prevSurface="base" accent="violet">
      <SectionHeading
        badge="Value Proposition"
        title="Why Work With Me"
        subtitle="Unifying design precision, clean code architecture, and transparent business accountability."
        align="center"
      />

      <StaggerContainer
        staggerDelay={0.06}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7"
      >
        {whyWorkWithMeData.map((item) => (
          <StaggerItem key={item.number}>
            <div className="group h-full rounded-3xl border border-white/80 dark:border-white/10 bg-white/70 dark:bg-slate-900/60 backdrop-blur-xl p-6 sm:p-7 shadow-[0_10px_30px_-5px_rgba(15,23,42,0.03)] hover:shadow-[0_20px_40px_-10px_rgba(79,70,229,0.08)] hover:border-indigo-500/35 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 border border-white/90 dark:border-white/10 shadow-xs flex items-center justify-center transition-transform group-hover:scale-110 duration-300">
                    {getIcon(item.iconName)}
                  </div>
                  <span className="font-mono text-xs font-black text-slate-300 dark:text-slate-700">
                    {item.number}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-[#0a0f1d] dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-slate-200/50 dark:border-slate-800/80 flex items-center gap-1.5 text-[11px] font-mono text-indigo-600 dark:text-indigo-400 font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Verified Standard</span>
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </ScrollSection>
  );
}
