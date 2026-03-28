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

const workCategories = [
  {
    slug: "creative-writing",
    accent: "from-[#1E464F] via-[#455D65] to-[#EACF9B]",
    title: {
      ar: "الكتابة الإبداعية",
      en: "Creative Writing",
    },
    slogan: {
      ar: "نستقصي المصادر، نصيغ التراكيب، ونجوِّد المعنى.",
      en: "We research deeply, shape language carefully, and refine meaning.",
    },
    description: {
      ar: "نكتب محتوى فريدًا يلتقط صوت العلامة ويخاطب الفئة المستهدفة بلغة دقيقة ومقنعة.",
      en: "We craft distinctive content that captures brand voice and speaks to the right audience with precision.",
    },
    offerings: {
      ar: [
        "تسمية العلامات التجارية",
        "قصص العلامات التجارية",
        "الشعارات اللفظية",
        "دليل صوت العلامة",
        "المدونات",
        "نصوص المحتوى السمعي والبصري",
        "كتابة تجربة المستخدم",
        "الكتابة الصحفية",
        "الكتابة الرسمية",
        "التقارير السنوية",
        "الترجمة والتوطين اللغوي",
      ],
      en: [
        "Brand naming",
        "Brand storytelling",
        "Verbal identities",
        "Tone of voice guidelines",
        "Blogs",
        "Audio and video scripts",
        "UX writing",
        "Journalistic writing",
        "Formal writing",
        "Annual reports",
        "Translation and localization",
      ],
    },
  },
  {
    slug: "digital-communication",
    accent: "from-[#C27068] via-[#CB897E] to-[#EACF9B]",
    title: {
      ar: "التواصل الرقمي",
      en: "Digital Communication",
    },
    slogan: {
      ar: "نقدم قيمة، ونروج فكرة، ونبلغ هدف.",
      en: "We deliver value, promote ideas, and move toward measurable goals.",
    },
    description: {
      ar: "نصمم حضورًا رقميًا منظمًا يدير المحتوى والحملات والإعلانات بلغة متماسكة ونتائج واضحة.",
      en: "We build disciplined digital presence through content systems, campaigns, and ads tied to clear outcomes.",
    },
    offerings: {
      ar: [
        "إدارة محتوى منصات التواصل",
        "صناعة الأفكار",
        "إدارة الحملات التسويقية",
        "إدارة الإعلانات المدفوعة",
        "إدارة إعلام المؤثرين",
      ],
      en: [
        "Social content management",
        "Concept development",
        "Campaign management",
        "Paid ads management",
        "Influencer coordination",
      ],
    },
  },
  {
    slug: "visual-content",
    accent: "from-[#1E464F] via-[#6E848A] to-[#C27068]",
    title: {
      ar: "المحتوى البصري",
      en: "Visual Content",
    },
    slogan: {
      ar: "نلتقط ما في الخيال، ونرسمه واقعًا مرئيًا.",
      en: "We capture imagination and render it into memorable visual reality.",
    },
    description: {
      ar: "ننتج مواد بصرية مؤثرة ترتبط بالناس وتمنح الرسائل هيئةً محسوسة وسهلة التذكّر.",
      en: "We create visual assets that connect with people and give messages a memorable physical form.",
    },
    offerings: {
      ar: [
        "التصميم الجرافيكي",
        "التحريك الجرافيكي",
        "بناء الهويات البصرية",
        "تطوير الهويات البصرية",
        "التصوير الفوتوغرافي",
        "توثيق الفعاليات",
        "الرسم الرقمي",
      ],
      en: [
        "Graphic design",
        "Motion graphics",
        "Visual identity building",
        "Identity refreshes",
        "Photography",
        "Event coverage",
        "Digital illustration",
      ],
    },
  },
];

