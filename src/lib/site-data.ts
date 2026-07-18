export const locales = ["ar", "en"] as const;

export type AppLocale = (typeof locales)[number];

export type LocalizedValue<T = string> = Record<AppLocale, T>;

export function localize<T>(value: LocalizedValue<T>, locale: AppLocale) {
  return value[locale];
}

export function isLocale(value: string): value is AppLocale {
  return locales.includes(value as AppLocale);
}

export function getDirection(locale: AppLocale) {
  return locale === "ar" ? "rtl" : "ltr";
}

export const siteContact = {
  phone: "+968 95177939",
  email: "hi@dhamma.om",
  instagram: "https://instagram.com/dhamma_om",
  linkedin: "https://www.linkedin.com/company/dhamma-company?originalSubdomain=om",
  x: "https://twitter.com/dhamma_om",
};

export const heroCopy = {
  eyebrow: {
    ar: "وكالة كتابة إبداعية",
    en: "An Omani creative agency that specializes in content, concepts, and visuals.",
  },
  title: {
    ar: "ضمة، لكل نصٍ تتمة",
    en: "Dhamma, refining content to the dot.",
  },
  description: {
    ar: "من وِسع الخيال نلتقط فكرة، نصيغها لفظًا، نحررها نصًا وصورةً وقصّة.",
    en: "We capture ideas, shape them into words, and refine them into prose, images, & stories that speak with clarity, beauty, and impact.",
  },
};

export const stats = [
  {
    value: 21,
    prefix: "+",
    label: {
      ar: "حملة",
      en: "Campaign",
    },
  },
  {
    value: 6200,
    prefix: "+",
    label: {
      ar: "تصميم",
      en: "Design",
    },
  },
  {
    value: 672,
    prefix: "+",
    label: {
      ar: "مستند مكتوب",
      en: "Written Document",
    },
  },
  {
    value: 2100,
    prefix: "+",
    label: {
      ar: "منشور",
      en: "Post",
    },
  },
  {
    value: 100,
    prefix: "+",
    label: {
      ar: "عميل",
      en: "Client",
    },
  },
  {
    value: 10,
    prefix: "+",
    label: {
      ar: "سنوات خبرة",
      en: "Years of Experience",
    },
  },
];

export const clientNames = [
  "بوابة عماننا",
  "الأمانة العامة لمجلس المناقصات",
  "الأكاديمية السلطانية للإدارة",
  "بيئة",
  "هيئة تنمية المؤسسات الصغيرة والمتوسطة",
  "مؤسسات تعليمية وثقافية",
];

export const clientLogoImages = [
  "/client-logos/2-01.png",
  "/client-logos/2-02.png",
  "/client-logos/2-03.png",
  "/client-logos/2-04.png",
  "/client-logos/2-05.png",
  "/client-logos/2-06.png",
  "/client-logos/2-07.png",
  "/client-logos/2-08.png",
  "/client-logos/2-09.png",
  "/client-logos/2-10.png",
  "/client-logos/2-11.png",
  "/client-logos/2-12.png",
  "/client-logos/2-13.png",
  "/client-logos/2-14.png",
  "/client-logos/2-15.png",
  "/client-logos/2-17.png",
  "/client-logos/2-18.png",
  "/client-logos/2-19.png",
  "/client-logos/2-20.png",
  "/client-logos/2-21.png",
  "/client-logos/2-22.png",
  "/client-logos/2-23.png",
  "/client-logos/2-24.png",
  "/client-logos/3-01.png",
  "/client-logos/3-02.png",
  "/client-logos/1686191871427.png",
  "/client-logos/IMG_6299.png",
  "/client-logos/IMG_6299ه.png",
  "/client-logos/logo (1).png",
  "/client-logos/ng-supply-logo-w.png",
  "/client-logos/ذا فيليج.png",
];

export const clientLogoDimensions: Record<
  string,
  { width: number; height: number }
