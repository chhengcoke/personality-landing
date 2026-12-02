import Link from "next/link";
import { ArrowRight, Compass, Sun, Layers, Quote } from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { PersonalitySection } from "@/components/PersonalitySection";
import { MindsetRhythmSection } from "@/components/MindsetRhythmSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { NotesSection } from "@/components/NotesSection";
import { ContactFooter } from "@/components/ContactFooter";

const chapters = [
  {
    href: "/personality",
    eyebrow: "01 · About Me",
    title: "Personality & Traits",
    icon: Compass,
  },
  {
    href: "/mindset",
    eyebrow: "02 · Flow & Rules",
    title: "Mindset & Daily Rhythm",
    icon: Sun,
  },
  {
    href: "/craft",
    eyebrow: "03 · Explorations",
    title: "Craft & Curiosities",
    icon: Layers,
  },
  {
    href: "/notes",
    eyebrow: "04 · Perspectives",
    title: "Collaborator Notes",
    icon: Quote,
  },
];

export default function HomePage() {
  return (
    <div className="bg-[#0e2219] text-white">
      <HeroSection />

      {/* Compact chapter directory linking straight to dedicated pages */}
      <section id="chapters" className="pt-14 pb-6 px-4 sm:px-8">
        <div className="mx-auto max-w-[1220px]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {chapters.map((chapter) => {
              const Icon = chapter.icon;
              return (
                <Link
                  key={chapter.href}
                  href={chapter.href}
                  className="glass-card rounded-2xl px-5 py-4 flex items-center justify-between gap-3 group transition-all duration-300 hover:-translate-y-0.5 hover:border-white/35"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="h-9 w-9 shrink-0 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white/90 group-hover:bg-[#32d57c] group-hover:text-[#082415] group-hover:border-[#32d57c] transition-colors">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-[0.12em] text-emerald-300/90 font-medium">
                        {chapter.eyebrow}
                      </p>
                      <p className="text-[15px] font-medium text-white truncate">
                        {chapter.title}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-white/50 group-hover:text-emerald-300 group-hover:translate-x-0.5 transition-all" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Integrated collection of content from all pages */}
      <div className="space-y-8 sm:space-y-12 pb-8">
        <PersonalitySection standaloneHref="/personality" />
        <MindsetRhythmSection standaloneHref="/mindset" />
        <ProjectsSection standaloneHref="/craft" />
        <NotesSection standaloneHref="/notes" />
        <ContactFooter standaloneHref="/contact" />
      </div>
    </div>
  );
}
