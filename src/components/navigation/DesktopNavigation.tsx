"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function DesktopNavigation() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = ["about", "services", "projects", "process", "testimonials", "contact"];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          return;
        }
      }
      if (window.scrollY < 200) {
        setActiveSection("home");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  return (
    <nav className="hidden lg:flex items-center gap-1">
      {navItems.map((item) => {
        const isHash = item.href.includes("#");
        const sectionId = isHash ? item.href.split("#")[1] : "";
        
        let isActive = false;
        if (pathname === "/" && isHash) {
          isActive = activeSection === sectionId;
        } else if (item.href === "/" && pathname === "/" && (!activeSection || activeSection === "home")) {
          isActive = true;
        } else if (!isHash && item.href !== "/" && pathname.startsWith(item.href)) {
          isActive = true;
        }

        const isResume = item.title === "Resume";

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "px-3.5 py-1.5 text-[13px] font-medium rounded-full transition-all duration-200 cursor-pointer",
              isActive
                ? "bg-gradient-to-r from-[#8B00F5] to-[#A855F7] text-white shadow-[0_4px_16px_rgba(139,0,245,0.35)] font-semibold px-4.5"
                : "text-[#45445A] hover:text-[#8B00F5] hover:bg-purple-500/10 dark:text-[#d0cddd] dark:hover:text-white dark:hover:bg-white/5"
            )}
          >
            <span>{item.title}</span>
          </Link>
        );
      })}
    </nav>
  );
}