const storeProducts = [
  {
    id: "voice-audit",
    category: "creative-writing",
    image:
      "https://dhamma.om/store/wp-content/uploads/2025/02/IMG_0062-scaled.jpg",
    gallery: [
      "https://dhamma.om/store/wp-content/uploads/2025/02/IMG_0062-scaled.jpg",
      "https://dhamma.om/store/wp-content/uploads/2025/02/IMG_0062-scaled.jpg",
      "https://dhamma.om/store/wp-content/uploads/2025/02/IMG_0062-scaled.jpg",
    ],
    price: 180,
    title: {
      ar: "تدقيق صوت العلامة",
      en: "Brand Voice Audit",
    },
    description: {
      ar: "جلسة تشخيصية مع تقرير موجز يوضح النبرة الحالية وفرص تطويرها.",
      en: "A diagnostic session with a concise report on your current tone and opportunities to improve it.",
    },
    details: {
      ar: [
        "تقييم سريع للنبرة الحالية في القنوات الأساسية",
        "توصيات تحريرية عملية قابلة للتطبيق مباشرة",
        "ملاحظات على الاتساق بين الرسائل الحالية",
        "أمثلة مختصرة قبل/بعد لتوضيح التحسين",
      ],
      en: [
        "A quick review of the current tone across key channels",
        "Practical editorial recommendations you can apply immediately",
        "Notes on consistency across current messaging",
        "Short before-and-after examples to clarify improvement",
      ],
    },
  },
  {
    id: "content-sprint",
    category: "digital-communication",
    image:
      "https://dhamma.om/store/wp-content/uploads/2025/02/IMG_0068-scaled.jpg",
    gallery: [
      "https://dhamma.om/store/wp-content/uploads/2025/02/IMG_0068-scaled.jpg",
      "https://dhamma.om/store/wp-content/uploads/2025/02/IMG_0068-scaled.jpg",
      "https://dhamma.om/store/wp-content/uploads/2025/02/IMG_0068-scaled.jpg",
    ],
    price: 250,
    title: {
      ar: "سبرنت محتوى أسبوعي",
      en: "Weekly Content Sprint",
    },
    description: {
      ar: "حزمة أفكار ونصوص أولية لحملة قصيرة أو إطلاق منتج.",
      en: "A rapid pack of concepts and first-draft copy for a short campaign or launch.",
    },
    details: {
      ar: [
        "أفكار تنفيذية سريعة قابلة للنشر خلال أسبوع",
        "نصوص أولية للحملة أو الإطلاق",
        "صياغات متعددة للمنشورات والرسائل الرئيسية",
        "إيقاع عمل سريع مناسب للفرق الصغيرة والمتوسطة",
      ],
      en: [
        "Fast, execution-ready concepts for a one-week cycle",
        "First-draft copy for launches or short campaigns",
        "Multiple content angles for posts and key messages",
        "A rapid workflow suited to lean teams",
      ],
    },
  },
  {
    id: "visual-kit",
    category: "visual-content",
    image:
      "https://dhamma.om/store/wp-content/uploads/2025/02/IMG_0062-scaled.jpg",
    gallery: [
      "https://dhamma.om/store/wp-content/uploads/2025/02/IMG_0062-scaled.jpg",
      "https://dhamma.om/store/wp-content/uploads/2025/02/IMG_0068-scaled.jpg",
      "https://dhamma.om/store/wp-content/uploads/2025/02/IMG_0062-scaled.jpg",
    ],
    price: 320,
    title: {
      ar: "عدة محتوى بصري",
      en: "Visual Content Kit",
    },
    description: {
      ar: "قوالب تصميم أساسية وهوية مرئية مصغرة للاستخدام السريع.",
      en: "Foundational design templates and a compact visual kit for quick deployment.",
    },
    details: {
      ar: [
        "قوالب تصميم أساسية قابلة للتخصيص",
        "معالجات بصرية خفيفة للهوية الحالية",
        "تنسيق بصري سريع لمحتوى النشر المتكرر",
        "مناسب للفرق التي تحتاج انطلاقة مرنة وفورية",
      ],
      en: [
        "Customizable design templates for repeated use",
        "Light visual refinements for the existing identity",
        "Fast visual structure for recurring publishing needs",
        "Ideal for teams that need a flexible quick start",
      ],
    },
  },
];

