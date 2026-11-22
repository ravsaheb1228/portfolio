"use client";

import React from "react";
import { Filter, Check } from "lucide-react";

interface ProjectFilterProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  selectedStatus: string;
  onSelectStatus: (status: string) => void;
}

export function ProjectFilter({
  categories,
  selectedCategory,
  onSelectCategory,
  selectedStatus,
  onSelectStatus,
}: ProjectFilterProps) {
  const statuses = ["All", "Completed", "In Progress", "Planned"];

  return (
    <div className="p-4 sm:p-5 rounded-2xl border border-[#E9DDFB] dark:border-purple-500/20 bg-white dark:bg-[#10071f]/80 backdrop-blur-xl mb-10 space-y-4 shadow-sm dark:shadow-lg dark:shadow-purple-950/20">
      {/* Category Filter Pills */}
      <div>
        <div className="flex items-center gap-2 mb-2.5">
          <Filter className="w-3.5 h-3.5 text-[#8B00F5] dark:text-purple-400" />
          <span className="text-xs font-bold text-[#111126] dark:text-zinc-300 tracking-wide uppercase">
            Categories
          </span>
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onSelectCategory(cat)}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? "bg-gradient-to-r from-[#8B00F5] to-[#A855F7] text-white shadow-[0_4px_14px_rgba(139,0,245,0.25)] font-semibold"
                    : "bg-[#FAF8FF] dark:bg-zinc-900/80 text-[#45445A] dark:text-zinc-400 border border-[#E9DDFB] dark:border-zinc-800 hover:text-[#8B00F5] hover:border-[#8B00F5]/50"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Status Filter */}
      <div className="pt-2 border-t border-[#E9DDFB] dark:border-purple-900/30 flex flex-wrap items-center gap-2 text-xs">
        <span className="text-xs font-bold text-[#79768F] dark:text-zinc-400 uppercase tracking-wide mr-1">
          Status:
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          {statuses.map((status) => {
            const isSelected = selectedStatus === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => onSelectStatus(status)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? "bg-gradient-to-r from-[#8B00F5] to-[#A855F7] text-white font-semibold shadow-xs"
                    : "bg-[#FAF8FF] dark:bg-zinc-900/80 text-[#45445A] dark:text-zinc-400 border border-[#E9DDFB] dark:border-zinc-800 hover:text-[#8B00F5] hover:border-[#8B00F5]/50"
                }`}
              >
                {status}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
