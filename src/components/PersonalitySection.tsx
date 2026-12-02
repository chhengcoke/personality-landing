"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Compass, Sparkles, Heart, Feather, ArrowUpRight } from "lucide-react";
import { profileData } from "@/data/profile";

const dimensionIcons = {
  curiosity: Compass,
  clarity: Sparkles,
  empathy: Heart,
  playfulness: Feather,
} as const;

interface PersonalitySectionProps {
  standaloneHref?: string;
}

export function PersonalitySection({ standaloneHref }: PersonalitySectionProps) {
  const [selectedId, setSelectedId] = useState<string>(
    profileData.personalityDimensions[0].id
  );

  const activeDimension =
    profileData.personalityDimensions.find((d) => d.id === selectedId) ??
    profileData.personalityDimensions[0];

  const ActiveIcon =
    dimensionIcons[activeDimension.id as keyof typeof dimensionIcons] ?? Compass;

  return (
    <section
      id="personality"
      className="relative py-8 sm:py-12 px-4 sm:px-8 overflow-hidden"
    >
      {/* Subtle sunlit bokeh glows behind section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 -left-32 h-[420px] w-[420px] rounded-full bg-emerald-400/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 -right-24 h-[380px] w-[380px] rounded-full bg-amber-300/10 blur-[120px]"
      />

      <div className="mx-auto max-w-[1220px] space-y-10">
        {/* Top split: Editorial portrait + About Me & Snapshot */}
        <div className="glass-frame rounded-[28px] p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Editorial photo framed in glass */}
            <div className="lg:col-span-5">
              <div className="relative rounded-[22px] overflow-hidden border border-white/25 aspect-[4/5] shadow-2xl group">
                <Image
                  src="/images/personality-studio.jpg"
                  alt="Sunlit morning desk with eucalyptus and sketchbook"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b1f16]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 glass-card rounded-2xl p-3.5">
                  <div className="flex items-center gap-2 text-[11.5px] uppercase tracking-[0.12em] text-emerald-300 font-medium">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#32d57c] animate-pulse" />
                    <span>Right now</span>
                  </div>
                  <p className="mt-1 text-[13px] text-white/90 leading-snug">
                    {profileData.brand.statusNote}
                  </p>
                </div>
              </div>
            </div>

            {/* Bio & Personality Snapshot */}
            <div className="lg:col-span-7 space-y-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-[12.5px] uppercase tracking-[0.14em] text-emerald-300/90 font-medium">
                  <span className="h-1.5 w-1.5 bg-white" />
                  <span>{profileData.about.eyebrow}</span>
                </div>
                {standaloneHref && (
                  <Link
                    href={standaloneHref}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/18 border border-white/20 px-3.5 py-1 text-[12px] font-medium text-white/90 transition-colors"
                  >
                    <span>Personality Page</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-emerald-300" />
                  </Link>
                )}
              </div>
                <h2 className="mt-3 text-[32px] sm:text-[42px] font-normal tracking-[-0.03em] leading-[1.12] text-white">
                  {profileData.about.heading}
                </h2>

              <div className="space-y-4 text-[15.5px] sm:text-[16.5px] leading-[1.7] text-white/80">
                {profileData.about.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {/* 2x2 Snapshot Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {profileData.about.snapshot.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl bg-white/[0.06] border border-white/15 px-4 py-3.5"
                  >
                    <p className="text-[11.5px] uppercase tracking-[0.12em] text-white/55">
                      {item.label}
                    </p>
                    <p className="mt-1 text-[14.5px] font-medium text-white">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Personality Explorer + Spectrum Axes */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Interactive 4 Personality Dimensions */}
          <div className="lg:col-span-7 glass-card rounded-[26px] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/15">
                <div>
                  <p className="text-[12px] uppercase tracking-[0.14em] text-emerald-300">
                    Core Dimensions
                  </p>
                  <h3 className="mt-1 text-[24px] font-normal tracking-tight text-white">
                    What shapes how I show up
                  </h3>
                </div>
                <span className="text-[12.5px] text-white/60">
                  Select a trait to explore
                </span>
              </div>

              {/* Pill selector */}
              <div className="mt-6 flex flex-wrap gap-2">
                {profileData.personalityDimensions.map((dim) => {
                  const active = dim.id === activeDimension.id;
                  return (
                    <button
                      key={dim.id}
                      type="button"
                      onClick={() => setSelectedId(dim.id)}
                      className={`rounded-full px-4 py-2 text-[13.5px] font-medium transition-all duration-200 cursor-pointer ${
                        active
                          ? "bg-[#32d57c] text-[#082415] shadow-[0_6px_20px_rgba(50,213,124,0.3)]"
                          : "bg-white/10 text-white/85 hover:bg-white/18 border border-white/15"
                      }`}
                    >
                      {dim.label}
                    </button>
                  );
                })}
              </div>

              {/* Active dimension detail panel */}
              <div className="mt-7 rounded-2xl bg-white/[0.06] border border-white/18 p-5 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="h-11 w-11 rounded-2xl bg-emerald-400/20 border border-emerald-300/35 flex items-center justify-center text-emerald-300">
                      <ActiveIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-[20px] font-medium text-white">
                        {activeDimension.label}
                      </h4>
                      <p className="text-[13.5px] text-emerald-300/90 italic font-serif tracking-wide">
                        &ldquo;{activeDimension.tagline}&rdquo;
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-[26px] font-light text-white">
                      {activeDimension.score}%
                    </span>
                    <p className="text-[11px] uppercase tracking-wider text-white/55">
                      Resonance
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-[15px] leading-[1.65] text-white/85">
                  {activeDimension.description}
                </p>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-5 border-t border-white/12">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-white/55">
                      In Everyday Life
                    </p>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-white/85">
                      {activeDimension.inPractice}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-white/55">
                      Quiet Strength
                    </p>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-emerald-200">
                      {activeDimension.quietStrength}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Balanced Personality Spectrum */}
          <div className="lg:col-span-5 glass-card rounded-[26px] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-[12px] uppercase tracking-[0.14em] text-amber-300/90">
                Natural Balance
              </p>
              <h3 className="mt-1 text-[24px] font-normal tracking-tight text-white">
                Personality Spectrum
              </h3>
              <p className="mt-2 text-[14px] text-white/70 leading-relaxed">
                Where my energy naturally settles between complementary qualities.
              </p>

              <div className="mt-7 space-y-6">
                {profileData.traitAxes.map((axis) => (
                  <div key={axis.left} className="space-y-2">
                    <div className="flex items-center justify-between text-[13px]">
                      <span className="text-white/60">{axis.left}</span>
                      <span className="font-medium text-white">{axis.right}</span>
                    </div>

                    <div className="relative h-2 rounded-full bg-white/12 overflow-hidden">
                      <div
                        className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-sky-300/70 via-[#32d57c] to-amber-300/90"
                        style={{ width: `${axis.value}%` }}
                      />
                    </div>

                    <p className="text-[12.5px] text-white/65 leading-snug">
                      {axis.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
