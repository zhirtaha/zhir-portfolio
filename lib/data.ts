// All the portfolio's content lives here, so you can edit text without touching the layout.

export const site = {
  name: "Zhira",
  initials: "ZT",
  role: "Mobile App Developer",
  tagline:
    "Building smooth, polished mobile apps for iOS and Android — one widget at a time.",
  email: "zhirtaha14@gmail.com",
  github: "https://github.com/zhirtaha",
  linkedin: "https://www.linkedin.com/in/zhirtaha",
  cv: "/cv/Zhir_Taha_CV.pdf",
};

export const navLinks = [
  { label: "Process", href: "#process" },
  { label: "Stack", href: "#stack" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Motion", href: "#motion" },
  { label: "About", href: "#about" },
] as const;

export const processSteps = [
  { title: "Listen", text: "Understand the users, the goal and the constraints.", icon: "listen" },
  { title: "Shape", text: "Turn designs into flows and a clean widget plan.", icon: "shape" },
  { title: "Build", text: "Write solid Flutter code with clear architecture.", icon: "build" },
  { title: "Polish", text: "Test, profile and smooth every animation.", icon: "polish" },
  { title: "Ship", text: "Release to iOS and Android, then keep improving.", icon: "ship" },
] as const;

export type StackLogo = "flutter" | "dart" | "swift" | "firebase" | "react" | "tailwind" | "git";

export type StackItem = {
  symbol: string;
  logo?: StackLogo; // brand logo; falls back to `symbol` letters when missing
  name: string;
  category: string;
  color: string; // brand colour for the card front
  onColor: string; // text colour that reads on that brand colour
  description: string;
};

export const stack: StackItem[] = [
  { symbol: "Fl", logo: "flutter", name: "Flutter", category: "Framework", color: "#02569B", onColor: "#ffffff", description: "My main toolkit — cross-platform apps from one codebase." },
  { symbol: "Dt", logo: "dart", name: "Dart", category: "Language", color: "#0175C2", onColor: "#ffffff", description: "Typed, fast and fun. The language behind every widget." },
  { symbol: "Sw", logo: "swift", name: "SwiftUI", category: "Learning", color: "#F05138", onColor: "#1a0d08", description: "Going deeper on native iOS — currently leveling up." },
  { symbol: "Fb", logo: "firebase", name: "Firebase", category: "Backend", color: "#FFCA28", onColor: "#1f1600", description: "Auth, push notifications and realtime data." },
  { symbol: "Re", logo: "react", name: "React", category: "Web", color: "#087EA4", onColor: "#ffffff", description: "Component-based web UIs — the web side of my work." },
  { symbol: "Tw", logo: "tailwind", name: "Tailwind CSS", category: "Styling", color: "#0B8FB0", onColor: "#ffffff", description: "Utility-first styling for fast, polished web layouts." },
  { symbol: "Gt", logo: "git", name: "Git", category: "Workflow", color: "#F05032", onColor: "#1a0905", description: "Branches, code reviews and tidy commit history." },
];

// Chips that circle the avatar in the stack orbit: [label, dot colour, x, y] inside a 440×440 box.
export const orbitInner = [
  { name: "Flutter", color: "#02569B", x: 340, y: 220 },
  { name: "Dart", color: "#0175C2", x: 160, y: 324 },
  { name: "SwiftUI", color: "#F05138", x: 160, y: 116 },
];
export const orbitOuter = [
  { name: "Firebase", color: "#FFCA28", x: 393, y: 320 },
  { name: "React", color: "#087EA4", x: 120, y: 393 },
  { name: "Tailwind", color: "#0B8FB0", x: 47, y: 120 },
  { name: "Git", color: "#F05032", x: 320, y: 47 },
];

export const marquee = ["Flutter", "Dart", "Firebase", "Bloc", "React", "Tailwind CSS", "SwiftUI", "Git"];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  github?: string;
  live?: string;
  preview: "books" | "portfolio"; // which illustrated preview to show on the card
};

export const projects: Project[] = [
  {
    title: "My Book Finder",
    description:
      "A Flutter app for book lovers: search by title, author or subject, filter and sort results, see full book details and preview books in-app — powered by the Google Books API with Firebase sign-in.",
    tags: ["Flutter", "Dart", "Firebase", "Google Books API", "Provider"],
    github: "https://github.com/zhirtaha/Book-Finder-App",
    preview: "books",
  },
  {
    title: "This portfolio",
    description:
      "The site you're on — a Next.js portfolio with light and dark themes, a 3D-tilting avatar, flip cards and scroll animations.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Motion"],
    github: "https://github.com/zhirtaha/zhir-portfolio",
    preview: "portfolio",
  },
];

// Work is confidential: describe it, never name the apps.
export const experience = {
  company: "Ruyat Tech",
  role: "Mobile App Developer",
  period: "2022 — Present",
  tags: ["Flutter", "Dart", "Firebase", "REST APIs", "Bloc", "MVVM"],
  items: [
    {
      title: "Digital wallet",
      text: "Took a digital wallet app from first architecture to release, giving users a smooth, dependable way to manage their money on the go.",
    },
    {
      title: "Two self-care apps",
      text: "Shipped two customer self-care apps where users can recharge their balance and manage their account in just a few taps.",
    },
    {
      title: "Customer support app",
      text: "Created a support app where customers can report a problem and submit a ticket in seconds, making it easy to get help whenever something goes wrong.",
    },
    {
      title: "Research & smaller projects",
      text: "Researched new tools and approaches, and delivered a range of smaller projects alongside the main apps.",
    },
  ],
};