> = {
  "/client-logos/2-01.png": { width: 2497, height: 557 },
  "/client-logos/2-02.png": { width: 2077, height: 565 },
  "/client-logos/2-03.png": { width: 1654, height: 593 },
  "/client-logos/2-04.png": { width: 2054, height: 546 },
  "/client-logos/2-05.png": { width: 1595, height: 418 },
  "/client-logos/2-06.png": { width: 2444, height: 459 },
  "/client-logos/2-07.png": { width: 820, height: 562 },
  "/client-logos/2-08.png": { width: 734, height: 676 },
  "/client-logos/2-09.png": { width: 902, height: 656 },
  "/client-logos/2-10.png": { width: 536, height: 721 },
  "/client-logos/2-11.png": { width: 1615, height: 513 },
  "/client-logos/2-12.png": { width: 1809, height: 565 },
  "/client-logos/2-13.png": { width: 1618, height: 496 },
  "/client-logos/2-14.png": { width: 1382, height: 415 },
  "/client-logos/2-15.png": { width: 1124, height: 439 },
  "/client-logos/2-17.png": { width: 530, height: 823 },
  "/client-logos/2-18.png": { width: 1016, height: 828 },
  "/client-logos/2-19.png": { width: 519, height: 559 },
  "/client-logos/2-20.png": { width: 513, height: 826 },
  "/client-logos/2-21.png": { width: 1127, height: 557 },
  "/client-logos/2-22.png": { width: 1207, height: 610 },
  "/client-logos/2-23.png": { width: 609, height: 597 },
  "/client-logos/2-24.png": { width: 1071, height: 368 },
  "/client-logos/3-01.png": { width: 1677, height: 290 },
  "/client-logos/3-02.png": { width: 1322, height: 664 },
  "/client-logos/1686191871427.png": { width: 626, height: 400 },
  "/client-logos/IMG_6299.png": { width: 784, height: 336 },
  "/client-logos/IMG_6299ه.png": { width: 749, height: 194 },
  "/client-logos/logo (1).png": { width: 1455, height: 408 },
  "/client-logos/ng-supply-logo-w.png": { width: 1021, height: 564 },
  "/client-logos/ذا فيليج.png": { width: 814, height: 853 },
};

export const serviceCategories = [
  {
    slug: "creative-writing",
    accent: "from-[#1E464F] via-[#455D65] to-[#EACF9B]",
    title: {
      ar: "الكتابة الإبداعية",
      en: "Creative Writing",
    },
    slogan: {
      ar: "نستقصي المصادر، نصيغ التراكيب، ونجوِّد المعنى.",
      en: "Every word is backed by thoughtful research, carefully crafted language, and a commitment to expressing ideas with depth, accuracy, and impact.",
    },
    description: {
      ar: "نكتب محتوى فريدًا يلتقط صوت العلامة ويخاطب الفئة المستهدفة بلغة دقيقة ومقنعة.",
      en: "We create distinctive content that captures your brand's voice and speaks to your audience with clarity, precision, and persuasion.",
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
        "الترجمة والتوطين اللغوي"
      ],
      en: [
        "Brand naming",
        "Brand storytelling",
        "Verbal slogans",
        "Tone of voice guidelines",
        "Blog writing",
        "Audio and visual scripts",
        "UX writing",
        "Journalistic writing",
        "Official writing",
        "Annual reports",
        "Translation and localization"
      ],
    },
  },
  {
    slug: "digital-communication",
    accent: "from-[#C27068] via-[#CB897E] to-[#EACF9B]",
    title: {
      ar: "التواصل الرقمي",
      en: "Digital Communications",
    },
    slogan: {
      ar: "نقدم قيمة، ونروج فكرة، ونبلغ هدف.",
      en: "Every strategy is designed to deliver value, amplify your message, and achieve your objectives.",
    },
    description: {
      ar: "نصمم حضورًا رقميًا منظمًا يدير المحتوى والحملات والإعلانات بلغة متماسكة ونتائج واضحة.",
      en: "We build a strategic digital presence that brings together content, campaigns, and advertising under one cohesive voice, driving meaningful engagement and measurable results.",
    },
    offerings: {
      ar: [
        "إدارة محتوى منصات التواصل",
        "صناعة الأفكار",
        "إدارة الحملات التسويقية",
        "إدارة الإعلانات المدفوعة",
        "إدارة إعلام المؤثرين"
      ],
      en: [
        "Social media content management",
        "Idea development",
        "Marketing campaign management",
        "Paid advertising management",
        "Influencer communication management"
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
      en: "We transform imagination into visuals that people can see, experience, and remember",
    },
    description: {
      ar: "ننتج مواد بصرية مؤثرة ترتبط بالناس وتمنح الرسائل هيئةً محسوسة وسهلة التذكّر.",
      en: "We create compelling visual experiences that connect with audiences and give ideas a form that is memorable, meaningful, and impossible to ignore.",
    },
    offerings: {
      ar: [
        "التصميم الجرافيكي",
        "التحريك الجرافيكي",
        "بناء الهويات البصرية",
        "تطوير الهويات البصرية",
        "التصوير الفوتوغرافي",
        "توثيق الفعاليات",
        "الرسم الرقمي"
      ],
      en: [
        "Graphic design",
        "Motion graphics",
        "Visual identity building",
        "Visual identity development",
        "Photography",
        "Event coverage",
        "Digital illustration"
      ],
    },
  },
];

