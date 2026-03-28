# PostgreSQL Assets

This directory contains the first database assets for the Rails migration:

- `001_init_schema.sql`: initial PostgreSQL schema
- `002_seed_content.sql`: generated seed file for the current site content

To regenerate the seed file from the current managed content, run:

```bash
npm run db:postgres:seed
```
