import React from "react";
import { Mail, Phone, MapPin, ArrowUpRight, QrCode, ShieldCheck, CheckCircle2 } from "lucide-react";
import { Github, Linkedin, WhatsApp } from "@/components/ui/Icons";
import { personalData } from "@/data/personal";

export function ContactMethodCard() {
  const contactChannels = [
    {
      title: "Direct Email",
      value: personalData.contact.email,
      href: personalData.socials.email,
      icon: <Mail className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />,
      subtext: "Best for RFPs & formal project briefs",
    },
    {
      title: "WhatsApp Chat",
      value: personalData.contact.phone,
      href: personalData.socials.whatsapp,
      icon: <WhatsApp className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
      subtext: "Instant responses for project scoping",
    },
    {
      title: "Location",
      value: personalData.location,
      href: "#",
      icon: <MapPin className="w-4 h-4 text-rose-500" />,
      subtext: "Open to remote, hybrid & on-site engagements",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Contact Channels Card */}
      <div className="rounded-3xl border border-white/90 dark:border-white/10 bg-white/75 dark:bg-slate-900/70 backdrop-blur-2xl p-6 sm:p-7 shadow-[0_10px_30px_-5px_rgba(15,23,42,0.04)] space-y-5">
        <div>
          <div className="text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400 font-bold mb-1">
            ✦ DIRECT CONTACT
          </div>
          <h3 className="text-xl font-extrabold text-[#0a0f1d] dark:text-white">
            Let&apos;s Build Something Extraordinary
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
            Have a project in mind or want to collaborate? I am always open to discussing new opportunities and technical challenges.
          </p>
        </div>

        {/* Channels List */}
        <div className="space-y-3">
          {contactChannels.map((channel, i) => (
            <a
              key={i}
              href={channel.href}
              target={channel.href.startsWith("http") || channel.href.startsWith("mailto") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="group flex items-center justify-between p-3.5 rounded-2xl border border-white/80 dark:border-white/10 bg-white/70 dark:bg-slate-800/60 backdrop-blur-md hover:border-indigo-400/40 hover:bg-white hover:-translate-y-0.5 transition-all duration-200"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-700/60 flex items-center justify-center shrink-0">
                  {channel.icon}
                </div>
                <div>
                  <div className="text-xs font-bold text-[#0a0f1d] dark:text-white">
                    {channel.title}
                  </div>
                  <div className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    {channel.value}
                  </div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          ))}
        </div>

        {/* Social Icons Pill Bar (Reference 2 style) */}
        <div className="pt-2 flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-500">Social Profiles:</span>
          <div className="flex items-center gap-2">
            <a
              href={personalData.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:text-indigo-600 hover:border-indigo-400 transition-colors shadow-2xs"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={personalData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:text-indigo-600 hover:border-indigo-400 transition-colors shadow-2xs"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={personalData.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-emerald-600 hover:border-emerald-400 transition-colors shadow-2xs"
              aria-label="WhatsApp"
            >
              <WhatsApp className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Quick Connect / QR Code Card (Reference 2 style) */}
      <div className="rounded-3xl border border-white/90 dark:border-white/10 bg-white/75 dark:bg-slate-900/70 backdrop-blur-2xl p-6 sm:p-7 shadow-[0_10px_30px_-5px_rgba(15,23,42,0.04)] flex items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400 font-bold mb-1">
            FAST SCAN &amp; CONNECT
          </div>
          <h4 className="text-sm font-bold text-[#0a0f1d] dark:text-white">
            Connect via WhatsApp
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-[200px]">
            Scan or click to open direct WhatsApp conversation instantly.
          </p>
          <a
            href={personalData.socials.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline mt-2"
          >
            <span>Open WhatsApp Web</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* QR Code SVG Visual */}
        <a
          href={personalData.socials.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-xs flex flex-col items-center justify-center text-center group cursor-pointer hover:border-indigo-400 transition-colors"
        >
          <div className="w-16 h-16 relative flex items-center justify-center">
            {/* Clean QR Code SVG graphic */}
            <svg
              viewBox="0 0 100 100"
              className="w-14 h-14 text-[#0a0f1d] dark:text-white"
              fill="currentColor"
            >
              {/* Corner position markers */}
              <rect x="0" y="0" width="30" height="30" rx="4" fill="currentColor" />
              <rect x="6" y="6" width="18" height="18" rx="2" fill="white" className="dark:fill-slate-800" />
              <rect x="10" y="10" width="10" height="10" rx="1" fill="currentColor" />

              <rect x="70" y="0" width="30" height="30" rx="4" fill="currentColor" />
              <rect x="76" y="6" width="18" height="18" rx="2" fill="white" className="dark:fill-slate-800" />
              <rect x="80" y="10" width="10" height="10" rx="1" fill="currentColor" />

              <rect x="0" y="70" width="30" height="30" rx="4" fill="currentColor" />
              <rect x="6" y="76" width="18" height="18" rx="2" fill="white" className="dark:fill-slate-800" />
              <rect x="10" y="80" width="10" height="10" rx="1" fill="currentColor" />

              {/* Data modules */}
              <rect x="40" y="10" width="8" height="8" rx="1" fill="currentColor" />
              <rect x="52" y="10" width="8" height="8" rx="1" fill="currentColor" />
              <rect x="40" y="22" width="8" height="8" rx="1" fill="currentColor" />
              <rect x="10" y="40" width="8" height="8" rx="1" fill="currentColor" />
              <rect x="22" y="40" width="8" height="8" rx="1" fill="currentColor" />
              <rect x="40" y="40" width="20" height="20" rx="3" fill="#4f46e5" />
              <rect x="70" y="40" width="8" height="8" rx="1" fill="currentColor" />
              <rect x="82" y="40" width="8" height="8" rx="1" fill="currentColor" />
              <rect x="40" y="70" width="8" height="8" rx="1" fill="currentColor" />
              <rect x="52" y="82" width="8" height="8" rx="1" fill="currentColor" />
              <rect x="70" y="70" width="12" height="12" rx="2" fill="currentColor" />
              <rect x="85" y="85" width="15" height="15" rx="2" fill="currentColor" />
            </svg>
          </div>
          <span className="text-[9px] font-mono font-bold text-slate-500 mt-1">
            SCAN QR
          </span>
        </a>
      </div>
    </div>
  );
}