function toSqlString(value) {
  if (value === null || value === undefined) {
    return "NULL";
  }

  return `'${String(value).replaceAll("'", "''")}'`;
}

function toSqlJson(value) {
  return `${toSqlString(JSON.stringify(value))}::jsonb`;
}

function section(title) {
  return ["", `-- ${title}`];
}

function renderWorkCategory(category, position) {
  return `INSERT INTO work_categories (
  slug,
  title_ar,
  title_en,
  slogan_ar,
  slogan_en,
  description_ar,
  description_en,
  accent,
  position,
  active
) VALUES (
  ${toSqlString(category.slug)},
  ${toSqlString(category.title.ar)},
  ${toSqlString(category.title.en)},
  ${toSqlString(category.slogan.ar)},
  ${toSqlString(category.slogan.en)},
  ${toSqlString(category.description.ar)},
  ${toSqlString(category.description.en)},
  ${toSqlString(category.accent)},
  ${position},
  TRUE
)
ON CONFLICT (slug) DO UPDATE SET
  title_ar = EXCLUDED.title_ar,
  title_en = EXCLUDED.title_en,
  slogan_ar = EXCLUDED.slogan_ar,
  slogan_en = EXCLUDED.slogan_en,
  description_ar = EXCLUDED.description_ar,
  description_en = EXCLUDED.description_en,
  accent = EXCLUDED.accent,
  position = EXCLUDED.position,
  active = EXCLUDED.active;`;
}

function renderWork(work, position) {
  return `INSERT INTO works (
  work_category_id,
  slug,
  title_ar,
  title_en,
  client_ar,
  client_en,
  excerpt_ar,
  excerpt_en,
  summary_ar,
  summary_en,
  cover_image,
  deliverables_ar,
  deliverables_en,
  results_ar,
  results_en,
  position,
  published
)
SELECT
  wc.id,
  ${toSqlString(work.slug)},
  ${toSqlString(work.title.ar)},
  ${toSqlString(work.title.en)},
  ${toSqlString(work.client.ar)},
  ${toSqlString(work.client.en)},
  ${toSqlString(work.excerpt.ar)},
  ${toSqlString(work.excerpt.en)},
  ${toSqlString(work.summary.ar)},
  ${toSqlString(work.summary.en)},
  ${toSqlString(work.coverImage ?? null)},
  ${toSqlJson(work.deliverables.ar)},
  ${toSqlJson(work.deliverables.en)},
  ${toSqlJson(work.results.ar)},
  ${toSqlJson(work.results.en)},
  ${position},
  TRUE
FROM work_categories wc
WHERE wc.slug = ${toSqlString(work.category)}
ON CONFLICT (slug) DO UPDATE SET
  work_category_id = EXCLUDED.work_category_id,
  title_ar = EXCLUDED.title_ar,
  title_en = EXCLUDED.title_en,
  client_ar = EXCLUDED.client_ar,
  client_en = EXCLUDED.client_en,
  excerpt_ar = EXCLUDED.excerpt_ar,
  excerpt_en = EXCLUDED.excerpt_en,
  summary_ar = EXCLUDED.summary_ar,
  summary_en = EXCLUDED.summary_en,
  cover_image = EXCLUDED.cover_image,
  deliverables_ar = EXCLUDED.deliverables_ar,
  deliverables_en = EXCLUDED.deliverables_en,
  results_ar = EXCLUDED.results_ar,
  results_en = EXCLUDED.results_en,
  position = EXCLUDED.position,
  published = EXCLUDED.published;`;
}

