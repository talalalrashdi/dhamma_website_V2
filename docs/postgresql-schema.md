# PostgreSQL Schema

The project can now use PostgreSQL directly from Next.js when `DATABASE_URL`
is set.

## Runtime source of truth

With `DATABASE_URL` configured:

- managed content reads from PostgreSQL through
  [cms-server.ts](/Users/user/Documents/Talal%20/Dhamma_v2/src/lib/cms-server.ts)
- admin login reads users from PostgreSQL through
  [admin-auth.ts](/Users/user/Documents/Talal%20/Dhamma_v2/src/lib/admin-auth.ts)
- the first empty database is bootstrapped from
  [admin-content.json](/Users/user/Documents/Talal%20/Dhamma_v2/content/admin-content.json)

Without `DATABASE_URL`, the project still falls back to the local JSON file.

## Executable SQL assets

- [001_init_schema.sql](/Users/user/Documents/Talal%20/Dhamma_v2/database/postgresql/001_init_schema.sql)
- [002_seed_content.sql](/Users/user/Documents/Talal%20/Dhamma_v2/database/postgresql/002_seed_content.sql)

## Tables covered

### Admin

- `admin_users`

### Works CMS

- `work_categories`
- `works`

### Team CMS

- `team_groups`
- `team_members`

### Blog CMS

- `blog_posts`

### Testimonials CMS

- `testimonials`

### Store CMS

- `store_categories`
- `store_settings`
- `store_products`
- `store_orders`
- `store_order_items`

### Operations

- `contact_submissions`

## Why this shape

- localized text stays in explicit `*_ar` and `*_en` columns
- repeated fields stay in `JSONB` arrays:
  - `offerings_*`
  - `gallery`
  - `deliverables_*`
  - `results_*`
  - `details_*`
- blog content is stored as HTML text because the current editor writes rich
  text HTML directly
- orders keep snapshot item rows in `store_order_items`

## Local bootstrap

1. create the schema
2. generate the seed file
3. load the seed into PostgreSQL
4. run the app with `DATABASE_URL`

Example:

```bash
psql "$DATABASE_URL" -f database/postgresql/001_init_schema.sql
npm run db:postgres:seed
psql "$DATABASE_URL" -f database/postgresql/002_seed_content.sql
```

## Remaining gap

This step moves the structured content into PostgreSQL. Uploaded image files
still live on disk for now and should be moved later to a dedicated object
store such as Cloudinary or S3.