export const works = [
  {
    slug: "omanuna-voice-system",
    category: "creative-writing",
    title: {
      ar: "نظام صوت بوابة عماننا",
      en: "Omanuna Portal Voice System",
    },
    client: {
      ar: "بوابة عماننا الإلكترونية",
      en: "Omanuna Digital Portal",
    },
    excerpt: {
      ar: "صياغة نبرة تحريرية ومجموعة نصوص تحريرية موحدة لواجهة المنصة ومحتواها التعريفي.",
      en: "An editorial tone and unified writing system for the platform interface and its explanatory content.",
    },
    summary: {
      ar: "عملنا على بناء صوت تحريري يعكس الثقة والوضوح، مع دليل عملي يساعد الفرق على الكتابة المتسقة عبر المنصة.",
      en: "We built an editorial voice that reflects confidence and clarity, supported by a practical guide that helps teams write consistently across the platform.",
    },
    deliverables: {
      ar: ["دليل نبرة العلامة", "رسائل الواجهة", "صفحات تعريفية", "قوالب محتوى"],
      en: ["Brand voice guide", "Interface messages", "Informational pages", "Content templates"],
    },
    results: {
      ar: [
        "رفع اتساق الرسائل عبر المنصة.",
        "تسريع مراجعات المحتوى الداخلي.",
        "تحسين وضوح الرسائل الموجهة للجمهور."
      ],
      en: [
        "More consistent messaging across the platform.",
        "Faster internal content reviews.",
        "Clearer public-facing communication."
      ],
    },
  },
  {
    slug: "tenders-digital-campaigns",
    category: "digital-communication",
    title: {
      ar: "حملات مجلس المناقصات الرقمية",
      en: "Tender Board Digital Campaigns",
    },
    client: {
      ar: "الأمانة العامة لمجلس المناقصات",
      en: "Tender Board Secretariat",
    },
    excerpt: {
      ar: "تصميم أفكار حملات ونصوص محتوى رقمي وحزم نشر لمنصات التواصل الرسمية.",
      en: "Campaign concepts, digital content copy, and publishing packs for the official social platforms.",
    },
    summary: {
      ar: "حوّلنا الرسائل الإدارية الثقيلة إلى محتوى رقمي واضح وجذاب يدعم الحضور المؤسسي ويحفز التفاعل.",
      en: "We turned dense institutional messaging into clear, engaging digital content that strengthens official presence and encourages interaction.",
    },
    deliverables: {
      ar: ["أفكار حملات", "نصوص منشورات", "تقويم محتوى", "توصيات إعلان مدفوع"],
      en: ["Campaign ideas", "Social media copy", "Content calendar", "Paid advertising recommendations"],
    },
    results: {
      ar: [
        "زيادة انتظام النشر.",
        "وضوح أكبر في الرسائل التوعوية.",
        "قابلية أعلى لإعادة استخدام الأصول التحريرية."
      ],
      en: [
        "More consistent publishing rhythm.",
        "Sharper awareness messaging.",
        "Higher reuse of editorial assets."
      ],
    },
  },
  {
    slug: "sra-visual-library",
    category: "visual-content",
    title: {
      ar: "مكتبة الأكاديمية البصرية",
      en: "Academy Visual Library",
    },
    client: {
      ar: "الأكاديمية السلطانية للإدارة",
      en: "Royal Academy of Management",
    },
    excerpt: {
      ar: "إنتاج مكتبة تصميمية مرنة لمنشورات البرامج والفعاليات والرسائل المؤسسية.",
      en: "A flexible design library for programme posts, event coverage, and institutional messaging.",
    },
    summary: {
      ar: "بنينا نظامًا بصريًا يوازن بين الرسمية والحداثة، ويمنح فريق الأكاديمية سرعة في التنفيذ دون التضحية بالجودة.",
      en: "We built a visual system that balances formality and modernity, giving the academy team faster execution without compromising quality.",
    },
    deliverables: {
      ar: ["قوالب تصميم", "معالجة لونية", "أسلوب صور", "حزمة فعاليات"],
      en: ["Design templates", "Color treatment", "Image style", "Event toolkit"],
    },
    results: {
      ar: [
        "تسريع الإنتاج الداخلي للمحتوى البصري.",
        "مظهر أكثر اتساقًا للمنشورات.",
        "قابلية أعلى لتوسيع النظام التصميمي."
      ],
      en: [
        "Faster internal visual production.",
        "More consistent publishing aesthetics.",
        "A design system ready to scale."
      ],
    },
  },
  {
    slug: "beah-knowledge-series",
    category: "creative-writing",
    title: {
      ar: "سلسلة بيئة المعرفية",
      en: "Beah Knowledge Series",
    },
    client: {
      ar: "شركة بيئة",
      en: "Beah",
    },
    excerpt: {
      ar: "سلسلة مقالات ونصوص توعوية تبسط الموضوعات البيئية وتربطها بالحياة اليومية.",
      en: "A content series that simplifies environmental themes and ties them to everyday life.",
    },
    summary: {
      ar: "ركزنا على لغة سلسة وإيقاع قصير يجعل المفاهيم البيئية أقرب إلى الناس وأكثر قابلية للمشاركة.",
      en: "We focused on clear, shareable language that makes environmental concepts easier to understand and spread.",
    },
    deliverables: {
      ar: ["سلسلة مقالات", "رسائل توعوية", "نصوص حملات", "أدلة تحريرية"],
      en: ["Article series", "Awareness messages", "Campaign copy", "Editorial guidance"],
    },
    results: {
      ar: [
        "لغة أكثر قربًا من الجمهور.",
        "قابلية أعلى لإعادة نشر المحتوى.",
        "مرجعية تحريرية ثابتة للحملات اللاحقة."
      ],
      en: [
        "Audience-friendly language.",
        "Higher content reusability.",
        "A stable editorial base for future campaigns."
      ],
    },
  },
  {
    slug: "riyada-entrepreneur-stories",
    category: "digital-communication",
    title: {
      ar: "حكايات ريادة المؤسسية",
      en: "Riyada Entrepreneur Stories",
    },
    client: {
      ar: "هيئة تنمية المؤسسات الصغيرة والمتوسطة",
      en: "SME Development Authority",
    },
    excerpt: {
      ar: "سلسلة قصص رقمية ومنشورات مرئية تبرز أثر البرامج الريادية بلغة قريبة من رواد الأعمال.",
      en: "A digital storytelling series that highlights entrepreneurship programs in language closer to founders and small businesses.",
    },
    summary: {
      ar: "بنينا مسارًا تحريريًا وبصريًا يربط الرسائل المؤسسية بقصص المستفيدين، ويحوّل الأثر إلى محتوى سريع الفهم وسهل المشاركة.",
      en: "We built an editorial and visual system that connects institutional messaging to beneficiary stories and turns impact into content that is clear and widely shareable.",
    },
    deliverables: {
      ar: ["سلسلة قصص رقمية", "قوالب منشورات", "رسائل حملة", "دليل نبرة المحتوى"],
      en: ["Digital story series", "Post templates", "Campaign messaging", "Tone of voice guide"],
    },
    results: {
      ar: [
        "إبراز أثر البرامج بطريقة أقرب للجمهور.",
        "رفع قابلية مشاركة القصص عبر المنصات.",
        "توحيد اللغة بين الفرق التحريرية والبصرية."
      ],
      en: [
        "A clearer public view of program impact.",
        "More shareable stories across platforms.",
        "Stronger alignment between editorial and visual teams."
      ],
    },
  },
];

