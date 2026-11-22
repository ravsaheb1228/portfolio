import type { Metadata } from "next";
import { projectsData } from "@/data/projects";
import { ProjectGrid } from "@/components/projects/ProjectGrid";

export const metadata: Metadata = {
  title: "All Projects | Ravsaheb Khairnar Portfolio",
  description:
    "Explore full-stack enterprise platforms, AI SaaS suites, IoT SCADA telemetry systems, and modern software architectures engineered by Ravsaheb Khairnar.",
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-transparent text-[#111126] dark:text-white relative overflow-hidden pt-24 sm:pt-28 pb-20">
      {/* Ambient background glow & subtle lavender gradients */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[450px] bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(139,0,245,0.06),transparent)] dark:bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(147,51,234,0.16),transparent)]" />
        <div className="absolute top-20 right-10 w-96 h-96 rounded-full bg-purple-200/40 dark:bg-purple-900/10 blur-3xl" />
        <div className="absolute top-96 left-10 w-96 h-96 rounded-full bg-violet-200/40 dark:bg-violet-900/10 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="mb-10 sm:mb-14 space-y-3">
          <div className="inline-flex items-center px-3 py-1 rounded-full border border-[#E9DDFB] bg-[#FAF8FF] dark:border-purple-500/30 dark:bg-purple-950/30 text-[11px] font-bold text-[#8B00F5] dark:text-purple-300 tracking-wider uppercase">
            ALL PROJECTS
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111126] dark:text-white tracking-tight">
            Engineered{" "}
            <span className="text-[#8B00F5] dark:text-[#c084fc]">
              Projects &amp; Work
            </span>
          </h1>
          <p className="text-sm sm:text-base text-[#45445A] dark:text-zinc-400 max-w-2xl leading-relaxed">
            A comprehensive catalog of real-world enterprise platforms, AI SaaS suites,
            IoT SCADA telemetry systems, and full-stack software architectures.
          </p>
        </div>

        {/* Dynamic Filter and Project Cards Grid */}
        <ProjectGrid projects={projectsData} enableFiltering={true} />
      </div>
    </main>
  );
}
