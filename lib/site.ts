export const siteConfig = {
  name: "Interview Intelligence",
  tagline: "Know exactly what to study.",
  description:
    "An interview intelligence database for software engineers. The highest-confidence questions, ranked topics, patterns, system design and behavioral themes for each company — based on recent interview data through 2026.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://interview-intelligence.vercel.app",
};

export const mainNav = [
  { title: "DSA", href: "/dsa" },
  { title: "System Design", href: "/system-design" },
  { title: "Behavioral", href: "/behavioral" },
  { title: "Companies", href: "/companies" },
  { title: "Search", href: "/search" },
  { title: "Downloads", href: "/downloads" },
] as const;
