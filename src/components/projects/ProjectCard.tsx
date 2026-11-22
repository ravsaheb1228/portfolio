"use client";

import React from "react";
import Link from "next/link";
import { Project } from "@/types";
import { LaptopMockup } from "./LaptopMockup";
import { ArrowUpRight } from "lucide-react";
import {
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiNextdotjs,
  SiExpress,
  SiPostgresql,
  SiPrisma,
  SiDocker,
  SiPython,
  SiTypescript,
  SiTailwindcss,
  SiRedis,
} from "react-icons/si";

// Helper to render technology icons with accurate brand colors
function renderTechIcon(name: string) {
  const lower = name.toLowerCase();
  if (lower.includes("react")) {
    return <SiReact className="w-3.5 h-3.5 text-[#06b6d4] shrink-0" />;
  }
  if (lower.includes("node")) {
    return <SiNodedotjs className="w-3.5 h-3.5 text-[#22c55e] shrink-0" />;
  }
  if (lower.includes("mongo")) {
    return <SiMongodb className="w-3.5 h-3.5 text-[#16a34a] shrink-0" />;
  }
  if (lower.includes("next")) {
    return <SiNextdotjs className="w-3.5 h-3.5 text-[#111126] dark:text-white shrink-0" />;
  }
  if (lower.includes("express")) {
    return <SiExpress className="w-3.5 h-3.5 text-zinc-300 shrink-0" />;
  }
  if (lower.includes("postgres")) {
    return <SiPostgresql className="w-3.5 h-3.5 text-[#3b82f6] shrink-0" />;
  }
  if (lower.includes("prisma")) {
    return <SiPrisma className="w-3.5 h-3.5 text-zinc-200 shrink-0" />;
  }
  if (lower.includes("docker")) {
    return <SiDocker className="w-3.5 h-3.5 text-[#0ea5e9] shrink-0" />;
  }
  if (lower.includes("python")) {
    return <SiPython className="w-3.5 h-3.5 text-[#eab308] shrink-0" />;
  }
  if (lower.includes("typescript")) {
    return <SiTypescript className="w-3.5 h-3.5 text-[#3178c6] shrink-0" />;
  }
  if (lower.includes("tailwind")) {
    return <SiTailwindcss className="w-3.5 h-3.5 text-[#38bdf8] shrink-0" />;
  }
  if (lower.includes("redis")) {
    return <SiRedis className="w-3.5 h-3.5 text-[#ef4444] shrink-0" />;
  }
  return null;
}

interface ProjectCardProps {
  project: Project;
  index?: number;
  featured?: boolean;
}

export function ProjectCard({
  project,
}: ProjectCardProps) {
  const displayedTech = project.techStack.slice(0, 3);
  const remainingCount = project.techStack.length - 3;
  const categoryLabel = project.categoryBadge || project.category;

  return (
    <article className="group rounded-[24px] border border-[#E9DDFB] dark:border-purple-500/20 bg-white dark:bg-gradient-to-b dark:from-[#130924]/90 dark:via-[#0d0519]/95 dark:to-[#080211]/95 shadow-[0_8px_30px_rgba(139,0,245,0.05)] hover:shadow-[0_16px_40px_rgba(139,0,245,0.12)] hover:border-[#8B00F5]/50 hover:-translate-y-1.5 transition-all duration-300 p-5 sm:p-6 flex flex-col justify-between h-full w-full">
      <div>
        {/* Project Image / Preview in Laptop Frame with zoom on hover */}
        <div className="overflow-hidden rounded-xl mb-5 transform group-hover:scale-[1.02] transition-transform duration-500 ease-out border border-[#E9DDFB] dark:border-purple-900/30">
          <LaptopMockup
            type={project.mockupType}
            title={project.title}
          />
        </div>

        {/* Project Category Badge */}
        <div className="mb-3">
          <span className="inline-block px-3 py-1 rounded-full border border-[#E9DDFB] bg-[#FAF8FF] dark:border-purple-500/35 dark:bg-purple-950/30 text-[11px] font-semibold text-[#8B00F5] dark:text-purple-300 tracking-wide">
            {categoryLabel}
          </span>
        </div>

        {/* Project Title */}
        <h3 className="text-xl sm:text-2xl font-bold text-[#111126] dark:text-white tracking-tight group-hover:text-[#8B00F5] dark:group-hover:text-purple-300 transition-colors duration-200 mb-2">
          <Link href={`/projects/${project.slug}`}>
            {project.title}
          </Link>
        </h3>

        {/* Short Project Description */}
        <p className="text-[#45445A] dark:text-zinc-400 text-sm leading-relaxed line-clamp-3 min-h-[3.75rem]">
          {project.shortDescription}
        </p>

        {/* Subtle Horizontal Divider */}
        <div className="border-t border-[#E9DDFB] dark:border-purple-900/30 my-4" />

        {/* Tech Stack Header */}
        <div className="text-xs text-[#79768F] dark:text-zinc-400 font-semibold tracking-wide mb-2.5">
          Tech Stack
        </div>

        {/* Technology Badges with Icons */}
        <div className="flex flex-wrap items-center gap-1.5">
          {displayedTech.map((tech) => (
            <span
              key={tech.name}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF8FF] dark:bg-zinc-900/80 border border-[#E9DDFB] dark:border-zinc-800 text-xs text-[#45445A] dark:text-zinc-200 font-medium"
            >
              {renderTechIcon(tech.name)}
              <span>{tech.name}</span>
            </span>
          ))}
          {remainingCount > 0 && (
            <span className="inline-flex items-center justify-center px-2.5 py-1.5 rounded-full bg-purple-50 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-800/40 text-xs text-[#8B00F5] dark:text-purple-300 font-semibold">
              +{remainingCount}
            </span>
          )}
        </div>
      </div>

      {/* View Project Button at the bottom */}
      <div className="pt-6">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#E9DDFB] dark:border-purple-500/40 bg-white hover:bg-[#FAF8FF] dark:bg-transparent text-[#111126] dark:text-white hover:text-[#8B00F5] dark:hover:text-purple-200 hover:border-[#8B00F5] text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer shadow-xs hover:shadow-md"
        >
          <span>View Project</span>
          <ArrowUpRight className="w-4 h-4 stroke-[2.2] text-[#8B00F5] dark:text-purple-300" />
        </Link>
      </div>
    </article>
  );
}
