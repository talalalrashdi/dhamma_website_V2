-- Generated from content/admin-content.json
BEGIN;

TRUNCATE TABLE
  store_order_items,
  store_orders,
  store_products,
  store_categories,
  store_settings,
  client_logos,
  testimonials,
  blog_posts,
  team_members,
  team_groups,
  works,
  work_categories,
  admin_users
RESTART IDENTITY CASCADE;

-- Admin users
INSERT INTO admin_users (
  id,
  email,
  name,
  title,
  phone,
  notes,
  password,
  role,
  active
) VALUES (
  'user-site-admin',
  'dr.usb3@gmail.com',
  'مدير الموقع',
  'مدير الموقع',
  '+96895177939',
  'الحساب الرئيسي لإدارة محتوى الموقع ولوحة التحكم.',
  '12345678',
  'site_admin',
  TRUE
);

-- Work categories
INSERT INTO work_categories (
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
  'creative-writing',
  'الكتابة الإبداعية',
  'Creative Writing',
  'نستقصي المصادر، نصيغ التراكيب، ونجوِّد المعنى.',
  'We research deeply, shape language carefully, and refine meaning.',
  'نكتب محتوى فريدًا يلتقط صوت العلامة ويخاطب الفئة المستهدفة بلغة دقيقة ومقنعة.',
  'We craft distinctive content that captures brand voice and speaks to the right audience with precision.',
  '["تسمية العلامات التجارية","قصص العلامات التجارية","الشعارات اللفظية","دليل صوت العلامة","المدونات","نصوص المحتوى السمعي والبصري","كتابة تجربة المستخدم","الكتابة الصحفية","الكتابة الرسمية","التقارير السنوية","الترجمة والتوطين اللغوي"]'::jsonb,
  '["Brand naming","Brand storytelling","Verbal identities","Tone of voice guidelines","Blogs","Audio and video scripts","UX writing","Journalistic writing","Formal writing","Annual reports","Translation and localization"]'::jsonb,
  'from-[#1E464F] via-[#455D65] to-[#EACF9B]',
  0,
  TRUE
);
INSERT INTO work_categories (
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
  'digital-communication',
  'التواصل الرقمي',
  'Digital Communication',
  'نقدم قيمة، ونروج فكرة، ونبلغ هدف.',
  'We deliver value, promote ideas, and move toward measurable goals.',
  'نصمم حضورًا رقميًا منظمًا يدير المحتوى والحملات والإعلانات بلغة متماسكة ونتائج واضحة.',
  'We build disciplined digital presence through content systems, campaigns, and ads tied to clear outcomes.',
  '["إدارة محتوى منصات التواصل","صناعة الأفكار","إدارة الحملات التسويقية","إدارة الإعلانات المدفوعة","إدارة إعلام المؤثرين"]'::jsonb,
  '["Social content management","Concept development","Campaign management","Paid ads management","Influencer coordination"]'::jsonb,
  'from-[#C27068] via-[#CB897E] to-[#EACF9B]',
  1,
  TRUE
);
INSERT INTO work_categories (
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
  'visual-content',
  'المحتوى البصري',
  'Visual Content',
  'نلتقط ما في الخيال، ونرسمه واقعًا مرئيًا.',
  'We capture imagination and render it into memorable visual reality.',
  'ننتج مواد بصرية مؤثرة ترتبط بالناس وتمنح الرسائل هيئةً محسوسة وسهلة التذكّر.',
  'We create visual assets that connect with people and give messages a memorable physical form.',
  '["التصميم الجرافيكي","التحريك الجرافيكي","بناء الهويات البصرية","تطوير الهويات البصرية","التصوير الفوتوغرافي","توثيق الفعاليات","الرسم الرقمي"]'::jsonb,
  '["Graphic design","Motion graphics","Visual identity building","Identity refreshes","Photography","Event coverage","Digital illustration"]'::jsonb,
  'from-[#1E464F] via-[#6E848A] to-[#C27068]',
  2,
  TRUE
);

