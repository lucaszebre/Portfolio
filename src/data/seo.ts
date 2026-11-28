import { socialLinks, mostUsed, experience } from "@/data/site";
import type { Lang } from "@/i18n/utils";

export const SITE_URL = "https://lucaszebre.com";
const PERSON_ID = `${SITE_URL}/#person`;

/** schema.org Person for Lucas, referenced by id from the other objects. */
export function personLd(lang: Lang) {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: "Lucas Zebre",
    url: `${SITE_URL}/${lang}/`,
    jobTitle: lang === "fr" ? "Développeur full-stack" : "Full-stack developer",
    sameAs: Object.values(socialLinks),
    knowsAbout: [...mostUsed],
    worksFor: experience
      .filter((job) => job.current)
      .map((job) => ({ "@type": "Organization", name: job.company, url: job.url })),
  };
}

export function websiteLd(lang: Lang) {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: "Lucas Zebre",
    inLanguage: lang,
    author: { "@id": PERSON_ID },
  };
}

export const authorRef = { "@id": PERSON_ID };
