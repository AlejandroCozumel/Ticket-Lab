# Architecture

## Shape

```text
apps/web              Next.js app router frontend
packages/backend     Convex backend functions and schema
packages/ui          Shared UI components
```

## Auth

Clerk handles authentication and organizations.

The app should only show ticket data for the active Clerk organization.

## Data

Convex stores tickets.

Current starter behavior:

- List tickets for current organization.
- Update ticket status.
- Seed demo tickets for current organization.

Training feature to add later:

- Status filter.
- Priority filter.
- Dashboard summary cards.