-- Works
INSERT INTO works (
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
  'omanuna-voice-system',
  'creative-writing',
  'نظام صوت بوابة عماننا',
  'Omanuna Voice System',
  'بوابة عماننا الإلكترونية',
  'Omanuna Portal',
  'صياغة نبرة تحريرية ومجموعة نصوص تحريرية موحدة لواجهة المنصة ومحتواها التعريفي.',
  'A cohesive editorial tone and content system for the platform interface and narrative copy.',
  'عملنا على بناء صوت تحريري يعكس الثقة والوضوح، مع دليل عملي يساعد الفرق على الكتابة المتسقة عبر المنصة.',
  'We shaped an editorial voice that balances trust and clarity, then translated it into a practical writing guide for teams.',
  '',
  '[]'::jsonb,
  '["دليل نبرة العلامة","رسائل الواجهة","صفحات تعريفية","قوالب محتوى"]'::jsonb,
  '["Tone of voice guide","Interface messaging","About pages","Content templates"]'::jsonb,
  '["رفع اتساق الرسائل عبر المنصة.","تسريع مراجعات المحتوى الداخلي.","تحسين وضوح الرسائل الموجهة للجمهور."]'::jsonb,
  '["More consistent messaging across the platform.","Faster internal content reviews.","Clearer public-facing communication."]'::jsonb,
  0,
  TRUE
);
INSERT INTO works (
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
  'tenders-digital-campaigns',
  'digital-communication',
  'حملات مجلس المناقصات الرقمية',
  'Tender Board Digital Campaigns',
  'الأمانة العامة لمجلس المناقصات',
  'Tender Board Secretariat',
  'تصميم أفكار حملات ونصوص محتوى رقمي وحزم نشر لمنصات التواصل الرسمية.',
  'Campaign concepts, digital copy, and publishing packs for the official social channels.',
  'حوّلنا الرسائل الإدارية الثقيلة إلى محتوى رقمي واضح وجذاب يدعم الحضور المؤسسي ويحفز التفاعل.',
  'We turned complex institutional messaging into digestible digital communication that performs on social platforms.',
  '',
  '[]'::jsonb,
  '["أفكار حملات","نصوص منشورات","تقويم محتوى","توصيات إعلان مدفوع"]'::jsonb,
  '["Campaign ideas","Social captions","Content calendar","Paid media recommendations"]'::jsonb,
  '["زيادة انتظام النشر.","وضوح أكبر في الرسائل التوعوية.","قابلية أعلى لإعادة استخدام الأصول التحريرية."]'::jsonb,
  '["More consistent publishing rhythm.","Sharper awareness messaging.","Higher reuse of editorial assets."]'::jsonb,
  1,
  TRUE
);
INSERT INTO works (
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
  'sra-visual-library',
  'visual-content',
  'مكتبة الأكاديمية البصرية',
  'SRA Visual Library',
  'الأكاديمية السلطانية للإدارة',
  'Royal Academy of Management',
  'إنتاج مكتبة تصميمية مرنة لمنشورات البرامج والفعاليات والرسائل المؤسسية.',
  'A modular visual library for program announcements, event coverage, and institutional communication.',
  'بنينا نظامًا بصريًا يوازن بين الرسمية والحداثة، ويمنح فريق الأكاديمية سرعة في التنفيذ دون التضحية بالجودة.',
  'We created a visual system that balances authority and modernity while speeding up internal execution.',
  '',
  '[]'::jsonb,
  '["قوالب تصميم","معالجة لونية","أسلوب صور","حزمة فعاليات"]'::jsonb,
  '["Design templates","Color treatment","Image style","Event toolkit"]'::jsonb,
  '["تسريع الإنتاج الداخلي للمحتوى البصري.","مظهر أكثر اتساقًا للمنشورات.","قابلية أعلى لتوسيع النظام التصميمي."]'::jsonb,
  '["Faster internal visual production.","More consistent publishing aesthetics.","A design system ready to scale."]'::jsonb,
  2,
  TRUE
);
INSERT INTO works (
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
  'beah-knowledge-series',
  'creative-writing',
  'سلسلة بيئة المعرفية',
  'Beah Knowledge Series',
  'شركة بيئة',
  'Beah',
  'سلسلة مقالات ونصوص توعوية تبسط الموضوعات البيئية وتربطها بالحياة اليومية.',
  'A content series that simplifies environmental themes and ties them to everyday life.',
  'ركزنا على لغة سلسة وإيقاع قصير يجعل المفاهيم البيئية أقرب إلى الناس وأكثر قابلية للمشاركة.',
  'We focused on clear, shareable language that makes environmental concepts easier to understand and spread.',
  '',
  '[]'::jsonb,
  '["سلسلة مقالات","رسائل توعوية","نصوص حملات","أدلة تحريرية"]'::jsonb,
  '["Article series","Awareness messages","Campaign copy","Editorial guidance"]'::jsonb,
  '["لغة أكثر قربًا من الجمهور.","قابلية أعلى لإعادة نشر المحتوى.","مرجعية تحريرية ثابتة للحملات اللاحقة."]'::jsonb,
  '["Audience-friendly language.","Higher content reusability.","A stable editorial base for future campaigns."]'::jsonb,
  3,
  TRUE
);
INSERT INTO works (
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
  'riyada-entrepreneur-stories',
  'digital-communication',
  'حكايات ريادة المؤسسية',
  'Riyada Entrepreneur Stories',
  'هيئة تنمية المؤسسات الصغيرة والمتوسطة',
  'SME Development Authority',
  'سلسلة قصص رقمية ومنشورات مرئية تبرز أثر البرامج الريادية بلغة قريبة من رواد الأعمال.',
  'A digital storytelling series that highlights entrepreneurship programs in language closer to founders and small businesses.',
  'بنينا مسارًا تحريريًا وبصريًا يربط الرسائل المؤسسية بقصص المستفيدين، ويحوّل الأثر إلى محتوى سريع الفهم وسهل المشاركة.',
  'We built an editorial and visual system that connects institutional messaging to beneficiary stories and turns impact into content that is clear and widely shareable.',
  '',
  '[]'::jsonb,
  '["سلسلة قصص رقمية","قوالب منشورات","رسائل حملة","دليل نبرة المحتوى"]'::jsonb,
  '["Digital story series","Post templates","Campaign messaging","Tone of voice guide"]'::jsonb,
  '["إبراز أثر البرامج بطريقة أقرب للجمهور.","رفع قابلية مشاركة القصص عبر المنصات.","توحيد اللغة بين الفرق التحريرية والبصرية."]'::jsonb,
  '["A clearer public view of program impact.","More shareable stories across platforms.","Stronger alignment between editorial and visual teams."]'::jsonb,
  4,
  TRUE
);

