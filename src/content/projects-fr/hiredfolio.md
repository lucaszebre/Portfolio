---
title: "HiredFolio"
description: "Un suivi de candidatures qui adapte votre CV : enregistrez une offre en un clic, suivez chaque candidature sur un tableau kanban et ajustez votre CV à chaque annonce."
summary: "un suivi de candidatures qui adapte ton cv à chaque offre et suit chaque candidature sur un kanban."
era: "after-ai"
url: "https://hiredfolio.com"
tags: ["React", "Hono", "Prisma", "PostgreSQL", "BullMQ", "Claude API"]
image: "/assets/hiredfolio.webp"
order: 1
---

HiredFolio est un espace de recherche d'emploi : enregistrez une offre depuis n'importe quel site en un clic, suivez chaque candidature sur un tableau kanban, et obtenez un CV et une lettre de motivation adaptés à chaque annonce à partir de votre vraie expérience.

## Ce que ça fait

- **Analyse ATS** — importez un CV et voyez ce qu'un logiciel de recrutement y lit vraiment.
- **Adaptation** — réécrit le CV pour une offre, à partir de l'expérience déjà présente, sans rien inventer.
- **Suivi** — chaque candidature sur un tableau kanban, de l'enregistrement à l'entretien.
- **Extension Chrome** — enregistre une offre directement depuis la page.
- **Serveur MCP** — l'espace se pilote depuis un assistant IA.

## Comment c'est construit

- **App web :** React + Vite, Tailwind, un design system dans Storybook
- **API :** Hono avec des routes OpenAPI typées et une doc générée
- **Données :** PostgreSQL avec Prisma, Redis + BullMQ pour les tâches de fond
- **IA :** l'API Claude pour l'adaptation et les relectures
- **Paiement et suivi :** Stripe, Sentry, PostHog
- **Qualité :** tests end-to-end Playwright, contrôles Lighthouse et accessibilité axe

Construit avec l'IA dans mon workflow : Claude Code pour l'essentiel de l'implémentation, moi sur le produit, le design et la relecture.

[Visiter hiredfolio.com](https://hiredfolio.com)
