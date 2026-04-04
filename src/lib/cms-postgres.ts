import { type PoolClient } from "pg";

import { withPostgresClient } from "@/lib/postgres";
import {
  type ManagedAdminUser,
  type ManagedBlogPost,
  type ManagedBlogStatus,
  type ManagedContent,
  type ManagedStoreCategory,
  type ManagedStoreOrder,
  type ManagedStoreOrderItem,
  type ManagedStoreOrderStatus,
  type ManagedStoreProduct,
  type ManagedStoreProductStatus,
  type ManagedStoreSettings,
  type ManagedTeamGroup,
  type ManagedTeamMember,
  type ManagedTestimonial,
  type ManagedWork,
  type ManagedWorkCategory,
} from "@/lib/cms-types";
import { clientLogoImages, type LocalizedValue } from "@/lib/site-data";

function localized(ar: unknown, en: unknown): LocalizedValue<string> {
  return {
    ar: typeof ar === "string" ? ar : "",
    en: typeof en === "string" ? en : "",
  };
}

function stringArray(value: unknown) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter((entry): entry is string => typeof entry === "string");
}

function stringValue(value: unknown) {
  return typeof value === "string" ? value : "";
}

function numberValue(value: unknown) {
  return typeof value === "number" && Number.isFinite(value)
    ? value
    : Number(value ?? 0) || 0;
}

function orderStatus(value: unknown): ManagedStoreOrderStatus {
  if (
    value === "pending" ||
    value === "processing" ||
    value === "fulfilled" ||
    value === "cancelled"
  ) {
    return value;
  }

  return "pending";
}

function productStatus(value: unknown): ManagedStoreProductStatus {
  return value === "draft" ? "draft" : "published";
}

function blogStatus(value: unknown): ManagedBlogStatus {
  return value === "draft" ? "draft" : "published";
}

function toIsoDate(value: unknown) {
  if (value instanceof Date) {
    return value.toISOString();
  }

  if (typeof value === "string" && value) {
    return new Date(value).toISOString();
  }

  return new Date().toISOString();
}

function json(value: unknown) {
  return JSON.stringify(value ?? null);
}

async function hasTable(client: PoolClient, tableName: string) {
  const result = await client.query<{ table_name: string | null }>(
    "SELECT to_regclass($1) AS table_name",
    [tableName],
  );

  return Boolean(result.rows[0]?.table_name);
}

async function readWorkCategories(client: PoolClient): Promise<ManagedWorkCategory[]> {
  const result = await client.query(
    `SELECT
      slug,
      title_ar,
      title_en,
      slogan_ar,
      slogan_en,
      description_ar,
      description_en,
      offerings_ar,
      offerings_en,
      accent
    FROM work_categories
    WHERE active = TRUE
    ORDER BY position ASC, slug ASC`,
  );

  return result.rows.map((row) => ({
    accent: stringValue(row.accent),
    description: localized(row.description_ar, row.description_en),
    offerings: {
      ar: stringArray(row.offerings_ar),
      en: stringArray(row.offerings_en),
    },
    slug: stringValue(row.slug),
    slogan: localized(row.slogan_ar, row.slogan_en),
    title: localized(row.title_ar, row.title_en),
  }));
}

async function readWorks(client: PoolClient): Promise<ManagedWork[]> {
  const result = await client.query(
    `SELECT
      slug,
      category_slug,
      title_ar,
      title_en,
      client_ar,
      client_en,
      excerpt_ar,
      excerpt_en,
      summary_ar,
      summary_en,
      cover_image,
      gallery,
      deliverables_ar,
      deliverables_en,
      results_ar,
      results_en
    FROM works
    WHERE published = TRUE
    ORDER BY position ASC, slug ASC`,
  );

  return result.rows.map((row) => ({
    category: stringValue(row.category_slug),
    client: localized(row.client_ar, row.client_en),
    coverImage: stringValue(row.cover_image),
    gallery: stringArray(row.gallery),
    deliverables: {
      ar: stringArray(row.deliverables_ar),
      en: stringArray(row.deliverables_en),
    },
    excerpt: localized(row.excerpt_ar, row.excerpt_en),
    results: {
      ar: stringArray(row.results_ar),
      en: stringArray(row.results_en),
    },
    slug: stringValue(row.slug),
    summary: localized(row.summary_ar, row.summary_en),
    title: localized(row.title_ar, row.title_en),
  }));
}