-- Team groups
INSERT INTO team_groups (
  key,
  title_ar,
  title_en,
  description_ar,
  description_en,
  accent,
  position,
  active
) VALUES (
  'leadership',
  'الإدارة',
  'Leadership',
  'قيادة تنسق الرؤية، وتبني العلاقات، وتربط بين الفكرة وصورتها النهائية داخل كل مشروع.',
  'Leadership that aligns the vision, builds partnerships, and connects the idea to its final outcome.',
  'bg-[linear-gradient(135deg,#1E464F_0%,#455D65_46%,#EACF9B_100%)]',
  0,
  TRUE
);
INSERT INTO team_members (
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
  'arwa@dhamma.om',
  'leadership',
  'أروى السالمية',
  'Arwa Al Salmiya',
  'المديرة الإبداعية',
  'Creative Director',
  '',
  'https://instagram.com/arwa.dhamma',
  'https://linkedin.com/in/arwa-dhamma',
  'https://x.com/arwa_dhamma',
  0,
  TRUE
);
INSERT INTO team_members (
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
  'muzoon@dhamma.om',
  'leadership',
  'مزون المعمرية',
  'Muzoon Al Maamari',
  'مديرة الشراكات',
  'Partnerships Director',
  '',
  'https://instagram.com/muzoon.dhamma',
  'https://linkedin.com/in/muzoon-dhamma',
  'https://x.com/muzoon_dhamma',
  1,
  TRUE
);
INSERT INTO team_groups (
  key,
  title_ar,
  title_en,
  description_ar,
  description_en,
  accent,
  position,
  active
) VALUES (
  'writing',
  'الكتابة الإبداعية',
  'Creative Writing',
  'كتابة، تحرير، وصياغة نبرة تصنع المعنى وتمنح كل مشروع لغته الخاصة.',
  'Writing, editing, and tone design that give every project its own language.',
  'bg-[linear-gradient(135deg,#17363D_0%,#1E464F_42%,#EACF9B_100%)]',
  1,
  TRUE
);
INSERT INTO team_members (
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
  'shahd@dhamma.om',
  'writing',
  'شهد البلوشية',
  'Shahd Al Balushiya',
  'كاتبة أولى',
  'Senior Writer',
  '',
  'https://instagram.com/shahd.dhamma',
  'https://linkedin.com/in/shahd-dhamma',
  'https://x.com/shahd_dhamma',
  0,
  TRUE
);
INSERT INTO team_members (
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
  'mayassa@dhamma.om',
  'writing',
  'مياسة المقبالية',
  'Mayassa Al Maqbaliya',
  'محررة محتوى',
  'Content Editor',
  '',
  'https://instagram.com/mayassa.dhamma',
  'https://linkedin.com/in/mayassa-dhamma',
  'https://x.com/mayassa_dhamma',
  1,
  TRUE
);
INSERT INTO team_members (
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
  'amna@dhamma.om',
  'writing',
  'آمنة الشكيلية',
  'Amna Al Shukailiya',
  'استراتيجية نبرة',
  'Tone Strategist',
  '',
  'https://instagram.com/amna.dhamma',
  'https://linkedin.com/in/amna-dhamma',
  'https://x.com/amna_dhamma',
  2,
  TRUE
);
INSERT INTO team_groups (
  key,
  title_ar,
  title_en,
  description_ar,
  description_en,
  accent,
  position,
  active
) VALUES (
  'digital',
  'التواصل الرقمي',
  'Digital Communication',
  'فريق يحول الخطط إلى حملات، ويصنع حضورًا رقميًا متسقًا عبر المنصات.',
  'A team that turns plans into campaigns and builds a consistent digital presence across platforms.',
  'bg-[linear-gradient(135deg,#6B3B40_0%,#C27068_46%,#EACF9B_100%)]',
  2,
  TRUE
);
INSERT INTO team_members (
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
  'ruba@dhamma.om',
  'digital',
  'ربى الحارثية',
  'Ruba Al Harthy',
  'مديرة حسابات رقمية',
  'Digital Accounts Lead',
  '',
  'https://instagram.com/ruba.dhamma',
  'https://linkedin.com/in/ruba-dhamma',
  'https://x.com/ruba_dhamma',
  0,
  TRUE
);
INSERT INTO team_members (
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
  'nujood@dhamma.om',
  'digital',
  'نجود الراشدية',
  'Nujood Al Rashidiya',
  'أخصائية حملات',
  'Campaign Specialist',
  '',
  'https://instagram.com/nujood.dhamma',
  'https://linkedin.com/in/nujood-dhamma',
  'https://x.com/nujood_dhamma',
  1,
  TRUE
);
INSERT INTO team_members (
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
  'aisha@dhamma.om',
  'digital',
  'عائشة الهنائية',
  'Aisha Al Hinaiya',
  'مخططة محتوى',
  'Content Planner',
  '',
  'https://instagram.com/aisha.dhamma',
  'https://linkedin.com/in/aisha-dhamma',
  'https://x.com/aisha_dhamma',
  2,
  TRUE
);
INSERT INTO team_groups (
  key,
  title_ar,
  title_en,
  description_ar,
  description_en,
  accent,
  position,
  active
) VALUES (
  'visual',
  'المحتوى البصري',
  'Visual Content',
  'تصميم، هوية، وصناعة عناصر بصرية تعطي الرسالة هيئة محسوسة وسهلة التذكر.',
  'Design, identity, and visual craft that give the message a tangible and memorable form.',
  'bg-[linear-gradient(135deg,#1E464F_0%,#6E848A_48%,#EACF9B_100%)]',
  3,
  TRUE
);
INSERT INTO team_members (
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
  'noura@dhamma.om',
  'visual',
  'نور الفارسية',
  'Noura Al Farsiya',
  'مصممة هوية',
  'Identity Designer',
  '',
  'https://instagram.com/noura.dhamma',
  'https://linkedin.com/in/noura-dhamma',
  'https://x.com/noura_dhamma',
  0,
  TRUE
);
INSERT INTO team_members (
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
  'bayan@dhamma.om',
  'visual',
  'بيان الكندية',
  'Bayan Al Kindiya',
  'مصممة جرافيك',
  'Graphic Designer',
  '',
  'https://instagram.com/bayan.dhamma',
  'https://linkedin.com/in/bayan-dhamma',
  'https://x.com/bayan_dhamma',
  1,
  TRUE
);
INSERT INTO team_members (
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
  'mayar@dhamma.om',
  'visual',
  'ميار الهنائية',
  'Mayar Al Hinaiya',
  'مصممة محتوى',
  'Content Designer',
  '',
  'https://instagram.com/mayar.dhamma',
  'https://linkedin.com/in/mayar-dhamma',
  'https://x.com/mayar_dhamma',
  2,
  TRUE
);
INSERT INTO team_members (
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
  'jood@dhamma.om',
  'visual',
  'جود الحبسية',
  'Jood Al Habsiya',
  'محررة مرئية',
  'Visual Editor',
  '',
  'https://instagram.com/jood.dhamma',
  'https://linkedin.com/in/jood-dhamma',
  'https://x.com/jood_dhamma',
  3,
  TRUE
);

