---
title: "Gestionnaire de Tâches Kanban"
description: "Un tableau kanban moderne construit avec Vite.js, Hono, React 19 et PostgreSQL pour une gestion efficace des tâches."
summary: "tableaux, colonnes et tâches en glisser-déposer, avec une api hono et postgres."
tags: ["Vite.js", "Hono", "React 19", "PostgreSQL", "Cloudflare"]
image: "/assets/Kanban.webp"
demoUrl: "https://kanbanwithapi.onrender.com"
frontendCodeUrl: "https://github.com/lucaszebre/kanbanwithapi"
backendCodeUrl: "https://github.com/lucaszebre/KanbanExpressAPi"
featured: true
date: 2026-03-15
order: 1
---

![Capture d'écran](/assets/Kanban.webp)

## Aperçu

Le gestionnaire de tâches Kanban est une application web moderne construite avec Vite.js, Hono et PostgreSQL qui vous aide à gérer efficacement vos tâches en utilisant la méthodologie Kanban. Il offre un moyen visuel d'organiser, suivre et prioriser votre travail.

## Fonctionnalités

- **Tableaux Kanban** — Créez et gérez plusieurs tableaux Kanban pour différents projets ou flux de travail.
- **Colonnes et tâches** — Chaque tableau se compose de colonnes représentant les différentes étapes de votre flux de travail (ex. : À faire, En cours, Terminé).
- **Glisser-déposer** — Déplacez facilement les tâches entre les colonnes avec DND Core.
- **Sous-tâches** — Décomposez les tâches en sous-tâches pour les gérer plus efficacement.
- **Détails des tâches** — Ajoutez des descriptions et des informations supplémentaires à vos tâches.
- **Authentification utilisateur** — Connectez-vous et gérez vos tâches en toute sécurité.
- **Design responsive** — Accédez et gérez vos tâches sur différents appareils.

### Stack technique

- **Frontend :** Vite.js, React 19, React Query, Chakra UI, TypeScript
- **Backend :** Hono (Cloudflare Workers), Cloudflare D1, Authentification JWT
- **Note :** Une version Express.js de l'API est également disponible (avec PostgreSQL)
