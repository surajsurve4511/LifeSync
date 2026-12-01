# LifeSync

**You Live. We Manage.** — AI-powered couple life management platform.

## About

LifeSync is the platform that carries life's weight so couples can simply live, love, and grow together. It covers all pillars of life: Relationship, Household, Finances, Health, Career, Social, Family, and Future Planning.

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite + shadcn/ui
- **Backend**: NestJS + Prisma + PostgreSQL
- **Auth & DB**: Supabase
- **State**: React Query (TanStack Query)

## Getting Started

```bash
# Install dependencies
npm install
cd app && npm install
cd ../backend && npm install

# Set up environment variables
# Copy .env.example to .env in both app/ and backend/

# Run the full stack
cd .. && npm run dev
```

This starts both the frontend (port 8080) and backend (port 3001) concurrently.

## Project Structure

```
├── app/              # React frontend
│   ├── src/
│   │   ├── pages/    # All page components
│   │   ├── hooks/    # API hooks (React Query)
│   │   ├── lib/      # Auth, API client
│   │   └── components/
│   └── index.html
├── backend/          # NestJS API
│   ├── src/
│   │   ├── modules/  # Feature modules
│   │   └── prisma/   # Database schema
│   └── .env
└── package.json      # Root scripts
```