-- Blog posts
INSERT INTO blog_posts (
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
  'new-blog-4',
  'الكتابة الإبداعية',
  'الكتابة الإبداعية',
  'رأي وخبرة',
  'رأي وخبرة',
  'اسم الكاتب',
  'اسم الكاتب',
  '4 دقائق',
  '4 دقائق',
  'تدوينة جديدة',
  'تدوينة جديدة',
  'اكتب ملخصًا موجزًا يهيئ القارئ لموضوع التدوينة.',
  'اكتب ملخصًا موجزًا يهيئ القارئ لموضوع التدوينة.',
  '',
  '',
  '',
  'draft',
  NULL,
  0
);
INSERT INTO blog_posts (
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
  'brand-voice-in-arabic',
  'الكتابة الإبداعية',
  'Creative Writing',
  'رأي وخبرة',
  'Perspective',
  'هند البوسعيدية',
  'Hind Al Busaidi',
  '4 دقائق',
  '4 min read',
  'كيف نبني صوتًا عربيًا للعلامة لا يبدو مترجمًا',
  'How to build an Arabic brand voice that does not feel translated',
  'الصوت العربي لا يبدأ من التعريب الحرفي، بل من فهم الإيقاع والسياق والنية الاتصالية.',
  'Arabic brand voice starts with rhythm, context, and communicative intent, not literal translation.',
  '<p>العلامات التي تنجح عربيًا ليست تلك التي تترجم رسائلها، بل التي تعيد كتابتها من جديد بما يناسب المتلقي العربي.</p><p>في ضمة، نبدأ من النبرة: كيف تبدو الشخصية؟ كيف تختصر؟ أين تتأنى؟ وما المفردات التي تتكرر بوصفها جزءًا من الهوية؟</p><p>بعد ذلك نربط النبرة بسياقات فعلية: واجهة رقمية، حملة موسمية، مادة تعريفية، أو رسالة رسمية. هنا فقط يظهر الصوت بوصفه نظامًا عمليًا لا وصفًا شاعريًا.</p>',
  '<p>Brands that succeed in Arabic do not merely translate their messages. They rewrite them for the audience they actually serve.</p><p>At Dhamma, we begin with tone: how the voice carries personality, where it shortens, where it slows down, and which words repeat as part of identity.</p><p>Then we test that tone in real settings: interface copy, campaigns, institutional pages, and formal communication. That is when voice becomes an operating system, not a mood board.</p>',
  '',
  'published',
  NOW(),
  1
);
INSERT INTO blog_posts (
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
  'content-systems-for-institutions',
  'التواصل الرقمي',
  'Digital Communication',
  'محتوى مؤسسي',
  'Institutional Content',
  'راشد الحارثي',
  'Rashid Al Harthy',
  '5 دقائق',
  '5 min read',
  'لماذا تحتاج الجهات الكبيرة إلى نظام محتوى لا إلى منشورات متفرقة',
  'Why institutions need content systems instead of isolated posts',
  'النشر المنتظم وحده لا يكفي. التميز يبدأ عندما يصبح المحتوى قابلًا للتكرار والقياس والتطوير.',
  'Consistency alone is not enough. Real maturity begins when content becomes repeatable, measurable, and improvable.',
  '<p>النظام التحريري الجيد يحدد الأولويات والمسؤوليات وأنواع الرسائل ونماذج المخرجات. هذا يمنح الفرق سرعة أعلى وجودة أكثر اتساقًا.</p><p>عندما نخطط للمحتوى المؤسسي، لا نبدأ من المنشور القادم فقط، بل من دورة كاملة: الفكرة، الإجازة، النشر، القياس، ثم التحسين.</p><p>هذا التفكير النظامي هو ما يجعل المؤسسة قادرة على الحفاظ على صوتها حتى مع تغير الفرق أو توسع القنوات.</p>',
  '<p>A strong editorial system defines priorities, responsibilities, message types, and reusable content models. That gives teams more speed and more consistency.</p><p>When planning institutional content, we do not start with the next post alone. We start with the whole cycle: idea, approval, publishing, measurement, and iteration.</p><p>This systems mindset is what allows institutions to keep a coherent voice even as teams shift and channels grow.</p>',
  '',
  'published',
  NOW(),
  2
);
INSERT INTO blog_posts (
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
  'visual-identity-that-writes',
  'المحتوى البصري',
  'Visual Content',
  'هوية بصرية',
  'Visual Identity',
  'مها الكندية',
  'Maha Al Kandiyah',
  '3 دقائق',
  '3 min read',
  'حين تكتب الهوية البصرية رسالتها قبل أن تُقرأ',
  'When visual identity speaks before the copy is read',
  'الصورة ليست إطارًا للنص فحسب، بل شريكًا في إنتاج المعنى وتثبيت الانطباع.',
  'Visual identity is not a frame around copy. It is a partner in producing meaning and memory.',
  '<p>المحتوى البصري الفعال لا يعيد شرح النص، بل يهيئ الذهن لاستقباله ويمنحه طابعًا شعوريًا واضحًا.</p><p>لهذا نربط اللون، والإيقاع، والمسافات، ونمط الصورة بغاية الرسالة نفسها، لا بذوق عابر أو موضة تصميمية.</p><p>كلما اقتربت الهوية من الرسالة، صار التواصل أسرع، وأصبحت العلامة أسهل تذكرًا.</p>',
  '<p>Effective visual content does not simply restate the copy. It prepares the audience to receive it and gives it an emotional signature.</p><p>That is why we connect color, rhythm, spacing, and image treatment to the message itself, not to passing design trends.</p><p>The closer identity gets to meaning, the faster communication works and the easier the brand becomes to remember.</p>',
  '',
  'published',
  NOW(),
  3
);

