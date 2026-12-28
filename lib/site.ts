export const siteConfig = {
  name: "Interview Intelligence",
  tagline: "Know exactly what to study.",
  description:
    "An interview intelligence database for software engineers. Curated interview study guides, original role-based exercises and searchable practice queues for software engineers.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://interview-intelligence-kappa.vercel.app",
};

export const mainNav = [
  { title: "Practice", href: "/practice" },
  { title: "DSA", href: "/dsa" },
  { title: "System Design", href: "/system-design" },
  { title: "Behavioral", href: "/behavioral" },
  { title: "Companies", href: "/companies" },
  { title: "Search", href: "/search" },
  { title: "Downloads", href: "/downloads" },
] as const;