export const testimonials = [
  {
    portrait: "/testimonials/female.png",
    author: {
      ar: "ثريا الحارثية",
      en: "Thuraya Al Harthy",
    },
    role: {
      ar: "رئيس قسم بوابة عماننا الإلكترونية",
      en: "Head of Omanuna Digital Portal Section",
    },
    quote: {
      ar: "فريق متمكن ومحترف في الكتابة والترجمة، يوازن بين الدقة والذوق ويعرف كيف يصوغ الرسائل بما يلائم المؤسسة والجمهور.",
      en: "A capable and professional team in writing and translation. Their commitment to quality and deadlines is clear, and we appreciate their flexibility with us in developing content for the Omanuna digital portal.",
    },
  },
  {
    portrait: "/testimonials/female.png",
    author: {
      ar: "مروى الكندية",
      en: "Marwa Al Kandiyah",
    },
    role: {
      ar: "أخصائي إعلام رقمي، هيئة المشاريع والمناقصات والمحتوى المحلي",
      en: "Digital Media Specialist, Projects, Tenders and Local Content Authority",
    },
    quote: {
      ar: "يعرف فريق ضمة كيف يحول الأفكار إلى نصوص مدهشة قابلة للنشر والتنفيذ، مع مرونة واضحة في التعاطي مع المتغيرات.",
      en: "The Dhamma team knows how to turn ideas into compelling copy that serves both creative and functional goals.",
    },
  },
  {
    portrait: "/testimonials/female.png",
    author: {
      ar: "سمية الندابية",
      en: "Sumaya Al Nadabiyah",
    },
    role: {
      ar: "رئيس قسم التواصل، الأكاديمية السلطانية للإدارة",
      en: "Head of Communications, Royal Academy of Management",
    },
    quote: {
      ar: "لمسنا في فريقهم من المرونة والالتزام والدقة ما يجعلهم شريكًا يعتمد عليه في المشاريع المؤسسية الممتدة.",
      en: "Working with Dhamma felt meaningfully different from many creative-sector firms. We saw flexibility, commitment, and precision in their team that places them among the leading specialists in creative writing.",
    },
  },
  {
    portrait: "/testimonials/male.png",
    author: {
      ar: "داوود السلماني",
      en: "Dawood Al Salmani",
    },
    role: {
      ar: "اختصاصي إعلام رقمي، شركة بيئة",
      en: "Digital Media Specialist, Beah",
    },
    quote: {
      ar: "رواد في قطاع الكتابة الإبداعية والكتابة التخصصية، ويملكون حسًا لغويًا واضحًا ينعكس مباشرة على جودة المخرجات.",
      en: "They are pioneers in creative and specialized writing. At Beah, we continuously look for opportunities to work with this highly capable team.",
    },
  },
];