-- Testimonials
INSERT INTO testimonials (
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
  'ثريا الحارثية',
  'Thuraya Al Harthy',
  'رئيس قسم بوابة عماننا الإلكترونية',
  'Head of Omanuna Portal',
  'فريق متمكن ومحترف في الكتابة والترجمة، يوازن بين الدقة والذوق ويعرف كيف يصوغ الرسائل بما يلائم المؤسسة والجمهور.',
  'A capable and professional team in writing and translation, balancing precision with taste and shaping messages for both institution and audience.',
  '/testimonials/female.png',
  0,
  TRUE
);
INSERT INTO testimonials (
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
  'مروى الكندية',
  'Marwa Al Kandiyah',
  'أخصائي إعلام رقمي، هيئة المشاريع والمناقصات والمحتوى المحلي',
  'Digital Media Specialist, Projects, Tenders and Local Content Authority',
  'يعرف فريق ضمة كيف يحول الأفكار إلى نصوص مدهشة قابلة للنشر والتنفيذ، مع مرونة واضحة في التعاطي مع المتغيرات.',
  'Dhamma knows how to turn ideas into remarkable, publishable copy, with clear flexibility when priorities change.',
  '/testimonials/female.png',
  1,
  TRUE
);
INSERT INTO testimonials (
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
  'سمية الندابية',
  'Sumaya Al Nadabiyah',
  'رئيس قسم التواصل، الأكاديمية السلطانية للإدارة',
  'Head of Communications, Royal Academy of Management',
  'لمسنا في فريقهم من المرونة والالتزام والدقة ما يجعلهم شريكًا يعتمد عليه في المشاريع المؤسسية الممتدة.',
  'Their flexibility, commitment, and precision make them a dependable partner for long-running institutional projects.',
  '/testimonials/female.png',
  2,
  TRUE
);
INSERT INTO testimonials (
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
  'داوود السلماني',
  'Dawood Al Salmani',
  'اختصاصي إعلام رقمي، شركة بيئة',
  'Digital Media Specialist, Beah',
  'رواد في قطاع الكتابة الإبداعية والكتابة التخصصية، ويملكون حسًا لغويًا واضحًا ينعكس مباشرة على جودة المخرجات.',
  'They are leaders in creative and specialized writing, with a linguistic sensibility that clearly raises output quality.',
  '/testimonials/male.png',
  3,
  TRUE
);

