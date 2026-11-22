"use client";

import React from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    quote:
      "Ravsaheb is an exceptional designer and engineer. He understands user needs deeply and delivers outstanding results on every project.",
    name: "Rohit Sharma",
    role: "Product Manager, TechCorp",
    avatar: "RS",
  },
  {
    quote:
      "Working with Ravsaheb was a smooth and inspiring experience. His attention to detail, speed, and design systems knowledge is truly impressive.",
    name: "Neha Verma",
    role: "Design Lead, CloudSphere",
    avatar: "NV",
  },
  {
    quote:
      "Ravsaheb's designs not only look amazing but also solve real business problems. Reliable, communicative, and highly recommended!",
    name: "Karan Malhotra",
    role: "Founder, ScaleUp Ventures",
    avatar: "KM",
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-12 sm:py-16 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8 sm:mb-10 text-left">
          <div className="text-xs font-bold tracking-[2px] text-[#8B00F5] dark:text-[#c084fc] uppercase mb-2">
            TESTIMONIALS
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#111126] dark:text-white tracking-tight">
            What Clients Say
          </h2>
        </div>

        {/* 3 Testimonials Cards Grid matching Reference Image */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-3xl border border-[#E9DDFB] dark:border-purple-400/20 bg-white dark:bg-[#120a24]/85 backdrop-blur-xl p-6 sm:p-7 shadow-[0_8px_30px_rgba(139,0,245,0.04)] dark:shadow-[0_16px_40px_-8px_rgba(0,0,0,0.6)] hover:shadow-[0_16px_36px_rgba(139,0,245,0.12)] hover:border-[#8B00F5]/50 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Quote Icon */}
                <div className="text-[#8B00F5] mb-3">
                  <Quote className="w-5 h-5 stroke-[2] fill-[#8B00F5]/10" />
                </div>

                <p className="text-xs sm:text-sm text-[#45445A] dark:text-purple-100/80 leading-relaxed italic">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              {/* Author Info */}
              <div className="mt-6 pt-4 border-t border-[#E9DDFB] dark:border-purple-500/20 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#8B00F5] to-[#A855F7] text-white font-bold text-xs flex items-center justify-center shadow-xs">
                  {item.avatar}
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-bold text-[#111126] dark:text-white">
                    {item.name}
                  </div>
                  <div className="text-[11px] text-[#79768F] dark:text-purple-200/60">
                    {item.role}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
