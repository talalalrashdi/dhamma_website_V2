# PostgreSQL Schema

This file defines the next implementation step for moving the project backend to:

- `Ruby on Rails API`
- `PostgreSQL`

The executable schema file is:

- `/Users/user/Documents/Talal /Dhamma_v2/database/postgresql/001_init_schema.sql`
- `/Users/user/Documents/Talal /Dhamma_v2/database/postgresql/002_seed_content.sql`

## Main areas covered

### CMS content

- `work_categories`
- `works`
- `team_groups`
- `team_members`
- `blog_posts`
- `testimonials`
- `site_settings`

### Commerce

- `store_products`
- `orders`
- `order_items`

### Admin and operations

- `admin_users`
- `contact_submissions`

## Why this structure

### Work categories

They now have their own table because the admin panel already supports category management separately from works.

### JSONB fields

The current frontend stores multi-line and repeated content in arrays:

- deliverables
- results
- offerings
- blog paragraphs
- store product galleries
- store product details

Using `JSONB` keeps the first Rails implementation simple and close to the current data shape.

### Orders

Orders use snapshot fields in `order_items`:

- `product_code`
- `product_name_ar`
- `product_name_en`
- `unit_price`

This preserves historical order data even if a product changes later.

## Suggested Rails models

- `AdminUser`
- `SiteSetting`
- `WorkCategory`
- `Work`
- `TeamGroup`
- `TeamMember`
- `BlogPost`
- `Testimonial`
- `StoreProduct`
- `Order`
- `OrderItem`
- `ContactSubmission`

## Suggested model relations

- `WorkCategory has_many :works`
- `WorkCategory has_many :store_products`
- `TeamGroup has_many :team_members`
- `Order has_many :order_items`
- `StoreProduct has_many :order_items`

## Rails migration order

1. `admin_users`
2. `site_settings`
3. `work_categories`
4. `works`
5. `team_groups`
6. `team_members`
7. `blog_posts`
8. `testimonials`
9. `store_products`
10. `orders`
11. `order_items`
12. `contact_submissions`

## Next implementation step after schema

The next concrete backend step is:

1. bootstrap the Rails API app
2. generate the models above
3. point Next.js to Rails through:
   - `RAILS_API_URL`
   - `RAILS_API_TOKEN`

## Notes

- The schema is intentionally compatible with the current Next.js content shapes.
- The frontend does not need a redesign for this backend migration.
- The initial content seed can be regenerated at any time with:
  - `npm run db:postgres:seed`