-- Client logos
INSERT INTO client_logos (
  image_path,
  position,
  active
) VALUES (
  '/client-logos/2-01.png',
  0,
  TRUE
);
INSERT INTO client_logos (
  image_path,
  position,
  active
) VALUES (
  '/client-logos/2-02.png',
  1,
  TRUE
);
INSERT INTO client_logos (
  image_path,
  position,
  active
) VALUES (
  '/client-logos/2-03.png',
  2,
  TRUE
);
INSERT INTO client_logos (
  image_path,
  position,
  active
) VALUES (
  '/client-logos/2-04.png',
  3,
  TRUE
);
INSERT INTO client_logos (
  image_path,
  position,
  active
) VALUES (
  '/client-logos/2-05.png',
  4,
  TRUE
);
INSERT INTO client_logos (
  image_path,
  position,
  active
) VALUES (
  '/client-logos/2-06.png',
  5,
  TRUE
);
INSERT INTO client_logos (
  image_path,
  position,
  active
) VALUES (
  '/client-logos/2-07.png',
  6,
  TRUE
);
INSERT INTO client_logos (
  image_path,
  position,
  active
) VALUES (
  '/client-logos/2-08.png',
  7,
  TRUE
);
INSERT INTO client_logos (
  image_path,
  position,
  active
) VALUES (
  '/client-logos/2-09.png',
  8,
  TRUE
);
INSERT INTO client_logos (
  image_path,
  position,
  active
) VALUES (
  '/client-logos/2-10.png',
  9,
  TRUE
);
INSERT INTO client_logos (
  image_path,
  position,
  active
) VALUES (
  '/client-logos/2-11.png',
  10,
  TRUE
);
INSERT INTO client_logos (
  image_path,
  position,
  active
) VALUES (
  '/client-logos/2-12.png',
  11,
  TRUE
);
INSERT INTO client_logos (
  image_path,
  position,
  active
) VALUES (
  '/client-logos/2-13.png',
  12,
  TRUE
);
INSERT INTO client_logos (
  image_path,
  position,
  active
) VALUES (
  '/client-logos/2-14.png',
  13,
  TRUE
);
INSERT INTO client_logos (
  image_path,
  position,
  active
) VALUES (
  '/client-logos/2-15.png',
  14,
  TRUE
);
INSERT INTO client_logos (
  image_path,
  position,
  active
) VALUES (
  '/client-logos/2-16.png',
  15,
  TRUE
);
INSERT INTO client_logos (
  image_path,
  position,
  active
) VALUES (
  '/client-logos/2-17.png',
  16,
  TRUE
);
INSERT INTO client_logos (
  image_path,
  position,
  active
) VALUES (
  '/client-logos/2-18.png',
  17,
  TRUE
);
INSERT INTO client_logos (
  image_path,
  position,
  active
) VALUES (
  '/client-logos/2-19.png',
  18,
  TRUE
);
INSERT INTO client_logos (
  image_path,
  position,
  active
) VALUES (
  '/client-logos/2-20.png',
  19,
  TRUE
);
INSERT INTO client_logos (
  image_path,
  position,
  active
) VALUES (
  '/client-logos/2-21.png',
  20,
  TRUE
);
INSERT INTO client_logos (
  image_path,
  position,
  active
) VALUES (
  '/client-logos/2-22.png',
  21,
  TRUE
);
INSERT INTO client_logos (
  image_path,
  position,
  active
) VALUES (
  '/client-logos/2-23.png',
  22,
  TRUE
);
INSERT INTO client_logos (
  image_path,
  position,
  active
) VALUES (
  '/client-logos/2-24.png',
  23,
  TRUE
);
INSERT INTO client_logos (
  image_path,
  position,
  active
) VALUES (
  '/client-logos/3-01.png',
  24,
  TRUE
);
INSERT INTO client_logos (
  image_path,
  position,
  active
) VALUES (
  '/client-logos/3-02.png',
  25,
  TRUE
);

