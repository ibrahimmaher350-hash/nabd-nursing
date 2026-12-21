/**
 * app/nursing-damietta/page.tsx — نبض للتمريض المنزلي
 * صفحة مخصصة لكلمة «تمريض منزلي دمياط»: الخدمات والأسعار والمواعيد والمناطق وأسئلة شائعة.
 * نفس شكل الموقع ونفس بياناته — من غير أي أرقام أو ادعاءات جديدة.
 */

import type { Metadata } from 'next'
import Link from 'next/link'
import {
  PhoneIcon,
  MapPinIcon,
  ClockIcon,
  CheckBadgeIcon,
  ArrowLeftIcon,
} from '@heroicons/react/24/solid'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingActions from '@/components/layout/FloatingActions'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { services } from '@/data/services'
import { siteConfig } from '@/data/siteConfig'

const PAGE_URL = 'https://nabd-nursing.vercel.app/nursing-damietta'

export const metadata: Metadata = {
  title: 'تمريض منزلي في دمياط | خدمات وأسعار ومواعيد — نبض',
  description:
    'تمريض منزلي في دمياط: حقن، محاليل، غيار جروح، قسطرة، كانيولا، سحب عينات، ورعاية كبار السن داخل البيت. أسعار واضحة (100 - 400 ج.م)، زيارات من ٨ ص إلى ١٢ م، وتغطية مركز وبندر دمياط ودمياط الجديدة ورأس البر. احجز على واتساب.',
  keywords: [
    'تمريض منزلي دمياط',
    'تمريض منزلي في دمياط',
    'ممرض منزلي دمياط',
    'أسعار التمريض المنزلي في دمياط',
    'حقن في البيت دمياط',
    'رعاية كبار السن دمياط',
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'تمريض منزلي في دمياط — الخدمات والأسعار والمواعيد | نبض',
    description:
      'خدمات تمريض منزلي في دمياط بأسعار واضحة وزيارات من ٨ ص إلى ١٢ م، مع تغطية مركز وبندر دمياط والمناطق المحيطة.',
    url: PAGE_URL,
    type: 'website',
  },
}

// أسئلة الصفحة — كلها مبنية على معلومات الموقع نفسها
const pageFaqs = [
  {
    q: 'إيه أسعار التمريض المنزلي في دمياط؟',
    a: 'الأسعار الاسترشادية في نبض: الحقن 100 - 150 ج.م، سحب عينات التحاليل 100 - 150 ج.م، غيار الجروح 150 - 250 ج.م، تركيب المحاليل الوريدية 200 - 250 ج.م، تركيب الكانيولا 200 - 250 ج.م، تركيب القسطرة البولية 250 - 350 ج.م، تركيب أنبوب التغذية 300 - 400 ج.م. السعر يشمل رسوم الزيارة والتعقيم بدون المستلزمات الطبية، وبيتأكد نهائيًا قبل الزيارة.',
  },
  {
    q: 'بتغطوا أي مناطق في دمياط؟',
    a: 'بنغطي مركز وبندر دمياط ووسط البلد والسنانية والسيالة والشعراء والأعصر وشطا والمنيا وعزب النهضة وحارة البرج، وكمان دمياط الجديدة ورأس البر وعزبة البرج وكفر البطيخ وفارسكور والروضة والزرقا وكفر سعد. للمناطق الأبعد بتتضاف رسوم انتقال بسيطة، وبتتقالك قبل الحجز.',
  },
  {
    q: 'إيه مواعيد الزيارات؟',
    a: 'المواعيد الرسمية من 8:00 صباحًا حتى 12:00 منتصف الليل. ومن 12:00 منتصف الليل حتى 7:00 صباحًا الزيارة لحالات الطوارئ فقط.',
  },
  {
    q: 'إزاي أحجز ممرض منزلي في دمياط؟',
    a: 'الحجز على واتساب مباشرة على 01001097896: تبعت الاسم والعنوان والخدمة اللي محتاجها والوقت المناسب، وبنتأكدلك الموعد والسعر النهائي قبل الزيارة.',
  },
  {
    q: 'هل الخدمة متاحة لكبار السن والحالات المزمنة؟',
    a: 'أيوه، في رعاية كبار السن ومرافقة الحالات المزمنة، وجلسات البخار، وتنظيم مواعيد الأدوية، ومتابعة العلامات الحيوية، وبتتظبط على جدول زيارات منتظم لو الحالة محتاجة.',
  },
  {
    q: 'هل محتاج روشتة قبل الحقن أو المحاليل؟',
    a: 'بعض الخدمات زي المحاليل والأدوية الوريدية بتحتاج توجيه طبي لسلامة المريض. ابعتلنا الروشتة على واتساب وبنوضحلك إيه المطلوب قبل الزيارة.',
  },
]

