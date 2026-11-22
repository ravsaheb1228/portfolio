"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Palette, Layers, Sparkles, Database } from "lucide-react";

const SERVICES = [
  {
    title: "Product Design",
    description: "Designing intuitive and engaging user interfaces for web and mobile products.",
    icon: Palette,
    iconBg: "bg-purple-50 text-[#8B00F5] dark:bg-purple-950/50 dark:text-purple-300",
    href: "/services",
  },
  {
    title: "UI/UX Design",
    description: "Creating seamless user experiences through research, wireframing and prototyping.",
    icon: Sparkles,
    iconBg: "bg-fuchsia-50 text-[#A855F7] dark:bg-fuchsia-950/50 dark:text-fuchsia-300",
    href: "/services",
  },
  {
    title: "Design Systems",
    description: "Building scalable design systems and component libraries for consistent experiences.",
    icon: Layers,
    iconBg: "bg-indigo-50 text-[#6366F1] dark:bg-indigo-950/50 dark:text-indigo-300",
    href: "/services",
  },
  {
    title: "User Research & Code",
    description: "Validating user flows through data and engineering robust, production-ready interfaces.",
    icon: Database,
    iconBg: "bg-emerald-50 text-[#10B981] dark:bg-emerald-950/50 dark:text-emerald-300",
    href: "/services",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-12 sm:py-16 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8 sm:mb-10 text-left">
          <div className="text-xs font-bold tracking-[2px] text-[#8B00F5] dark:text-[#c084fc] uppercase mb-2">
            WHAT I DO
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#111126] dark:text-white tracking-tight">
            Services I Offer
          </h2>
        </div>

        {/* 4 Cards Grid matching Reference Image */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group relative rounded-3xl border border-[#E9DDFB] dark:border-purple-400/20 bg-white dark:bg-[#120a24]/85 backdrop-blur-xl p-6 sm:p-7 shadow-[0_8px_30px_rgba(139,0,245,0.04)] dark:shadow-[0_16px_40px_-8px_rgba(0,0,0,0.6)] hover:shadow-[0_16px_36px_rgba(139,0,245,0.12)] hover:border-[#8B00F5]/50 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Rounded icon container */}
                  <div
                    className={`w-12 h-12 rounded-2xl ${service.iconBg} flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-105`}
                  >
                    <Icon className="w-5 h-5 stroke-[2]" />
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-[#111126] dark:text-white group-hover:text-[#8B00F5] dark:group-hover:text-[#c084fc] transition-colors duration-200">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm text-[#45445A] dark:text-purple-100/75 leading-relaxed font-normal">
                    {service.description}
                  </p>
                </div>

                {/* Bottom Right Arrow link */}
                <div className="mt-6 flex justify-end">
                  <Link
                    href={service.href}
                    aria-label={`Explore ${service.title}`}
                    className="w-8 h-8 rounded-full bg-[#FAF8FF] dark:bg-[#180e30] text-[#8B00F5] dark:text-purple-300 border border-[#E9DDFB] dark:border-purple-400/20 group-hover:bg-[#8B00F5] group-hover:text-white dark:group-hover:bg-[#a855f7] dark:group-hover:text-white flex items-center justify-center transition-all duration-300 cursor-pointer shadow-xs"
                  >
                    <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