-- Store categories
INSERT INTO store_categories (
  slug,
  title_ar,
  title_en,
  description_ar,
  description_en,
  accent,
  position,
  active
) VALUES (
  'creative-writing',
  'الكتابة الإبداعية',
  'Creative Writing',
  'نكتب محتوى فريدًا يلتقط صوت العلامة ويخاطب الفئة المستهدفة بلغة دقيقة ومقنعة.',
  'We craft distinctive content that captures brand voice and speaks to the right audience with precision.',
  'from-[#1E464F] via-[#455D65] to-[#EACF9B]',
  0,
  TRUE
);
INSERT INTO store_categories (
  slug,
  title_ar,
  title_en,
  description_ar,
  description_en,
  accent,
  position,
  active
) VALUES (
  'digital-communication',
  'التواصل الرقمي',
  'Digital Communication',
  'نصمم حضورًا رقميًا منظمًا يدير المحتوى والحملات والإعلانات بلغة متماسكة ونتائج واضحة.',
  'We build disciplined digital presence through content systems, campaigns, and ads tied to clear outcomes.',
  'from-[#C27068] via-[#CB897E] to-[#EACF9B]',
  1,
  TRUE
);
INSERT INTO store_categories (
  slug,
  title_ar,
  title_en,
  description_ar,
  description_en,
  accent,
  position,
  active
) VALUES (
  'visual-content',
  'المحتوى البصري',
  'Visual Content',
  'ننتج مواد بصرية مؤثرة ترتبط بالناس وتمنح الرسائل هيئةً محسوسة وسهلة التذكّر.',
  'We create visual assets that connect with people and give messages a memorable physical form.',
  'from-[#1E464F] via-[#6E848A] to-[#C27068]',
  2,
  TRUE
);

-- Store settings
INSERT INTO store_settings (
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
  title_en
) VALUES (
  1,
  5,
  'التوصيل',
  'التوصيل',
  'منتجات وباقات قابلة للشراء موزعة على مسارات ضمة، مع تصنيفات واضحة وسلة جاهزة لإتمام الطلب.',
  'Explore a curated collection of products and service packages across Dhamma''s three disciplines, organized into clear categories with a seamless purchasing experience.',
  'الاستلام',
  'الاستلام',
  'hi@dhamma.om',
  '+968 95177939',
  'منتجات جاهزة تخدم النص والصورة والحضور.',
  'Ready-made products designed to elevate your words, visuals, and brand presence.'
);

