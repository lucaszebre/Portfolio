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

// Built from a scan of the dependencies in every non-fork repo on github.com/lucaszebre.
export const stack = [
  {
    key: "front",
    items: [
      "TypeScript", "JavaScript", "React", "Next.js", "Astro", "Vite", "Tailwind CSS", "shadcn/ui",
      "TanStack Query", "Redux Toolkit", "Zustand", "React Hook Form", "Zod", "Material UI",
      "Framer Motion", "Tiptap", "i18next", "jQuery",
    ],
  },
  { key: "mobile", items: ["React Native", "Expo"] },
  {
    key: "back",
    items: ["Node.js", "Bun", "Hono", "Express", "NestJS", "PHP", "Laravel", "Symfony", "Better Auth", "NextAuth"],
  },
  {
    key: "data",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Prisma", "Drizzle", "Supabase", "Firebase", "BullMQ"],
  },
  { key: "infra", items: ["Cloudflare Workers", "Vercel", "Docker", "Git"] },
  { key: "testing", items: ["Jest", "Vitest", "Playwright", "Storybook"] },
  { key: "services", items: ["Stripe", "Resend", "PostHog", "Sentry", "Sanity", "Prismic"] },
] as const;

export const aiTools = [
  "Claude Code", "Claude", "Claude Design", "ElevenLabs",
  "Claude API", "OpenAI API", "Gemini API", "Vercel AI SDK", "MCP",
];
