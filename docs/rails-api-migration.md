# Rails API Migration

## Target split

- Frontend: `Next.js`
- Backend API + admin persistence: `Ruby on Rails API`
- Database: `PostgreSQL`

## Current status

The Next.js app is now prepared to talk to an external backend when these env vars are set:

```env
RAILS_API_URL=http://127.0.0.1:4000
RAILS_API_TOKEN=replace-me
```

If `RAILS_API_URL` is absent, the app continues using the current local JSON storage.

The switching logic lives in:

- `/Users/user/Documents/Talal /Dhamma_v2/src/lib/cms-server.ts`

## First Rails endpoint expected by the frontend

The frontend is ready to call:

- `GET /api/v1/content`
- `PUT /api/v1/content`

Accepted response shapes:

```json
{ "content": { ...managedContent } }
```

or the raw content object directly.

## Rails resources to build next

Recommended Rails resources:

- `WorkCategory`
- `Work`
- `TeamGroup`
- `TeamMember`
- `BlogPost`
- `Testimonial`
- `AdminUser`

## Suggested PostgreSQL tables

- `admin_users`
- `work_categories`
- `works`
- `team_groups`
- `team_members`
- `blog_posts`
- `testimonials`

## Work category fields

- `slug`
- `title_ar`
- `title_en`
- `slogan_ar`
- `slogan_en`
- `description_ar`
- `description_en`
- `accent`

## Work fields

- `slug`
- `category_slug` or `work_category_id`
- `title_ar`
- `title_en`
- `client_ar`
- `client_en`
- `excerpt_ar`
- `excerpt_en`
- `summary_ar`
- `summary_en`
- `cover_image`

Related collections can be stored either as JSONB or normalized child tables:

- `deliverables`
- `results`
- `offerings`

## Recommended Rails stack

Because this machine currently has:

- Ruby `2.6.10`
- very old Bundler/RubyGems

the practical recommendation is:

1. Upgrade Ruby to `3.2+`
2. Install Rails `7.1+`
3. Create the API app with PostgreSQL:

```bash
rails new backend --api -d postgresql
```

## Integration order

1. Create Rails API app.
2. Create PostgreSQL database.
3. Add the models above.
4. Implement `GET/PUT /api/v1/content`.
5. Set `RAILS_API_URL` in Next.js.
6. Move admin auth from local cookie/file storage to Rails-backed auth.

## Notes

- The current admin dashboard and public pages do not need a visual rewrite.
- Once Rails is live, the existing Next.js UI can keep working through the same content contract.
