# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**InternPilot** — a local-only web app for managing internship applications. Target user: a graduate student tracking job applications, learning tasks, resume versions, and interview reviews. No backend, no auth, no multiplayer. All data in localStorage.

## Tech Stack

- React 18+ with TypeScript
- Vite (build tool)
- Tailwind CSS + shadcn/ui (styling and components)
- Recharts (dashboard charts)
- localStorage for persistence (JSON export/import for backup)

## Commands (once scaffolded)

```bash
npm run dev          # Start Vite dev server
npm run build        # Production build
npm run preview      # Preview production build
npm run lint         # ESLint
```

## Architecture

**6 pages, each a top-level route:**

| Page | Route | Purpose |
|------|-------|---------|
| Dashboard | `/` | Stats cards, application funnel, today's todos, learning progress overview |
| Applications | `/applications` | Core data table — filterable list of all job positions with CRUD |
| Learning | `/learning` | Learning task table with kanban/table/category views |
| Resumes | `/resumes` | Resume version catalog linked to application records |
| Interviews | `/interviews` | Per-application interview logs with retro templates |
| Settings | `/settings` | JSON/CSV export, data import, clear all data |

**Data models (4 entities stored in localStorage):** Application, LearningTask, Resume, Interview. See the PRD (Section 9) for field-level schemas.

**Key relationships:**
- `Application.resumeVersionId` → `Resume.id`
- `Interview.applicationId` → `Application.id`
- `LearningTask.relatedApplicationIds` → `Application.id[]`
- `Interview.relatedLearningIds` → `LearningTask.id[]`

## Recommended Build Order (from PRD Section 19)

1. Scaffold React + TypeScript + Vite project
2. Left nav + page layout shell
3. Applications table (CRUD + filters) — the data core
4. localStorage integration
5. Dashboard (auto-computed stats from Applications + Learning)
6. Learning task CRUD
7. Resume version management
8. Interview records
9. Settings (JSON/CSV export)

## Key Design Decisions

- **Notion/Linear-style UI** — clean, light background, colored status badges, rounded cards with subtle shadows
- **Application status flow:** 收藏 → 待投递 → 已投递 → 笔试 → 一面 → 二面 → HR面 → Offer (with terminal states: 拒绝, 无反馈, 放弃)
- **Dashboard stats are derived** — no separate storage; computed from Applications and Learning data on render
- **MVP excludes:** AI JD analysis, auto-crawling, calendar/email reminders, multi-device sync, auth