export default function NursingDamiettaPage() {
  const activeServices = services.filter((s) => s.active !== false)
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: pageFaqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: 'https://nabd-nursing.vercel.app/' },
      { '@type': 'ListItem', position: 2, name: 'تمريض منزلي في دمياط', item: PAGE_URL },
    ],
  }
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'تمريض منزلي في دمياط',
    serviceType: 'Home nursing care',
    provider: {
      '@type': 'MedicalBusiness',
      name: siteConfig.brand.name,
      telephone: siteConfig.contact.phoneE164,
      areaServed: siteConfig.location.serviceAreas.map((area) => ({
        '@type': 'Place',
        name: `${area}، دمياط`,
      })),
    },
    areaServed: { '@type': 'City', name: 'دمياط' },
    url: PAGE_URL,
  }

  return (
    <>
      <Header />
      <main id="main-content">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        />

        {/* ── Hero ── */}
        <section className="bg-gradient-to-b from-navy-950 via-navy-900 to-navy-800 text-white pt-8 pb-12 sm:pt-12 sm:pb-16 px-4">
          <div className="section-container max-w-4xl text-center">
            <nav aria-label="مسار التنقل" className="mb-5 text-[11px] text-white/60 font-bold">
              <Link href="/" className="hover:text-gold-300 transition-colors">
                الرئيسية
              </Link>
              <span className="mx-1.5">/</span>
              <span className="text-gold-300">تمريض منزلي في دمياط</span>
            </nav>

            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[11px] font-bold backdrop-blur-md sm:text-xs">
              <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-gold-400" />
              تغطية مركز وبندر دمياط والمناطق المحيطة
            </span>

            <h1 className="mt-4 text-[1.85rem] font-black leading-[1.35] tracking-tight sm:text-4xl lg:text-[3rem]">
              تمريض منزلي في دمياط
              <span className="mt-1 block bg-gradient-to-r from-gold-300 via-gold-200 to-gold-400 bg-clip-text pb-1.5 text-transparent">
                خدمات وأسعار ومواعيد واضحة
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
              فريق نبض بيوصل لبيتك: حقن، محاليل، غيار جروح، قسطرة، وسحب عينات، ورعاية كبار السن — بمواعيد
              من 8:00 ص حتى 12:00 م، وسعر بيتأكد قبل الزيارة.
            </p>

            <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <a
                href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                  'السلام عليكم، محتاج تمريض منزلي في دمياط — عايز أعرف الخدمة والسعر.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp justify-center py-3.5 text-sm font-bold"
              >
                احجز على واتساب
              </a>
              <a
                href={siteConfig.contact.callUrl}
                className="btn-call justify-center py-3.5 text-sm font-bold"
              >
                <PhoneIcon className="w-4 h-4 text-gold-600" />
                <span>{siteConfig.contact.phone}</span>
              </a>
            </div>
          </div>
        </section>

        {/* ── الخدمات والأسعار ── */}
        <section className="bg-white py-10 sm:py-14 px-4">
          <div className="section-container max-w-4xl">
            <h2 className="text-lg sm:text-2xl font-black text-navy-900 mb-2">
              خدمات التمريض المنزلي في دمياط وأسعارها
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
              الأسعار استرشادية للخدمة المهنية والتعقيم داخل مركز وبندر دمياط (بدون المستلزمات
              الطبية)، والسعر النهائي بيتأكد قبل الزيارة.
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              {activeServices.map((service) => (
                <Link
                  key={service.id}
                  href={`/services/${service.slug}`}
                  className="group flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 shadow-sm transition-all hover:border-gold-300 hover:shadow-md"
                >
                  <span className="flex min-w-0 items-center gap-2.5 text-sm font-bold text-navy-900">
                    <span className="text-lg">{service.iconEmoji}</span>
                    {service.name}
                  </span>
                  <span className="flex items-center gap-2 shrink-0">
                    {service.priceRange ? (
                      <span
                        dir="ltr"
                        className="rounded-full bg-gold-50 px-2.5 py-1 text-[11px] font-black text-gold-700"
                      >
                        {service.priceRange}
                      </span>
                    ) : null}
                    <ArrowLeftIcon className="w-3.5 h-3.5 text-slate-300 transition-transform group-hover:-translate-x-0.5 group-hover:text-gold-500" />
                  </span>
                </Link>
              ))}
            </div>

            <Link
              href="/services"
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-navy-600 hover:text-navy-800 hover:underline"
            >
              كل الخدمات وتفاصيلها
              <ArrowLeftIcon className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>

        {/* ── المواعيد والمناطق ── */}
        <section className="bg-slate-50 py-10 sm:py-14 px-4">
          <div className="section-container max-w-4xl grid gap-4 sm:grid-cols-2">
            <AnimatedSection className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm" amount={0.15}>
              <div className="flex items-center gap-2 mb-3">
                <ClockIcon className="w-5 h-5 text-gold-500" />
                <h2 className="text-base sm:text-lg font-black text-navy-900">مواعيد الزيارات</h2>
              </div>
              <ul className="space-y-2 text-sm text-slate-700 leading-relaxed">
                <li>المواعيد الرسمية: من 8:00 صباحًا حتى 12:00 منتصف الليل.</li>
                <li>ومن 12:00 منتصف الليل حتى 7:00 صباحًا: الزيارة لحالات الطوارئ فقط.</li>
                <li>زيارات منتظمة ممكنة حسب احتياج الحالة.</li>
              </ul>
            </AnimatedSection>

            <AnimatedSection className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm" amount={0.15}>
              <div className="flex items-center gap-2 mb-3">
                <MapPinIcon className="w-5 h-5 text-gold-500" />
                <h2 className="text-base sm:text-lg font-black text-navy-900">مناطق التغطية</h2>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                {siteConfig.location.serviceAreas.join(' · ')}
              </p>
              <p className="mt-2 text-[11px] text-slate-500 leading-relaxed">
                المناطق الأبعد بيتم إضافة رسوم انتقال بسيطة، وبتتقالك قبل الحجز.
              </p>
            </AnimatedSection>
          </div>
        </section>

        {/* ── أسئلة شائعة ── */}
        <section className="bg-white py-10 sm:py-14 px-4">
          <div className="section-container max-w-3xl">
            <h2 className="text-lg sm:text-2xl font-black text-navy-900 mb-5">
              أسئلة بيتكرر سؤالها عن التمريض المنزلي في دمياط
            </h2>
            <div className="space-y-3">
              {pageFaqs.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-2xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5"
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-3 text-sm font-black text-navy-900">
                    {item.q}
                    <span className="text-gold-500 transition-transform group-open:rotate-180">▾</span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="bg-navy-950 py-10 sm:py-14 px-4 text-white">
          <div className="section-container max-w-3xl text-center">
            <CheckBadgeIcon className="mx-auto mb-3 h-8 w-8 text-gold-400" />
            <h2 className="text-lg sm:text-2xl font-black">محتاج ممرض في دمياط النهاردة؟</h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-white/75 leading-relaxed">
              ابعتلنا على واتساب الاسم والعنوان والخدمة، وبنتأكدلك الموعد والسعر قبل الزيارة.
            </p>
            <Link
              href="/booking"
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-gold-500 px-6 py-3 text-sm font-black text-navy-950 transition-all hover:bg-gold-400 active:scale-95"
            >
              احجز خدمة تمريضية
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingActions />
    </>
  )
}
