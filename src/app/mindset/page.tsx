import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageBackdrop } from "@/components/PageBackdrop";
import { MindsetRhythmSection } from "@/components/MindsetRhythmSection";

export const metadata: Metadata = {
  title: "Mindset & Daily Rhythm — Solaris",
  description:
    "How my creative energy flows across the day, guiding principles, and personal shelf.",
};

export default function MindsetPage() {
  return (
    <PageBackdrop>
      <MindsetRhythmSection />

      <div className="mx-auto max-w-[1220px] px-4 sm:px-8 pb-8 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/personality"
          className="text-[14px] text-white/70 hover:text-white transition-colors"
        >
          ← Personality
        </Link>
        <Link
          href="/craft"
          className="inline-flex items-center gap-2 rounded-full bg-[#32d57c] hover:bg-[#47e28d] text-[#082415] font-semibold text-[14px] px-6 py-2.5 shadow-[0_10px_28px_rgba(50,213,124,0.3)] transition-all hover:-translate-y-0.5"
        >
          <span>Next: Craft & Curiosities</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </PageBackdrop>
  );
}
