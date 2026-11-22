"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { personalData } from "@/data/personal";
import { Mail, Phone, MapPin, Send, ArrowUpRight, CheckCircle2 } from "lucide-react";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    project: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-14 sm:py-20 relative overflow-hidden">
      {/* Background ambient ethereal glow */}
      <div className="absolute -bottom-10 -right-10 w-[420px] h-[420px] bg-gradient-to-tl from-purple-200/40 via-violet-100/30 to-transparent dark:from-purple-900/20 dark:via-indigo-900/10 blur-[100px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-[36px] border border-[#E9DDFB] dark:border-purple-400/20 bg-white/95 dark:bg-[#120a24]/85 backdrop-blur-2xl p-7 sm:p-11 lg:p-14 shadow-[0_16px_50px_rgba(139,0,245,0.06)] dark:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.7)]"
        >
          {/* Badge */}
          <div className="text-xs font-bold tracking-[2px] text-[#8B00F5] dark:text-[#c084fc] uppercase mb-3">
            LET&apos;S CONNECT
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Heading & Contact Info matching Reference Image */}
            <div className="lg:col-span-5 space-y-6">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#111126] dark:text-white tracking-tight leading-tight">
                Have a project in mind?<br />
                <span className="text-[#45445A] dark:text-purple-200/80 font-semibold text-xl sm:text-2xl lg:text-3xl">
                  Let&apos;s create something amazing together.
                </span>
              </h2>

              <div className="pt-2 space-y-4">
                <a
                  href={`mailto:${personalData.contact.email}`}
                  className="flex items-center gap-3 text-sm text-[#45445A] dark:text-purple-100/80 hover:text-[#8B00F5] dark:hover:text-white transition-colors duration-200"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#F3E8FF] dark:bg-purple-950/60 text-[#8B00F5] dark:text-[#c084fc] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 stroke-[2]" />
                  </div>
                  <span className="font-medium truncate">{personalData.contact.email}</span>
                </a>

                <a
                  href={`tel:${personalData.contact.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-3 text-sm text-[#45445A] dark:text-purple-100/80 hover:text-[#8B00F5] dark:hover:text-white transition-colors duration-200"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#F3E8FF] dark:bg-purple-950/60 text-[#8B00F5] dark:text-[#c084fc] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 stroke-[2]" />
                  </div>
                  <span className="font-medium">{personalData.contact.phone}</span>
                </a>

                <div className="flex items-center gap-3 text-sm text-[#45445A] dark:text-purple-100/80">
                  <div className="w-10 h-10 rounded-xl bg-[#F3E8FF] dark:bg-purple-950/60 text-[#8B00F5] dark:text-[#c084fc] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 stroke-[2]" />
                  </div>
                  <span className="font-medium">{personalData.location}</span>
                </div>
              </div>
            </div>

            {/* Right Column: Clean Form matching Reference Image */}
            <div className="lg:col-span-7">
              {submitted ? (
                <div className="p-8 rounded-3xl bg-emerald-50/90 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 dark:text-emerald-400 mx-auto" />
                  <h3 className="text-lg font-bold text-[#111126] dark:text-white">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-xs sm:text-sm text-[#45445A] dark:text-slate-300">
                    Thank you for reaching out. I will get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-2xl bg-[#FAF8FF] dark:bg-[#180e30]/80 border border-[#E9DDFB] dark:border-purple-400/20 text-sm text-[#111126] dark:text-purple-100 placeholder:text-[#94a3b8] dark:placeholder:text-purple-300/40 focus:outline-hidden focus:border-[#8B00F5] focus:ring-2 focus:ring-[#8B00F5]/20 focus:bg-white transition-all duration-200"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-2xl bg-[#FAF8FF] dark:bg-[#180e30]/80 border border-[#E9DDFB] dark:border-purple-400/20 text-sm text-[#111126] dark:text-purple-100 placeholder:text-[#94a3b8] dark:placeholder:text-purple-300/40 focus:outline-hidden focus:border-[#8B00F5] focus:ring-2 focus:ring-[#8B00F5]/20 focus:bg-white transition-all duration-200"
                    />
                  </div>

                  <input
                    type="text"
                    placeholder="Your Project (e.g. Website, UI/UX Design, Web App)"
                    value={formData.project}
                    onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-2xl bg-[#FAF8FF] dark:bg-[#180e30]/80 border border-[#E9DDFB] dark:border-purple-400/20 text-sm text-[#111126] dark:text-purple-100 placeholder:text-[#94a3b8] dark:placeholder:text-purple-300/40 focus:outline-hidden focus:border-[#8B00F5] focus:ring-2 focus:ring-[#8B00F5]/20 focus:bg-white transition-all duration-200"
                  />

                  <textarea
                    rows={4}
                    required
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-2xl bg-[#FAF8FF] dark:bg-[#180e30]/80 border border-[#E9DDFB] dark:border-purple-400/20 text-sm text-[#111126] dark:text-purple-100 placeholder:text-[#94a3b8] dark:placeholder:text-purple-300/40 focus:outline-hidden focus:border-[#8B00F5] focus:ring-2 focus:ring-[#8B00F5]/20 focus:bg-white transition-all duration-200 resize-none"
                  />

                  <div>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#8B00F5] to-[#A855F7] hover:from-[#7900d6] hover:to-[#9333ea] text-white text-xs sm:text-sm font-semibold shadow-[0_8px_24px_rgba(139,0,245,0.3)] hover:shadow-[0_12px_32px_rgba(139,0,245,0.45)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 cursor-pointer"
                    >
                      <span>Send Message</span>
                      <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