async function readTeamGroups(client: PoolClient): Promise<ManagedTeamGroup[]> {
  const groupsResult = await client.query(
    `SELECT
      key,
      title_ar,
      title_en,
      description_ar,
      description_en,
      accent
    FROM team_groups
    WHERE active = TRUE
    ORDER BY position ASC, key ASC`,
  );
  const membersResult = await client.query(
    `SELECT
      group_key,
      email,
      name_ar,
      name_en,
      title_ar,
      title_en,
      image,
      instagram,
      linkedin,
      twitter
    FROM team_members
    WHERE active = TRUE
    ORDER BY group_key ASC, position ASC, email ASC`,
  );

  const membersByGroup = new Map<string, ManagedTeamMember[]>();

  for (const row of membersResult.rows) {
    const groupKey = stringValue(row.group_key);
    const items = membersByGroup.get(groupKey) ?? [];

    items.push({
      email: stringValue(row.email),
      image: stringValue(row.image),
      instagram: stringValue(row.instagram),
      linkedin: stringValue(row.linkedin),
      name: localized(row.name_ar, row.name_en),
      title: localized(row.title_ar, row.title_en),
      twitter: stringValue(row.twitter),
    });

    membersByGroup.set(groupKey, items);
  }

  return groupsResult.rows.map((row) => {
    const key = stringValue(row.key);
    const members = membersByGroup.get(key) ?? [];

    return {
      accent: stringValue(row.accent),
      count: members.length,
      description: localized(row.description_ar, row.description_en),
      key,
      members,
      title: localized(row.title_ar, row.title_en),
    };
  });
}

async function readBlogPosts(client: PoolClient): Promise<ManagedBlogPost[]> {
  const result = await client.query(
    `SELECT
      slug,
      section_ar,
      section_en,
      category_ar,
      category_en,
      author_ar,
      author_en,
      read_time_ar,
      read_time_en,
      title_ar,
      title_en,
      excerpt_ar,
      excerpt_en,
      content_ar,
      content_en,
      cover_image,
      status
    FROM blog_posts
    ORDER BY position ASC, slug ASC`,
  );

  return result.rows.map((row) => ({
    author: localized(row.author_ar, row.author_en),
    category: localized(row.category_ar, row.category_en),
    content: localized(row.content_ar, row.content_en),
    coverImage: stringValue(row.cover_image),
    excerpt: localized(row.excerpt_ar, row.excerpt_en),
    readTime: localized(row.read_time_ar, row.read_time_en),
    section: localized(row.section_ar, row.section_en),
    slug: stringValue(row.slug),
    status: blogStatus(row.status),
    title: localized(row.title_ar, row.title_en),
  }));
}

async function readTestimonials(client: PoolClient): Promise<ManagedTestimonial[]> {
  const result = await client.query(
    `SELECT
      author_ar,
      author_en,
      role_ar,
      role_en,
      quote_ar,
      quote_en,
      portrait
    FROM testimonials
    WHERE published = TRUE
    ORDER BY position ASC, id ASC`,
  );

  return result.rows.map((row) => ({
    author: localized(row.author_ar, row.author_en),
    portrait: stringValue(row.portrait),
    quote: localized(row.quote_ar, row.quote_en),
    role: localized(row.role_ar, row.role_en),
  }));
}

async function readClientLogos(client: PoolClient): Promise<string[]> {
  const result = await client.query(
    `SELECT image_path
    FROM client_logos
    WHERE active = TRUE
    ORDER BY position ASC, id ASC`,
  );

  return result.rows.map((row) => stringValue(row.image_path)).filter(Boolean);
}