function renderTeamGroup(group, position) {
  return `INSERT INTO team_groups (
  key,
  title_ar,
  title_en,
  description_ar,
  description_en,
  accent,
  position,
  active
) VALUES (
  ${toSqlString(group.key)},
  ${toSqlString(group.title.ar)},
  ${toSqlString(group.title.en)},
  ${toSqlString(group.description.ar)},
  ${toSqlString(group.description.en)},
  ${toSqlString(group.accent)},
  ${position},
  TRUE
)
ON CONFLICT (key) DO UPDATE SET
  title_ar = EXCLUDED.title_ar,
  title_en = EXCLUDED.title_en,
  description_ar = EXCLUDED.description_ar,
  description_en = EXCLUDED.description_en,
  accent = EXCLUDED.accent,
  position = EXCLUDED.position,
  active = EXCLUDED.active;`;
}

function renderTeamMember(groupKey, member, position) {
  return `INSERT INTO team_members (
  team_group_id,
  name_ar,
  name_en,
  title_ar,
  title_en,
  email,
  image,
  instagram,
  linkedin,
  twitter,
  position,
  active
)
SELECT
  tg.id,
  ${toSqlString(member.name.ar)},
  ${toSqlString(member.name.en)},
  ${toSqlString(member.title.ar)},
  ${toSqlString(member.title.en)},
  ${toSqlString(member.email)},
  ${toSqlString(member.image ?? null)},
  ${toSqlString(member.instagram ?? null)},
  ${toSqlString(member.linkedin ?? null)},
  ${toSqlString(member.twitter ?? null)},
  ${position},
  TRUE
FROM team_groups tg
WHERE tg.key = ${toSqlString(groupKey)}
ON CONFLICT (email) DO UPDATE SET
  team_group_id = EXCLUDED.team_group_id,
  name_ar = EXCLUDED.name_ar,
  name_en = EXCLUDED.name_en,
  title_ar = EXCLUDED.title_ar,
  title_en = EXCLUDED.title_en,
  image = EXCLUDED.image,
  instagram = EXCLUDED.instagram,
  linkedin = EXCLUDED.linkedin,
  twitter = EXCLUDED.twitter,
  position = EXCLUDED.position,
  active = EXCLUDED.active;`;
}

function renderBlogPost(post, position) {
  return `INSERT INTO blog_posts (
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
  published,
  published_at
) VALUES (
  ${toSqlString(post.slug)},
  ${toSqlString(post.section.ar)},
  ${toSqlString(post.section.en)},
  ${toSqlString(post.category.ar)},
  ${toSqlString(post.category.en)},
  ${toSqlString(post.author.ar)},
  ${toSqlString(post.author.en)},
  ${toSqlString(post.readTime.ar)},
  ${toSqlString(post.readTime.en)},
  ${toSqlString(post.title.ar)},
  ${toSqlString(post.title.en)},
  ${toSqlString(post.excerpt.ar)},
  ${toSqlString(post.excerpt.en)},
  ${toSqlJson(post.content.ar)},
  ${toSqlJson(post.content.en)},
  NULL,
  TRUE,
  NOW() - INTERVAL '${position} day'
)
ON CONFLICT (slug) DO UPDATE SET
  section_ar = EXCLUDED.section_ar,
  section_en = EXCLUDED.section_en,
  category_ar = EXCLUDED.category_ar,
  category_en = EXCLUDED.category_en,
  author_ar = EXCLUDED.author_ar,
  author_en = EXCLUDED.author_en,
  read_time_ar = EXCLUDED.read_time_ar,
  read_time_en = EXCLUDED.read_time_en,
  title_ar = EXCLUDED.title_ar,
  title_en = EXCLUDED.title_en,
  excerpt_ar = EXCLUDED.excerpt_ar,
  excerpt_en = EXCLUDED.excerpt_en,
  content_ar = EXCLUDED.content_ar,
  content_en = EXCLUDED.content_en,
  cover_image = EXCLUDED.cover_image,
  published = EXCLUDED.published,
  published_at = EXCLUDED.published_at;`;
}

