/**
 * siteConfig.ts — نبض للتمريض المنزلي
 * Central configuration — NO hardcoding elsewhere.
 * All contact info, social links, and settings live here.
 */


// ─── Single source of truth: confirmed facts, descriptions, links ───
export const nabdFacts = {
  coverageArea: 'مركز وبندر دمياط',
  serviceAreaDisplay: 'منطقة الخدمة: مركز وبندر دمياط، محافظة دمياط، جمهورية مصر العربية',
  coverage: 'نخدم مركز وبندر دمياط. وفي حالات الطوارئ داخل نطاق خدمتنا، نسعى للوصول إليك خلال 5 دقائق.',
  hours: 'الزيارات الرسمية من 8 صباحًا حتى 12 منتصف الليل، وخدمة الطوارئ متاحة 24 ساعة؛ وخارج مواعيد الزيارات الرسمية تُنسَّق زيارات الطوارئ حسب الحالة والمنطقة عبر واتساب.',
  experienceYears: 12,
  experienceSince: 2014,
  experienceDisplay: 'خبرة مهنية منذ عام 2014 في تمريض الحالات الحرجة والطوارئ والتمريض المنزلي',
  experienceDetail: 'خبرة في تمريض الحالات الحرجة والطوارئ، و12 عامًا من الخبرة في التمريض المنزلي',
  experienceCounterDisplay: '12+ عامًا من الخبرة',
  successfulCases: 9853,
  successfulCasesDisplay: '9,853',
  satisfactionPercent: 98,
  ratingValue: '5.0',
  ratingCount: 48,
  priceMin: 100,
  priceMax: 300,
  priceRange: '100–300 جنيه',
  pricing: 'تتراوح أسعار الخدمات بين 100 و300 جنيه بحسب نوع الخدمة وحالة المريض، ويُؤكد السعر النهائي قبل الزيارة، من دون رسوم انتقال داخل منطقة الخدمة.',
  suppliesPricing: 'المستلزمات الطبية إن طُلب توفيرها تُحسب منفصلة بسعر الصيدلية ويُوضح ذلك قبل الزيارة.',
} as const