async function readStoreCategories(client: PoolClient): Promise<ManagedStoreCategory[]> {
  const result = await client.query(
    `SELECT
      slug,
      title_ar,
      title_en,
      description_ar,
      description_en,
      accent
    FROM store_categories
    WHERE active = TRUE
    ORDER BY position ASC, slug ASC`,
  );

  return result.rows.map((row) => ({
    accent: stringValue(row.accent),
    description: localized(row.description_ar, row.description_en),
    slug: stringValue(row.slug),
    title: localized(row.title_ar, row.title_en),
  }));
}

async function readStoreProducts(client: PoolClient): Promise<ManagedStoreProduct[]> {
  const result = await client.query(
    `SELECT
      id,
      category_slug,
      title_ar,
      title_en,
      description_ar,
      description_en,
      details_ar,
      details_en,
      image,
      gallery,
      price,
      sku,
      status
    FROM store_products
    ORDER BY position ASC, id ASC`,
  );

  return result.rows.map((row) => ({
    category: stringValue(row.category_slug),
    description: localized(row.description_ar, row.description_en),
    details: {
      ar: stringArray(row.details_ar),
      en: stringArray(row.details_en),
    },
    gallery: stringArray(row.gallery),
    id: stringValue(row.id),
    image: stringValue(row.image),
    price: numberValue(row.price),
    sku: stringValue(row.sku),
    status: productStatus(row.status),
    title: localized(row.title_ar, row.title_en),
  }));
}

async function readStoreSettings(client: PoolClient): Promise<ManagedStoreSettings | null> {
  const result = await client.query(
    `SELECT
      default_delivery_fee,
      delivery_label_ar,
      delivery_label_en,
      description_ar,
      description_en,
      pickup_label_ar,
      pickup_label_en,
      support_email,
      support_phone,
      title_ar,
      title_en
    FROM store_settings
    WHERE id = 1`,
  );

  const row = result.rows[0];

  if (!row) {
    return null;
  }

  return {
    defaultDeliveryFee: numberValue(row.default_delivery_fee),
    deliveryLabel: localized(row.delivery_label_ar, row.delivery_label_en),
    description: localized(row.description_ar, row.description_en),
    pickupLabel: localized(row.pickup_label_ar, row.pickup_label_en),
    supportEmail: stringValue(row.support_email),
    supportPhone: stringValue(row.support_phone),
    title: localized(row.title_ar, row.title_en),
  };
}

async function readStoreOrders(client: PoolClient): Promise<ManagedStoreOrder[]> {
  const ordersResult = await client.query(
    `SELECT
      id,
      created_at,
      status,
      subtotal,
      total,
      customer_name,
      customer_email,
      customer_phone,
      notes,
      shipping_method,
      shipping_fee,
      delivery_region,
      delivery_city,
      delivery_phone
    FROM store_orders
    ORDER BY created_at DESC, id DESC`,
  );
  const itemsResult = await client.query(
    `SELECT
      order_id,
      item_id,
      name,
      price,
      quantity
    FROM store_order_items
    ORDER BY order_id ASC, position ASC, id ASC`,
  );

  const itemsByOrder = new Map<string, ManagedStoreOrderItem[]>();

  for (const row of itemsResult.rows) {
    const orderId = stringValue(row.order_id);
    const items = itemsByOrder.get(orderId) ?? [];

    items.push({
      id: stringValue(row.item_id),
      name: stringValue(row.name),
      price: numberValue(row.price),
      quantity: Math.max(1, Math.round(numberValue(row.quantity))),
    });

    itemsByOrder.set(orderId, items);
  }

  return ordersResult.rows.map((row) => {
    const shippingMethod = row.shipping_method === "delivery" ? "delivery" : "pickup";

    return {
      createdAt: toIsoDate(row.created_at),
      customer: {
        email: stringValue(row.customer_email),
        name: stringValue(row.customer_name),
        phone: stringValue(row.customer_phone),
      },
      id: stringValue(row.id),
      items: itemsByOrder.get(stringValue(row.id)) ?? [],
      notes: stringValue(row.notes),
      shipping: {
        address:
          shippingMethod === "delivery"
            ? {
                city: stringValue(row.delivery_city),
                phone: stringValue(row.delivery_phone),
                region: stringValue(row.delivery_region),
              }
            : undefined,
        fee: numberValue(row.shipping_fee),
        method: shippingMethod,
      },
      status: orderStatus(row.status),
      subtotal: numberValue(row.subtotal),
      total: numberValue(row.total),
    };
  });
}

