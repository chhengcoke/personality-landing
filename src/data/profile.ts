export interface PersonalityDimension {
  id: string;
  label: string;
  tagline: string;
  description: string;
  inPractice: string;
  quietStrength: string;
  score: number;
}

export interface TraitAxis {
  left: string;
  right: string;
  value: number; // 0 to 100 toward right
  note: string;
}

export interface DailyRhythmPoint {
  time: string;
  phase: string;
  energy: number;
  focusType: string;
  ritual: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  reflection: string;
  tags: string[];
  accent: "emerald" | "amber" | "sky";
}

export interface FriendNote {
  quote: string;
  author: string;
  role: string;
  traitHighlight: string;
}

export const profileData = {
  brand: {
    mark: "solaris",
    fullName: "Alex Rivera",
    role: "Creative Technologist & Calm Systems Thinker",
    location: "Based everywhere good light lives",
    statusNote: "Currently exploring slow software, warm interfaces & meaningful side projects",
    email: "hello@example-persona.com",
  },

  nav: [
    { href: "/", label: "Overview" },
    { href: "/personality", label: "Personality" },
    { href: "/mindset", label: "Mindset" },
    { href: "/craft", label: "Craft" },
    { href: "/notes", label: "Notes" },
  ],

  hero: {
    headlineLines: ["Calm Mind", "That Sparks", "Creation"],
    intro:
      "Turning quiet observations into thoughtful products and honest human connections. My approach blends curiosity, warmth, and clarity—building things that feel alive and unhurried.",
    primaryCta: "Let's Talk",
    secondaryCta: "Explore My Story",
    bottomMotto: "Exploring mindful digital craft and human-centered stories.",
    highlightCards: [
      {
        title: "Curious Growth",
        subtitle: "Always learning with patience and wonder.",
        type: "growth" as const,
      },
      {
        title: "Grounded Trust",
        subtitle: "Listening deeply while keeping ideas clear.",
        type: "trust" as const,
      },
    ],
  },

  about: {
    eyebrow: "About My Personality",
    heading: "A quiet observer who loves bringing big, warm ideas to life.",
    paragraphs: [
      "I am at my best in spaces where thoughtful craft meets genuine human curiosity. Rather than rushing toward the loudest solution, I prefer stepping back, noticing subtle patterns, and shaping experiences that feel calm, intuitive, and surprisingly personal.",
      "Outside of work, you will usually find me sketching half-formed ideas over pour-over coffee, taking long walks through sunlit parks, collecting well-designed everyday objects, or diving down late-night rabbit holes about architecture, psychology, and music.",
    ],
    snapshot: [
      { label: "Archetype", value: "The Quiet Architect (INFJ / 9w1)" },
      { label: "Superpower", value: "Turning messy ideas into calm structure" },
      { label: "Daily Fuel", value: "Morning sunlight, iced matcha & jazz" },
      { label: "Core Vibe", value: "Warm, observant, gently ambitious" },
    ],
  },

  personalityDimensions: [
    {
      id: "curiosity",
      label: "Deep Curiosity",
      tagline: "Asking why before asking how.",
      description:
        "I get energized by understanding how people think, why small details evoke emotion, and how ideas from nature, art, and engineering intersect.",
      inPractice:
        "I keep an ever-growing sketchbook of tiny observations, patterns, and questions from daily conversations.",
      quietStrength: "Connects seemingly unrelated dots effortlessly.",
      score: 94,
    },
    {
      id: "clarity",
      label: "Calm Clarity",
      tagline: "Subtracting noise until the essence shines.",
      description:
        "Even when deadlines or challenges feel chaotic, I naturally gravitate toward slowing the pace down, organizing complexity, and finding a clear next step.",
      inPractice:
        "Teams often rely on me to turn scattered brainstorms into clean roadmaps and peaceful interfaces.",
      quietStrength: "Stays steady and reassuring under pressure.",
      score: 91,
    },
    {
      id: "empathy",
      label: "Warm Empathy",
      tagline: "Listening to what is felt, not just said.",
      description:
        "Good work begins with noticing how someone else experiences the world. I care deeply about psychological safety, kind feedback, and genuine collaboration.",
      inPractice:
        "Before pitching a solution, I spend time understanding the people behind the problem.",
      quietStrength: "Makes collaborators feel heard and unhurried.",
      score: 89,
    },
    {
      id: "playfulness",
      label: "Subtle Playfulness",
      tagline: "Serious about craft, lighthearted in spirit.",
      description:
        "Minimal and calm never have to mean cold or robotic. I love hiding gentle micro-interactions, dry humor, and small moments of delight in unexpected places.",
      inPractice:
        "Testing weird weekend prototypes just to see what sparks joy.",
      quietStrength: "Keeps creative momentum light and sustainable.",
      score: 86,
    },
  ] satisfies PersonalityDimension[],

  traitAxes: [
    {
      left: "Rapid Noise",
      right: "Reflective Depth",
      value: 82,
      note: "I think deeply before speaking, aiming for words that carry real intention.",
    },
    {
      left: "Rigid Rules",
      right: "Organic Flow",
      value: 68,
      note: "Structured enough to ship reliably, flexible enough to follow inspiration.",
    },
    {
      left: "Solo Hermit",
      right: "Warm Partner",
      value: 62,
      note: "Recharges in quiet mornings, thrives in thoughtful 1-on-1 or small-team jams.",
    },
    {
      left: "Pure Theory",
      right: "Hands-On Craft",
      value: 78,
      note: "Love philosophy, but happiest when shaping tangible things people can touch and use.",
    },
  ] satisfies TraitAxis[],

  dailyRhythm: [
    {
      time: "07:30",
      phase: "Morning Stillness",
      energy: 64,
      focusType: "Reflection & Reading",
      ritual: "Warm light, coffee ritual, and zero notifications for the first hour.",
    },
    {
      time: "10:00",
      phase: "Deep Creation",
      energy: 95,
      focusType: "Systems & Design Flow",
      ritual: "Peak clarity window for writing, designing, and solving hard architecture puzzles.",
    },
    {
      time: "14:00",
      phase: "Human Connection",
      energy: 78,
      focusType: "Collaboration & Syncs",
      ritual: "Brainstorming, mentoring, walking meetings, and exchanging honest feedback.",
    },
    {
      time: "17:30",
      phase: "Golden Unwind",
      energy: 58,
      focusType: "Walks & Observation",
      ritual: "Stepping outside into green spaces to let subconscious ideas settle.",
    },
    {
      time: "21:00",
      phase: "Night Wonder",
      energy: 72,
      focusType: "Play & Side Notes",
      ritual: "Ambient playlists, reading essays, and tinkering with curious experiments.",
    },
  ] satisfies DailyRhythmPoint[],

  principles: [
    {
      number: "01",
      title: "Clarity is a form of kindness",
      body: "Respecting people's attention means removing clutter—in interfaces, in writing, and in how we communicate.",
    },
    {
      number: "02",
      title: "Stay student-minded forever",
      body: "Ego closes doors; genuine curiosity keeps every conversation open to surprise and better answers.",
    },
    {
      number: "03",
      title: "Pace matters as much as output",
      body: "Sustainable, unhurried rhythm produces work with soul that frantic sprints rarely achieve.",
    },
    {
      number: "04",
      title: "Notice the invisible details",
      body: "The quiet curve of a transition, a thoughtful pause, or an honest word—people feel care even when they cannot name it.",
    },
  ],

  personalShelf: [
    { category: "Reading", item: "The Creative Act — Rick Rubin" },
    { category: "Soundtrack", item: "Khruangbin, Nujabes & rain on leaves" },
    { category: "Favorite Hour", item: "5:15 PM golden light through trees" },
    { category: "Weekend Habit", item: "Botanical walks & neighborhood cafés" },
  ],

  projects: [
    {
      id: "solis-journal",
      title: "Solis Field Notes",
      category: "Personal Reflection App",
      year: "2025",
      summary:
        "A distraction-free daily reflection space designed around sunlight rhythms, gentle prompts, and calm typography.",
      reflection:
        "Built from my own desire for a digital notebook that felt like sitting under a tree rather than opening a spreadsheet.",
      tags: ["Next.js", "Motion", "Calm UI"],
      accent: "emerald",
    },
    {
      id: "flora-index",
      title: "Urban Flora Atlas",
      category: "Interactive Exploration",
      year: "2024",
      summary:
        "An illustrated field guide mapping neighborhood trees, seasonal blooms, and quiet benches across the city.",
      reflection:
        "Combined weekend walks with lightweight spatial storytelling to encourage people to look up from their phones.",
      tags: ["Storytelling", "Cartography", "Botany"],
      accent: "amber",
    },
    {
      id: "echo-canvas",
      title: "Quiet Studio System",
      category: "Design Language",
      year: "2024",
      summary:
        "A translucent, nature-toned component library focused on soft depth, accessible contrast, and airy spacing.",
      reflection:
        "Explored how glassmorphism and organic proportions can feel timeless and readable rather than noisy.",
      tags: ["Design Systems", "TypeScript", "Craft"],
      accent: "sky",
    },
  ] satisfies ProjectItem[],

  friendNotes: [
    {
      quote:
        "Working alongside them feels like opening a window in a stuffy room. Everything immediately becomes calmer, clearer, and more thoughtful.",
      author: "Maya Chen",
      role: "Product Design Lead",
      traitHighlight: "Calm Presence",
    },
    {
      quote:
        "They ask the one quiet question nobody else thought to ask—and suddenly the entire direction clicks into place.",
      author: "Liam O'Connor",
      role: "Creative Partner",
      traitHighlight: "Sharp Curiosity",
    },
    {
      quote:
        "Rarely do you meet someone who balances gentle kindness with such high standards for the smallest details.",
      author: "Sofia Alvarez",
      role: "Frontend Architect",
      traitHighlight: "Intentional Craft",
    },
  ] satisfies FriendNote[],
};
