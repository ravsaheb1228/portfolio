// src/components/hero/Hero.tsx

"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  SiReact,
  SiNextdotjs,
  SiJavascript,
  SiTypescript,
  SiNodedotjs,
  SiMongodb,
  SiTailwindcss,
} from "react-icons/si";
import { FiArrowUpRight, FiDownload, FiCode } from "react-icons/fi";
import { TypeWriter } from "./TypeWriter";
import { OrbitIcons } from "./OrbitIcons";

// 7 Tech Stack Chips for the bottom row
const TECH_STACK_CHIPS = [
  { name: "React", icon: SiReact, color: "#61dafb" },
  { name: "Next.js", icon: SiNextdotjs, color: "" },
  { name: "JavaScript", icon: SiJavascript, color: "#f7df1e" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178c6" },
  { name: "Node.js", icon: SiNodedotjs, color: "#68a063" },
  { name: "MongoDB", icon: SiMongodb, color: "#47a248" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38bdf8" },
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden min-h-[860px] pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 text-[#111126] dark:text-white"
    >
      {/* Ambient background waves & soft ethereal purple glow */}
      <div className="absolute inset-0 pointer-events-none -z-20 overflow-hidden">
        {/* Soft purple radial blooms */}
        <div className="absolute top-10 left-1/4 w-[500px] h-[500px] rounded-full bg-purple-200/50 dark:bg-purple-600/10 blur-[100px]" />
        <div className="absolute top-1/3 right-10 w-[600px] h-[600px] rounded-full bg-violet-200/40 dark:bg-violet-600/10 blur-[120px]" />
        
        {/* Elegant subtle SVG curved decorative wave ribbons matching reference */}
        <svg
          className="absolute w-full h-full opacity-45 dark:opacity-15"
          viewBox="0 0 1440 800"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M-100,220 C300,360 600,120 1000,260 C1300,360 1500,210 1600,290"
            stroke="url(#heroWaveGrad1)"
            strokeWidth="1.5"
          />
          <path
            d="M-50,480 C350,320 700,560 1100,420 C1350,310 1500,490 1600,430"
            stroke="url(#heroWaveGrad2)"
            strokeWidth="1"
          />
          <defs>
            <linearGradient id="heroWaveGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8B00F5" stopOpacity="0" />
              <stop offset="40%" stopColor="#8B00F5" stopOpacity="0.25" />
              <stop offset="80%" stopColor="#A855F7" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#A855F7" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="heroWaveGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#A855F7" stopOpacity="0" />
              <stop offset="50%" stopColor="#A855F7" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#8B00F5" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>

        {/* Seamless bottom fade into page background */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent 70% to-white/90 dark:to-[#07020d]" />
      </div>

      <div className="max-w-[1480px] mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* =================================================================
              LEFT COLUMN: Badges, Headline, TypeWriter & Actions
             ================================================================= */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-7"
          >
            {/* Availability Badge Pill */}
            <div>
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[#E9DDFB] bg-white/90 dark:bg-[#1e1730]/60 dark:border-purple-400/30 backdrop-blur-xl shadow-[0_2px_12px_rgba(139,0,245,0.06)] text-[13.5px] font-semibold text-[#111126] dark:text-purple-100">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#10b981] shadow-[0_0_8px_#10b981]" />
                </span>
                <span>Available for Opportunities</span>
              </div>
            </div>

            {/* Eyebrow Label with Horizontal Accent Line */}
            <div className="flex items-center gap-4 text-[#8B00F5] dark:text-[#b98aff] text-xs sm:text-sm font-bold tracking-[2px] uppercase">
              <span>HELLO, I&apos;M</span>
              <span className="w-28 sm:w-36 h-[1.5px] bg-gradient-to-r from-[#8B00F5] to-transparent" />
            </div>

            {/* H1 Name & TypeWriter Role Heading */}
            <div className="space-y-2">
              <h1 className="text-5xl sm:text-6xl lg:text-[80px] font-extrabold tracking-[-3.5px] text-[#111126] dark:text-white leading-[1.04]">
                Ravsaheb Khairnar
              </h1>

              <div className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-[-1.8px] leading-[1.12]">
                <TypeWriter
                  words={[
                    "Frontend Developer",
                    "React Developer",
                    "UI Engineer",
                  ]}
                />
              </div>
            </div>

            {/* Lead Bio Description */}
            <p className="text-base sm:text-lg lg:text-[19px] text-[#45445A] dark:text-white/70 leading-[1.68] max-w-[620px] font-normal">
              I build modern, responsive and user-friendly web applications that
              solve real problems and create great experiences.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href="/#projects"
                className="h-[52px] px-8 rounded-full bg-gradient-to-r from-[#8B00F5] to-[#A855F7] hover:from-[#7900d6] hover:to-[#9333ea] text-white text-sm sm:text-base font-bold shadow-[0_8px_24px_rgba(139,0,245,0.3)] hover:shadow-[0_12px_32px_rgba(139,0,245,0.45)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 flex items-center gap-2 cursor-pointer"
              >
                <span>View My Work</span>
                <FiArrowUpRight className="w-4 h-4 stroke-[2.6]" />
              </Link>

              <a
                href="/resume.pdf"
                download="Ravsaheb_Khairnar_Resume.pdf"
                className="h-[52px] px-8 rounded-full bg-white hover:bg-[#FAF8FF] text-[#111126] dark:bg-[#120f1e]/60 dark:hover:bg-[#1e1732]/70 dark:text-[#f5f0ff] text-sm sm:text-base font-bold border border-[#E9DDFB] hover:border-[#8B00F5]/50 dark:border-purple-400/40 dark:hover:border-purple-300 shadow-xs hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 flex items-center gap-2.5 backdrop-blur-xl cursor-pointer"
              >
                <FiDownload className="w-4 h-4 text-[#8B00F5] dark:text-purple-300 stroke-[2.4]" />
                <span>Download CV</span>
              </a>
            </div>

            {/* Tech Stack Row */}
            <div className="flex items-center flex-wrap gap-3 pt-4">
              <span className="text-[#45445A] dark:text-[#aaa5c7] text-sm font-semibold tracking-wide">
                Tech Stack
              </span>
              <span className="w-[1px] h-7 bg-[#E9DDFB] dark:bg-purple-400/30 mx-1" />
              <div className="flex items-center gap-2.5 flex-wrap">
                {TECH_STACK_CHIPS.map((tech) => {
                  const Icon = tech.icon;
                  return (
                    <div
                      key={tech.name}
                      title={tech.name}
                      className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-white dark:bg-[#18162a]/90 border border-[#E9DDFB] dark:border-purple-400/20 shadow-xs hover:border-[#8B00F5]/60 hover:scale-110 hover:shadow-[0_4px_16px_rgba(139,0,245,0.18)] dark:hover:shadow-[0_0_16px_rgba(168,85,247,0.35)] transition-all duration-200 flex items-center justify-center p-2.5 cursor-pointer text-[#111126] dark:text-white"
                    >
                      <Icon
                        className="w-5 h-5 sm:w-6 sm:h-6"
                        style={tech.color ? { color: tech.color } : undefined}
                      />
                    </div>
                  );
                })}
                <span className="text-[#45445A] dark:text-[#aaa5c7] text-sm font-semibold ml-2">
                  + More
                </span>
              </div>
            </div>
          </motion.div>

          {/* =================================================================
              RIGHT COLUMN: Profile Photo, Soft Lavender Gradient Glow & Orbit
             ================================================================= */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative flex items-center justify-center min-h-[560px] sm:min-h-[650px] [isolation:isolate]"
          >
            {/* z-0: Ambient soft lavender radial glow */}
            <div className="absolute w-[92%] h-[88%] rounded-full bg-gradient-to-tr from-purple-200/60 via-purple-100/40 to-violet-100/30 blur-[65px] dark:bg-purple-600/28 dark:blur-[95px] pointer-events-none z-0" />

            {/* z-0: Tilted glass frame */}
            <div
              className="absolute w-[85%] h-[80%] left-[8%] top-[14%] rounded-[48px] border border-[#E9DDFB] dark:border-purple-400/80 -rotate-[9deg] pointer-events-none backdrop-blur-xl z-0"
              style={{
                background:
                  "linear-gradient(145deg, rgba(233, 221, 251, 0.45) 0%, rgba(250, 248, 255, 0.3) 65%, rgba(255, 255, 255, 0.6) 100%)",
                boxShadow:
                  "0 12px 45px rgba(139, 0, 245, 0.08), inset 0 0 35px rgba(233, 221, 251, 0.4)",
              }}
            />

            {/* OrbitIcons handles z-10 (Orbit Back), z-20 (Portrait), and z-30 (Orbit Front) */}
            <OrbitIcons>
              <div className="relative w-full max-w-[540px] h-[440px] sm:h-[520px] lg:h-[600px] flex items-end justify-center pointer-events-none">
                <img
                  src="/me.png"
                  alt="Ravsaheb Khairnar"
                  className="w-[96%] max-h-full object-contain object-bottom drop-shadow-[0_16px_40px_rgba(139,0,245,0.14)] select-none pointer-events-none"
                  style={{
                    maskImage:
                      "linear-gradient(to bottom, black 84%, transparent 100%)",
                    WebkitMaskImage:
                      "linear-gradient(to bottom, black 84%, transparent 100%)",
                  }}
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
            </OrbitIcons>

            {/* z-40: Floating 3+ Years of Experience Card */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute top-[18%] -right-1 sm:right-0 z-40 w-[150px] min-h-[168px] p-5 rounded-[24px] border border-[#E9DDFB] bg-white/95 dark:bg-[#19152b]/80 dark:border-purple-300/40 backdrop-blur-2xl shadow-[0_12px_35px_rgba(139,0,245,0.08)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.5)] flex flex-col items-start gap-1 cursor-default"
            >
              {/* Purple code icon badge */}
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8B00F5] to-[#A855F7] shadow-[0_4px_14px_rgba(139,0,245,0.35)] flex items-center justify-center text-white font-bold text-base mb-2">
                <FiCode className="w-5 h-5 stroke-[2.5]" />
              </div>

              {/* Big "3+" */}
              <div className="text-4xl font-extrabold text-[#111126] dark:text-white tracking-tight leading-none">
                3+
              </div>

              {/* "Years of Experience" */}
              <div className="text-[#45445A] dark:text-[#c7c0d8] text-[13.5px] leading-snug font-medium mt-1">
                Years of
                <br />
                Experience
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
