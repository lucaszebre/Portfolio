import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { showBlog } from "@/data/site";

export const prerender = true;

const LANGS = ["en", "fr"] as const;

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL("https://lucaszebre.com");
  const projectIds = (await getCollection("projects")).map((p) => p.id);
  const postIds = showBlog ? (await getCollection("blog")).map((p) => p.id) : [];

  // Each path exists in every language; hreflang links tie the versions together.
  const paths = [
    "/",
    "/projects/",
    ...projectIds.map((id) => `/projects/${id}/`),
    ...(showBlog ? ["/blog/", ...postIds.map((id) => `/blog/${id}/`)] : []),
  ];

  const urls = paths.flatMap((p) =>
    LANGS.map((lang) => {
      const loc = new URL(`/${lang}${p}`, base).href;
      const alts = LANGS.map(
        (l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${new URL(`/${l}${p}`, base).href}"/>`
      ).join("\n");
      return `  <url>\n    <loc>${loc}</loc>\n${alts}\n  </url>`;
    })
  );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
