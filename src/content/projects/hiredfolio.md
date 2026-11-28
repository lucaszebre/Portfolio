---
title: "HiredFolio"
description: "A job tracker that tailors your resume: save jobs in one click, track every application on a kanban board, and fit your resume to each posting."
summary: "a job tracker that tailors your resume to every posting and tracks each application on a kanban board."
era: "after-ai"
url: "https://hiredfolio.com"
tags: ["React", "Hono", "Prisma", "PostgreSQL", "BullMQ", "Claude API"]
image: "/assets/hiredfolio.webp"
order: 1
---

HiredFolio is a job search workspace: save a job from any board or careers page in one click, follow every application on a kanban board, and get a resume and cover letter tailored to each posting from your real experience.

## What it does

- **ATS check** — upload a resume and see what an applicant tracking system actually reads in it.
- **Tailoring** — rewrites the resume for one job post, from the experience already in it, never invented.
- **Tracker** — every application on a kanban board, from saved to interview.
- **Chrome extension** — saves a job posting straight from the page.
- **MCP server** — the workspace can be driven from an AI assistant.

## How it's built

- **Web app:** React + Vite, Tailwind, a Storybook design system
- **API:** Hono with typed OpenAPI routes and generated docs
- **Data:** PostgreSQL with Prisma, Redis + BullMQ for background jobs
- **AI:** the Claude API for tailoring and reviews
- **Billing and monitoring:** Stripe, Sentry, PostHog
- **Quality:** Playwright end-to-end tests, Lighthouse and axe accessibility checks

Built with AI in my workflow: Claude Code for most of the implementation, with me on product, design and review.

[Visit hiredfolio.com](https://hiredfolio.com)