export const aboutContent = {
  introduction: {
    ar: "بيت إبداعي يعتني باللفظ وتُمتعه الكلمة، يضم كفاءات عُمانية تتجاوز خبرتها عشر سنوات في مجالات الكتابة الاحترافية والترجمة والتوطين، ويحلّق بالمشاريع في مجالات التسويق الرقمي، والمحتوى البصري وصناعة الهويات البصرية.",
    en: "A creative agency that honors language and the power of words. Our team brings together Omani professionals with more than a decade of experience across professional writing, translation, localization, digital communication, and visual content. What sets our team apart 85% of our team members are mostly women-a defining characteristic reflected in our precision of execution, attentive care, and unwavering commitment to every detail.",
  },
  vision: {
    ar: "أن نوجد عالمًا عربيًا يجيد التعبير عن ذاته وأفكاره الخلّاقة بجزالة.",
    en: "To shape an Arabic-speaking world that expresses its identity and creative ideas with confidence, eloquence, and impact.",
  },
  mission: {
    ar: "تبسيط ما استعصى من اللغة العربية، وتقديمه في قوالب تتواءم مع احتياجات الأفراد والمؤسسات.",
    en: "To make the richness of the Arabic language more accessible and transform it into compelling content that empowers individuals and organizations to express themselves with clarity, authenticity, and purpose.",
  },
};

