import Image from "next/image";
import { ReactNode } from "react";

interface PageBackdropProps {
  children: ReactNode;
}

/**
 * Shared sunlit botanical header atmosphere for sub-pages so every route
 * shares the same serene glassmorphism world as the home hero.
 */
export function PageBackdrop({ children }: PageBackdropProps) {
  return (
    <div className="relative isolate min-h-screen pt-24 pb-12 overflow-hidden">
      {/* Upper sunlit garden atmospheric bleed */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] z-0 overflow-hidden">
        <Image
          src="/images/garden-bg.jpg"
          alt=""
          fill
          priority
          className="object-cover object-top opacity-45 scale-[1.03]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(14, 34, 25, 0.35) 0%, rgba(14, 34, 25, 0.72) 55%, #0e2219 100%)",
          }}
        />
      </div>

      <div className="relative z-10">{children}</div>
    </div>
  );
}
