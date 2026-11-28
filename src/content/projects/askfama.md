---
title: "askfama"
description: "Write a post once and askfama publishes it to TikTok, Instagram and YouTube at the time you choose, with the right caption and format for each."
summary: "write a post once and it goes out to tiktok, instagram and youtube at the time you pick."
era: "after-ai"
url: "https://askfama.com"
image: "/assets/askfama.webp"
tags: ["React", "Hono", "Bun", "Prisma", "PostgreSQL", "BullMQ"]
order: 2
---

askfama is a social scheduler: write a post once, and it goes out to TikTok, Instagram and YouTube at the time you pick, with the right caption and format for each platform. Then it shows how the post did on each one.

## What it does

- **One composer** — per-platform captions and YouTube title, with each platform's limits checked as you type and again on the server.
- **Calendar** — a week view of everything scheduled.
- **Status per platform** — see what published, retry safely, drop a platform or cancel.
- **Connected accounts** — reconnect warnings before a token expires.

## How it's built

- **Monorepo:** Bun workspaces, built to run on a single VPS with Docker
- **API:** Hono on Bun, with a typed client shared with the web app
- **Web app:** Vite, React 19, Tailwind 4
- **Data:** PostgreSQL with Prisma
- **Jobs:** Redis + BullMQ, one worker that ticks the schedule and publishes
- **Media:** any S3-compatible bucket
- **Platforms:** one adapter per network behind a shared interface, so adding one is a new file, not a rewrite

Built with AI in my workflow: Claude Code for most of the implementation, with me on product, design and review.

[Visit askfama.com](https://askfama.com)
