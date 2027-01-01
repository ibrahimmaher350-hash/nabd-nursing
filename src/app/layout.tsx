/**
 * app/layout.tsx — نبض للتمريض المنزلي
 * Root layout — RTL Arabic, Cairo font, SEO metadata.
 */

import type { Metadata, Viewport } from 'next'
import './globals.css'
import { nabdAreaServedSchema, nabdDescriptions, nabdFacts, nabdFounderLinks, nabdFounderSameAs, nabdOfficialLinks, nabdOfficialSameAs, siteConfig } from '@/data/siteConfig'
import { activeServiceCatalog } from '@/data/services'

// ── Metadata ──────────────────────────────────────────────────
export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://nabd-nursing.vercel.app'
  ),
  title: {
    default: siteConfig.seo.defaultTitle,
    template: siteConfig.seo.titleTemplate,
  },
  description: siteConfig.seo.defaultDescription,
  keywords: siteConfig.seo.keywords,

  // Open Graph
  openGraph: {
    type: 'website',
    locale: 'ar_EG',
    siteName: siteConfig.brand.name,
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.defaultDescription,
    images: [
      {
        url: siteConfig.seo.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.seo.ogImageAlt,
        type: 'image/jpeg',
      },
    ],
  },

  // Twitter / X
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.defaultDescription,
    images: [{ url: siteConfig.seo.ogImage, alt: siteConfig.seo.ogImageAlt }],
  },

  // Robots
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },

  applicationName: siteConfig.brand.name,
  authors: [{ name: 'أ. إبراهيم ماهر — نبض للتمريض المنزلي', url: nabdFounderLinks.portfolio }],
  creator: siteConfig.brand.name,
  publisher: siteConfig.brand.name,
  category: 'health',
  referrer: 'strict-origin-when-cross-origin',
  formatDetection: { telephone: true, email: false, address: false },
  alternates: {
    // No root canonical: each page sets its own (see buildPageMetadata).
    types: {
      'text/plain': [
        { url: '/llms.txt', title: 'LLMs.txt — نبض للتمريض المنزلي' },
        { url: '/llms-full.txt', title: 'LLMs-full.txt — نبض للتمريض المنزلي' },
      ],
    },
  },

  // PWA على iPhone: عنوان الشاشة الرئيسية يطابق short_name في الـ manifest
  appleWebApp: {
    capable: true,
    title: 'نبض',
    statusBarStyle: 'black-translucent',
  },

  // Icons
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },

  // Manifest
  manifest: '/manifest.webmanifest',

  // NOTE: No root-level canonical here.
  // Each page sets its own canonical via alternates.canonical.
  // A root canonical pointing to homepage was causing GSC "Duplicate without user-selected canonical" errors.

  // Search Engine Verifications (Google Search Console, Bing, Yandex, OpenAI Business Profile)
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || siteConfig.seo.googleSiteVerification || undefined,
    yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION || undefined,
    other: {
      // Only emit the Bing token when one is actually configured —
      // an empty msvalidate.01 meta is invalid.
      ...((process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || siteConfig.seo.bingSiteVerification)
        ? { 'msvalidate.01': (process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || siteConfig.seo.bingSiteVerification) as string }
        : {}),
      'openai-business-profile': 'openai-business-profile=UmVddSW8WPOTf6JeXU9BLRp0qu3sthheIA-a7kvL71Y',
    },
  },

  // Custom Meta Tags & Verification Tokens
  other: {
    'openai-business-profile': 'openai-business-profile=UmVddSW8WPOTf6JeXU9BLRp0qu3sthheIA-a7kvL71Y',
  },
}

// ── Viewport ─────────────────────────────────────────────────
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  // يطابق theme_color في الـ manifest، وcover لاستخدام safe-area في standalone
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#0B122E' },
    { media: '(prefers-color-scheme: dark)',  color: '#0B122E' },
  ],
}