async function readAdminUsers(client: PoolClient): Promise<ManagedAdminUser[]> {
  const result = await client.query(
    `SELECT
      id,
      email,
      name,
      title,
      phone,
      notes,
      password,
      role
    FROM admin_users
    WHERE active = TRUE
    ORDER BY created_at ASC, id ASC`,
  );

  return result.rows.map((row) => ({
    email: stringValue(row.email),
    id: stringValue(row.id),
    name: stringValue(row.name),
    notes: stringValue(row.notes),
    password: stringValue(row.password),
    phone: stringValue(row.phone),
    role:
      row.role === "site_admin" ||
      row.role === "store_manager" ||
      row.role === "writer"
        ? row.role
        : "writer",
    title: stringValue(row.title),
  }));
}

export async function readManagedContentFromPostgres() {
  return withPostgresClient(async (client) => {
    const hasClientLogosTable = await hasTable(client, "client_logos");
    const [
      users,
      workCategories,
      works,
      teamGroups,
      blogPosts,
      testimonials,
      clientLogos,
      storeCategories,
      storeProducts,
      storeSettings,
      storeOrders,
    ] = await Promise.all([
      readAdminUsers(client),
      readWorkCategories(client),
      readWorks(client),
      readTeamGroups(client),
      readBlogPosts(client),
      readTestimonials(client),
      hasClientLogosTable ? readClientLogos(client) : Promise.resolve([]),
      readStoreCategories(client),
      readStoreProducts(client),
      readStoreSettings(client),
      readStoreOrders(client),
    ]);

    const isEmpty =
      users.length === 0 &&
      workCategories.length === 0 &&
      works.length === 0 &&
      teamGroups.length === 0 &&
      blogPosts.length === 0 &&
      testimonials.length === 0 &&
      clientLogos.length === 0 &&
      storeCategories.length === 0 &&
      storeProducts.length === 0 &&
      !storeSettings &&
      storeOrders.length === 0;

    if (isEmpty) {
      return null;
    }

    return {
      blogPosts,
      clientLogos: hasClientLogosTable ? clientLogos : [...clientLogoImages],
      initialized: true,
      storeCategories,
      storeOrders,
      storeProducts,
      storeSettings:
        storeSettings ??
        ({
          defaultDeliveryFee: 0,
          deliveryLabel: { ar: "", en: "" },
          description: { ar: "", en: "" },
          pickupLabel: { ar: "", en: "" },
          supportEmail: "",
          supportPhone: "",
          title: { ar: "", en: "" },
        } satisfies ManagedStoreSettings),
      teamGroups,
      testimonials,
      users,
      workCategories,
      works,
    } satisfies ManagedContent;
  });
}

async function truncateContentTables(client: PoolClient) {
  const tables = [
    "store_order_items",
    "store_orders",
    "store_products",
    "store_categories",
    "store_settings",
    "testimonials",
    "blog_posts",
    "team_members",
    "team_groups",
    "works",
    "work_categories",
    "admin_users",
  ];

  if (await hasTable(client, "client_logos")) {
    tables.splice(5, 0, "client_logos");
  }

  await client.query(
    `TRUNCATE TABLE
      ${tables.join(",\n      ")}
    RESTART IDENTITY CASCADE`,
  );
}

