"use client";

import { useState } from "react";
import Link from "next/link";
import { Sun, BookOpen, Music, Coffee, Trees, ArrowUpRight } from "lucide-react";
import { profileData } from "@/data/profile";

const shelfIcons = [BookOpen, Music, Sun, Trees];

interface MindsetRhythmSectionProps {
  standaloneHref?: string;
}

export function MindsetRhythmSection({ standaloneHref }: MindsetRhythmSectionProps) {
  const [activeIndex, setActiveIndex] = useState(1); // 10:00 Deep Creation by default
  const activePoint = profileData.dailyRhythm[activeIndex];

  return (
    <section id="rhythm" className="relative py-8 sm:py-12 px-4 sm:px-8">
      <div className="mx-auto max-w-[1220px] space-y-8">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 text-[12.5px] uppercase tracking-[0.14em] text-emerald-300/90 font-medium">
              <span className="h-1.5 w-1.5 bg-white" />
              <span>Mindset & Daily Rhythm</span>
            </div>
            <h2 className="mt-3 text-[32px] sm:text-[42px] font-normal tracking-[-0.03em] leading-[1.1] text-white">
              How my energy flows through a day
            </h2>
          </div>
          <div className="flex flex-col items-start md:items-end gap-3">
            {standaloneHref && (
              <Link
                href={standaloneHref}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/18 border border-white/20 px-3.5 py-1 text-[12px] font-medium text-white/90 transition-colors"
              >
                <span>Mindset Page</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-emerald-300" />
              </Link>
            )}
            <p className="text-[14.5px] text-white/70 max-w-[380px] leading-relaxed md:text-right">
              Good work follows natural light and unhurried focus. Click a block below to see how I structure clarity and calm.
            </p>
          </div>
        </div>

        {/* Interactive Daily Rhythm Card + Principles */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Interactive Daily Energy Chart */}
          <div className="lg:col-span-6 glass-card-amber rounded-[26px] p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[12px] uppercase tracking-[0.13em] text-white/75">
                  Daily Energy Curve
                </p>
                <h3 className="mt-1 text-[22px] font-medium text-white">
                  {activePoint.time} — {activePoint.phase}
                </h3>
              </div>
              <span className="rounded-full bg-white/20 border border-white/30 px-3.5 py-1 text-[12.5px] font-medium text-white">
                {activePoint.energy}% Flow
              </span>
            </div>

            {/* Interactive Bar Graph matching reference card style */}
            <div className="mt-8 grid grid-cols-5 gap-3 sm:gap-4 items-end h-[170px] pt-6">
              {profileData.dailyRhythm.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.time}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className="group flex flex-col items-center justify-end h-full gap-2.5 cursor-pointer focus:outline-none"
                  >
                    <div className="w-full flex-1 flex items-end">
                      <div
                        className={`w-full rounded-t-xl rounded-b-sm border transition-all duration-300 ${
                          isSelected
                            ? "bg-white/30 border-white shadow-[0_0_24px_rgba(255,255,255,0.22)]"
                            : "bg-white/10 border-white/30 group-hover:bg-white/20"
                        }`}
                        style={{ height: `${item.energy}%` }}
                      />
                    </div>
                    <span
                      className={`text-[12px] font-medium transition-colors ${
                        isSelected ? "text-white" : "text-white/65 group-hover:text-white"
                      }`}
                    >
                      {item.time}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Phase Details */}
            <div className="mt-6 rounded-2xl bg-[#0e2219]/45 border border-white/20 p-4 sm:p-5">
              <div className="flex items-center gap-2 text-[12px] uppercase tracking-[0.12em] text-amber-200">
                <Coffee className="h-3.5 w-3.5" />
                <span>{activePoint.focusType}</span>
              </div>
              <p className="mt-1.5 text-[14.5px] text-white/90 leading-relaxed">
                {activePoint.ritual}
              </p>
            </div>
          </div>

          {/* Right: 4 Guiding Principles */}
          <div className="lg:col-span-6 glass-card rounded-[26px] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-[12px] uppercase tracking-[0.13em] text-emerald-300">
                Personal Compass
              </p>
              <h3 className="mt-1 text-[22px] font-medium text-white">
                Four quiet rules I live by
              </h3>
            </div>

            <div className="mt-6 divide-y divide-white/12">
              {profileData.principles.map((rule) => (
                <div
                  key={rule.number}
                  className="py-4 first:pt-2 last:pb-0 flex items-start gap-4"
                >
                  <span className="text-[13px] font-mono text-emerald-300/90 pt-0.5">
                    {rule.number}
                  </span>
                  <div>
                    <h4 className="text-[16px] font-medium text-white">
                      {rule.title}
                    </h4>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-white/75">
                      {rule.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Personal Shelf strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {profileData.personalShelf.map((shelf, idx) => {
            const Icon = shelfIcons[idx % shelfIcons.length];
            return (
              <div
                key={shelf.category}
                className="glass-card rounded-2xl p-5 flex items-start gap-3.5 transition-transform duration-300 hover:-translate-y-0.5"
              >
                <div className="h-9 w-9 rounded-xl bg-white/12 border border-white/20 flex items-center justify-center text-emerald-300 shrink-0">
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11.5px] uppercase tracking-[0.12em] text-white/55">
                    {shelf.category}
                  </p>
                  <p className="mt-1 text-[14px] font-medium text-white/95 leading-snug">
                    {shelf.item}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
