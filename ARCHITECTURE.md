# ARCHITECTURE.md

> Living map of the system. Update when folder layout, data stores, or service boundaries change.

## 1. Project Structure
```text
[Project Root]/
├── apps/
│   ├── web/              # Next.js frontend (PascalCase components)
│   └── api/              # Express backend (snake_case files)
│       ├── routes/       # Thin HTTP handlers & Zod validation
│       ├── services/     # Business logic
│       ├── middleware/   # Auth, RBAC, error handling
│       └── utils/        # Backend helpers
├── packages/
│   ├── db/               # Drizzle schemas, migrations, RLS policies
│   └── shared/           # Shared Zod schemas, types, constants
├── docs/                 # Extra documentation
├── scripts/              # Automation & seed scripts
└── docker-compose.yml    # Local PostgreSQL + MinIO
```

## 2. System Diagram
```text
[User] <--> [Next.js Web] <--> [Express API] <--> [PostgreSQL (Drizzle)]
                                     |
                                     +--> [MinIO (S3)]
                                     +--> [External APIs]
```

## 3. Core Components & Boundaries
- **Web (`apps/web`):** Next.js App Router, Tailwind CSS, daisyUI / Base UI. Calls API only—never accesses DB directly.
- **API (`apps/api`):** Express, Zod, TypeScript. Routes stay thin; business logic lives in `services/`.
- **DB (`packages/db`):** PostgreSQL + Drizzle ORM (`snake_case` tables/columns). Multi-tenant isolation via Row-Level Security (RLS) where applicable.
- **Shared (`packages/shared`):** Single source of truth for request/response Zod schemas and types.

## 4. Data Stores & Storage
- **PostgreSQL:** Primary relational database.
- **MinIO:** Self-hosted S3-compatible object storage (via wrapper or presigned URLs).

## 5. External Integrations
- **[Service Name]:** [Purpose] — [REST API / SDK / Webhook]

## 6. Deployment & Infrastructure
- **Runtime:** Docker / Dokploy (self-hosted)
- **CI/CD:** GitHub Actions / Jenkins

## 7. Security Boundaries
- **Auth & Authz:** Auth/RBAC middleware on every protected route.
- **Data:** TLS in transit, parameterized queries via Drizzle ORM only.