export async function writeManagedContentToPostgres(content: ManagedContent) {
  await withPostgresClient(async (client) => {
    await client.query("BEGIN");

    try {
      const hasClientLogosTable = await hasTable(client, "client_logos");
      await truncateContentTables(client);

      for (const [index, user] of content.users.entries()) {
        await client.query(
          `INSERT INTO admin_users (
            id,
            email,
            name,
            title,
            phone,
            notes,
            password,
            role,
            active,
            created_at,
            updated_at
          ) VALUES (
            $1, $2, $3, $4, $5, $6, $7, $8, TRUE, NOW() + ($9 * INTERVAL '1 second'), NOW()
          )`,
          [
            user.id,
            user.email,
            user.name,
            user.title,
            user.phone,
            user.notes,
            user.password,
            user.role,
            index,
          ],
        );
      }

      for (const [index, category] of content.workCategories.entries()) {
        await client.query(
          `INSERT INTO work_categories (
            slug,
            title_ar,
            title_en,
            slogan_ar,
            slogan_en,
            description_ar,
            description_en,
            offerings_ar,
            offerings_en,
            accent,
            position,
            active
          ) VALUES (
            $1, $2, $3, $4, $5, $6, $7, $8::jsonb, $9::jsonb, $10, $11, TRUE
          )`,
          [
            category.slug,
            category.title.ar,
            category.title.en,
            category.slogan.ar,
            category.slogan.en,
            category.description.ar,
            category.description.en,
            json(category.offerings.ar),
            json(category.offerings.en),
            category.accent,
            index,
          ],
        );
      }

      for (const [index, work] of content.works.entries()) {
        await client.query(
          `INSERT INTO works (
            slug,
            category_slug,
            title_ar,
            title_en,
            client_ar,
            client_en,
            excerpt_ar,
            excerpt_en,
            summary_ar,
            summary_en,
            cover_image,
            gallery,
            deliverables_ar,
            deliverables_en,
            results_ar,
            results_en,
            position,
            published
          ) VALUES (
            $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12::jsonb, $13::jsonb, $14::jsonb, $15::jsonb, $16::jsonb, $17, TRUE
          )`,
          [
            work.slug,
            work.category,
            work.title.ar,
            work.title.en,
            work.client.ar,
            work.client.en,
            work.excerpt.ar,
            work.excerpt.en,
            work.summary.ar,
            work.summary.en,
            work.coverImage ?? "",
            json(work.gallery),
            json(work.deliverables.ar),
            json(work.deliverables.en),
            json(work.results.ar),
            json(work.results.en),
            index,
          ],
        );
      }

      for (const [index, group] of content.teamGroups.entries()) {
        await client.query(
          `INSERT INTO team_groups (
            key,
            title_ar,
            title_en,
            description_ar,
            description_en,
            accent,
            position,
            active
          ) VALUES (
            $1, $2, $3, $4, $5, $6, $7, TRUE
          )`,
          [
            group.key,
            group.title.ar,
            group.title.en,
            group.description.ar,
            group.description.en,
            group.accent,
            index,
          ],
        );

        for (const [memberIndex, member] of group.members.entries()) {
          await client.query(
            `INSERT INTO team_members (
              email,
              group_key,
              name_ar,
              name_en,
              title_ar,
              title_en,
              image,
              instagram,
              linkedin,
              twitter,
              position,
              active
            ) VALUES (
              $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, TRUE
            )`,
            [
              member.email,
              group.key,
              member.name.ar,
              member.name.en,
              member.title.ar,
              member.title.en,
              member.image,
              member.instagram,
              member.linkedin,
              member.twitter,
              memberIndex,
            ],
          );
        }
      }

      for (const [index, post] of content.blogPosts.entries()) {
        await client.query(
          `INSERT INTO blog_posts (
            slug,
            section_ar,
            section_en,
            category_ar,
            category_en,
            author_ar,
            author_en,
            read_time_ar,
            read_time_en,
            title_ar,
            title_en,
            excerpt_ar,
            excerpt_en,
            content_ar,
            content_en,
            cover_image,
            status,
            published_at,
            position
          ) VALUES (
            $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19
          )`,
          [
            post.slug,
            post.section.ar,
            post.section.en,
            post.category.ar,
            post.category.en,
            post.author.ar,
            post.author.en,
            post.readTime.ar,
            post.readTime.en,
            post.title.ar,
            post.title.en,
            post.excerpt.ar,
            post.excerpt.en,
            post.content.ar,
            post.content.en,
            post.coverImage ?? "",
            post.status,
            post.status === "published" ? new Date().toISOString() : null,
            index,
          ],
        );
      }

      for (const [index, testimonial] of content.testimonials.entries()) {
        await client.query(
          `INSERT INTO testimonials (
            author_ar,
            author_en,
            role_ar,
            role_en,
            quote_ar,
            quote_en,
            portrait,
            position,
            published
          ) VALUES (
            $1, $2, $3, $4, $5, $6, $7, $8, TRUE
          )`,
          [
            testimonial.author.ar,
            testimonial.author.en,
            testimonial.role.ar,
            testimonial.role.en,
            testimonial.quote.ar,
            testimonial.quote.en,
            testimonial.portrait,
            index,
          ],
        );
      }

      if (hasClientLogosTable) {
        for (const [index, clientLogo] of content.clientLogos.entries()) {
          await client.query(
            `INSERT INTO client_logos (
              image_path,
              position,
              active
            ) VALUES (
              $1, $2, TRUE
            )`,
            [clientLogo, index],
          );
        }
      }

      for (const [index, category] of content.storeCategories.entries()) {
        await client.query(
          `INSERT INTO store_categories (
            slug,
            title_ar,
            title_en,
            description_ar,
            description_en,
            accent,
            position,
            active
          ) VALUES (
            $1, $2, $3, $4, $5, $6, $7, TRUE
          )`,
          [
            category.slug,
            category.title.ar,
            category.title.en,
            category.description.ar,
            category.description.en,
            category.accent,
            index,
          ],
        );
      }

      await client.query(
        `INSERT INTO store_settings (
          id,
          default_delivery_fee,
          delivery_label_ar,
          delivery_label_en,
          description_ar,
          description_en,
          pickup_label_ar,
          pickup_label_en,
          support_email,
          support_phone,
          title_ar,
          title_en,
          updated_at
        ) VALUES (
          1, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, NOW()
        )`,
        [
          content.storeSettings.defaultDeliveryFee,
          content.storeSettings.deliveryLabel.ar,
          content.storeSettings.deliveryLabel.en,
          content.storeSettings.description.ar,
          content.storeSettings.description.en,
          content.storeSettings.pickupLabel.ar,
          content.storeSettings.pickupLabel.en,
          content.storeSettings.supportEmail,
          content.storeSettings.supportPhone,
          content.storeSettings.title.ar,
          content.storeSettings.title.en,
        ],
      );

      for (const [index, product] of content.storeProducts.entries()) {
        await client.query(
          `INSERT INTO store_products (
            id,
            category_slug,
            sku,
            title_ar,
            title_en,
            description_ar,
            description_en,
            details_ar,
            details_en,
            image,
            gallery,
            price,
            status,
            position
          ) VALUES (
            $1, $2, $3, $4, $5, $6, $7, $8::jsonb, $9::jsonb, $10, $11::jsonb, $12, $13, $14
          )`,
          [
            product.id,
            product.category,
            product.sku,
            product.title.ar,
            product.title.en,
            product.description.ar,
            product.description.en,
            json(product.details.ar),
            json(product.details.en),
            product.image,
            json(product.gallery),
            product.price,
            product.status,
            index,
          ],
        );
      }

      for (const order of content.storeOrders) {
        await client.query(
          `INSERT INTO store_orders (
            id,
            created_at,
            status,
            subtotal,
            total,
            customer_name,
            customer_email,
            customer_phone,
            notes,
            shipping_method,
            shipping_fee,
            delivery_region,
            delivery_city,
            delivery_phone,
            updated_at
          ) VALUES (
            $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, NOW()
          )`,
          [
            order.id,
            order.createdAt,
            order.status,
            order.subtotal,
            order.total,
            order.customer.name,
            order.customer.email,
            order.customer.phone,
            order.notes,
            order.shipping.method,
            order.shipping.fee,
            order.shipping.address?.region ?? "",
            order.shipping.address?.city ?? "",
            order.shipping.address?.phone ?? "",
          ],
        );

        for (const [itemIndex, item] of order.items.entries()) {
          await client.query(
            `INSERT INTO store_order_items (
              order_id,
              item_id,
              name,
              price,
              quantity,
              position
            ) VALUES (
              $1, $2, $3, $4, $5, $6
            )`,
            [
              order.id,
              item.id,
              item.name,
              item.price,
              item.quantity,
              itemIndex,
            ],
          );
        }
      }

      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    }
  });
}
