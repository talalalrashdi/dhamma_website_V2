import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const projectRoot = process.cwd();
const contentPath = path.join(projectRoot, "content", "admin-content.json");
const outputPath = path.join(
  projectRoot,
  "database",
  "postgresql",
  "002_seed_content.sql",
);

function toSqlString(value) {
  if (value === null || value === undefined) {
    return "NULL";
  }

  return `'${String(value).replaceAll("'", "''")}'`;
}

function toSqlNumber(value) {
  const number = Number(value);
  return Number.isFinite(number) ? String(number) : "0";
}

function toSqlJson(value) {
  return `${toSqlString(JSON.stringify(value ?? null))}::jsonb`;
}

function section(title) {
  return ["", `-- ${title}`];
}

function readLocalized(value, fallback = "") {
  const localized = value && typeof value === "object" ? value : {};

  return {
    ar:
      typeof localized.ar === "string" && localized.ar.trim()
        ? localized.ar
        : fallback,
    en:
      typeof localized.en === "string" && localized.en.trim()
        ? localized.en
        : fallback,
  };
}

function readStringArray(value) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter((entry) => typeof entry === "string");
}

function buildInsert(table, columns, values) {
  return `INSERT INTO ${table} (
  ${columns.join(",\n  ")}
) VALUES (
  ${values.join(",\n  ")}
);`;
}

function buildBlogPublishedAt(status) {
  return status === "published" ? "NOW()" : "NULL";
}