export const nabdDescriptions = {
  short:
    'نبض للتمريض المنزلي يقدم رعاية تمريضية وصحية منزلية موثوقة في مركز وبندر دمياط، بخبرة مهنية منذ عام 2014 في تمريض الحالات الحرجة والطوارئ والتمريض المنزلي وسجل يضم 9,853 حالة نجاح.',
  long:
    'نبض للتمريض المنزلي يقدم رعاية تمريضية وصحية منزلية موثوقة في مركز وبندر دمياط، محافظة دمياط، جمهورية مصر العربية، بخبرة مهنية منذ عام 2014 في تمريض الحالات الحرجة والطوارئ والتمريض المنزلي وسجل يضم 9,853 حالة نجاح و98% رضا وتقييم 5.0 من 48 تقييمًا. تشمل الخدمات جميع أنواع الحقن، وتركيب المحاليل الوريدية والكانيولا، وغيار الجروح، وتركيب وتغيير القسطرة البولية وأنبوب التغذية المعدية، وسحب عينات التحاليل من المنزل، وقياس ومتابعة العلامات الحيوية، ورعاية كبار السن والحالات المزمنة وما بعد العمليات، وتنظيم مواعيد الأدوية، وجلسات البخار، وإرشاد أهل المريض، وتوفير المستلزمات والأجهزة الطبية.',
  seo:
    'رعاية تمريضية منزلية موثوقة في مركز وبندر دمياط: الحقن والمحاليل والكانيولا وغيار الجروح والقسطرة وسحب عينات التحاليل ورعاية كبار السن. زيارات من 8 صباحًا حتى 12 منتصف الليل وطوارئ 24 ساعة، والحجز عبر WhatsApp.',
  services:
    'اكتشف خدمات نبض للتمريض المنزلي في مركز وبندر دمياط، بوصف واضح لكل خدمة ومواعيد وأسعار تُؤكد قبل الزيارة.',
  blog:
    'مقالات ونصائح صحية من نبض للتمريض المنزلي في مركز وبندر دمياط، مرتبطة بخدمات التمريض والرعاية الصحية المنزلية.',
  faq: 'كل ما تحتاج معرفته عن خدمات نبض للتمريض المنزلي والحجز المباشر عبر WhatsApp وساعات الزيارات والتغطية والأسعار.',
  about:
    'تعرف على نبض للتمريض المنزلي في مركز وبندر دمياط: خبرة مهنية منذ عام 2014 في تمريض الحالات الحرجة والطوارئ والتمريض المنزلي، وسجل يضم 9,853 حالة نجاح.',
  contact:
    'تواصل مع نبض للتمريض المنزلي في مركز وبندر دمياط عبر الهاتف أو WhatsApp على 01001097896 أو منصات نبض الرسمية. الزيارات الرسمية من 8 صباحًا حتى 12 منتصف الليل، وخدمة الطوارئ متاحة 24 ساعة.',
  booking:
    'احجز خدمة تمريضية منزلية في مركز وبندر دمياط مباشرة عبر WhatsApp على 01001097896. لا يوجد نظام حجز أو مواعيد أو سجل مرضى على الموقع؛ التنسيق يتم في محادثة WhatsApp الرسمية.',
  nursingDamietta:
    'تمريض منزلي في مركز وبندر دمياط: الحقن والمحاليل والكانيولا وغيار الجروح والقسطرة وسحب عينات التحاليل ورعاية كبار السن. الأسعار من 100 إلى 300 جنيه وتُؤكد قبل الزيارة، والحجز مباشرة عبر WhatsApp.',
  medicalGuide:
    'دليل نبض التوعوي والمهني للإسعافات الأولية والروشتات المرجعية، مع تنبيهات السلامة وعلامات الخطر وحدود الرعاية المنزلية. لا يغني عن تقييم الطبيب أو وصف فردي.',
  patientRecommendations:
    'دليل توصيات المرضى من نبض للتمريض المنزلي بدمياط: 31 قسمًا تغطي الرعاية المركزة والحساسية والسكر والضغط والقلب والكلى والسرطان والرعاية التلطيفية والجروح والقسطرة والتغذية بالأنبوب والوقاية من السقوط وغيرها.',
} as const

export const nabdOfficialLinks = {
  website: 'https://nabd-nursing.vercel.app/',
  reviews: 'https://nabd-nursing.vercel.app/reviews',
  services: 'https://nabd-nursing.vercel.app/services',
  medicalGuide: 'https://nabd-nursing.vercel.app/medical-guide',
  blog: 'https://nabd-nursing.vercel.app/blog',
  joinUs: 'https://nabd-nursing.vercel.app/join-us',
  googleMaps: 'https://www.google.com/maps?cid=5325589470711852832',
  googleReview: 'https://g.page/r/CSAvV01oS-hJEBM/review',
  blogger: 'https://nabdhomenursing.blogspot.com/',
  facebookPage: 'https://www.facebook.com/profile.php?id=61593884400330',
  facebookGroup: 'https://www.facebook.com/groups/986227534378886/',
  instagram: 'https://www.instagram.com/nabd.nursing/',
  telegram: 'https://t.me/Ibrahim5k',
  cezmaStore: 'https://cezma.com/store/nabd.nu',
  whatsapp: 'https://wa.me/201001097896',
} as const

// روابط المؤسس الشخصية — ليست روابط كيان نبض ولا تدخل في sameAs الخاص بالعلامة.
export const nabdFounderLinks = {
  facebook: 'https://www.facebook.com/ibrahim.maher55',
  linkedin: 'https://www.linkedin.com/in/ibrahim-maher-nursing',
  portfolio: 'https://ibrahim-maher-portfolio.vercel.app/',
} as const

