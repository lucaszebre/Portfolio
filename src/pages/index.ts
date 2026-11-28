import type { APIRoute } from "astro";

// Rendered by the Worker on each request so "/" answers with a real 302
// instead of Astro's static "Redirecting from / to /en/" page.
export const prerender = false;

function preferredLang(header: string | null): "en" | "fr" {
  if (!header) return "en";
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().toLowerCase().split(";");
      const q = params.find((p) => p.trim().startsWith("q="));
      return { tag, q: q ? Number(q.trim().slice(2)) || 0 : 1 };
    })
    .sort((a, b) => b.q - a.q);
  for (const { tag } of ranked) {
    if (tag.startsWith("fr")) return "fr";
    if (tag.startsWith("en")) return "en";
  }
  return "en";
}

export const GET: APIRoute = ({ request }) => {
  const lang = preferredLang(request.headers.get("accept-language"));
  return new Response(null, {
    status: 302,
    headers: {
      Location: `/${lang}/`,
      Vary: "Accept-Language",
      "Cache-Control": "private, no-store",
    },
  });
};
