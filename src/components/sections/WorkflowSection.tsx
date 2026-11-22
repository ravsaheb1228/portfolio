"use client";

import React from "react";
import { motion } from "framer-motion";
import { Search, Compass, Lightbulb, PenTool, CheckCircle2 } from "lucide-react";

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discover",
    description: "Understand user needs and project goals.",
    icon: Search,
  },
  {
    step: "02",
    title: "Define",
    description: "Establish project scope and define the problem.",
    icon: Compass,
  },
  {
    step: "03",
    title: "Ideate",
    description: "Brainstorm and create wireframes & concepts.",
    icon: Lightbulb,
  },
  {
    step: "04",
    title: "Design",
    description: "Crafting clean, intuitive and engaging user interfaces.",
    icon: PenTool,
  },
  {
    step: "05",
    title: "Test & Iterate",
    description: "Testing with users and refining for the best experience.",
    icon: CheckCircle2,
  },
];

export function WorkflowSection() {
  return (
    <section id="process" className="py-12 sm:py-16 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8 sm:mb-10 text-left">
          <div className="text-xs font-bold tracking-[2px] text-[#8B00F5] dark:text-[#c084fc] uppercase mb-2">
            MY PROCESS
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#111126] dark:text-white tracking-tight">
            Design Process I Follow
          </h2>
        </div>

        {/* 5-Step Process Cards Grid matching Reference Image */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 relative">
          {PROCESS_STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group relative rounded-2xl border border-[#E9DDFB] dark:border-purple-400/20 bg-white dark:bg-[#120a24]/85 backdrop-blur-xl p-5 shadow-xs hover:shadow-md hover:border-[#8B00F5]/50 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Top: Icon + Number 01 */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-9 h-9 rounded-xl bg-[#F3E8FF] dark:bg-purple-950/60 text-[#8B00F5] dark:text-[#c084fc] flex items-center justify-center transition-transform group-hover:scale-105 duration-300">
                      <Icon className="w-4 h-4 stroke-[2]" />
                    </div>
                    <span className="text-xs font-bold text-[#8B00F5]/70 dark:text-purple-300/60">
                      {step.step}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-[#111126] dark:text-white group-hover:text-[#8B00F5] dark:group-hover:text-[#c084fc] transition-colors duration-200">
                    {step.title}
                  </h3>

                  <p className="mt-1.5 text-xs text-[#45445A] dark:text-purple-200/60 leading-relaxed font-normal">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
