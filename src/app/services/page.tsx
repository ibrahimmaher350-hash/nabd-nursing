import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRightIcon, CheckCircleIcon, MapPinIcon, ShieldCheckIcon, ClockIcon, SparklesIcon } from '@heroicons/react/24/solid'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingActions from '@/components/layout/FloatingActions'
import ServicesFilter from '@/components/services/ServicesFilter'
import { siteConfig } from '@/data/siteConfig'
import { activeServiceCatalog, pricingPolicy } from '@/data/services'
import { absoluteUrl, buildPageMetadata, webPageSchema } from '@/lib/seo'

export const metadata: Metadata = buildPageMetadata({
  title: 'خدمات التمريض المنزلي — مركز وبندر دمياط',
  description: siteConfig.descriptions.services,
  path: '/services',
  keywords: siteConfig.seo.keywords,
})

// Structured data for services page
const servicesPageSchema = [
  webPageSchema({
    type: 'CollectionPage',
    name: 'خدمات التمريض المنزلي — مركز وبندر دمياط | نبض للتمريض المنزلي',
    description: siteConfig.descriptions.services,
    path: '/services',
    breadcrumb: [
      { name: 'الرئيسية', path: '/' },
      { name: 'الخدمات', path: '/services' },
    ],
  }),
  {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${absoluteUrl('/services')}#services`,
    name: 'خدمات نبض للتمريض المنزلي',
    description: siteConfig.descriptions.services,
    url: absoluteUrl('/services'),
    numberOfItems: activeServiceCatalog.length,
    itemListElement: activeServiceCatalog.map((service, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: service.name,
      url: absoluteUrl(service.url),
    })),
  },
]


export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesPageSchema) }}
      />
      <Header />
      <main id="main-content">
        {/* Hero */}
        <section className="bg-gradient-primary py-8 sm:py-12">
          <div className="section-container">
            {/* Top Back Navigation */}
            <div className="flex items-center justify-between mb-6">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-white/80 hover:text-white bg-white/10 hover:bg-white/20 border border-white/20 px-3.5 py-2.5 rounded-xl transition-all group"
              >
                <ArrowRightIcon className="w-4 h-4 text-gold-400 transition-transform group-hover:translate-x-1" />
                <span>العودة للرئيسية</span>
              </Link>
              <a
                href="https://wa.me/201001097896?text=السلام+عليكم،+أريد+حجز+خدمة+تمريضية+منزلية"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-gold-300 hover:text-gold-200 hover:underline"
              >
                💬 احجز عبر واتساب
              </a>
            </div>

            <div className="text-center">
              <span className="badge bg-white/20 text-white mb-3">{activeServiceCatalog.length} خدمة تمريضية متاحة</span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
                خدمات نبض للتمريض المنزلي
              </h1>
              <p className="text-white/85 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                {siteConfig.descriptions.services}
              </p>

              {/* Zone Highlight Badge */}
              <div className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-xs sm:text-sm text-gold-300 font-semibold">
                <MapPinIcon className="w-4 h-4 text-gold-400 shrink-0" />
                <span>التغطية: {siteConfig.facts.coverageArea} فقط</span>
              </div>
            </div>
          </div>
        </section>

        {/* Filter + Interactive Service Cards */}
        <ServicesFilter />

        {/* ── جدول الأسعار الاسترشادية الشامل ── */}
        <section className="py-12 sm:py-16 bg-white border-t border-slate-200">
          <div className="section-container">
            {/* Direct Booking CTA */}
            <div className="mt-12 bg-navy-950 text-white rounded-3xl p-6 sm:p-10 text-center relative overflow-hidden">
              <div className="max-w-xl mx-auto relative z-10">
                <span className="text-3xl mb-2 block" aria-hidden="true">💬</span>
                <h3 className="text-xl sm:text-2xl font-black mb-3">
                  هل تحتاج لحساب تكلفة زيارة خاصة لمريضك في دمياط؟
                </h3>
                <p className="text-white/80 text-xs sm:text-sm mb-6 leading-relaxed">
                  تواصل معنا مباشرة عبر واتساب مع ذكر موقعك في دمياط ونوع الخدمة والمستلزمات المتوفرة لديك، وسنقوم بحساب التكلفة الدقيقة وتأكيد موعد الزيارة فوراً.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-3">
                  <a
                    href="https://wa.me/201001097896?text=السلام+عليكم،+أريد+الاستفسار+عن+تكلفة+وحجز+زيارة+تمريضية+في+دمياط"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp text-sm px-7 py-3.5 shadow-lg"
                  >
                    💬 تواصل عبر واتساب: 01001097896
                  </a>
                  <a
                    href={siteConfig.contact.callUrl}
                    className="btn-call text-sm px-6 py-3.5"
                  >
                    📞 اتصال هاتفي مباشر
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      <section className="section-container pb-10"><p className="rounded-2xl bg-navy-50 border border-navy-100 p-5 text-center font-bold text-navy-800">{siteConfig.facts.pricing} {siteConfig.facts.suppliesPricing}</p></section></main>
      <Footer />
      <FloatingActions />
    </>
  )
}
