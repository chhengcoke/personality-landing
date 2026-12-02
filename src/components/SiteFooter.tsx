import Link from "next/link";
import { profileData } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/12 bg-[#0b1c14]/70 py-8 px-4 sm:px-8">
      <div className="mx-auto max-w-[1220px] flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-white/60">
        <div className="flex items-center gap-2.5">
          <Link
            href="/"
            className="font-semibold text-white/95 tracking-tight hover:text-emerald-300 transition-colors"
          >
            {profileData.brand.mark}
          </Link>
          <span>·</span>
          <span>{profileData.brand.fullName} · Built with Next.js</span>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-5"
        >
          {profileData.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-white transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <Link href="/contact" className="text-emerald-300 hover:text-emerald-200 transition-colors">
            Contact
          </Link>
        </nav>
      </div>
    </footer>
  );
}