export const nabdOfficialSameAs = [
  nabdOfficialLinks.facebookPage,
  nabdOfficialLinks.facebookGroup,
  nabdOfficialLinks.instagram,
  nabdOfficialLinks.blogger,
  nabdOfficialLinks.googleMaps,
  nabdOfficialLinks.googleReview,
  nabdOfficialLinks.cezmaStore,
  nabdOfficialLinks.telegram,
] as const

export const nabdFounderSameAs = [
  nabdFounderLinks.facebook,
  nabdFounderLinks.linkedin,
  nabdFounderLinks.portfolio,
] as const


export const nabdAreaServedSchema = {
  '@type': 'AdministrativeArea',
  name: 'مركز وبندر دمياط',
  containedInPlace: {
    '@type': 'AdministrativeArea',
    name: 'محافظة دمياط',
    containedInPlace: {
      '@type': 'Country',
      name: 'جمهورية مصر العربية',
      identifier: 'EG',
    },
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'مركز وبندر دمياط',
    addressRegion: 'محافظة دمياط',
    addressCountry: 'EG',
  },
} as const

export const siteConfig = {
  // ─── Brand ───────────────────────────────────────────────
  brand: {
    name: 'نبض للتمريض المنزلي',
    shortName: 'نبض',
    tagline: 'رعايتك الصحية تبدأ من مكانك، ونحن أقرب إليك.',
    description: nabdDescriptions.short,
    longDescription: nabdDescriptions.long,
    url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://nabd-nursing.vercel.app').replace(/\/$/, ''),
    locale: 'ar-EG-u-nu-latn',
    dir: 'rtl' as const,
    logo: '/logo.jpg',
    logoAlt: 'شعار نبض للتمريض المنزلي',
  },

  // ─── Contact ─────────────────────────────────────────────
  contact: {
    phone: '01001097896',
    phoneE164: '+201001097896',
    whatsapp: '201001097896',
    whatsappUrl: 'https://wa.me/201001097896',
    callUrl: 'tel:+201001097896',
    telegram: nabdOfficialLinks.telegram,
    email: null, // Not provided — do NOT invent
  },

  // ─── Location ────────────────────────────────────────────
  location: {
    governorate: 'دمياط',
    primaryZone: nabdFacts.coverageArea,
    country: 'جمهورية مصر العربية',
    countryCode: 'EG',
    serviceAreas: [nabdFacts.coverageArea],
    addressDisplay: 'مركز وبندر دمياط، محافظة دمياط، جمهورية مصر العربية',
    footerLocation: 'دمياط، جمهورية مصر العربية',
  },

  // ─── Social & Official Links ──────────────────────────────
  social: {
    facebook: nabdOfficialLinks.facebookPage,
    facebookGroup: nabdOfficialLinks.facebookGroup,
    instagram: nabdOfficialLinks.instagram,
    blogger: nabdOfficialLinks.blogger,
    googleBusiness: nabdOfficialLinks.googleMaps,
    googleReviews: nabdOfficialLinks.googleReview,
    cezmaStore: nabdOfficialLinks.cezmaStore,
    telegram: nabdOfficialLinks.telegram,
    whatsapp: nabdOfficialLinks.whatsapp,
    // توافق خلفي فقط؛ روابط المؤسس منفصلة عن كيان نبض.
    facebookProfile: nabdFounderLinks.facebook,
    linkedin: nabdFounderLinks.linkedin,
    portfolio: nabdFounderLinks.portfolio,
  },

  // ─── SEO ─────────────────────────────────────────────────
  seo: {
    defaultTitle: 'تمريض منزلي في دمياط | نبض للتمريض المنزلي — خدمات ومواعيد',
    titleTemplate: '%s | نبض للتمريض المنزلي',
    defaultDescription: nabdDescriptions.seo,
    ogImage: '/og-image-1200x630.jpg',
    ogImageAlt: 'نبض للتمريض المنزلي — رعاية صحية في منزلك بمركز وبندر دمياط',
    twitterCard: 'summary_large_image' as const,
    keywords: [
      'تمريض منزلي في دمياط',
      'ممرض منزلي في دمياط',
      'تمريض منزلي دمياط',
      'رعاية كبار السن في المنزل',
      'غيار جروح في المنزل',
      'تركيب وتغيير القسطرة البولية في المنزل',
      'تركيب وتغيير الكانيولا في المنزل',
      'جميع أنواع الحقن في المنزل',
      'تركيب المحاليل الوريدية في المنزل',
      'سحب عينات التحاليل من المنزل',
      'الرعاية بعد العمليات في المنزل',
    ],
    googleSiteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || 'l78dxVeVWkvs_Lbx7Fyfxr-NXXjDRCzt37lx_OGSSnU',
    bingSiteVerification: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || null,
    adsenseId: process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || null, // e.g. ca-pub-XXXXXXXXXXXXXXXX
  },

  // ─── Direct WhatsApp booking ─────────────────────────────
  booking: {
    channel: 'whatsapp' as const,
    pricingNote: nabdFacts.pricing,
    emergencyNotice:
      'في الحالات الطارئة أو الأعراض الخطيرة، اتصل بالإسعاف 123 أو توجه لأقرب قسم طوارئ.',
  },

  // ─── Working Hours ────────────────────────────────────────
  workingHours: {
    display: nabdFacts.hours,
    available247: true,
  },

  // ─── Optional offers/news notifications ─────────────────
  notifications: {
    enabled: true,
    permissionPrompt:
      'فعّل الإشعارات اختياريًا لتصلك عروض نبض والجديد فقط. يمكنك إيقافها في أي وقت، ولا ترتبط بحجز أو موعد أو بيانات مريض.',
  },

  // ─── Blog ─────────────────────────────────────────────────
  blog: {
    provider: 'blogger' as const,
    bloggerUrl: nabdOfficialLinks.blogger,
    blogId: null, // Set when Blogger API key is configured
    categories: [
      'صحة عامة',
      'تمريض منزلي',
      'رعاية كبار السن',
      'العناية بالجروح',
      'السكري',
      'الضغط',
      'التغذية',
      'التوعية الصحية',
      'العناية بعد العمليات',
    ],
  },

  // ─── Analytics ─────────────────────────────────────────────
  analytics: {
    ga4Id: null, // Set GA4 Measurement ID here
    gtmId: null, // Optional GTM
    metaPixelId: '2115922919275276', // Meta (Facebook) Pixel ID
  },

  // ─── PWA ────────────────────────────────────────────────
  pwa: {
    appName: 'نبض للتمريض المنزلي',
    shortName: 'نبض',
    themeColor: '#1B2B6B',
    backgroundColor: '#0B122E',
    display: 'standalone' as const,
    startUrl: '/',
    lang: 'ar-EG-u-nu-latn',
    dir: 'rtl' as const,
  },
  facts: nabdFacts,
  descriptions: nabdDescriptions,
  officialLinks: nabdOfficialLinks,
  founderLinks: nabdFounderLinks,
  officialSameAs: nabdOfficialSameAs,
  founderSameAs: nabdFounderSameAs,
}

// Helper: Generate WhatsApp URL with pre-filled message
export function getWhatsAppUrl(serviceName?: string): string {
  const base = `https://wa.me/${siteConfig.contact.whatsapp}`
  if (!serviceName) {
    const msg = encodeURIComponent(
      'مرحبًا، أريد الاستفسار عن خدمات نبض للتمريض المنزلي.'
    )
    return `${base}?text=${msg}`
  }
  const msg = encodeURIComponent(
    `مرحبًا، أريد حجز خدمة ${serviceName} من نبض للتمريض المنزلي.`
  )
  return `${base}?text=${msg}`
}