function renderTestimonial(testimonial, position) {
  return `(
  ${toSqlString(testimonial.author.ar)},
  ${toSqlString(testimonial.author.en)},
  ${toSqlString(testimonial.role.ar)},
  ${toSqlString(testimonial.role.en)},
  ${toSqlString(testimonial.quote.ar)},
  ${toSqlString(testimonial.quote.en)},
  ${toSqlString(testimonial.portrait ?? null)},
  ${position},
  TRUE
)`;
}

function renderStoreProduct(product, position) {
  return `INSERT INTO store_products (
  product_code,
  work_category_id,
  title_ar,
  title_en,
  description_ar,
  description_en,
  details_ar,
  details_en,
  image,
  gallery,
  price,
  currency,
  active,
  position
)
SELECT
  ${toSqlString(product.id)},
  wc.id,
  ${toSqlString(product.title.ar)},
  ${toSqlString(product.title.en)},
  ${toSqlString(product.description.ar)},
  ${toSqlString(product.description.en)},
  ${toSqlJson(product.details.ar)},
  ${toSqlJson(product.details.en)},
  ${toSqlString(product.image ?? null)},
  ${toSqlJson(product.gallery ?? [])},
  ${product.price},
  'OMR',
  TRUE,
  ${position}
FROM work_categories wc
WHERE wc.slug = ${toSqlString(product.category)}
ON CONFLICT (product_code) DO UPDATE SET
  work_category_id = EXCLUDED.work_category_id,
  title_ar = EXCLUDED.title_ar,
  title_en = EXCLUDED.title_en,
  description_ar = EXCLUDED.description_ar,
  description_en = EXCLUDED.description_en,
  details_ar = EXCLUDED.details_ar,
  details_en = EXCLUDED.details_en,
  image = EXCLUDED.image,
  gallery = EXCLUDED.gallery,
  price = EXCLUDED.price,
  currency = EXCLUDED.currency,
  active = EXCLUDED.active,
  position = EXCLUDED.position;`;
}

async function main() {
  const raw = await readFile(contentPath, "utf8");
  const content = JSON.parse(raw);

  if (!Array.isArray(content.works) || !Array.isArray(content.teamGroups)) {
    throw new Error("admin-content.json is missing required managed content arrays.");
  }

  const lines = [
    "-- Generated by scripts/generate-postgresql-seed.mjs",
    "-- Source data: content/admin-content.json + store/service defaults from src/lib/site-data.ts",
    "BEGIN;",
    ...section("Site work categories"),
    ...workCategories.map((category, index) => renderWorkCategory(category, index)),
    ...section("Works"),
    ...content.works.map((work, index) => renderWork(work, index)),
    ...section("Team groups"),
    ...content.teamGroups.map((group, index) => renderTeamGroup(group, index)),
    ...section("Team members"),
    ...content.teamGroups.flatMap((group) =>
      group.members.map((member, index) => renderTeamMember(group.key, member, index)),
    ),
    ...section("Blog posts"),
    ...content.blogPosts.map((post, index) => renderBlogPost(post, index)),
    ...section("Testimonials"),
    "DELETE FROM testimonials;",
    "INSERT INTO testimonials (",
    "  author_ar,",
    "  author_en,",
    "  role_ar,",
    "  role_en,",
    "  quote_ar,",
    "  quote_en,",
    "  portrait,",
    "  position,",
    "  published",
    ") VALUES",
    `${content.testimonials.map((testimonial, index) => renderTestimonial(testimonial, index)).join(",\n")};`,
    ...section("Store products"),
    ...storeProducts.map((product, index) => renderStoreProduct(product, index)),
    "COMMIT;",
    "",
  ];

  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${lines.join("\n")}\n`, "utf8");

  console.log(
    `Generated PostgreSQL seed at ${path.relative(projectRoot, outputPath)}`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
