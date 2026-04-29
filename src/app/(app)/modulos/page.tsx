"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FaGitAlt, FaGithub } from "react-icons/fa";
import { ALL_MODULES } from "@/data/modules";
import { useProgress } from "@/hooks/useProgress";
import { useAuth } from "@/hooks/useAuth";
import type { ModuleCategory, DojoType } from "@/types";

const dojoIcon: Record<DojoType, React.ComponentType<{ className?: string }>> = {
  git: FaGitAlt,
  github: FaGithub,
};

const dojoAccentText: Record<DojoType, string> = {
  git: "text-neon-orange",
  github: "text-neon-purple",
};

const gitCategories = [
  {
    key: "git-fundamentals" as const,
    label: "Fundamentos",
    color: "text-neon-orange",
    badge: "bg-neon-orange/10 text-neon-orange",
    accent: "border-neon-orange/40",
    hoverBorder: "hover:border-neon-orange/40",
    hoverBg: "hover:bg-neon-orange/[0.04]",
    hoverTitle: "group-hover:text-neon-orange",
  },
  {
    key: "git-intermediate" as const,
    label: "Intermedio",
    color: "text-neon-yellow",
    badge: "bg-neon-yellow/10 text-neon-yellow",
    accent: "border-neon-yellow/40",
    hoverBorder: "hover:border-neon-yellow/40",
    hoverBg: "hover:bg-neon-yellow/[0.04]",
    hoverTitle: "group-hover:text-neon-yellow",
  },
  {
    key: "git-advanced" as const,
    label: "Avanzado",
    color: "text-neon-red",
    badge: "bg-neon-red/10 text-neon-red",
    accent: "border-neon-red/40",
    hoverBorder: "hover:border-neon-red/40",
    hoverBg: "hover:bg-neon-red/[0.04]",
    hoverTitle: "group-hover:text-neon-red",
  },
];

const githubCategories = [
  {
    key: "github-fundamentals" as const,
    label: "GitHub Fundamentos",
    color: "text-neon-purple",
    badge: "bg-neon-purple/10 text-neon-purple",
    accent: "border-neon-purple/40",
    hoverBorder: "hover:border-neon-purple/40",
    hoverBg: "hover:bg-neon-purple/[0.04]",
    hoverTitle: "group-hover:text-neon-purple",
  },
  {
    key: "github-collaboration" as const,
    label: "Colaboracion",
    color: "text-neon-pink",
    badge: "bg-neon-pink/10 text-neon-pink",
    accent: "border-neon-pink/40",
    hoverBorder: "hover:border-neon-pink/40",
    hoverBg: "hover:bg-neon-pink/[0.04]",
    hoverTitle: "group-hover:text-neon-pink",
  },
  {
    key: "github-actions" as const,
    label: "GitHub Actions (CI/CD)",
    color: "text-neon-blue",
    badge: "bg-neon-blue/10 text-neon-blue",
    accent: "border-neon-blue/40",
    hoverBorder: "hover:border-neon-blue/40",
    hoverBg: "hover:bg-neon-blue/[0.04]",
    hoverTitle: "group-hover:text-neon-blue",
  },
];

const dojoTabs: { key: DojoType; label: string }[] = [
  { key: "git", label: "Git" },
  { key: "github", label: "GitHub" },
];

