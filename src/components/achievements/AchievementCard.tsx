import React from "react";
import { Achievement } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { GraduationCap, Award, Milestone, ExternalLink, ShieldCheck } from "lucide-react";

interface AchievementCardProps {
  achievement: Achievement;
}

export function AchievementCard({ achievement }: AchievementCardProps) {
  const getIcon = () => {
    switch (achievement.category) {
      case "Education":
        return <GraduationCap className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />;
      case "Certification":
        return <Award className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case "Extracurricular":
      default:
        return <Milestone className="w-5 h-5 text-purple-600 dark:text-purple-400" />;
    }
  };

  return (
    <div className="group w-full rounded-3xl border border-white/80 dark:border-white/10 bg-white/70 dark:bg-slate-900/60 backdrop-blur-xl p-6 sm:p-7 shadow-[0_10px_30px_-5px_rgba(15,23,42,0.03)] hover:shadow-[0_20px_40px_-10px_rgba(79,70,229,0.08)] hover:border-indigo-500/35 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="w-11 h-11 rounded-2xl bg-white dark:bg-slate-800 border border-white/90 dark:border-white/10 shadow-xs flex items-center justify-center transition-transform group-hover:scale-110">
            {getIcon()}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-slate-400 dark:text-slate-500">
              {achievement.date}
            </span>
            <Badge variant="glass" size="sm" className="font-semibold text-indigo-600 dark:text-indigo-400">
              {achievement.badge || achievement.category}
            </Badge>
          </div>
        </div>

        <div>
          <h3 className="text-base sm:text-lg font-bold text-[#0a0f1d] dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
            {achievement.title}
          </h3>
          <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 mt-0.5 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{achievement.issuer}</span>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {achievement.description}
        </p>
      </div>

      {achievement.credentialUrl && (
        <div className="pt-4 mt-4 border-t border-slate-200/60 dark:border-slate-800">
          <a
            href={achievement.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700"
          >
            <span>Verify Credential</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      )}
    </div>
  );
}