export const values = [
  {
    title: {
      ar: "التمكن",
      en: "Mastery",
    },
    description: {
      ar: "الفصاحة في البيان، والبلاغة في اللسان، والصلابة في التحرير.",
      en: "We pursue excellence in every expression; crafting language that is eloquent, writing that is precise, and content that stands the test of quality.",
    },
  },
  {
    title: {
      ar: "الإبداع",
      en: "Creativity",
    },
    description: {
      ar: "نجعل الفكرة مغرية قبل أن نحررها إلى العالم.",
      en: "Every great piece begins with a compelling idea. We shape concepts that inspire before bringing them to life.",
    },
  },
  {
    title: {
      ar: "الالتزام",
      en: "Commitment",
    },
    description: {
      ar: "نجود كل نص بأفضل تتمة، مهما اختلف حجمه أو وسيلته.",
      en: "Every project, regardless of its size or medium, receives the same level of care, attention, and dedication to excellence.",
    },
  },
  {
    title: {
      ar: "المرونة",
      en: "Adaptability",
    },
    description: {
      ar: "نثني القوالب ونطوعها وفق الاحتياج دون الإخلال بالجودة.",
      en: "We tailor our methods to every challenge, adapting our creative approach to meet each client's needs without ever compromising quality.",
    },
  },
  {
    title: {
      ar: "الحس",
      en: "Senses",
    },
    description: {
      ar: "نناشد الحواس، ونبث في الجامد شعورًا يحرك المعنى.",
      en: "We create work that resonates. By engaging the senses and emotions, we transform ideas into experiences that leave a lasting impression.",
    },
  },
];

export const teamGroups = [
  {
    title: {
      ar: "فريق الكتابة الإبداعية",
      en: "Creative Writing Team",
    },
    roles: {
      ar: [
        "رئيس قسم الكتابة الإبداعية",
        "كاتب إبداعي",
        "كاتب محتوى رقمي",
        "كاتب محتوى عربي",
        "كاتب محتوى إنجليزي",
        "مترجم"
      ],
      en: [
        "Head of Creative Writing",
        "Creative Writer",
        "Digital Content Writer",
        "Arabic Content Writer",
        "English Content Writer",
        "Translator"
      ],
    },
  },
  {
    title: {
      ar: "فريق التواصل الرقمي",
      en: "Digital Communication Team",
    },
    roles: {
      ar: [
        "رئيس قسم التواصل الرقمي",
        "إخصائي إعلامي",
        "كاتب محتوى تسويقي",
        "إخصائي نشر رقمي",
        "إخصائي إدارة إعلانات"
      ],
      en: [
        "Head of Digital Communication",
        "Media Specialist",
        "Marketing Content Writer",
        "Publishing Specialist",
        "Ads Specialist"
      ],
    },
  },
  {
    title: {
      ar: "فريق المحتوى البصري",
      en: "Visual Content Team",
    },
    roles: {
      ar: [
        "رئيس قسم المحتوى البصري",
        "مطور هويات بصرية",
        "مصمم جرافيكي",
        "مصور فوتوغرافي",
        "رسام رقمي",
        "محرك جرافيكي"
      ],
      en: [
        "Head of Visual Content",
        "Identity Designer",
        "Graphic Designer",
        "Photographer",
        "Digital Illustrator",
        "Motion Designer"
      ],
    },
  },
];

