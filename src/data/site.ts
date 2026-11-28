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

export const stack = [
  {
    key: "front",
    items: ["TypeScript", "React", "Next.js", "Astro", "Vite", "Tailwind CSS", "React Query", "Material UI", "jQuery"],
  },
  { key: "back", items: ["Node.js", "Hono", "PHP", "Laravel", "Better Auth"] },
  { key: "data", items: ["PostgreSQL", "MySQL", "Prisma", "Supabase", "Firebase"] },
  { key: "infra", items: ["Cloudflare Workers", "Git"] },
] as const;

export const aiTools = ["Claude Code", "Claude", "Claude Design", "ElevenLabs", "Gemini API"];
