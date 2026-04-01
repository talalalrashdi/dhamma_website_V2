# PostgreSQL Assets

This directory contains the live PostgreSQL bootstrap assets for the current
Next.js admin CMS:

- `001_init_schema.sql`: full schema for managed content and store data
- `002_seed_content.sql`: generated seed file from `content/admin-content.json`

## Current runtime behavior

When `DATABASE_URL` is present:

- `src/lib/cms-server.ts` reads managed content from PostgreSQL
- `src/lib/admin-auth.ts` reads admin users from PostgreSQL
- if the database is empty, the app bootstraps it once from
  `content/admin-content.json`

When `DATABASE_URL` is not present:

- the project falls back to `content/admin-content.json`

## Regenerate the seed file

```bash
npm run db:postgres:seed
```

## Apply locally

```bash
psql "$DATABASE_URL" -f database/postgresql/001_init_schema.sql
psql "$DATABASE_URL" -f database/postgresql/002_seed_content.sql
```
