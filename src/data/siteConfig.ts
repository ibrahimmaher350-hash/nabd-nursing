/**
 * siteConfig.ts — نبض للتمريض المنزلي
 * Central configuration — NO hardcoding elsewhere.
 * All contact info, social links, and settings live here.
 */

export const siteConfig = {
  // ─── Brand ───────────────────────────────────────────────
  brand: {
    name: 'نبض للتمريض المنزلي',
    shortName: 'نبض',
    tagline: 'رعايتك الصحية تبدأ من مكانك، ونحن أقرب إليك.',
    description:
      'خدمات التمريض والرعاية الصحية المنزلية في دمياط ومحيطها',
    url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://nabd-nursing.vercel.app',
    locale: 'ar-EG',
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
    telegram: 'https://t.me/Ibrahim5k',
    email: null, // Not provided — do NOT invent
  },

  // ─── Location ────────────────────────────────────────────
  location: {
    governorate: 'دمياط',
    primaryZone: 'مركز وبندر دمياط',
    country: 'مصر',
    countryCode: 'EG',
    serviceAreas: [
      'مركز وبندر دمياط',
      'وسط البلد',
      'السنانية',
      'السيالة',
      'الشعراء',
      'الأعصر',
      'شطا',
      'المنيا',
      'عزب النهضة',
      'حارة البرج',
      'دمياط الجديدة',
      'رأس البر',
      'عزبة البرج',
      'كفر البطيخ',
      'فارسكور',
      'الروضة',
      'الزرقا',
      'كفر سعد',
    ],
    addressDisplay: 'مركز وبندر دمياط، مصر',
    // مناطق التغطية كما يريدها إبراهيم: أسماء حقيقية + رسوم انتقال للمناطق الأبعد
    coverage: {
      // نص إبراهيم نفسه — يُستخدم في كل مكان تُذكر فيه مناطق التغطية
      coreAreas: 'وسط البلد، السنانية، السيالة، الشعراء، الأعصر، شطا، المنيا، حارة البرج',
      // رأس البر ودمياط الجديدة: بانتظار قراره (رسوم انتقال أو إزالة)
      transferAreas: 'رأس البر ودمياط الجديدة',
      summary:
        'مناطق التغطية: وسط البلد، السنانية، السيالة، الشعراء، الأعصر، شطا، المنيا، حارة البرج — مركز وبندر دمياط فقط.',
    },
  },

  // ─── Social & Official Links ──────────────────────────────
  social: {
    // 📘 الصفحة الرسمية لنَبض للتمريض المنزلي
    facebook: 'https://www.facebook.com/profile.php?id=61593884400330',
    // 🔵 الملف الشخصي المسؤول عن نبض – إبراهيم ماهر
    facebookProfile: 'https://www.facebook.com/share/19gZWtCPLc/',
    // 👥 جروب نبض على فيسبوك
    facebookGroup: 'https://www.facebook.com/share/g/1BmBygobMw/',
    // 📝 مدونة نبض – Blogger
    blogger: 'https://nabdhomenursing.blogspot.com/',
    // 📍 نبض على Google
    googleBusiness: 'https://www.google.com/maps?cid=5325589470711852832',
    // ⭐ آراؤكم وتقييمكم على Google
    googleReviews: 'https://www.google.com/maps?cid=5325589470711852832',
    // 🛒 متجر نبض على سيزما | Cezma
    cezmaStore: 'https://cezma.com/store/nabd.nu',
    // ✈️ تليجرام
    telegram: 'https://t.me/Ibrahim5k',
    // 📲 واتساب
    whatsapp: 'https://wa.me/201001097896',
  },

  // ─── SEO ─────────────────────────────────────────────────
  seo: {
    defaultTitle: 'نبض للتمريض المنزلي | خدمات التمريض والرعاية المنزلية في دمياط',
    titleTemplate: '%s | نبض للتمريض المنزلي',
    defaultDescription:
      'نبض للتمريض المنزلي يقدم خدمات التمريض والرعاية الصحية المنزلية في دمياط، بما يشمل الحقن، المحاليل، غيار الجروح، القسطرة، الكانيولا، سحب العينات، ورعاية كبار السن.',
    ogImage: '/og-image.jpg',
    twitterCard: 'summary_large_image' as const,
    keywords: [
      'تمريض منزلي في دمياط',
      'ممرض منزلي في دمياط',
      'تمريض منزلي دمياط',
      'رعاية كبار السن في المنزل',
      'غيار جروح في المنزل',
      'تركيب قسطرة بولية في المنزل',
      'تركيب كانيولا في المنزل',
      'إعطاء حقن في المنزل',
      'تركيب محاليل في المنزل',
      'سحب عينات من المنزل',
      'رعاية ما بعد العمليات في المنزل',
    ],
    googleSiteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || 'l78dxVeVWkvs_Lbx7Fyfxr-NXXjDRCzt37lx_OGSSnU',
    bingSiteVerification: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || null,
    adsenseId: process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || null, // e.g. ca-pub-XXXXXXXXXXXXXXXX
  },

  // ─── Reviews (Google Business Profile — the only rating numbers shown) ──
  reviews: {
    googleRating: '4.7',
    googleRatingMax: '5',
    googleReviewCount: 23,
    googleProfileUrl: 'https://www.google.com/maps?cid=5325589470711852832',
    googleReviewUrl: 'https://maps.google.com/?cid=5325589470711852832',
  },

  // ─── Booking ─────────────────────────────────────────────
  booking: {
    enabled: true,
    idPrefix: 'NB',
    confirmationMessage:
      'تم استلام طلب الحجز. سيتم التواصل معك لتأكيد الموعد.',
    pricingNote:
      'قائمة أسعار الخدمات استرشادية للخدمة المهنية والتعقيم داخل مركز وبندر دمياط (بدون المستلزمات الطبية). رسوم انتقال إضافية (50 - 100 ج) للمناطق الأبعد، وخصم 10-15% لباقات الحالات المزمنة.',
    suppliesNote:
      'فصل تكلفة المستلزمات: الأسعار تشمل الخدمة المهنية فقط؛ وتُضاف المستلزمات بسعر الصيدلية الفعلي في حال طلب توفيرها.',
    emergencySurgeNote:
      'تسعير الطوارئ: تضاف زيادة 30% إلى 50% للزيارات الليلية المتأخرة بعد منتصف الليل.',
    chronicDiscountNote:
      'باقات الحالات المزمنة: خصم 10% إلى 15% على الاشتراكات الأسبوعية والشهرية.',
    emergencyNotice:
      'في الحالات الطارئة أو الأعراض الخطيرة، اتصل بخدمات الطوارئ أو توجه لأقرب قسم طوارئ.',
    sensitiveDataWarning:
      'لا تكتب بيانات طبية شديدة الحساسية إلا عند الحاجة.',
  },

  // ─── Working Hours ────────────────────────────────────────
  workingHours: {
    // Configurable from Admin — placeholder
    display: null, // null = not displayed until configured
    available247: false,
  },

  // ─── Notifications ────────────────────────────────────────
  notifications: {
    enabled: true,
    permissionPrompt:
      'فعّل الإشعارات لتصلك تذكيرات مواعيدك وتحديثات الحجز.',
    reminderOffsets: [
      { label: 'قبل 15 دقيقة', minutes: 15 },
      { label: 'قبل ساعة', minutes: 60 },
      { label: 'قبل يوم', minutes: 1440 },
    ],
  },

  // ─── Blog ─────────────────────────────────────────────────
  blog: {
    provider: 'blogger' as const, // Swappable: 'blogger' | 'firestore' | 'wordpress'
    bloggerUrl: 'https://nabdhomenursing.blogspot.com',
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
    lang: 'ar-EG',
    dir: 'rtl' as const,
  },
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

// Helper: Generate Booking ID
export function generateBookingId(): string {
  const timestamp = Date.now().toString(36).toUpperCase()
  const random = Math.random().toString(36).substring(2, 5).toUpperCase()
  return `${siteConfig.booking.idPrefix}-${timestamp}${random}`
}
