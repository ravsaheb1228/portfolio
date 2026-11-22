"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactFormSchema, ContactFormData } from "@/lib/validation";
import { projectInquiryCategories, budgetRanges, timelineOptions } from "@/data/navigation";
import { Button } from "@/components/ui/Button";
import { CheckCircle2, AlertCircle, Send, Loader2, Sparkles } from "lucide-react";

export function ProjectInquiryForm() {
  const [submissionStatus, setSubmissionStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      companyName: "",
      email: "",
      phone: "",
      projectCategory: projectInquiryCategories[0],
      budget: budgetRanges[1],
      timeline: timelineOptions[1],
      description: "",
      botCheck: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setSubmissionStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to submit inquiry");
      }

      setSubmissionStatus("success");
      reset();
    } catch (err: unknown) {
      setSubmissionStatus("error");
      if (err instanceof Error) {
        setErrorMessage(err.message);
      } else {
        setErrorMessage("An unexpected error occurred. Please try WhatsApp or direct email.");
      }
    }
  };

  return (
    <div className="rounded-3xl border border-white/90 dark:border-white/10 bg-white/75 dark:bg-slate-900/70 backdrop-blur-2xl p-6 sm:p-8 shadow-[0_10px_30px_-5px_rgba(15,23,42,0.04)]">
      <div className="mb-6">
        <div className="text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400 font-bold mb-1">
          ✦ PROJECT INQUIRY
        </div>
        <h3 className="text-xl font-extrabold text-[#0a0f1d] dark:text-white">
          Send a Message
        </h3>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Fill out your project details below and I will get back to you within 24 hours.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Anti-spam honeypot */}
        <input
          type="text"
          {...register("botCheck")}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
        />

        {/* Row 1: Name & Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#0a0f1d] dark:text-slate-200">
              Your Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g. Rahul Sharma"
              {...register("fullName")}
              className={`w-full px-3.5 py-2.5 rounded-xl text-xs glass-input text-[#0a0f1d] dark:text-white placeholder:text-slate-400 ${
                errors.fullName ? "border-rose-500" : ""
              }`}
            />
            {errors.fullName && (
              <p className="text-[11px] text-rose-500">{errors.fullName.message}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#0a0f1d] dark:text-slate-200">
              Work Email <span className="text-rose-500">*</span>
            </label>
            <input
              type="email"
              placeholder="rahul@company.com"
              {...register("email")}
              className={`w-full px-3.5 py-2.5 rounded-xl text-xs glass-input text-[#0a0f1d] dark:text-white placeholder:text-slate-400 ${
                errors.email ? "border-rose-500" : ""
              }`}
            />
            {errors.email && (
              <p className="text-[11px] text-rose-500">{errors.email.message}</p>
            )}
          </div>
        </div>

        {/* Row 2: Phone & Company */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#0a0f1d] dark:text-slate-200">
              Phone / WhatsApp
            </label>
            <input
              type="tel"
              placeholder="+91 98765 43210"
              {...register("phone")}
              className="w-full px-3.5 py-2.5 rounded-xl text-xs glass-input text-[#0a0f1d] dark:text-white placeholder:text-slate-400"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#0a0f1d] dark:text-slate-200">
              Company / Organization
            </label>
            <input
              type="text"
              placeholder="Acme Corp"
              {...register("companyName")}
              className="w-full px-3.5 py-2.5 rounded-xl text-xs glass-input text-[#0a0f1d] dark:text-white placeholder:text-slate-400"
            />
          </div>
        </div>

        {/* Row 3: Category & Budget */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#0a0f1d] dark:text-slate-200">
              Project Domain
            </label>
            <select
              {...register("projectCategory")}
              className="w-full px-3.5 py-2.5 rounded-xl text-xs glass-input text-[#0a0f1d] dark:text-white cursor-pointer"
            >
              {projectInquiryCategories.map((cat) => (
                <option key={cat} value={cat} className="dark:bg-slate-900 text-slate-800 dark:text-slate-200">
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#0a0f1d] dark:text-slate-200">
              Expected Budget
            </label>
            <select
              {...register("budget")}
              className="w-full px-3.5 py-2.5 rounded-xl text-xs glass-input text-[#0a0f1d] dark:text-white cursor-pointer"
            >
              {budgetRanges.map((b) => (
                <option key={b} value={b} className="dark:bg-slate-900 text-slate-800 dark:text-slate-200">
                  {b}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Message / Project Description */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-[#0a0f1d] dark:text-slate-200">
            Project Description <span className="text-rose-500">*</span>
          </label>
          <textarea
            rows={4}
            placeholder="Tell me about your product requirements, user workflows, current pain points, and target launch timeline..."
            {...register("description")}
            className={`w-full px-3.5 py-2.5 rounded-xl text-xs glass-input text-[#0a0f1d] dark:text-white placeholder:text-slate-400 resize-none ${
              errors.description ? "border-rose-500" : ""
            }`}
          />
          {errors.description && (
            <p className="text-[11px] text-rose-500">{errors.description.message}</p>
          )}
        </div>

        {/* Feedback states */}
        {submissionStatus === "success" && (
          <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/50 flex items-start gap-2.5 text-xs text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">Inquiry Sent Successfully!</span>
              <p className="mt-0.5">Thank you. I have received your message and will review it promptly.</p>
            </div>
          </div>
        )}

        {submissionStatus === "error" && (
          <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/50 flex items-start gap-2.5 text-xs text-rose-700 dark:text-rose-300">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">Submission failed.</span>
              <p className="mt-0.5">{errorMessage}</p>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <Button
          type="submit"
          variant="primary"
          size="md"
          disabled={submissionStatus === "submitting"}
          className="w-full justify-center gap-2 shadow-md cursor-pointer"
        >
          {submissionStatus === "submitting" ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Transmitting Inquiry...</span>
            </>
          ) : (
            <>
              <span>Send Message</span>
              <Send className="w-3.5 h-3.5" />
            </>
          )}
        </Button>
      </form>
    </div>
  );
}