-- Store products
INSERT INTO store_products (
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
  'voice-audit',
  'creative-writing',
  'SKU-1',
  'تدقيق صوت العلامة',
  'Brand Voice Audit',
  'جلسة تشخيصية مع تقرير موجز يوضح النبرة الحالية وفرص تطويرها.',
  'A diagnostic session with a concise report on your current tone and opportunities to improve it.',
  '["تقييم سريع للنبرة الحالية في القنوات الأساسية","توصيات تحريرية عملية قابلة للتطبيق مباشرة","ملاحظات على الاتساق بين الرسائل الحالية","أمثلة مختصرة قبل/بعد لتوضيح التحسين"]'::jsonb,
  '["A quick review of the current tone across key channels","Practical editorial recommendations you can apply immediately","Notes on consistency across current messaging","Short before-and-after examples to clarify improvement"]'::jsonb,
  'https://dhamma.om/store/wp-content/uploads/2025/02/IMG_0062-scaled.jpg',
  '["https://dhamma.om/store/wp-content/uploads/2025/02/IMG_0062-scaled.jpg","https://dhamma.om/store/wp-content/uploads/2025/02/IMG_0062-scaled.jpg","https://dhamma.om/store/wp-content/uploads/2025/02/IMG_0062-scaled.jpg"]'::jsonb,
  180,
  'published',
  0
);
INSERT INTO store_products (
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
  'content-sprint',
  'digital-communication',
  'SKU-2',
  'سبرنت محتوى أسبوعي',
  'Weekly Content Sprint',
  'حزمة أفكار ونصوص أولية لحملة قصيرة أو إطلاق منتج.',
  'A rapid pack of concepts and first-draft copy for a short campaign or launch.',
  '["أفكار تنفيذية سريعة قابلة للنشر خلال أسبوع","نصوص أولية للحملة أو الإطلاق","صياغات متعددة للمنشورات والرسائل الرئيسية","إيقاع عمل سريع مناسب للفرق الصغيرة والمتوسطة"]'::jsonb,
  '["Fast, execution-ready concepts for a one-week cycle","First-draft copy for launches or short campaigns","Multiple content angles for posts and key messages","A rapid workflow suited to lean teams"]'::jsonb,
  'https://dhamma.om/store/wp-content/uploads/2025/02/IMG_0068-scaled.jpg',
  '["https://dhamma.om/store/wp-content/uploads/2025/02/IMG_0068-scaled.jpg","https://dhamma.om/store/wp-content/uploads/2025/02/IMG_0068-scaled.jpg","https://dhamma.om/store/wp-content/uploads/2025/02/IMG_0068-scaled.jpg"]'::jsonb,
  250,
  'published',
  1
);
INSERT INTO store_products (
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
  'visual-kit',
  'visual-content',
  'SKU-3',
  'عدة محتوى بصري',
  'Visual Content Kit',
  'قوالب تصميم أساسية وهوية مرئية مصغرة للاستخدام السريع.',
  'Foundational design templates and a compact visual kit for quick deployment.',
  '["قوالب تصميم أساسية قابلة للتخصيص","معالجات بصرية خفيفة للهوية الحالية","تنسيق بصري سريع لمحتوى النشر المتكرر","مناسب للفرق التي تحتاج انطلاقة مرنة وفورية"]'::jsonb,
  '["Customizable design templates for repeated use","Light visual refinements for the existing identity","Fast visual structure for recurring publishing needs","Ideal for teams that need a flexible quick start"]'::jsonb,
  '',
  '["https://dhamma.om/store/wp-content/uploads/2025/02/IMG_0062-scaled.jpg","https://dhamma.om/store/wp-content/uploads/2025/02/IMG_0068-scaled.jpg","https://dhamma.om/store/wp-content/uploads/2025/02/IMG_0062-scaled.jpg"]'::jsonb,
  320,
  'published',
  2
);

-- Store orders
INSERT INTO store_orders (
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
) VALUES (
  'order-1774903513841',
  '2026-03-30T20:45:13.841Z',
  'pending',
  250,
  250,
  'talal',
  'dr.usb3@gmail.com',
  '95569239',
  '',
  'pickup',
  0,
  '',
  '',
  ''
);
INSERT INTO store_order_items (
  order_id,
  item_id,
  name,
  price,
  quantity,
  position
) VALUES (
  'order-1774903513841',
  'content-sprint',
  'سبرنت محتوى أسبوعي',
  250,
  1,
  0
);

COMMIT;
