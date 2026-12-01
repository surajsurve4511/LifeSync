# 💖 LifeSync — Free Open-Source Couple & Household Operating System

[![License: AGPL v3](https://img.shields.io/badge/License-AGPLv3-blue.svg)](https://www.gnu.org/licenses/agpl-3.0)
[![Frontend: React 18 + TypeScript](https://img.shields.io/badge/Frontend-React%2018%20%7C%20TS-blue.svg)](app/)
[![Database: Supabase PostgreSQL 16](https://img.shields.io/badge/Database-Supabase%20RLS-green.svg)](supabase_rls_setup.sql)

![LifeSync Architecture](docs/architecture.png)

> "You Live. We Manage." — An all-in-one, **free, open-source shared operating system for couples and modern households**, organizing shared finances, chore division, health goals, calendar synchronization, and future milestones with strict **Supabase Row-Level Security (RLS)**.

### Problem Solved & Theoretical Foundations
- **Eliminates Subscription Fatigue & Privacy Risks:** Replaces paid couple/household apps with a self-hosted, multi-tenant architecture where every record is strictly partitioned by `household_id` using PostgreSQL 16 Row-Level Security (`supabase_rls_setup.sql`).
- **Fair-Share & Realtime Sync:** Uses TanStack React Query optimistic mutations + Supabase Realtime WebSockets so both partners stay synchronized without conflict.

---

## 📐 System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                 Client Layer (React 18 + TypeScript)        │
│  ┌──────────────────┐  ┌────────────────┐  ┌──────────────┐ │
│  │ Partner A View   │  │ Shared Sync    │  │ Partner B    │ │
│  │ (Budget / Tasks) │  │ Realtime Hub   │  │ (Goals / Cal)│ │
│  └─────────┬────────┘  └───────┬────────┘  └──────┬───────┘ │
└────────────┼───────────────────┼──────────────────┼─────────┘
             │                   │                  │
             ▼                   ▼                  ▼
┌─────────────────────────────────────────────────────────────┐
│                API & Business Logic (NestJS API)            │
│  ┌───────────────────────────────────────────────────────┐  │
│  │ Modules: Auth, Household, Finance, Health, Chores     │  │
│  │ TanStack React Query Caching & Optimistic Updates     │  │
│  │ AI Assistant & Habit Recommendation Engine            │  │
│  └─────────────────────────────┬─────────────────────────┘  │
└────────────────────────────────┼────────────────────────────┘
                                 │
                                 ▼
┌─────────────────────────────────────────────────────────────┐
│              Multi-Tenant Cloud Data Tier (Supabase)        │
│  ┌───────────────────────────────────────────────────────┐  │
│  │ PostgreSQL 16 Database with Prisma ORM                │  │
│  │ Multi-Tenant Row Level Security (RLS) Isolation       │  │
│  │ Automated Partitioning by `household_id`              │  │
│  │ Realtime WebSocket subscriptions on changes           │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## ✨ Key Features

- **Eight Holistic Life Pillars**:
  - *Relationship*: Shared milestones, memories timeline, and relationship health check-ins.
  - *Household & Chores*: Fair-share chore division, recurring task rotations, and automated reminders.
  - *Finances*: Joint expense tracking, split calculations, savings jars, and monthly budget analytics.
  - *Health & Wellness*: Synchronized workout tracking, meal planning, and wellness streaks.
  - *Social, Family & Career*: Collaborative event planning, gift registries, and personal goals.
- **Enterprise-Grade Data Isolation**: Strict Supabase Row Level Security (RLS) ensures data is strictly partitioned by household and couple membership.
- **Realtime Collaboration**: Instant bidirectional synchronization using Supabase Realtime subscriptions.
- **Intelligent Habit & Reminder Engine**: AI-assisted scheduling providing personalized couple activity prompts and load-balancing recommendations.

---

## 💻 Tech Stack

| Category | Technology | Description |
|---|---|---|
| **Frontend** | React 18, TypeScript, Vite | Modern single-page web application |
| **UI Components** | shadcn/ui & Tailwind CSS | Polished, accessible design system |
| **Data Fetching** | TanStack Query (React Query) | Server-state caching and optimistic mutations |
| **Backend API** | NestJS | Scalable modular enterprise Node.js framework |
| **ORM** | Prisma ORM | Type-safe database client and schema migrations |
| **Database & Auth** | Supabase (PostgreSQL 16) | Authentication, realtime websockets, and RLS security |

---

## 📋 Prerequisites & System Requirements

- **Node.js**: v18.0.0 or higher
- **Package Manager**: `npm` or `pnpm`
- **Supabase Account**: A Supabase project instance with database access
- **Environment Variables**: Supabase URL and Anon Key for client, Service Key for backend

---

## 🚀 Installation & Quickstart

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/surajsurve4511/LifeSync.git
cd LifeSync

# Install root dependencies
npm install

# Install client and backend dependencies
cd app && npm install
cd ../backend && npm install
cd ..
```

### 2. Database & RLS Setup
Run the SQL migration script in your Supabase SQL Editor:
```bash
# Execute supabase_rls_setup.sql in the Supabase Dashboard
# This configures all 30+ tables, household foreign keys, and RLS policies
```

### 3. Configure Environment Variables
Create `.env` files in both `app/` and `backend/`:
```bash
# In app/.env:
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key

# In backend/.env:
DATABASE_URL=postgresql://postgres:[password]@db.your-project.supabase.co:5432/postgres
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

### 4. Launch Full Stack
```bash
# From the LifeSync root directory:
npm run dev
```
- Client Frontend: `http://localhost:8080`
- NestJS Backend API: `http://localhost:3001`

---

## 📂 Directory Structure

```
LifeSync/
├── AGENTS.md               # Developer guidance and architectural rules
├── schema.txt              # Full entity relationship documentation
├── supabase_rls_setup.sql  # Production PostgreSQL RLS security policies
├── app/                    # React 18 TypeScript frontend client
│   ├── src/
│   │   ├── components/     # UI primitives, dialogs, and navigation
│   │   ├── hooks/          # TanStack Query custom hooks
│   │   ├── lib/            # Supabase client and auth helpers
│   │   └── pages/          # Dashboard, Finances, Chores, Health, Milestones
│   ├── package.json
│   └── vite.config.ts
└── backend/                # NestJS API services and Prisma schema
    ├── src/
    │   ├── modules/        # Domain modules (auth, household, tasks, budget)
    │   └── prisma/         # Prisma schema and seeders
    └── package.json
```

---

## Pending Work & Roadmap (Call for Contributors)
- [ ] **Automated E2E & API Tests:** Playwright E2E suite for multi-partner RLS isolation and NestJS module tests.
- [ ] **Multi-Currency & Split Rules:** Custom percentage expense splits and localized currencies.
- [ ] **PWA & Push Notifications:** Offline-first mobile web installability and chore reminders.

See [CONTRIBUTING.md](CONTRIBUTING.md) to get started.

---

## 👤 Legal, Licensing & Attribution

- **Author:** Suraj Prakash Surve (`@surajsurve4511`)
- **Project:** LifeSync (LyfeSync)
- **Open-Source License:** **GNU AGPL-3.0-or-later** — see [LICENSE](LICENSE).
- **Research & Prior Art Citation:** See [CITATION.cff](CITATION.cff).
- **Commercial / Proprietary Licensing:** For closed-source commercial licensing without AGPL-3.0 obligations, contact **Suraj Prakash Surve** (`@surajsurve4511` / [surajsurve4511.github.io](https://surajsurve4511.github.io)).

**Tags:** `#household-management` `#couple-app` `#supabase-rls` `#nestjs` `#react` `#typescript` `#prisma` `#self-hosted` `#open-source`
