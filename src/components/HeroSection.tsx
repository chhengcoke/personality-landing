"use client";

import Image from "next/image";
import Link from "next/link";
import { profileData } from "@/data/profile";
import { LeftBotanicalBranch, RightBotanicalBranch } from "./BotanicalLeaves";

export function HeroSection() {
  const { hero } = profileData;

  const scrollToChapters = () => {
    const el = document.getElementById("chapters");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="hero"
      className="relative isolate min-h-screen w-full flex items-center justify-center pt-16 sm:pt-20 pb-8 sm:pb-10 px-4 sm:px-8 overflow-hidden"
    >
      {/* Sunlit botanical garden backdrop */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/garden-bg.jpg"
          alt="Sunlit classical botanical garden backdrop"
          fill
          priority
          className="object-cover object-center scale-[1.02]"
        />
      </div>

      {/* Atmospheric sunlit beams & smooth bottom transition into dark forest */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 75% 55% at 52% 10%, rgba(186, 230, 253, 0.16) 0%, transparent 65%), linear-gradient(180deg, rgba(12, 38, 42, 0.08) 0%, rgba(14, 34, 25, 0.12) 74%, #0e2219 100%)",
        }}
      />

      {/* Main frosted-glass hero window */}
      <div className="relative z-10 w-full max-w-[1220px]">
        {/* Left & Right overlapping botanical sprigs */}
        <div className="hidden sm:block absolute -left-16 lg:-left-24 top-[38%] z-20 pointer-events-none">
          <LeftBotanicalBranch />
        </div>
        <div className="hidden sm:block absolute -right-8 lg:-right-14 top-14 z-20 pointer-events-none">
          <RightBotanicalBranch />
        </div>

        <div className="glass-frame relative rounded-[28px] overflow-hidden px-6 sm:px-11 lg:px-14 pt-12 sm:pt-14 pb-6 sm:pb-8">
          {/* Subtle architectural interior hairline frame */}
          <div className="pointer-events-none absolute inset-x-8 sm:inset-x-12 top-6 bottom-6 border-l border-white/15 hidden lg:block" />
          <div className="pointer-events-none absolute inset-x-8 sm:inset-x-12 top-6 border-t border-white/15 hidden lg:block" />

          {/* Upper hero content */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end pt-4 sm:pt-6 pb-8 sm:pb-10">
            {/* Staggered editorial headline + CTAs */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/25 px-3.5 py-1 text-[12px] tracking-wide text-white/95 mb-5 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#32d57c]" />
                <span>{profileData.brand.fullName} — {profileData.brand.role}</span>
              </div>

              <h1 className="text-[42px] sm:text-[58px] lg:text-[70px] font-normal tracking-[-0.035em] leading-[1.03] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.2)]">
                <span className="block">{hero.headlineLines[0]}</span>
                <span className="block sm:pl-[12%]">{hero.headlineLines[1]}</span>
                <span className="block sm:pl-[4%]">{hero.headlineLines[2]}</span>
              </h1>

              {/* Dual pill CTAs matching reference */}
              <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3.5 sm:pl-[8%] relative z-30">
                <Link
                  href="/contact"
                  className="rounded-full bg-[#32d57c] hover:bg-[#47e28d] text-[#082415] font-semibold text-[14.5px] px-7 py-2.5 shadow-[0_10px_28px_rgba(50,213,124,0.38)] transition-all duration-200 hover:-translate-y-0.5"
                >
                  {hero.primaryCta}
                </Link>
                <Link
                  href="/personality"
                  className="rounded-full bg-white/14 hover:bg-white/24 border border-white/32 backdrop-blur-md text-white font-medium text-[14.5px] px-7 py-2.5 transition-all duration-200 hover:-translate-y-0.5"
                >
                  {hero.secondaryCta}
                </Link>
              </div>
            </div>

            {/* Right intro paragraph with architectural vertical hairline */}
            <div className="lg:col-span-5 lg:pl-8 relative">
              <div className="hidden lg:block absolute left-0 top-1 bottom-0 w-px bg-white/25" />
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 bg-white lg:-ml-[35px]"
                />
                <p className="text-[15.5px] sm:text-[16.5px] leading-[1.58] text-white/95 font-normal max-w-[390px] drop-shadow-[0_2px_10px_rgba(0,0,0,0.18)]">
                  {hero.intro}
                </p>
              </div>
            </div>
          </div>

          {/* Horizontal architectural divider */}
          <div className="relative z-10 border-t border-white/20 pt-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              {/* Lower-left motto & scroll cue */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-6 lg:min-h-[175px]">
                <div className="flex items-start gap-2.5 max-w-[280px] pl-1">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-white"
                  />
                  <p className="text-[13.5px] leading-[1.55] text-white/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]">
                    {hero.bottomMotto}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={scrollToChapters}
                  className="inline-flex items-center gap-2.5 text-[13px] text-white/85 hover:text-white transition-colors w-fit cursor-pointer group"
                >
                  <span className="inline-flex h-6 w-4 items-start justify-center rounded-full border border-white/60 p-1">
                    <span className="h-1.5 w-0.5 rounded-full bg-white group-hover:translate-y-1 transition-transform" />
                  </span>
                  <span>Scroll down</span>
                </button>
              </div>

              {/* Lower-right two glass feature/personality cards */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                {/* Left Card: Curious Growth (bar & wave line-art) */}
                <div className="glass-card-amber rounded-[20px] p-5 flex flex-col justify-between min-h-[185px] transition-transform duration-300 hover:-translate-y-1">
                  <div>
                    <h2 className="text-[17.5px] font-medium text-white tracking-tight">
                      {hero.highlightCards[0].title}
                    </h2>
                    <p className="mt-1 text-[13px] leading-[1.45] text-white/85 max-w-[210px]">
                      {hero.highlightCards[0].subtitle}
                    </p>
                  </div>

                  {/* Minimalist Bar + Wave SVG inspired by reference */}
                  <div className="mt-4 pt-1">
                    <svg
                      viewBox="0 0 220 76"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-full h-auto"
                      aria-hidden="true"
                    >
                      {/* Bars */}
                      <rect
                        x="6"
                        y="26"
                        width="28"
                        height="48"
                        rx="3"
                        fill="rgba(255,255,255,0.08)"
                        stroke="rgba(255,255,255,0.34)"
                        strokeWidth="1"
                      />
                      <rect
                        x="48"
                        y="32"
                        width="28"
                        height="42"
                        rx="3"
                        fill="rgba(255,255,255,0.08)"
                        stroke="rgba(255,255,255,0.34)"
                        strokeWidth="1"
                      />
                      <rect
                        x="90"
                        y="38"
                        width="28"
                        height="36"
                        rx="3"
                        fill="rgba(255,255,255,0.08)"
                        stroke="rgba(255,255,255,0.34)"
                        strokeWidth="1"
                      />
                      <rect
                        x="132"
                        y="18"
                        width="28"
                        height="56"
                        rx="3"
                        fill="rgba(255,255,255,0.1)"
                        stroke="rgba(255,255,255,0.38)"
                        strokeWidth="1"
                      />
                      <rect
                        x="174"
                        y="8"
                        width="28"
                        height="66"
                        rx="3"
                        fill="rgba(255,255,255,0.12)"
                        stroke="rgba(255,255,255,0.44)"
                        strokeWidth="1"
                      />
                      {/* Smooth wave trajectory */}
                      <path
                        d="M 4 46 C 36 44, 48 56, 76 54 C 102 52, 128 38, 152 24 C 172 13, 190 12, 208 16"
                        stroke="#ffffff"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeOpacity="0.9"
                      />
                    </svg>
                  </div>
                </div>

                {/* Right Card: Grounded Trust (line-art emblem) */}
                <div className="glass-card-forest rounded-[20px] p-5 flex flex-col justify-between min-h-[185px] transition-transform duration-300 hover:-translate-y-1">
                  <div>
                    <h2 className="text-[17.5px] font-medium text-white tracking-tight">
                      {hero.highlightCards[1].title}
                    </h2>
                    <p className="mt-1 text-[13px] leading-[1.45] text-white/85 max-w-[210px]">
                      {hero.highlightCards[1].subtitle}
                    </p>
                  </div>

                  {/* Minimalist Lock / Trust Line-Art SVG */}
                  <div className="mt-3 flex justify-center items-end">
                    <svg
                      viewBox="0 0 120 96"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-[94px] h-auto"
                      aria-hidden="true"
                    >
                      <path
                        d="M 38 42 V 28 C 38 15.85 47.85 6 60 6 C 72.15 6 82 15.85 82 28 V 42"
                        stroke="rgba(255,255,255,0.36)"
                        strokeWidth="1.5"
                      />
                      <rect
                        x="22"
                        y="42"
                        width="76"
                        height="52"
                        rx="12"
                        fill="rgba(255,255,255,0.06)"
                        stroke="rgba(255,255,255,0.36)"
                        strokeWidth="1.5"
                      />
                      <circle
                        cx="60"
                        cy="64"
                        r="6.5"
                        stroke="rgba(255,255,255,0.46)"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M 56.5 69.5 L 54.5 81 H 65.5 L 63.5 69.5"
                        stroke="rgba(255,255,255,0.46)"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