export const culturePillars = [
  {
    ar: "المودة والاحترام",
    en: "Faith & Values",
  },
  {
    ar: "التمكين",
    en: "Empowerment",
  },
  {
    ar: "التخصصية",
    en: "Specialization",
  },
  {
    ar: "المرجعية الدينية",
    en: "Religious Grounding",
  },
  {
    ar: "التعلم والتطوير",
    en: "Learning and growth",
  },
  {
    ar: "الاحتفاء",
    en: "Celebrating Success",
  },
];

export const blogPosts = [
  {
    slug: "brand-voice-in-arabic",
    section: {
      ar: "الكتابة الإبداعية",
      en: "Creative Writing",
    },
    category: {
      ar: "آراء وخبرات",
      en: "Opinions and Expertise",
    },
    author: {
      ar: "هند البوسعيدية",
      en: "Hind Al Busaidi",
    },
    readTime: {
      ar: "4 دقائق",
      en: "4 min read",
    },
    title: {
      ar: "كيف نبني صوتًا عربيًا للعلامة لا يبدو مترجمًا",
      en: "How to Build an Arabic Brand Voice That Does Not Feel Translated",
    },
    excerpt: {
      ar: "الصوت العربي لا يبدأ من التعريب الحرفي، بل من فهم الإيقاع والسياق والنية الاتصالية.",
      en: "Arabic brand voice starts with rhythm, context, and communicative intent, not literal translation.",
    },
    content: {
      ar: [
        "العلامات التي تنجح عربيًا ليست تلك التي تترجم رسائلها، بل التي تعيد كتابتها من جديد بما يناسب المتلقي العربي.",
        "في ضمة، نبدأ من النبرة: كيف تبدو الشخصية؟ كيف تختصر؟ أين تتأنى؟ وما المفردات التي تتكرر بوصفها جزءًا من الهوية؟",
        "بعد ذلك نربط النبرة بسياقات فعلية: واجهة رقمية، حملة موسمية، مادة تعريفية، أو رسالة رسمية. هنا فقط يظهر الصوت بوصفه نظامًا عمليًا لا وصفًا شاعريًا."
      ],
      en: [
        "Brands that succeed in Arabic do not merely translate their messages. They rewrite them for the audience they actually serve.",
        "At Dhamma, we begin with tone: how the voice carries personality, where it shortens, where it slows down, and which words repeat as part of identity.",
        "Then we test that tone in real settings: interface copy, campaigns, institutional pages, and formal communication. That is when voice becomes an operating system, not a mood board."
      ],
    },
  },
  {
    slug: "content-systems-for-institutions",
    section: {
      ar: "التواصل الرقمي",
      en: "Digital Communications",
    },
    category: {
      ar: "مقالات معرفية",
      en: "Insight Articles",
    },
    author: {
      ar: "راشد الحارثي",
      en: "Rashid Al Harthy",
    },
    readTime: {
      ar: "5 دقائق",
      en: "5 min read",
    },
    title: {
      ar: "لماذا تحتاج الجهات الكبيرة إلى نظام محتوى لا إلى منشورات متفرقة",
      en: "Why Large Institutions Need a Content System, Not Isolated Posts",
    },
    excerpt: {
      ar: "النشر المنتظم وحده لا يكفي. التميز يبدأ عندما يصبح المحتوى قابلًا للتكرار والقياس والتطوير.",
      en: "Consistency alone is not enough. Real maturity begins when content becomes repeatable, measurable, and improvable.",
    },
    content: {
      ar: [
        "النظام التحريري الجيد يحدد الأولويات والمسؤوليات وأنواع الرسائل ونماذج المخرجات. هذا يمنح الفرق سرعة أعلى وجودة أكثر اتساقًا.",
        "عندما نخطط للمحتوى المؤسسي، لا نبدأ من المنشور القادم فقط، بل من دورة كاملة: الفكرة، الإجازة، النشر، القياس، ثم التحسين.",
        "هذا التفكير النظامي هو ما يجعل المؤسسة قادرة على الحفاظ على صوتها حتى مع تغير الفرق أو توسع القنوات."
      ],
      en: [
        "A strong editorial system defines priorities, responsibilities, message types, and reusable content models. That gives teams more speed and more consistency.",
        "When planning institutional content, we do not start with the next post alone. We start with the whole cycle: idea, approval, publishing, measurement, and iteration.",
        "This systems mindset is what allows institutions to keep a coherent voice even as teams shift and channels grow."
      ],
    },
  },
  {
    slug: "visual-identity-that-writes",
    section: {
      ar: "المحتوى البصري",
      en: "Visual Content",
    },
    category: {
      ar: "تدوينات",
      en: "Blog Posts",
    },
    author: {
      ar: "مها الكندية",
      en: "Maha Al Kandiyah",
    },
    readTime: {
      ar: "3 دقائق",
      en: "3 min read",
    },
    title: {
      ar: "حين تكتب الهوية البصرية رسالتها قبل أن تُقرأ",
      en: "When Visual Identity Speaks Before the Copy Is Read",
    },
    excerpt: {
      ar: "الصورة ليست إطارًا للنص فحسب، بل شريكًا في إنتاج المعنى وتثبيت الانطباع.",
      en: "Visual identity is not a frame around copy. It is a partner in producing meaning and memory.",
    },
    content: {
      ar: [
        "المحتوى البصري الفعال لا يعيد شرح النص، بل يهيئ الذهن لاستقباله ويمنحه طابعًا شعوريًا واضحًا.",
        "لهذا نربط اللون، والإيقاع، والمسافات، ونمط الصورة بغاية الرسالة نفسها، لا بذوق عابر أو موضة تصميمية.",
        "كلما اقتربت الهوية من الرسالة، صار التواصل أسرع، وأصبحت العلامة أسهل تذكرًا."
      ],
      en: [
        "Effective visual content does not simply restate the copy. It prepares the audience to receive it and gives it an emotional signature.",
        "That is why we connect color, rhythm, spacing, and image treatment to the message itself, not to passing design trends.",
        "The closer identity gets to meaning, the faster communication works and the easier the brand becomes to remember."
      ],
    },
  },
];

export const storeProducts = [
  {
    id: "voice-audit",
    category: "creative-writing",
    image: "https://dhamma.om/store/wp-content/uploads/2025/02/IMG_0062-scaled.jpg",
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
    image: "https://dhamma.om/store/wp-content/uploads/2025/02/IMG_0068-scaled.jpg",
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
    price: 320,
    gallery: [
      "https://dhamma.om/store/wp-content/uploads/2025/02/IMG_0062-scaled.jpg",
      "https://dhamma.om/store/wp-content/uploads/2025/02/IMG_0068-scaled.jpg",
      "https://dhamma.om/store/wp-content/uploads/2025/02/IMG_0062-scaled.jpg",
    ],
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

export type StoreProduct = (typeof storeProducts)[number];

export function getServiceBySlug(slug: string) {
  return serviceCategories.find((service) => service.slug === slug);
}

export function getWorkBySlug(slug: string) {
  return works.find((work) => work.slug === slug);
}

export function getBlogPostBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export function getStoreProductById(id: string) {
  return storeProducts.find((product) => product.id === id);
}
