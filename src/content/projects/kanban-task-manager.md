---
title: "Kanban Task Manager"
description: "A modern kanban board built with Vite.js, Hono, React 19 and PostgreSQL for efficient task management."
summary: "boards, columns and drag-and-drop tasks, backed by a hono api and postgres."
tags: ["Vite.js", "Hono", "React 19", "PostgreSQL", "Cloudflare"]
image: "/assets/Kanban.webp"
demoUrl: "https://kanbanwithapi.onrender.com"
frontendCodeUrl: "https://github.com/lucaszebre/kanbanwithapi"
backendCodeUrl: "https://github.com/lucaszebre/KanbanExpressAPi"
featured: true
date: 2026-03-15
order: 1
---

![App Screenshot](/assets/Kanban.webp)

## Overview

The Kanban Task Manager is a modern web application built with Vite.js, Hono, and PostgreSQL that helps you efficiently manage your tasks using the Kanban methodology. It provides a visual way to organize, track, and prioritize your work.

## Features

- **Kanban Boards** — Create and manage multiple Kanban boards for different projects or workflows.
- **Columns and Tasks** — Each board consists of columns representing different stages of your workflow (e.g., To Do, In Progress, Done).
- **Drag and Drop** — Seamlessly move tasks between columns using DND Core.
- **Subtasks** — Break down tasks into smaller subtasks to manage them more effectively.
- **Task Details** — Add descriptions and additional information to your tasks.
- **User Authentication** — Securely sign in and manage your tasks with user accounts.
- **Responsive Design** — Access and manage your tasks on various devices.

### Tech Stack

- **Frontend:** Vite.js, React 19, React Query, Chakra UI, TypeScript
- **Backend:** Hono (Cloudflare Workers), Cloudflare D1, JWT Authentication
- **Note:** An Express.js version of the API is also available (using PostgreSQL)
