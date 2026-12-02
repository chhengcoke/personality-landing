"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { profileData } from "@/data/profile";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 pointer-events-none transition-all duration-300 bg-gradient-to-b from-[#0e2219] to-transparent ${
        scrolled ? "pt-3 pb-7" : "pt-4 md:pt-5 pb-8"
      }`}
    >
      <div className="pointer-events-auto mx-auto max-w-[1220px] px-5 sm:px-8 flex items-center justify-between gap-4">
        {/* Brand mark */}
        <Link
          href="/"
          className={`flex items-center gap-2.5 px-3.5 py-1.5 rounded-full transition-all duration-300 ${
            scrolled
              ? "bg-[#0d2118]/90 backdrop-blur-xl border border-white/25 shadow-lg"
              : "bg-black/15 backdrop-blur-md border border-white/15"
          }`}
        >
          <span className="text-[21px] font-semibold tracking-[-0.04em] text-white">
            {profileData.brand.mark}
          </span>
          <span className="hidden sm:inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
        </Link>

        {/* Floating frosted pill navigation */}
        <nav
          aria-label="Primary navigation"
          className={`hidden md:flex items-center gap-1 rounded-full p-1 transition-all duration-300 border ${
            scrolled
              ? "bg-[#0d2118]/90 border-white/25 backdrop-blur-xl shadow-[0_12px_32px_rgba(0,0,0,0.32)]"
              : "bg-white/20 border-white/30 backdrop-blur-md shadow-[0_8px_24px_rgba(8,28,18,0.14)]"
          }`}
        >
          {profileData.nav.map((item) => {
            const active = isRouteActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-1.5 rounded-full text-[13.5px] font-medium transition-all duration-200 ${
                  active
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-white/90 hover:text-white hover:bg-white/10"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Contact pill + Mobile toggle */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/contact"
            className={`hidden sm:inline-flex items-center justify-center rounded-full text-[13.5px] font-medium px-5 py-2 shadow-[0_6px_20px_rgba(0,0,0,0.14)] transition-all duration-200 hover:-translate-y-0.5 ${
              isRouteActive("/contact")
                ? "bg-[#32d57c] text-[#082415] font-semibold"
                : "bg-white/90 hover:bg-white text-slate-900"
            }`}
          >
            Contact
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-full bg-white/20 border border-white/30 backdrop-blur-md text-white cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="pointer-events-auto md:hidden mx-4 mt-3 rounded-2xl bg-[#10261b]/95 backdrop-blur-2xl border border-white/20 p-3 shadow-2xl">
          <div className="flex flex-col gap-1">
            {profileData.nav.map((item) => {
              const active = isRouteActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    active
                      ? "bg-white text-slate-900"
                      : "text-white/85 hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              className="mt-1 w-full text-center px-4 py-2.5 rounded-xl bg-[#32d57c] text-emerald-950 font-semibold text-sm"
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