async function main() {
  const rawContent = await readFile(contentPath, "utf8");
  const content = JSON.parse(rawContent);

  const lines = [
    "-- Generated from content/admin-content.json",
    "BEGIN;",
    "",
    "TRUNCATE TABLE",
    "  store_order_items,",
    "  store_orders,",
    "  store_products,",
    "  store_categories,",
    "  store_settings,",
    "  client_logos,",
    "  testimonials,",
    "  blog_posts,",
    "  team_members,",
    "  team_groups,",
    "  works,",
    "  work_categories,",
    "  admin_users",
    "RESTART IDENTITY CASCADE;",
  ];

  lines.push(...section("Admin users"));
  for (const user of content.users ?? []) {
    lines.push(
      buildInsert(
        "admin_users",
        [
          "id",
          "email",
          "name",
          "title",
          "phone",
          "notes",
          "password",
          "role",
          "active",
        ],
        [
          toSqlString(user.id),
          toSqlString(user.email),
          toSqlString(user.name),
          toSqlString(user.title ?? ""),
          toSqlString(user.phone ?? ""),
          toSqlString(user.notes ?? ""),
          toSqlString(user.password),
          toSqlString(user.role ?? "writer"),
          "TRUE",
        ],
      ),
    );
  }

  lines.push(...section("Work categories"));
  for (const [index, category] of (content.workCategories ?? []).entries()) {
    const title = readLocalized(category.title, "تصنيف أعمال");
    const slogan = readLocalized(category.slogan, "");
    const description = readLocalized(category.description, "");
    const offerings = category.offerings ?? {};

    lines.push(
      buildInsert(
        "work_categories",
        [
          "slug",
          "title_ar",
          "title_en",
          "slogan_ar",
          "slogan_en",
          "description_ar",
          "description_en",
          "offerings_ar",
          "offerings_en",
          "accent",
          "position",
          "active",
        ],
        [
          toSqlString(category.slug),
          toSqlString(title.ar),
          toSqlString(title.en),
          toSqlString(slogan.ar),
          toSqlString(slogan.en),
          toSqlString(description.ar),
          toSqlString(description.en),
          toSqlJson(readStringArray(offerings.ar)),
          toSqlJson(readStringArray(offerings.en)),
          toSqlString(category.accent ?? ""),
          String(index),
          "TRUE",
        ],
      ),
    );
  }

  lines.push(...section("Works"));
  for (const [index, work] of (content.works ?? []).entries()) {
    const title = readLocalized(work.title, "عمل جديد");
    const client = readLocalized(work.client, "اسم الجهة");
    const excerpt = readLocalized(work.excerpt, "");
    const summary = readLocalized(work.summary, "");
    const deliverables = work.deliverables ?? {};
    const results = work.results ?? {};

    lines.push(
      buildInsert(
        "works",
        [
          "slug",
          "category_slug",
          "title_ar",
          "title_en",
          "client_ar",
          "client_en",
          "excerpt_ar",
          "excerpt_en",
          "summary_ar",
          "summary_en",
          "cover_image",
          "gallery",
          "deliverables_ar",
          "deliverables_en",
          "results_ar",
          "results_en",
          "position",
          "published",
        ],
        [
          toSqlString(work.slug),
          toSqlString(work.category),
          toSqlString(title.ar),
          toSqlString(title.en),
          toSqlString(client.ar),
          toSqlString(client.en),
          toSqlString(excerpt.ar),
          toSqlString(excerpt.en),
          toSqlString(summary.ar),
          toSqlString(summary.en),
          toSqlString(work.coverImage ?? ""),
          toSqlJson(readStringArray(work.gallery)),
          toSqlJson(readStringArray(deliverables.ar)),
          toSqlJson(readStringArray(deliverables.en)),
          toSqlJson(readStringArray(results.ar)),
          toSqlJson(readStringArray(results.en)),
          String(index),
          "TRUE",
        ],
      ),
    );
  }

  lines.push(...section("Team groups"));
  for (const [groupIndex, group] of (content.teamGroups ?? []).entries()) {
    const title = readLocalized(group.title, "قسم");
    const description = readLocalized(group.description, "");

    lines.push(
      buildInsert(
        "team_groups",
        [
          "key",
          "title_ar",
          "title_en",
          "description_ar",
          "description_en",
          "accent",
          "position",
          "active",
        ],
        [
          toSqlString(group.key),
          toSqlString(title.ar),
          toSqlString(title.en),
          toSqlString(description.ar),
          toSqlString(description.en),
          toSqlString(group.accent ?? ""),
          String(groupIndex),
          "TRUE",
        ],
      ),
    );

    for (const [memberIndex, member] of (group.members ?? []).entries()) {
      const name = readLocalized(member.name, "عضو فريق");
      const memberTitle = readLocalized(member.title, "");

      lines.push(
        buildInsert(
          "team_members",
          [
            "email",
            "group_key",
            "name_ar",
            "name_en",
            "title_ar",
            "title_en",
            "image",
            "instagram",
            "linkedin",
            "twitter",
            "position",
            "active",
          ],
          [
            toSqlString(member.email),
            toSqlString(group.key),
            toSqlString(name.ar),
            toSqlString(name.en),
            toSqlString(memberTitle.ar),
            toSqlString(memberTitle.en),
            toSqlString(member.image ?? ""),
            toSqlString(member.instagram ?? ""),
            toSqlString(member.linkedin ?? ""),
            toSqlString(member.twitter ?? ""),
            String(memberIndex),
            "TRUE",
          ],
        ),
      );
    }
  }

  lines.push(...section("Blog posts"));
  for (const [index, post] of (content.blogPosts ?? []).entries()) {
    const sectionValue = readLocalized(post.section, "");
    const category = readLocalized(post.category, "");
    const author = readLocalized(post.author, "");
    const readTime = readLocalized(post.readTime, "");
    const title = readLocalized(post.title, "تدوينة جديدة");
    const excerpt = readLocalized(post.excerpt, "");
    const body = readLocalized(post.content, "");
    const status = post.status === "published" ? "published" : "draft";

    lines.push(
      buildInsert(
        "blog_posts",
        [
          "slug",
          "section_ar",
          "section_en",
          "category_ar",
          "category_en",
          "author_ar",
          "author_en",
          "read_time_ar",
          "read_time_en",
          "title_ar",
          "title_en",
          "excerpt_ar",
          "excerpt_en",
          "content_ar",
          "content_en",
          "cover_image",
          "status",
          "published_at",
          "position",
        ],
        [
          toSqlString(post.slug),
          toSqlString(sectionValue.ar),
          toSqlString(sectionValue.en),
          toSqlString(category.ar),
          toSqlString(category.en),
          toSqlString(author.ar),
          toSqlString(author.en),
          toSqlString(readTime.ar),
          toSqlString(readTime.en),
          toSqlString(title.ar),
          toSqlString(title.en),
          toSqlString(excerpt.ar),
          toSqlString(excerpt.en),
          toSqlString(body.ar),
          toSqlString(body.en),
          toSqlString(post.coverImage ?? ""),
          toSqlString(status),
          buildBlogPublishedAt(status),
          String(index),
        ],
      ),
    );
  }

  lines.push(...section("Testimonials"));
  for (const [index, testimonial] of (content.testimonials ?? []).entries()) {
    const author = readLocalized(testimonial.author, "");
    const role = readLocalized(testimonial.role, "");
    const quote = readLocalized(testimonial.quote, "");

    lines.push(
      buildInsert(
        "testimonials",
        [
          "author_ar",
          "author_en",
          "role_ar",
          "role_en",
          "quote_ar",
          "quote_en",
          "portrait",
          "position",
          "published",
        ],
        [
          toSqlString(author.ar),
          toSqlString(author.en),
          toSqlString(role.ar),
          toSqlString(role.en),
          toSqlString(quote.ar),
          toSqlString(quote.en),
          toSqlString(testimonial.portrait ?? ""),
          String(index),
          "TRUE",
        ],
      ),
    );
  }

  lines.push(...section("Client logos"));
  for (const [index, clientLogo] of (content.clientLogos ?? []).entries()) {
    lines.push(
      buildInsert(
        "client_logos",
        ["image_path", "position", "active"],
        [toSqlString(clientLogo), String(index), "TRUE"],
      ),
    );
  }

  lines.push(...section("Store categories"));
  for (const [index, category] of (content.storeCategories ?? []).entries()) {
    const title = readLocalized(category.title, "تصنيف متجر");
    const description = readLocalized(category.description, "");

    lines.push(
      buildInsert(
        "store_categories",
        [
          "slug",
          "title_ar",
          "title_en",
          "description_ar",
          "description_en",
          "accent",
          "position",
          "active",
        ],
        [
          toSqlString(category.slug),
          toSqlString(title.ar),
          toSqlString(title.en),
          toSqlString(description.ar),
          toSqlString(description.en),
          toSqlString(category.accent ?? ""),
          String(index),
          "TRUE",
        ],
      ),
    );
  }

  lines.push(...section("Store settings"));
  {
    const settings = content.storeSettings ?? {};
    const title = readLocalized(settings.title, "");
    const description = readLocalized(settings.description, "");
    const deliveryLabel = readLocalized(settings.deliveryLabel, "");
    const pickupLabel = readLocalized(settings.pickupLabel, "");

    lines.push(
      buildInsert(
        "store_settings",
        [
          "id",
          "default_delivery_fee",
          "delivery_label_ar",
          "delivery_label_en",
          "description_ar",
          "description_en",
          "pickup_label_ar",
          "pickup_label_en",
          "support_email",
          "support_phone",
          "title_ar",
          "title_en",
        ],
        [
          "1",
          toSqlNumber(settings.defaultDeliveryFee),
          toSqlString(deliveryLabel.ar),
          toSqlString(deliveryLabel.en),
          toSqlString(description.ar),
          toSqlString(description.en),
          toSqlString(pickupLabel.ar),
          toSqlString(pickupLabel.en),
          toSqlString(settings.supportEmail ?? ""),
          toSqlString(settings.supportPhone ?? ""),
          toSqlString(title.ar),
          toSqlString(title.en),
        ],
      ),
    );
  }

  lines.push(...section("Store products"));
  for (const [index, product] of (content.storeProducts ?? []).entries()) {
    const title = readLocalized(product.title, "منتج جديد");
    const description = readLocalized(product.description, "");
    const details = product.details ?? {};
    const status = product.status === "draft" ? "draft" : "published";

    lines.push(
      buildInsert(
        "store_products",
        [
          "id",
          "category_slug",
          "sku",
          "title_ar",
          "title_en",
          "description_ar",
          "description_en",
          "details_ar",
          "details_en",
          "image",
          "gallery",
          "price",
          "status",
          "position",
        ],
        [
          toSqlString(product.id),
          toSqlString(product.category),
          toSqlString(product.sku),
          toSqlString(title.ar),
          toSqlString(title.en),
          toSqlString(description.ar),
          toSqlString(description.en),
          toSqlJson(readStringArray(details.ar)),
          toSqlJson(readStringArray(details.en)),
          toSqlString(product.image ?? ""),
          toSqlJson(readStringArray(product.gallery)),
          toSqlNumber(product.price),
          toSqlString(status),
          String(index),
        ],
      ),
    );
  }

  lines.push(...section("Store orders"));
  for (const order of content.storeOrders ?? []) {
    lines.push(
      buildInsert(
        "store_orders",
        [
          "id",
          "created_at",
          "status",
          "subtotal",
          "total",
          "customer_name",
          "customer_email",
          "customer_phone",
          "notes",
          "shipping_method",
          "shipping_fee",
          "delivery_region",
          "delivery_city",
          "delivery_phone",
        ],
        [
          toSqlString(order.id),
          toSqlString(order.createdAt),
          toSqlString(order.status ?? "pending"),
          toSqlNumber(order.subtotal),
          toSqlNumber(order.total),
          toSqlString(order.customer?.name ?? ""),
          toSqlString(order.customer?.email ?? ""),
          toSqlString(order.customer?.phone ?? ""),
          toSqlString(order.notes ?? ""),
          toSqlString(order.shipping?.method ?? "pickup"),
          toSqlNumber(order.shipping?.fee),
          toSqlString(order.shipping?.address?.region ?? ""),
          toSqlString(order.shipping?.address?.city ?? ""),
          toSqlString(order.shipping?.address?.phone ?? ""),
        ],
      ),
    );

    for (const [itemIndex, item] of (order.items ?? []).entries()) {
      lines.push(
        buildInsert(
          "store_order_items",
          [
            "order_id",
            "item_id",
            "name",
            "price",
            "quantity",
            "position",
          ],
          [
            toSqlString(order.id),
            toSqlString(item.id),
            toSqlString(item.name),
            toSqlNumber(item.price),
            String(Math.max(1, Math.round(Number(item.quantity) || 1))),
            String(itemIndex),
          ],
        ),
      );
    }
  }

  lines.push("", "COMMIT;", "");

  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, lines.join("\n"), "utf8");

  console.log(`Generated PostgreSQL seed at ${outputPath}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
