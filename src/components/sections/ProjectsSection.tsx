"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { projectsData } from "@/data/projects";
import { LaptopMockup } from "@/components/projects/LaptopMockup";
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

export function ProjectsSection() {
  // Take top 3 featured projects matching the reference design layout
  const featuredProjects = projectsData.slice(0, 3);

  return (
    <section
      id="projects"
      className="py-16 sm:py-24 relative overflow-hidden bg-transparent"
    >
      {/* Ambient background glow & subtle lavender gradients */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(139,0,245,0.06),transparent)] dark:bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(147,51,234,0.14),transparent)]" />
        <div className="absolute top-1/3 left-10 w-96 h-96 rounded-full bg-purple-200/40 dark:bg-purple-900/10 blur-3xl" />
        <div className="absolute -bottom-20 right-10 w-96 h-96 rounded-full bg-violet-200/40 dark:bg-violet-900/10 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10 sm:mb-14">
          <div className="space-y-3">
            {/* Outlined Badge */}
            <div className="inline-flex items-center px-3 py-1 rounded-full border border-[#E9DDFB] bg-[#FAF8FF] dark:border-purple-500/30 dark:bg-purple-950/30 text-[11px] font-bold text-[#8B00F5] dark:text-purple-300 tracking-wider uppercase">
              FEATURED PROJECTS
            </div>

            {/* Main Heading with vibrant purple on "Work" */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111126] dark:text-white tracking-tight">
              Selected{" "}
              <span className="text-[#8B00F5] dark:text-[#c084fc]">
                Work
              </span>
            </h2>

            {/* Short Description */}
            <p className="text-sm sm:text-base text-[#45445A] dark:text-zinc-400 max-w-2xl leading-relaxed">
              A showcase of real-world projects I&apos;ve built, focusing on scalable
              solutions, automation, and real-time monitoring.
            </p>
          </div>

          {/* "View All Projects" Button aligned to the right */}
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#E9DDFB] bg-white hover:bg-[#FAF8FF] text-[#111126] hover:text-[#8B00F5] hover:border-[#8B00F5] dark:border-purple-500/40 dark:bg-purple-950/20 dark:hover:bg-purple-900/30 dark:text-white dark:hover:text-purple-200 text-xs sm:text-sm font-semibold hover:shadow-md transition-all duration-300 shrink-0 self-start sm:self-auto cursor-pointer shadow-xs"
          >
            <span>View All Projects</span>
            <ArrowUpRight className="w-4 h-4 stroke-[2.2] text-[#8B00F5] dark:text-purple-300" />
          </Link>
        </div>

        {/* 3 Project Cards Grid (Desktop: 3 cols, Tablet: 2 cols, Mobile: 1 col) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {featuredProjects.map((project, index) => {
            const displayedTech = project.techStack.slice(0, 3);
            const remainingCount = project.techStack.length - 3;
            const categoryLabel = project.categoryBadge || project.category;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group rounded-[24px] border border-[#E9DDFB] dark:border-purple-500/20 bg-white dark:bg-gradient-to-b dark:from-[#130924]/90 dark:via-[#0d0519]/95 dark:to-[#080211]/95 shadow-[0_8px_30px_rgba(139,0,245,0.05)] hover:shadow-[0_16px_40px_rgba(139,0,245,0.12)] hover:border-[#8B00F5]/50 hover:-translate-y-1.5 transition-all duration-300 p-5 sm:p-6 flex flex-col justify-between h-full"
              >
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
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
