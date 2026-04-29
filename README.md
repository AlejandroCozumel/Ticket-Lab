# Support Desk Mini

Internal brownfield demo app for the Spec-Driven Development training.

This app is intentionally small, but it follows the same architectural shape as
a realistic product:

- Turborepo
- Next.js app router
- Convex backend
- Clerk authentication and organizations
- Shared UI package

## Purpose

This is a prepared brownfield starter. It should already have basic behavior
before Spec Kit is used.

Already included:

- Clerk provider setup
- Convex provider setup
- Protected dashboard routes
- Organization-aware ticket data model
- Ticket list
- Ticket status updates
- Dashboard and settings placeholders
- Teal/amber visual direction

Intentionally missing for the training feature:

- Ticket status filters
- Ticket priority filters
- Dashboard summary cards
- Empty state for filtered results
- Clear filters action

Those missing features are the brownfield Spec Kit exercise.

## Setup

Install dependencies:

```bash
pnpm install
```

Copy envs:

```bash
cp .env.example apps/web/.env.local
cp .env.example packages/backend/.env.local
```

Fill Clerk and Convex values.

Start Convex:

```bash
pnpm --filter @workspace/backend dev
```

Start the web app:

```bash
pnpm --filter web dev
```

Open:

```text
http://localhost:3000
```

## Training Feature

Use Spec Kit to add:

```text
Ticket filtering and dashboard summary cards.
```

See:

```text
/Users/usuario1/code/SSD/05-training-exercises/02-prepared-brownfield-lab.md
```
