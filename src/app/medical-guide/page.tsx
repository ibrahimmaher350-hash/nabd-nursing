'use client'
/**
 * app/medical-guide/page.tsx — نبض للتمريض المنزلي
 * الدليل الطبي: إسعافات أولية وروشتات مرجعية وتوصيات مرضى، ببطاقات قصيرة وتفاصيل عند الفتح.
 */

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingActions from '@/components/layout/FloatingActions'
import dynamic from 'next/dynamic'
const FirstAidSection = dynamic(() => import('@/components/medical-guide/FirstAidSection'), { loading: () => <p className="p-8 text-center font-bold text-slate-700">جارٍ تحميل دليل الإسعافات الأولية…</p> })
const PrescriptionsSection = dynamic(() => import('@/components/medical-guide/PrescriptionsSection'), { loading: () => <p className="p-8 text-center font-bold text-slate-700">جارٍ تحميل المرجع التعليمي للروشتات…</p> })
import { ArrowRightIcon, PhoneIcon } from '@heroicons/react/24/solid'
import { siteConfig } from '@/data/siteConfig'
import { webPageSchema } from '@/lib/seo'
import JsonLd from '@/components/seo/JsonLd'

const tabs = [
  { id: 'first-aid', label: '🚑 الإسعافات الأولية' },
  { id: 'prescriptions', label: '💊 الروشتات والأدوية' },
] as const

function MedicalGuideContent() {
  const [activeTab, setActiveTab] = useState<'first-aid' | 'prescriptions'>('first-aid')

  // Read ?tab= on the client only, so the page still renders (with its h1) on the server.
  useEffect(() => {
    const tabParam = new URLSearchParams(window.location.search).get('tab')
    if (tabParam === 'prescriptions' || window.location.hash.startsWith('#prescription-')) setActiveTab('prescriptions')
  }, [])

  const chooseTab = (tab: 'first-aid' | 'prescriptions') => {
    setActiveTab(tab)
    const url = new URL(window.location.href)
    url.searchParams.set('tab', tab)
    url.hash = ''
    window.history.replaceState(null, '', url)
  }

  return (
    <>
      <JsonLd data={webPageSchema({ type: 'MedicalWebPage', name: 'الدليل الطبي الشامل — الإسعافات والروشتات | نبض للتمريض المنزلي', description: siteConfig.descriptions.medicalGuide, path: '/medical-guide', breadcrumb: [{ name: 'الرئيسية', path: '/' }, { name: 'الدليل الطبي', path: '/medical-guide' }] })} />
      <Header />

      <main id="main-content" className="min-h-screen bg-slate-50 text-slate-900 pb-28 sm:pb-20">
        <section className="bg-gradient-to-b from-navy-950 via-navy-900 to-navy-800 text-white pt-6 pb-10 px-4">
          <div className="section-container max-w-4xl text-center">
            <div className="flex items-center justify-between mb-5">
              <Link
                href="/"
                className="inline-flex min-h-11 items-center gap-1.5 text-xs sm:text-sm font-bold text-white/80 hover:text-white bg-white/10 hover:bg-white/20 border border-white/20 px-3.5 py-2.5 rounded-xl transition-all"
              >
                <ArrowRightIcon className="w-4 h-4 text-gold-400" />
                <span>العودة للرئيسية</span>
              </Link>
              <Link href="/services" className="text-xs font-bold text-gold-300 hover:text-gold-200 hover:underline">
                خدمات التمريض المنزلي 🩺
              </Link>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight mb-2">
              الدليل الطبي 🚑💊
            </h1>
            <p className="text-slate-300 text-sm leading-7 max-w-xl mx-auto mb-6">
              ابحث بكلمة بسيطة وافتح البطاقة المناسبة. المحتوى توعوي ولا يغني عن تقييم الطبيب.
            </p>

            <div className="flex justify-center">
              <div className="bg-navy-950/80 p-1.5 rounded-2xl border-2 border-white/15 shadow-2xl flex flex-col sm:flex-row items-stretch gap-1.5 max-w-lg w-full">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => chooseTab(tab.id)}
                    aria-pressed={activeTab === tab.id}
                    className={`flex-1 min-h-11 py-3 px-3 rounded-xl font-black text-xs sm:text-sm transition-all ${
                      activeTab === tab.id
                        ? tab.id === 'first-aid'
                          ? 'bg-red-600 text-white shadow-lg'
                          : 'bg-gradient-to-r from-gold-500 to-gold-600 text-navy-950 shadow-lg'
                        : 'text-slate-300 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
                <Link
                  href="/medical-guide/patient-recommendations"
                  className="flex-1 min-h-11 py-3 px-3 rounded-xl font-black text-xs sm:text-sm flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10"
                >
                  📋 توصيات المرضى
                </Link>
              </div>
            </div>
          </div>
        </section>

        <div className="sticky top-0 z-40 bg-red-700 text-white px-4 py-2 text-center text-xs sm:text-sm font-black shadow">
          علامات خطر أو حالة تهدد الحياة؟ <a href="tel:123" className="underline underline-offset-2">اتصل بالإسعاف 123 فورًا</a> ولا تؤخر النقل بسبب قراءة الدليل.
        </div>

        <section className="section-container max-w-5xl mt-6 px-4">
          {activeTab === 'first-aid' ? <FirstAidSection /> : <PrescriptionsSection />}

          <div className="mt-10 bg-navy-50 border border-navy-100 rounded-3xl p-5 text-center text-xs leading-7 text-medical-muted">
            <p className="font-black text-navy-800 mb-1 text-sm">⚕️ تنبيه طبي</p>
            <p className="max-w-2xl mx-auto">
              هذا الدليل للتوعية العامة فقط، وليس تشخيصًا أو وصفًا فرديًا. لا تبدأ دواءً أو توقفه أو تغيّر جرعته اعتمادًا عليه؛ راجع الطبيب أو الصيدلي، خاصة في الحمل والرضاعة والأطفال وكبار السن وقصور الكلى أو الكبد والحساسية وتداخلات الأدوية. عند علامات خطر اتصل بالإسعاف 123 فورًا.
            </p>
            <a
              href={`tel:${siteConfig.contact.phone}`}
              className="mt-2 text-navy-700 font-bold inline-flex min-h-11 items-center gap-1 hover:underline"
            >
              <PhoneIcon className="w-3.5 h-3.5 text-gold-600" />
              <span>طوارئ نبض: {siteConfig.contact.phone}</span>
            </a>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingActions />
    </>
  )
}

export default function MedicalGuidePage() {
  return <MedicalGuideContent />
}
