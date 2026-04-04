CREATE EXTENSION IF NOT EXISTS "citext";

CREATE TABLE admin_users (
  id TEXT PRIMARY KEY,
  email CITEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  title TEXT NOT NULL DEFAULT '',
  phone TEXT NOT NULL DEFAULT '',
  notes TEXT NOT NULL DEFAULT '',
  password TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'writer',
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT admin_users_role_check CHECK (
    role IN ('writer', 'store_manager', 'site_admin')
  )
);

CREATE TABLE work_categories (
  slug TEXT PRIMARY KEY,
  title_ar TEXT NOT NULL,
  title_en TEXT NOT NULL,
  slogan_ar TEXT NOT NULL,
  slogan_en TEXT NOT NULL,
  description_ar TEXT NOT NULL,
  description_en TEXT NOT NULL,
  offerings_ar JSONB NOT NULL DEFAULT '[]'::jsonb,
  offerings_en JSONB NOT NULL DEFAULT '[]'::jsonb,
  accent TEXT NOT NULL,
  position INTEGER NOT NULL DEFAULT 0,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_work_categories_active_position
  ON work_categories(active, position, slug);

CREATE TABLE works (
  slug TEXT PRIMARY KEY,
  category_slug TEXT NOT NULL REFERENCES work_categories(slug) ON DELETE RESTRICT,
  title_ar TEXT NOT NULL,
  title_en TEXT NOT NULL,
  client_ar TEXT NOT NULL,
  client_en TEXT NOT NULL,
  excerpt_ar TEXT NOT NULL,
  excerpt_en TEXT NOT NULL,
  summary_ar TEXT NOT NULL,
  summary_en TEXT NOT NULL,
  cover_image TEXT NOT NULL DEFAULT '',
  gallery JSONB NOT NULL DEFAULT '[]'::jsonb,
  deliverables_ar JSONB NOT NULL DEFAULT '[]'::jsonb,
  deliverables_en JSONB NOT NULL DEFAULT '[]'::jsonb,
  results_ar JSONB NOT NULL DEFAULT '[]'::jsonb,
  results_en JSONB NOT NULL DEFAULT '[]'::jsonb,
  position INTEGER NOT NULL DEFAULT 0,
  published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_works_category_position
  ON works(category_slug, position, slug);
CREATE INDEX idx_works_published_position
  ON works(published, position, slug);

CREATE TABLE team_groups (
  key TEXT PRIMARY KEY,
  title_ar TEXT NOT NULL,
  title_en TEXT NOT NULL,
  description_ar TEXT NOT NULL,
  description_en TEXT NOT NULL,
  accent TEXT NOT NULL,
  position INTEGER NOT NULL DEFAULT 0,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_team_groups_active_position
  ON team_groups(active, position, key);

CREATE TABLE team_members (
  email CITEXT PRIMARY KEY,
  group_key TEXT NOT NULL REFERENCES team_groups(key) ON DELETE CASCADE,
  name_ar TEXT NOT NULL,
  name_en TEXT NOT NULL,
  title_ar TEXT NOT NULL,
  title_en TEXT NOT NULL,
  image TEXT NOT NULL DEFAULT '',
  instagram TEXT NOT NULL DEFAULT '',
  linkedin TEXT NOT NULL DEFAULT '',
  twitter TEXT NOT NULL DEFAULT '',
  position INTEGER NOT NULL DEFAULT 0,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_team_members_group_position
  ON team_members(group_key, position, email);
CREATE INDEX idx_team_members_active_position
  ON team_members(active, position, email);

CREATE TABLE blog_posts (
  slug TEXT PRIMARY KEY,
  section_ar TEXT NOT NULL,
  section_en TEXT NOT NULL,
  category_ar TEXT NOT NULL,
  category_en TEXT NOT NULL,
  author_ar TEXT NOT NULL,
  author_en TEXT NOT NULL,
  read_time_ar TEXT NOT NULL,
  read_time_en TEXT NOT NULL,
  title_ar TEXT NOT NULL,
  title_en TEXT NOT NULL,
  excerpt_ar TEXT NOT NULL,
  excerpt_en TEXT NOT NULL,
  content_ar TEXT NOT NULL DEFAULT '',
  content_en TEXT NOT NULL DEFAULT '',
  cover_image TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'draft',
  published_at TIMESTAMPTZ,
  position INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT blog_posts_status_check CHECK (
    status IN ('draft', 'published')
  )
);

CREATE INDEX idx_blog_posts_status_position
  ON blog_posts(status, position, slug);
CREATE INDEX idx_blog_posts_published_at
  ON blog_posts(published_at DESC NULLS LAST);

CREATE TABLE testimonials (
  id BIGSERIAL PRIMARY KEY,
  author_ar TEXT NOT NULL,
  author_en TEXT NOT NULL,
  role_ar TEXT NOT NULL,
  role_en TEXT NOT NULL,
  quote_ar TEXT NOT NULL,
  quote_en TEXT NOT NULL,
  portrait TEXT NOT NULL DEFAULT '',
  position INTEGER NOT NULL DEFAULT 0,
  published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_testimonials_published_position
  ON testimonials(published, position, id);

CREATE TABLE client_logos (
  id BIGSERIAL PRIMARY KEY,
  image_path TEXT NOT NULL,
  position INTEGER NOT NULL DEFAULT 0,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_client_logos_active_position
  ON client_logos(active, position, id);

CREATE TABLE store_categories (
  slug TEXT PRIMARY KEY,
  title_ar TEXT NOT NULL,
  title_en TEXT NOT NULL,
  description_ar TEXT NOT NULL,
  description_en TEXT NOT NULL,
  accent TEXT NOT NULL,
  position INTEGER NOT NULL DEFAULT 0,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_store_categories_active_position
  ON store_categories(active, position, slug);

CREATE TABLE store_settings (
  id SMALLINT PRIMARY KEY,
  default_delivery_fee NUMERIC(10, 2) NOT NULL DEFAULT 0,
  delivery_label_ar TEXT NOT NULL,
  delivery_label_en TEXT NOT NULL,
  description_ar TEXT NOT NULL,
  description_en TEXT NOT NULL,
  pickup_label_ar TEXT NOT NULL,
  pickup_label_en TEXT NOT NULL,
  support_email TEXT NOT NULL DEFAULT '',
  support_phone TEXT NOT NULL DEFAULT '',
  title_ar TEXT NOT NULL,
  title_en TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT store_settings_singleton_check CHECK (id = 1)
);

CREATE TABLE store_products (
  id TEXT PRIMARY KEY,
  category_slug TEXT NOT NULL REFERENCES store_categories(slug) ON DELETE RESTRICT,
  sku TEXT NOT NULL UNIQUE,
  title_ar TEXT NOT NULL,
  title_en TEXT NOT NULL,
  description_ar TEXT NOT NULL,
  description_en TEXT NOT NULL,
  details_ar JSONB NOT NULL DEFAULT '[]'::jsonb,
  details_en JSONB NOT NULL DEFAULT '[]'::jsonb,
  image TEXT NOT NULL DEFAULT '',
  gallery JSONB NOT NULL DEFAULT '[]'::jsonb,
  price NUMERIC(10, 2) NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'draft',
  position INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT store_products_status_check CHECK (
    status IN ('draft', 'published')
  )
);

CREATE INDEX idx_store_products_category_position
  ON store_products(category_slug, position, id);
CREATE INDEX idx_store_products_status_position
  ON store_products(status, position, id);

CREATE TABLE store_orders (
  id TEXT PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  status TEXT NOT NULL DEFAULT 'pending',
  subtotal NUMERIC(10, 2) NOT NULL DEFAULT 0,
  total NUMERIC(10, 2) NOT NULL DEFAULT 0,
  customer_name TEXT NOT NULL,
  customer_email CITEXT NOT NULL,
  customer_phone TEXT NOT NULL DEFAULT '',
  notes TEXT NOT NULL DEFAULT '',
  shipping_method TEXT NOT NULL DEFAULT 'pickup',
  shipping_fee NUMERIC(10, 2) NOT NULL DEFAULT 0,
  delivery_region TEXT NOT NULL DEFAULT '',
  delivery_city TEXT NOT NULL DEFAULT '',
  delivery_phone TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT store_orders_status_check CHECK (
    status IN ('pending', 'processing', 'fulfilled', 'cancelled')
  ),
  CONSTRAINT store_orders_shipping_method_check CHECK (
    shipping_method IN ('pickup', 'delivery')
  )
);

CREATE INDEX idx_store_orders_status_created_at
  ON store_orders(status, created_at DESC, id);
CREATE INDEX idx_store_orders_customer_email
  ON store_orders(customer_email);

CREATE TABLE store_order_items (
  id BIGSERIAL PRIMARY KEY,
  order_id TEXT NOT NULL REFERENCES store_orders(id) ON DELETE CASCADE,
  item_id TEXT NOT NULL,
  name TEXT NOT NULL,
  price NUMERIC(10, 2) NOT NULL DEFAULT 0,
  quantity INTEGER NOT NULL DEFAULT 1,
  position INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT store_order_items_quantity_check CHECK (quantity > 0)
);

CREATE INDEX idx_store_order_items_order_position
  ON store_order_items(order_id, position, id);
CREATE INDEX idx_store_order_items_item_id
  ON store_order_items(item_id);

CREATE TABLE contact_submissions (
  id BIGSERIAL PRIMARY KEY,
  purpose TEXT NOT NULL DEFAULT '',
  name TEXT NOT NULL,
  email CITEXT NOT NULL,
  phone TEXT NOT NULL DEFAULT '',
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_contact_submissions_status_created_at
  ON contact_submissions(status, created_at DESC, id);
