/**
 * app/booking/page.tsx — حجز الخدمة عبر واتساب
 * حجز فوري ومباشر عبر واتساب دون نماذج مطولة
 */

import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRightIcon, PhoneIcon } from '@heroicons/react/24/solid'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingActions from '@/components/layout/FloatingActions'
import { services } from '@/data/services'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { siteConfig } from '@/data/siteConfig'
import BookingWhatsAppCta from '@/components/booking/BookingWhatsAppCta'
import { buildPageMetadata, webPageSchema } from '@/lib/seo'
import JsonLd from '@/components/seo/JsonLd'

export const metadata: Metadata = buildPageMetadata({
  title: 'حجز تمريض منزلي في دمياط عبر WhatsApp',
  description: siteConfig.descriptions.booking,
  path: '/booking',
})

interface BookingPageProps {
  searchParams: { service?: string }
}

export default function BookingPage({ searchParams }: BookingPageProps) {
  const selectedService = services.find((s) => s.id === searchParams?.service)
  const serviceName = selectedService ? selectedService.name : 'خدمة تمريضية منزلية'

  return (
    <>
      <JsonLd data={webPageSchema({ name: 'حجز تمريض منزلي في دمياط عبر WhatsApp — نبض للتمريض المنزلي', description: siteConfig.descriptions.booking, path: '/booking', breadcrumb: [{ name: 'الرئيسية', path: '/' }, { name: 'الحجز عبر WhatsApp', path: '/booking' }] })} />
      <Header />
      <main id="main-content">
        <section className="bg-slate-50 py-8 sm:py-14">
          <div className="section-container">
            {/* Top Navigation */}
            <div className="max-w-md mx-auto mb-6 flex items-center justify-between">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-600 hover:text-navy-900 bg-white hover:bg-slate-100 border border-slate-200 px-3.5 py-2.5 rounded-xl transition-all shadow-xs group"
              >
                <ArrowRightIcon className="w-4 h-4 text-navy-600 transition-transform group-hover:translate-x-1" />
                <span>الرئيسية</span>
              </Link>
              <Link
                href="/services"
                className="text-xs font-bold text-navy-600 hover:text-navy-800 hover:underline"
              >
                تصفح جميع الخدمات
              </Link>
            </div>

            {/* Direct Booking Card */}
            <div className="max-w-md mx-auto bg-white rounded-3xl border border-slate-200/90 shadow-xl p-6 sm:p-8 text-center">
              {/* Badge */}
              <div className="w-16 h-16 rounded-2xl bg-gold-50 text-gold-600 flex items-center justify-center mx-auto mb-4 text-3xl shadow-sm">
                💬
              </div>

              <h1 className="text-xl sm:text-2xl font-black text-navy-900 mb-2">
                الحجز المباشر عبر WhatsApp
              </h1>

              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                لا يوجد نظام حجز أو مواعيد داخل الموقع. اضغط الزر لبدء محادثة WhatsApp الرسمية مع فريق نبض وتنسيق الزيارة مباشرة.
              </p>

              {selectedService && (
                <div className="mb-6 bg-slate-50 border border-slate-200 rounded-2xl p-3.5 flex items-center gap-3 text-start">
                  <span className="text-2xl">{selectedService.iconEmoji}</span>
                  <div>
                    <span className="text-xs text-slate-500 block">الخدمة المختارة:</span>
                    <strong className="text-sm font-bold text-navy-900">{selectedService.name}</strong>
                  </div>
                </div>
              )}

              {/* Main Booking Button + optional referrer field */}
              <BookingWhatsAppCta serviceName={serviceName} />

              {/* Direct Call Button */}
              <a
                href={siteConfig.contact.callUrl}
                className="btn-call w-full justify-center py-3 text-sm font-bold"
              >
                <PhoneIcon className="w-4 h-4 text-gold-600" />
                <span>أو اتصل بنا مباشرةً ({siteConfig.contact.phone})</span>
              </a>

              {/* Trust Features */}
              <div className="mt-6 pt-5 border-t border-slate-100 grid grid-cols-2 gap-3 text-xs text-slate-500 font-medium">
                <div className="flex items-center justify-center gap-1.5">
                  <span className="text-gold-500">✓</span>
                  <span>رد سريع على واتساب</span>
                </div>
                <div className="flex items-center justify-center gap-1.5">
                  <span className="text-gold-500">✓</span>
                  <span>طاقم تمريضي مدرّب</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── How booking works, hours, cancellation ── */}
        <section className="pb-10 sm:pb-16 bg-slate-50">
          <div className="section-container">
            <AnimatedSection className="max-w-2xl mx-auto grid gap-4" amount={0.15}>

              <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 sm:p-6 text-start">
                <h2 className="text-base sm:text-lg font-black text-navy-900 mb-3">خطوات الحجز</h2>
                <ol className="space-y-2 text-sm text-slate-700 list-decimal list-inside marker:font-black marker:text-gold-600 leading-relaxed">
                  <li>اختار الخدمة اللي محتاجها، أو ابعتلنا وصف الحالة.</li>
                  <li>ابعت على واتساب: الاسم، العنوان بالتفصيل، والوقت اللي يناسبك.</li>
                  <li>نؤكد معك تفاصيل الزيارة والسعر النهائي في محادثة WhatsApp قبل الحضور.</li>
                  <li>يصل فريق نبض في الوقت المتفق عليه في المحادثة، ويمكنك المتابعة على نفس المحادثة.</li>
                </ol>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 sm:p-6 text-start">
                <h2 className="text-base sm:text-lg font-black text-navy-900 mb-3">ساعات الزيارات والطوارئ</h2>
                <ul className="text-sm text-slate-700 leading-relaxed space-y-1">
                  <li>{siteConfig.facts.hours}</li>
                  <li>{siteConfig.facts.coverage}</li>
                </ul>
              </div>

            </AnimatedSection>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingActions />
    </>
  )
}
