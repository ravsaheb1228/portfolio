"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems } from "@/data/navigation";
import { personalData } from "@/data/personal";
import { Button } from "@/components/ui/Button";
import { Menu, X, ArrowUpRight, Download } from "lucide-react";
import { Github, Linkedin, WhatsApp } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

export function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Close drawer on path change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <div className="lg:hidden flex items-center">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center justify-center p-2 rounded-full border border-[#E9DDFB] dark:border-purple-400/30 bg-white/90 dark:bg-purple-950/40 text-[#45445A] dark:text-slate-200 hover:text-[#8B00F5] transition-colors cursor-pointer"
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close main menu" : "Open main menu"}
      >
        {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
      </button>

      {/* Backdrop & Mobile Drawer mounted directly to body */}
      {isOpen &&
        mounted &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex flex-col bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-200 pointer-events-auto"
            onClick={() => setIsOpen(false)}
          >
            <div
              className="w-full max-w-sm ml-auto h-full flex flex-col bg-white dark:bg-[#0f0a1c] border-l border-[#E9DDFB] dark:border-purple-400/20 shadow-2xl p-6 overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top Bar inside Drawer */}
              <div className="flex items-center justify-between pb-6 border-b border-[#E9DDFB] dark:border-purple-500/20">
                <div className="flex items-center gap-2.5">
                  <div className="relative h-9 w-9 rounded-full flex items-center justify-center border border-[#E9DDFB] dark:border-purple-500/50 bg-gradient-to-br from-[#8B00F5] to-[#A855F7] text-white text-xs font-extrabold italic shrink-0">
                    <span>RK</span>
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#111126] dark:text-white">
                      {personalData.name}
                    </div>
                    <div className="text-[10px] text-[#45445A] dark:text-purple-300">
                      Frontend Developer
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-full hover:bg-purple-50 dark:hover:bg-slate-800 text-[#45445A] dark:text-purple-200 cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation links */}
              <div className="flex flex-col gap-1.5 py-6 flex-1">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="px-4 py-2.5 text-sm font-medium rounded-xl text-[#45445A] dark:text-slate-300 hover:text-[#8B00F5] dark:hover:text-[#c084fc] hover:bg-[#FAF8FF] dark:hover:bg-purple-950/40 transition-colors"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>

              {/* Bottom Actions */}
              <div className="pt-6 border-t border-[#E9DDFB] dark:border-purple-500/20 space-y-3">
                <Link
                  href="/#contact"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-[#8B00F5] to-[#A855F7] text-white text-sm font-semibold shadow-md hover:shadow-lg transition-all"
                  onClick={() => setIsOpen(false)}
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="w-4 h-4 ml-1" />
                </Link>

                <Button
                  href={personalData.resume.viewUrl}
                  external
                  variant="secondary"
                  size="md"
                  className="w-full justify-center"
                >
                  <Download className="w-4 h-4 mr-1 text-[#8B00F5]" />
                  <span>Resume (PDF)</span>
                </Button>

                {/* Social icons */}
                <div className="flex items-center justify-center gap-3 pt-2">
                  <a
                    href={personalData.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full border border-[#E9DDFB] dark:border-slate-700 bg-[#FAF8FF] dark:bg-slate-800 text-[#45445A] dark:text-slate-300 hover:text-[#8B00F5]"
                    aria-label="GitHub"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href={personalData.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full border border-[#E9DDFB] dark:border-slate-700 bg-[#FAF8FF] dark:bg-slate-800 text-[#45445A] dark:text-slate-300 hover:text-[#8B00F5]"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href={personalData.socials.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full border border-[#E9DDFB] dark:border-slate-700 bg-[#FAF8FF] dark:bg-slate-800 text-emerald-600"
                    aria-label="WhatsApp"
                  >
                    <WhatsApp className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
