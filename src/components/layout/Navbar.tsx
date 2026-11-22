"use client";

import React from "react";
import Link from "next/link";
import { personalData } from "@/data/personal";
import { DesktopNavigation } from "@/components/navigation/DesktopNavigation";
import { MobileNavigation } from "@/components/navigation/MobileNavigation";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { FiArrowUpRight } from "react-icons/fi";

export function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full pt-3 sm:pt-4 px-4 sm:px-8 lg:px-12 pointer-events-none transition-all duration-300">
      <div className="max-w-[1500px] mx-auto rounded-full border border-[#E9DDFB] bg-white/90 dark:bg-[#0f0d1d]/85 backdrop-blur-2xl shadow-[0_8px_30px_rgba(139,0,245,0.06)] dark:shadow-[0_12px_45px_rgba(0,0,0,0.45)] dark:border-purple-300/18 px-4 py-2 sm:px-6 sm:py-2.5 flex items-center justify-between pointer-events-auto">
        {/* Brand Logo & Name */}
        <Link
          href="/"
          className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-purple-500 rounded-full py-0.5"
          aria-label={`${personalData.name} - Homepage`}
        >
          {/* RK Neon / Gradient Circular Mark */}
          <div className="relative h-10 w-10 sm:h-11 sm:w-11 rounded-full flex items-center justify-center border border-[#E9DDFB] dark:border-purple-500/50 bg-gradient-to-br from-[#8B00F5] to-[#A855F7] dark:from-purple-900/60 dark:to-slate-950/80 shadow-[0_2px_12px_rgba(139,0,245,0.25)] text-base font-extrabold italic shrink-0">
            <span className="text-white">R</span>
            <span className="text-purple-200 dark:text-[#b85cff] -ml-0.5">K</span>
          </div>
          <div className="flex flex-col text-left">
            <span className="text-sm sm:text-base font-bold tracking-tight text-[#111126] dark:text-white leading-tight">
              {personalData.name}
            </span>
            <span className="text-xs text-[#45445A] dark:text-[#aaa7c0] font-normal hidden sm:inline-block">
              Frontend Developer
            </span>
          </div>
        </Link>

        {/* Center Desktop Navigation (Home, About, Services, Projects, Process, Testimonials, Contact) */}
        <DesktopNavigation />

        {/* Right Action Cluster: Theme Toggle + Purple Gradient Pill Let's Talk */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <ThemeToggle className="w-10 h-10 rounded-full border border-[#E9DDFB] dark:border-purple-400/20 bg-white/90 dark:bg-white/5 text-[#45445A] dark:text-white hover:text-[#8B00F5] hover:border-[#8B00F5] backdrop-blur-md shadow-xs" />
          
          <Link
            href="/#contact"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#8B00F5] to-[#A855F7] hover:from-[#7900d6] hover:to-[#9333ea] text-white text-xs sm:text-[13px] font-bold shadow-[0_4px_16px_rgba(139,0,245,0.25)] hover:shadow-[0_6px_22px_rgba(139,0,245,0.4)] transition-all duration-200 cursor-pointer"
          >
            <span>Let&apos;s Talk</span>
            <FiArrowUpRight className="w-4 h-4 stroke-[2.6]" />
          </Link>

          <MobileNavigation />
        </div>
      </div>
    </header>
  );
}

export default Navbar;