export default function ModulosPage() {
  const { getModuleProgress } = useProgress();
  const { user } = useAuth();
  const isTeacher = user?.role === "teacher";
  const [enabledSlugs, setEnabledSlugs] = useState<string[] | null>(null);
  const [activeDojo, setActiveDojo] = useState<DojoType>("git");

  useEffect(() => {
    fetch("/api/modules/enabled")
      .then((res) => res.json())
      .then((data) => setEnabledSlugs(data.enabledSlugs))
      .catch(() => setEnabledSlugs(ALL_MODULES.map((m) => m.slug)));
  }, []);

  const categories: { key: ModuleCategory; [k: string]: any }[] =
    activeDojo === "git" ? gitCategories : githubCategories;
  const dojoModules = ALL_MODULES.filter((m) => m.dojo === activeDojo);
  const DojoIcon = dojoIcon[activeDojo];
  const accentText = dojoAccentText[activeDojo];

  return (
    <div className="max-w-6xl mx-auto space-y-10">
      {/* Tabs */}
      <div className="flex gap-2">
        {dojoTabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setActiveDojo(t.key)}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
              activeDojo === t.key
                ? `${dojoAccentText[t.key]} ${t.key === "git" ? "bg-neon-orange/10" : "bg-neon-purple/10"}`
                : "text-editor-muted hover:text-editor-text hover:bg-editor-hover"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <DojoIcon className={`w-8 h-8 shrink-0 ${accentText}`} />
        <div>
          <h1 className="text-2xl font-bold text-editor-text">
            {activeDojo === "git" ? "Git" : "GitHub"}
          </h1>
          <p className="text-editor-muted text-sm">
            {activeDojo === "git"
              ? "Domina el control de versiones desde el primer commit hasta workflows avanzados"
              : "Aprende GitHub: forks, pull requests, issues y CI/CD con Actions"}
          </p>
        </div>
      </div>

      {categories.map((cat) => {
        const catModules = dojoModules.filter((m) => m.category === cat.key);
        if (catModules.length === 0) return null;
        return (
          <div key={cat.key}>
            <div className={`flex items-center gap-3 mb-5 pl-3 border-l-2 ${cat.accent}`}>
              <h2 className={`text-sm font-semibold uppercase tracking-wider ${cat.color}`}>
                {cat.label}
              </h2>
              <span className={`text-xs px-2 py-0.5 rounded font-medium ${cat.badge}`}>
                {catModules.length}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {catModules.map((mod) => {
                const modProgress = getModuleProgress(mod.slug, mod.exercises.length);
                const isEnabled = enabledSlugs === null || enabledSlugs.includes(mod.slug);

                if (!isEnabled && !isTeacher) {
                  return (
                    <div
                      key={mod.slug}
                      className="bg-editor-surface border border-editor-border rounded-xl p-6 opacity-50 cursor-not-allowed select-none relative"
                    >
                      <h3 className="font-medium text-editor-muted mb-1.5">{mod.title}</h3>
                      <p className="text-xs text-editor-muted/60 mb-3 line-clamp-2">{mod.description}</p>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-neon-orange bg-neon-orange/10 px-2.5 py-1 rounded-full">
                        Proximamente
                      </span>
                    </div>
                  );
                }

                return (
                  <Link
                    key={mod.slug}
                    href={`/modulos/${mod.slug}`}
                    className={`bg-editor-surface border border-editor-border rounded-xl p-6 transition-all group ${cat.hoverBorder} ${cat.hoverBg}`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className={`w-9 h-9 rounded-lg ${cat.badge} flex items-center justify-center`}>
                        <DojoIcon className="w-4 h-4" />
                      </div>
                      <div className="flex items-center gap-2">
                        {isTeacher && !isEnabled && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-neon-orange/10 text-neon-orange font-medium">
                            No publicado
                          </span>
                        )}
                        <span className="text-[10px] text-editor-muted font-mono">
                          #{mod.order.toString().padStart(2, "0")}
                        </span>
                      </div>
                    </div>

                    <h3 className={`font-semibold text-editor-text transition-colors mb-1.5 ${cat.hoverTitle}`}>
                      {mod.title}
                    </h3>

                    <p className="text-sm text-editor-muted mb-4 line-clamp-2">{mod.description}</p>

                    <div className="flex items-center justify-between text-xs text-editor-muted mb-2">
                      <span>
                        {mod.lessons.length} lec. &middot; {mod.exercises.length} ej.
                      </span>
                      <span className={modProgress.percentage > 0 ? "text-editor-text font-medium" : ""}>
                        {modProgress.percentage}%
                      </span>
                    </div>

                    <div className="w-full h-1 bg-editor-bg rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          modProgress.percentage === 100
                            ? "bg-neon-green"
                            : modProgress.percentage > 0
                            ? cat.color.replace("text-", "bg-")
                            : "bg-transparent"
                        }`}
                        style={{ width: `${modProgress.percentage}%` }}
                      />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
