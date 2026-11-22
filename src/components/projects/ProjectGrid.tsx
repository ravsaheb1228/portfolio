"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Project } from "@/types";
import { ProjectCard } from "./ProjectCard";
import { ProjectFilter } from "./ProjectFilter";
import { RefreshCw } from "lucide-react";

interface ProjectGridProps {
  projects: Project[];
  enableFiltering?: boolean;
}

export function ProjectGrid({
  projects,
  enableFiltering = true,
}: ProjectGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedStatus, setSelectedStatus] = useState<string>("All");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.categoryBadge || p.category)));
    return ["All", ...unique];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const cat = project.categoryBadge || project.category;
      const matchCat =
        selectedCategory === "All" || cat === selectedCategory;
      const matchStatus =
        selectedStatus === "All" || project.status === selectedStatus;
      return matchCat && matchStatus;
    });
  }, [projects, selectedCategory, selectedStatus]);

  return (
    <div>
      {enableFiltering && (
        <ProjectFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          selectedStatus={selectedStatus}
          onSelectStatus={setSelectedStatus}
        />
      )}

      {filteredProjects.length === 0 ? (
        <div className="py-20 text-center rounded-2xl border border-dashed border-purple-500/30 bg-[#120824]/50 p-8 shadow-inner">
          <p className="text-base text-zinc-300 font-medium">
            No projects found matching the selected filter criteria.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSelectedStatus("All");
            }}
            className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-purple-500/40 bg-purple-950/40 text-purple-200 hover:bg-purple-900/50 hover:border-purple-400 text-xs font-semibold transition-all cursor-pointer shadow-xs"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset Filters</span>
          </button>
        </div>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(idx * 0.05, 0.3),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex"
              >
                <ProjectCard project={project} index={idx + 1} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
