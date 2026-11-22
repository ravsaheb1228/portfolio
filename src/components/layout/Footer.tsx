import Link from "next/link";
import Image from "next/image";
import { personalData } from "@/data/personal";
import { footerNavItems, projectInquiryCategories } from "@/data/navigation";
import { servicesData } from "@/data/services";
import { Button } from "@/components/ui/Button";
import {
  Mail,
  ArrowRight,
  ArrowUp,
  MapPin,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { Github, Linkedin, WhatsApp } from "@/components/ui/Icons";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="relative overflow-x-clip bg-[#FAF8FF] dark:bg-[#07020d] border-t border-[#E9DDFB] dark:border-purple-400/20 text-[#45445A] dark:text-purple-100 transition-colors duration-200">
      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[min(90vw,820px)] h-28 bg-gradient-to-r from-purple-300/20 via-violet-200/25 to-purple-300/20 dark:from-purple-600/15 dark:via-violet-600/20 dark:to-purple-600/15 blur-3xl -translate-y-1/2"
      />

      {/* Main Footer Links Directory */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10">
          {/* Col 1: Brand & Bio (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5 group">
              <div className="relative h-9 w-9 rounded-full flex items-center justify-center border border-[#E9DDFB] dark:border-purple-500/50 bg-gradient-to-br from-[#8B00F5] to-[#A855F7] text-white text-xs font-extrabold italic shrink-0 shadow-xs">
                <span>R</span>
                <span className="text-purple-200 -ml-0.5">K</span>
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-base text-[#111126] dark:text-white">
                  {personalData.name}
                </span>
                <span className="text-[10px] uppercase tracking-wider text-[#8B00F5] dark:text-[#c084fc] font-semibold">
                  {personalData.title}
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-[#45445A] dark:text-purple-200/60 leading-relaxed max-w-sm">
              {personalData.subheadline}
            </p>

            <div className="flex items-center gap-2 text-xs text-[#45445A] dark:text-purple-200/60">
              <MapPin className="w-3.5 h-3.5 text-[#8B00F5]" />
              <span>{personalData.location}</span>
            </div>

            {/* Social Icons */}
            <div className="pt-2 flex items-center gap-2.5">
              <a
                href={personalData.socials.github}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-[#E9DDFB] dark:border-slate-800 bg-white dark:bg-slate-900/80 flex items-center justify-center text-[#45445A] dark:text-slate-300 hover:text-[#8B00F5] hover:border-[#8B00F5] transition-colors shadow-2xs"
                aria-label="GitHub profile"
              >
                <Github className="w-3.5 h-3.5" />
              </a>
              <a
                href={personalData.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-[#E9DDFB] dark:border-slate-800 bg-white dark:bg-slate-900/80 flex items-center justify-center text-[#45445A] dark:text-slate-300 hover:text-[#8B00F5] hover:border-[#8B00F5] transition-colors shadow-2xs"
                aria-label="LinkedIn profile"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
              <a
                href={personalData.socials.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-[#E9DDFB] dark:border-slate-800 bg-white dark:bg-slate-900/80 flex items-center justify-center text-emerald-600 hover:border-emerald-400 transition-colors shadow-2xs"
                aria-label="WhatsApp"
              >
                <WhatsApp className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Sitemap (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-wider text-[#111126] dark:text-white font-bold">
              Directory Sitemap
            </h4>
            <ul className="space-y-1.5">
              {footerNavItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-xs text-[#45445A] dark:text-slate-400 hover:text-[#8B00F5] dark:hover:text-[#c084fc] transition-colors"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services Capabilities (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-wider text-[#111126] dark:text-white font-bold">
              Core Capabilities
            </h4>
            <ul className="space-y-1.5">
              {servicesData.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link
                    href="/services"
                    className="text-xs text-[#45445A] dark:text-slate-400 hover:text-[#8B00F5] dark:hover:text-[#c084fc] transition-colors truncate block"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Quick Action (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs uppercase tracking-wider text-[#111126] dark:text-white font-bold">
              Inquiries
            </h4>
            <p className="text-xs text-[#45445A] dark:text-slate-400 leading-relaxed">
              Open for freelance projects, technical collaborations, and full-time roles.
            </p>
            <Link
              href="/#contact"
              className="w-full inline-flex items-center justify-center px-4 py-2 rounded-full border border-[#E9DDFB] hover:border-[#8B00F5] bg-white hover:bg-[#FAF8FF] dark:bg-purple-950/40 dark:border-purple-400/30 text-[#111126] hover:text-[#8B00F5] dark:text-white text-xs font-semibold shadow-2xs hover:shadow-xs transition-all"
            >
              Contact Me
            </Link>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Attribution */}
        <div className="mt-12 pt-6 border-t border-[#E9DDFB] dark:border-purple-500/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#79768F] dark:text-purple-300/50">
          <div className="flex items-center gap-2">
            <span>© {currentYear} {personalData.name}. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-[11px] font-medium">
              Designed with ❤️ using Next.js &amp; Tailwind CSS
            </span>
            <a
              href="#"
              className="p-1.5 rounded-full hover:bg-purple-100/60 dark:hover:bg-purple-950/60 text-[#45445A] dark:text-purple-200 transition-colors"
              aria-label="Scroll back to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
