---
title: "askfama"
description: "Écrivez un post une fois et askfama le publie sur TikTok, Instagram et YouTube à l'heure choisie, avec la bonne légende et le bon format pour chacun."
summary: "écris un post une fois, il part sur tiktok, instagram et youtube à l'heure choisie."
era: "after-ai"
url: "https://askfama.com"
image: "/assets/askfama.webp"
tags: ["React", "Hono", "Bun", "Prisma", "PostgreSQL", "BullMQ"]
order: 2
---

askfama est un outil de planification pour les réseaux sociaux : écrivez un post une fois, il part sur TikTok, Instagram et YouTube à l'heure choisie, avec la bonne légende et le bon format pour chaque plateforme. Ensuite, il montre comment le post a marché sur chacune.

## Ce que ça fait

- **Un seul éditeur** — légendes par plateforme et titre YouTube, avec les limites de chaque plateforme vérifiées pendant la saisie puis côté serveur.
- **Calendrier** — une vue semaine de tout ce qui est programmé.
- **Statut par plateforme** — voir ce qui est publié, relancer sans risque, retirer une plateforme ou annuler.
- **Comptes connectés** — alertes de reconnexion avant qu'un accès expire.

## Comment c'est construit

- **Monorepo :** workspaces Bun, pensé pour tourner sur un seul VPS avec Docker
- **API :** Hono sur Bun, avec un client typé partagé avec l'app web
- **App web :** Vite, React 19, Tailwind 4
- **Données :** PostgreSQL avec Prisma
- **Tâches :** Redis + BullMQ, un worker qui suit le planning et publie
- **Médias :** n'importe quel bucket compatible S3
- **Plateformes :** un adaptateur par réseau derrière une interface commune, donc en ajouter un, c'est un nouveau fichier, pas une réécriture

Construit avec l'IA dans mon workflow : Claude Code pour l'essentiel de l'implémentation, moi sur le produit, le design et la relecture.

[Visiter askfama.com](https://askfama.com)