// ── JSON-LD Structured Data ───────────────────────────────────
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://nabd-nursing.vercel.app').replace(/\/$/, '')

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': ['MedicalBusiness', 'LocalBusiness', 'HealthAndBeautyBusiness'],
  '@id': `${SITE_URL}/#organization`,
  name: siteConfig.brand.name,
  alternateName: ['نبض', 'Nabd Nursing', 'نبض للتمريض المنزلي بدمياط'],
  description: nabdDescriptions.long,
  url: SITE_URL,
  slogan: siteConfig.brand.tagline,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/logo.jpg`,
    width: 1024,
    height: 1024,
  },
  image: [
    `${SITE_URL}${siteConfig.seo.ogImage}`,
    `${SITE_URL}/images/nabd-hero-poster.jpg`,
  ],
  telephone: siteConfig.contact.phoneE164,
  priceRange: `${nabdFacts.priceMin}-${nabdFacts.priceMax} EGP`,
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: siteConfig.contact.phoneE164,
      contactType: 'customer service',
      areaServed: 'EG',
      availableLanguage: ['ar-EG'],
      url: siteConfig.officialLinks.whatsapp,
    },
  ],
  currenciesAccepted: 'EGP',
  paymentAccepted: 'Cash, Vodafone Cash, InstaPay',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'مركز وبندر دمياط',
    addressRegion: 'محافظة دمياط',
    addressCountry: 'EG',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 31.4165,
    longitude: 31.8133,
  },
  hasMap: siteConfig.social.googleBusiness,
  areaServed: nabdAreaServedSchema,
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '08:00',
      closes: '00:00',
      description: `${nabdFacts.hours} ${nabdFacts.coverage}`,
    },
  ],
  medicalSpecialty: [
    'Nursing',
    'Emergency',
    'PrimaryCare',
    'Geriatric',
  ],
  knowsAbout: activeServiceCatalog.map((service) => service.name),
  availableService: activeServiceCatalog.map((service) => ({
    '@type': 'MedicalProcedure',
    name: service.name,
    description: service.shortDescription,
    url: `${SITE_URL}${service.url}`,
  })),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'خدمات نبض للتمريض المنزلي',
    url: `${SITE_URL}/services`,
    itemListElement: activeServiceCatalog.map((service) => ({
      '@type': 'Offer',
      url: `${SITE_URL}${service.url}`,
      priceCurrency: 'EGP',
      priceSpecification: {
        '@type': 'PriceSpecification',
        minPrice: nabdFacts.priceMin,
        maxPrice: nabdFacts.priceMax,
        priceCurrency: 'EGP',
        description: nabdFacts.pricing,
      },
      availability: 'https://schema.org/InStock',
      areaServed: nabdAreaServedSchema,
      itemOffered: {
        '@type': 'MedicalProcedure',
        name: service.name,
        description: service.shortDescription,
        url: `${SITE_URL}${service.url}`,
      },
    })),
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: nabdFacts.ratingValue,
    ratingCount: String(nabdFacts.ratingCount),
    bestRating: '5',
    worstRating: '1',
    reviewCount: String(nabdFacts.ratingCount),
  },
  review: [
    {
      '@type': 'Review',
      reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
      author: { '@type': 'Person', name: 'أم عبدالرحمن' },
      reviewBody: 'خدمة ممتازة وأخ إبراهيم محترف جداً في شغله.',
    },
    {
      '@type': 'Review',
      reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
      author: { '@type': 'Person', name: 'أحمد السيد' },
      reviewBody: 'الاستجابة سريعة والخدمة بجودة عالية داخل مركز وبندر دمياط.',
    },
  ],
  founder: {
    '@type': 'Person',
    name: 'أ. إبراهيم ماهر',
    jobTitle: 'مؤسس نبض للتمريض المنزلي وأخصائي التمريض والرعاية الصحية المنزلية',
    description: 'خبرة مهنية منذ عام 2014 في تمريض الحالات الحرجة والطوارئ والتمريض المنزلي. خبرة في تمريض الحالات الحرجة والطوارئ، و12 عامًا من الخبرة في التمريض المنزلي.',
    knowsAbout: ['تمريض الحالات الحرجة', 'تمريض الطوارئ', 'التمريض المنزلي'],
    telephone: siteConfig.contact.phoneE164,
    url: nabdFounderLinks.portfolio,
    sameAs: [...nabdFounderSameAs],
  },
  sameAs: [...nabdOfficialSameAs],
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: siteConfig.brand.name,
  alternateName: ['نبض', 'Nabd Nursing'],
  url: `${SITE_URL}/`,
  inLanguage: 'ar-EG-u-nu-latn',
  publisher: { '@id': `${SITE_URL}/#organization` },
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${SITE_URL}/services?q={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
}


import { SettingsProvider } from '@/context/SettingsContext'
import MetaPixel from '@/components/analytics/MetaPixel'
import PwaInstall from '@/components/pwa/PwaInstall'

// ── Root Layout ───────────────────────────────────────────────
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="ar-EG"
      dir="rtl"
      suppressHydrationWarning
    >
      <head>
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />


        {/* Google Analytics 4 */}
        {process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID}', {
                    page_location: window.location.href,
                    language: 'ar'
                  });
                `,
              }}
            />
          </>
        )}

        {/* Geo & Location Tags for Search Engines & AI */}
        <meta name="geo.region" content="EG-DT" />
        <meta name="geo.placename" content="دمياط" />
        <meta name="geo.position" content="31.4165;31.8133" />
        <meta name="ICBM" content="31.4165, 31.8133" />
                {/* apple-* تأتي من metadata.appleWebApp أعلاه حتى لا تتكرر */}
        <meta name="mobile-web-app-capable" content="yes" />

        {/* Facebook Algorithm Compliance */}
        {process.env.NEXT_PUBLIC_FB_APP_ID && (
          <meta property="fb:app_id" content={process.env.NEXT_PUBLIC_FB_APP_ID} />
        )}
        {/* og:*, twitter:*, robots, googlebot and author come from the
            Metadata API above and per-page buildPageMetadata — do not
            repeat them here or Facebook/Google see duplicate tags. */}
        <meta property="article:publisher" content={nabdOfficialLinks.facebookPage} />

        {/* AI & LLM Search Engine Discovery */}
        <link rel="alternate" type="text/markdown" href="/llms.txt" title="LLMs.txt" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="LLMs-full.txt" />
        <link rel="help" href="/llms.txt" />

        {/* Preconnect for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800;900&display=swap"
        />
        <link rel="dns-prefetch" href="https://wa.me" />
      </head>
      <body className="font-cairo antialiased">
        <MetaPixel />
        <PwaInstall />
        <SettingsProvider>{children}</SettingsProvider>
      </body>
    </html>
  )
}
