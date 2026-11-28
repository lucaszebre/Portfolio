import type { Lang } from "@/i18n/utils";

export const socialLinks = {
  github: "https://github.com/lucaszebre",
  linkedin: "https://www.linkedin.com/in/lucas-zebre-22305a191/",
  twitter: "https://twitter.com/ZebreLucas",
  frontendMentor:
    "https://www.frontendmentor.io/profile/lucaszebre",
};

export function getCvLink(lang: Lang): string {
  return lang === "fr" ? "/assets/cv_french.pdf" : "/assets/CV_ENGLISH.pdf";
}

// The essentials, picked from the dependencies across github.com/lucaszebre.
export const stack = [
  { key: "front", items: ["TypeScript", "React", "Next.js", "Astro", "Tailwind CSS", "React Native"] },
  { key: "back", items: ["Node.js", "Bun", "Hono", "NestJS", "PHP", "Laravel"] },
  { key: "data", items: ["PostgreSQL", "Prisma", "Redis", "Supabase"] },
  { key: "infra", items: ["Cloudflare Workers", "Docker", "Vercel"] },
  { key: "testing", items: ["Jest", "Vitest", "Playwright", "Storybook"] },
  { key: "services", items: ["Stripe", "Resend", "PostHog", "Sentry", "Sanity", "Prismic"] },
] as const;

// Highlighted in "what i work with": the tools found in the most repos on
// github.com/lucaszebre (or the core of the current products), one to four per row.
export const mostUsed = new Set([
  "TypeScript", "React", "Tailwind CSS", "Next.js",
  "Node.js", "Hono",
  "PostgreSQL", "Prisma",
  "Vercel", "Docker",
  "Jest",
  "Resend",
  "Claude Code",
]);

export const aiTools = ["Claude Code", "Claude", "Claude Design", "ElevenLabs", "Claude API", "Vercel AI SDK"];

// Shown in the hero and the contact section.
export const availableFrom = "2027-02";

// Flip to true to bring the writing section and the blog link back.
export const showBlog = false;

// Song in the floating music player. Spotify plays a 30-second preview to
// visitors who aren't logged in to Spotify; logged-in visitors get the full track.
export const music = {
  title: "My Love Mine All Mine",
  artist: "Mitski",
  spotifyTrackId: "3vkCueOmm7xQDoJ17W1Pm3",
};

// Work experience, newest first. Text lives in src/i18n under experience.<key>.
export const experience = [
  {
    key: "holis",
    company: "Holis",
    url: "https://www.holis.earth",
    start: "2024-09",
    current: true,
    image: "/assets/holis-team.webp",
    // Counted on GitHub (Holis-Dev org), November 2026.
    // Counted on GitHub (Holis-Dev org) and in the monorepo's git history, November 2026:
    // 1,022 of 4,685 merged PRs since Oct 2024; #1 committer on holis-mono-repo;
    // 32 of the 38 design-system components created by Lucas.
    stats: ["prs", "share", "ds", "mono"],
    stack: [
      "React", "TypeScript", "Redux Toolkit", "Radix UI", "Storybook", "Sass", "ECharts",
      "NestJS", "Prisma", "PostgreSQL", "Next.js", "Payload CMS", "Nx", "Vitest", "Playwright",
    ],
  },
];
