"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Layers } from "lucide-react";
import { profileData, ProjectItem } from "@/data/profile";

interface ProjectsSectionProps {
  standaloneHref?: string;
}

export function ProjectsSection({ standaloneHref }: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const accentGradient = (accent: ProjectItem["accent"]) => {
    if (accent === "amber") {
      return "from-amber-400/20 via-white/[0.06] to-transparent";
    }
    if (accent === "sky") {
      return "from-sky-400/20 via-white/[0.06] to-transparent";
    }
    return "from-emerald-400/20 via-white/[0.06] to-transparent";
  };

  return (
    <section id="craft" className="relative py-8 sm:py-12 px-4 sm:px-8">
      <div className="mx-auto max-w-[1220px]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2.5 text-[12.5px] uppercase tracking-[0.14em] text-emerald-300/90 font-medium">
              <span className="h-1.5 w-1.5 bg-white" />
              <span>Craft & Curiosities</span>
            </div>
            <h2 className="mt-3 text-[32px] sm:text-[42px] font-normal tracking-[-0.03em] leading-[1.1] text-white">
              Things shaped with care
            </h2>
          </div>
          <div className="flex flex-col items-start md:items-end gap-3">
            {standaloneHref && (
              <Link
                href={standaloneHref}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/18 border border-white/20 px-3.5 py-1 text-[12px] font-medium text-white/90 transition-colors"
              >
                <span>Craft Page</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-emerald-300" />
              </Link>
            )}
            <p className="text-[14.5px] text-white/70 max-w-[380px] leading-relaxed md:text-right">
              Example personal explorations showing how curiosity, calm systems, and visual warmth translate into real creations.
            </p>
          </div>
        </div>

        {/* 3-card glass showcase */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {profileData.projects.map((project) => {
            const isOpen = selectedProject?.id === project.id;
            return (
              <div
                key={project.id}
                className={`glass-card rounded-[24px] p-6 sm:p-7 flex flex-col justify-between bg-gradient-to-br ${accentGradient(
                  project.accent
                )} transition-all duration-300 hover:-translate-y-1`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 border border-white/20 px-3 py-1 text-[11.5px] font-medium text-white/90">
                      <Layers className="h-3 w-3 text-emerald-300" />
                      {project.category}
                    </span>
                    <span className="text-[12.5px] text-white/55">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="mt-6 text-[23px] font-medium tracking-tight text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.6] text-white/80">
                    {project.summary}
                  </p>

                  {isOpen && (
                    <div className="mt-4 rounded-xl bg-white/[0.08] border border-white/15 p-3.5 text-[13px] text-emerald-100/90 leading-relaxed">
                      <span className="block text-[11px] uppercase tracking-wider text-emerald-300 mb-1">
                        Why I built it
                      </span>
                      {project.reflection}
                    </div>
                  )}
                </div>

                <div className="mt-7 pt-5 border-t border-white/14 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11.5px] text-white/75"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setSelectedProject(isOpen ? null : project)
                    }
                    className="inline-flex items-center gap-1 text-[12.5px] font-medium text-emerald-300 hover:text-emerald-200 shrink-0 cursor-pointer"
                  >
                    <span>{isOpen ? "Less" : "Story"}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
