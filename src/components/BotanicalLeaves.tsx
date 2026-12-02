"use client";

export function LeftBotanicalBranch() {
  return (
    <svg
      viewBox="0 0 380 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="pointer-events-none select-none w-[160px] sm:w-[210px] lg:w-[245px] h-auto animate-sway-left drop-shadow-[0_18px_28px_rgba(6,20,10,0.45)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="leafDarkL" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6c945c" />
          <stop offset="45%" stopColor="#355737" />
          <stop offset="100%" stopColor="#192e1d" />
        </linearGradient>
        <linearGradient id="leafLitL" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a7c485" />
          <stop offset="50%" stopColor="#4f7848" />
          <stop offset="100%" stopColor="#233f27" />
        </linearGradient>
        <linearGradient id="stemL" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#273a22" />
          <stop offset="100%" stopColor="#5d7849" />
        </linearGradient>
      </defs>

      {/* Main arching stem */}
      <path
        d="M -10 385 C 62 320, 128 240, 206 168 C 260 118, 304 92, 355 72"
        stroke="url(#stemL)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Secondary upper twig */}
      <path
        d="M 105 268 C 102 225, 114 176, 134 134"
        stroke="url(#stemL)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Lower trailing twig */}
      <path
        d="M 48 334 C 95 338, 138 320, 178 292"
        stroke="url(#stemL)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Leaves along lower left */}
      <g transform="translate(18 338) rotate(-28)">
        <path
          d="M 0 0 C 18 -26, 62 -26, 86 0 C 62 24, 18 24, 0 0 Z"
          fill="url(#leafDarkL)"
        />
        <path d="M 4 0 Q 42 -2 80 0" stroke="#93b37a" strokeOpacity="0.45" strokeWidth="1" />
      </g>

      <g transform="translate(36 376) rotate(-8)">
        <path
          d="M 0 0 C 16 -22, 54 -22, 74 0 C 54 20, 16 20, 0 0 Z"
          fill="url(#leafLitL)"
        />
        <path d="M 4 0 Q 38 -1 70 0" stroke="#c8dcad" strokeOpacity="0.45" strokeWidth="1" />
      </g>

      {/* Mid branch leaves */}
      <g transform="translate(88 262) rotate(-65)">
        <path
          d="M 0 0 C 20 -26, 64 -26, 90 0 C 64 25, 20 25, 0 0 Z"
          fill="url(#leafLitL)"
        />
        <path d="M 4 0 Q 45 -2 84 0" stroke="#c9deaf" strokeOpacity="0.5" strokeWidth="1" />
      </g>

      <g transform="translate(110 278) rotate(12)">
        <path
          d="M 0 0 C 18 -24, 62 -24, 86 0 C 62 23, 18 23, 0 0 Z"
          fill="url(#leafDarkL)"
        />
        <path d="M 4 0 Q 42 1 80 0" stroke="#8fb075" strokeOpacity="0.4" strokeWidth="1" />
      </g>

      {/* Upper twig leaves */}
      <g transform="translate(112 204) rotate(-82)">
        <path
          d="M 0 0 C 16 -22, 56 -22, 78 0 C 56 20, 16 20, 0 0 Z"
          fill="url(#leafDarkL)"
        />
        <path d="M 4 0 Q 38 -1 74 0" stroke="#96b87c" strokeOpacity="0.4" strokeWidth="1" />
      </g>

      <g transform="translate(128 148) rotate(-38)">
        <path
          d="M 0 0 C 16 -21, 52 -21, 74 0 C 52 20, 16 20, 0 0 Z"
          fill="url(#leafLitL)"
        />
        <path d="M 4 0 Q 38 -1 70 0" stroke="#cce0b2" strokeOpacity="0.45" strokeWidth="1" />
      </g>

      {/* Trailing lower right leaves */}
      <g transform="translate(132 318) rotate(-18)">
        <path
          d="M 0 0 C 18 -22, 56 -22, 78 0 C 56 21, 18 21, 0 0 Z"
          fill="url(#leafLitL)"
        />
      </g>

      <g transform="translate(174 294) rotate(22)">
        <path
          d="M 0 0 C 14 -18, 48 -18, 66 0 C 48 18, 14 18, 0 0 Z"
          fill="url(#leafDarkL)"
        />
      </g>

      {/* Hero tip leaves grazing toward headline */}
      <g transform="translate(194 180) rotate(-68)">
        <path
          d="M 0 0 C 17 -22, 56 -22, 78 0 C 56 21, 17 21, 0 0 Z"
          fill="url(#leafLitL)"
        />
        <path d="M 4 0 Q 39 -1 72 0" stroke="#d4e6bc" strokeOpacity="0.5" strokeWidth="1" />
      </g>

      <g transform="translate(216 172) rotate(14)">
        <path
          d="M 0 0 C 16 -20, 52 -20, 72 0 C 52 20, 16 20, 0 0 Z"
          fill="url(#leafDarkL)"
        />
        <path d="M 4 0 Q 36 0 68 0" stroke="#93b37a" strokeOpacity="0.4" strokeWidth="1" />
      </g>

      <g transform="translate(274 114) rotate(-52)">
        <path
          d="M 0 0 C 14 -18, 46 -18, 64 0 C 46 17, 14 17, 0 0 Z"
          fill="url(#leafLitL)"
        />
      </g>

      <g transform="translate(298 98) rotate(16)">
        <path
          d="M 0 0 C 13 -16, 44 -16, 60 0 C 44 16, 13 16, 0 0 Z"
          fill="url(#leafDarkL)"
        />
      </g>

      <g transform="translate(344 74) rotate(-18)">
        <path
          d="M 0 0 C 11 -13, 36 -13, 48 0 C 36 13, 11 13, 0 0 Z"
          fill="url(#leafLitL)"
        />
      </g>
    </svg>
  );
}

export function RightBotanicalBranch() {
  return (
    <svg
      viewBox="0 0 320 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="pointer-events-none select-none w-[170px] sm:w-[230px] lg:w-[280px] h-auto animate-sway-right drop-shadow-[0_18px_28px_rgba(6,20,10,0.42)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="leafDarkR" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#6c945c" />
          <stop offset="50%" stopColor="#2f5232" />
          <stop offset="100%" stopColor="#162a1a" />
        </linearGradient>
        <linearGradient id="leafLitR" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#aecb8c" />
          <stop offset="55%" stopColor="#4c7446" />
          <stop offset="100%" stopColor="#1f3823" />
        </linearGradient>
        <linearGradient id="stemR" x1="100%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#263a21" />
          <stop offset="100%" stopColor="#658050" />
        </linearGradient>
      </defs>

      {/* Main arching right-to-left stem */}
      <path
        d="M 332 292 C 266 238, 198 168, 126 106 C 90 74, 58 58, 28 50"
        stroke="url(#stemR)"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M 232 198 C 232 158, 224 114, 206 78"
        stroke="url(#stemR)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Leaves */}
      <g transform="translate(278 242) rotate(-145)">
        <path
          d="M 0 0 C 18 -23, 58 -23, 82 0 C 58 22, 18 22, 0 0 Z"
          fill="url(#leafDarkR)"
        />
      </g>

      <g transform="translate(230 198) rotate(-122)">
        <path
          d="M 0 0 C 16 -20, 52 -20, 74 0 C 52 20, 16 20, 0 0 Z"
          fill="url(#leafLitR)"
        />
      </g>

      <g transform="translate(212 178) rotate(172)">
        <path
          d="M 0 0 C 18 -22, 56 -22, 80 0 C 56 21, 18 21, 0 0 Z"
          fill="url(#leafDarkR)"
        />
      </g>

      <g transform="translate(216 116) rotate(-108)">
        <path
          d="M 0 0 C 15 -19, 48 -19, 68 0 C 48 18, 15 18, 0 0 Z"
          fill="url(#leafLitR)"
        />
      </g>

      <g transform="translate(148 124) rotate(-148)">
        <path
          d="M 0 0 C 16 -20, 50 -20, 72 0 C 50 19, 16 19, 0 0 Z"
          fill="url(#leafLitR)"
        />
      </g>

      <g transform="translate(122 104) rotate(168)">
        <path
          d="M 0 0 C 14 -18, 46 -18, 66 0 C 46 18, 14 18, 0 0 Z"
          fill="url(#leafDarkR)"
        />
      </g>

      <g transform="translate(72 64) rotate(-142)">
        <path
          d="M 0 0 C 13 -16, 42 -16, 58 0 C 42 16, 13 16, 0 0 Z"
          fill="url(#leafLitR)"
        />
      </g>

      <g transform="translate(36 52) rotate(176)">
        <path
          d="M 0 0 C 11 -13, 34 -13, 48 0 C 34 13, 11 13, 0 0 Z"
          fill="url(#leafDarkR)"
        />
      </g>
    </svg>
  );
}
