'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingActions from '@/components/layout/FloatingActions'
import { guideMeta, guideSections, type GuideBoxTone } from '@/data/patientRecommendations'
import { siteConfig } from '@/data/siteConfig'
import { GUIDE_REVIEW_DATE, GUIDE_SOURCES, matchesGuideSearch, scrollToGuideId } from './guideUtils'
import {
  ArrowRightIcon, PhoneIcon, BookOpenIcon, CheckCircleIcon, XCircleIcon,
  ExclamationTriangleIcon, InformationCircleIcon, ChatBubbleOvalLeftEllipsisIcon,
  ListBulletIcon, MagnifyingGlassIcon,
} from '@heroicons/react/24/solid'

const toneStyles: Record<GuideBoxTone, { wrap: string; heading: string; dot: string; Icon: typeof CheckCircleIcon }> = {
  do: { wrap: 'border-emerald-200 bg-emerald-50/70', heading: 'text-emerald-900', dot: 'text-emerald-600', Icon: CheckCircleIcon },
  avoid: { wrap: 'border-rose-200 bg-rose-50/70', heading: 'text-rose-900', dot: 'text-rose-600', Icon: XCircleIcon },
  danger: { wrap: 'border-amber-300 bg-amber-50/80', heading: 'text-amber-900', dot: 'text-amber-600', Icon: ExclamationTriangleIcon },
  info: { wrap: 'border-navy-100 bg-navy-50/70', heading: 'text-navy-900', dot: 'text-gold-600', Icon: InformationCircleIcon },
}

function cleanTitle(title: string) { return title.replace(/^\s*\d+\.\s*/, '') }

const tabs = [
  { href: '/medical-guide?tab=first-aid', label: '🚑 الإسعافات الأولية', active: false },
  { href: '/medical-guide?tab=prescriptions', label: '💊 الروشتات والأدوية', active: false },
  { href: '/medical-guide/patient-recommendations', label: '📋 توصيات المرضى', active: true },
]

const quickTopics = ['سكر', 'ضغط', 'قلب', 'كلى', 'جروح', 'قسطرة', 'سقوط', 'حمل', 'سرطان', 'أدوية']

export default function PatientRecommendationsClient() {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState<Set<string>>(() => new Set([guideSections[0]?.anchor].filter(Boolean) as string[]))
  const filtered = useMemo(() => guideSections.filter((section) =>
    matchesGuideSearch(query, [section.title, section.intro, section.boxes.flatMap((b) => [b.heading, ...b.items]), section.refs || undefined])
  ), [query])

  const toggle = (anchor: string) => setOpen((prev) => { const next = new Set(prev); if (next.has(anchor)) next.delete(anchor); else next.add(anchor); return next })
  const openSection = (anchor: string) => { setQuery(''); setOpen((prev) => new Set(prev).add(anchor)); requestAnimationFrame(() => scrollToGuideId(anchor)) }

  return (
    <>
      <Header />
      <main id="main-content" className="min-h-screen bg-slate-50 text-slate-900 pb-28 sm:pb-20">
        <div className="sticky top-0 z-40 border-b border-gold-400/50 bg-navy-950/95 px-3 py-2 backdrop-blur">
          <p className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-[11px] font-bold leading-tight text-gold-200 sm:text-[13px]">
            <span>⚠ علامات خطر أو طوارئ؟</span>
            <a href="tel:123" className="rounded-full bg-red-600 px-3 py-1 text-white">الإسعاف 123</a>
            <a href={`tel:+2${guideMeta.nursePhone}`} className="text-gold-300 underline" dir="ltr">{guideMeta.nursePhone}</a>
            <span>نبض للتمريض المنزلي</span>
          </p>
        </div>

        <section className="bg-gradient-to-b from-navy-950 via-navy-900 to-navy-800 text-white pt-6 pb-12 sm:pt-10 sm:pb-16 px-4">
          <div className="section-container max-w-4xl text-center">
            <div className="flex items-center justify-between mb-6">
              <Link href="/medical-guide" className="inline-flex min-h-11 items-center gap-1.5 text-xs sm:text-sm font-bold text-white/80 hover:text-white bg-white/10 border border-white/20 px-3.5 py-2.5 rounded-xl">
                <ArrowRightIcon className="w-4 h-4 text-gold-400" /><span>الدليل الطبي</span>
              </Link>
              <Link href="/services" className="text-xs font-bold text-gold-300 hover:underline">خدمات التمريض المنزلي 🩺</Link>
            </div>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-4 py-1.5 mb-4 text-xs font-bold text-gold-300">
              <ListBulletIcon className="w-4 h-4 text-gold-400" /><span>{guideSections.length} قسمًا — {guideMeta.brand} بدمياط</span>
            </div>
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white mb-3 leading-[1.35]">دليل <span className="text-gold-400">توصيات المرضى</span> 📋</h1>
            <p className="text-slate-300 text-sm sm:text-base leading-8 max-w-2xl mx-auto mb-4 whitespace-pre-line">{guideMeta.intro}</p>
            <p className="text-xs text-slate-300">ابحث بالحالة أو العرض، وافتح القسم المناسب فقط. آخر مراجعة تحريرية: {GUIDE_REVIEW_DATE}.</p>
          </div>
        </section>

        <section className="section-container max-w-4xl px-4 -mt-6 sm:-mt-8">
          <div className="bg-navy-950/95 p-1.5 rounded-2xl border-2 border-white/15 shadow-2xl grid grid-cols-3 sm:flex items-stretch gap-1.5">
            {tabs.map((tab) => tab.active ? (
              <span key={tab.href} aria-current="page" className="flex-1 py-3 px-1.5 rounded-xl font-black text-[11px] sm:text-sm text-center bg-gradient-to-r from-gold-500 to-gold-600 text-navy-950">{tab.label}</span>
            ) : (
              <Link key={tab.href} href={tab.href} className="flex-1 py-3 px-1.5 rounded-xl font-black text-[11px] sm:text-sm text-center text-slate-300 hover:text-white hover:bg-white/10">{tab.label}</Link>
            ))}
          </div>
        </section>

        <div className="section-container max-w-5xl px-4 mt-8 sm:mt-10">
          <nav id="recommendations-index" aria-label="فهرس وبحث توصيات المرضى" className="scroll-mt-24 rounded-3xl border border-navy-100 bg-white p-5 sm:p-7 shadow-sm">
            <div className="flex items-center gap-2 mb-4"><BookOpenIcon className="w-5 h-5 text-gold-600" /><h2 className="text-lg sm:text-xl font-black text-navy-900">ابحث أو اختر من الفهرس</h2></div>
            <label className="relative block mb-3">
              <span className="sr-only">بحث فوري في توصيات المرضى</span>
              <MagnifyingGlassIcon className="w-5 h-5 text-slate-400 absolute start-4 top-1/2 -translate-y-1/2" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="مثال: سكر، قسطرة، قرح فراش، سقوط، حمل…" className="w-full min-h-12 rounded-2xl border-2 border-slate-200 bg-slate-50 ps-12 pe-4 text-sm font-bold focus:border-navy-600 focus:bg-white focus:outline-none" />
            </label>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {quickTopics.map((topic) => <button key={topic} type="button" onClick={() => setQuery(topic)} className={`min-h-11 rounded-full px-3 text-xs font-bold border ${query === topic ? 'bg-navy-900 text-white' : 'bg-slate-100 text-slate-800 border-slate-200'}`}>{topic}</button>)}
              {query && <button type="button" onClick={() => setQuery('')} className="min-h-11 px-3 text-xs font-black text-red-700 underline">مسح البحث</button>}
            </div>
            <p className="text-xs text-slate-600 mb-3">الأقسام الظاهرة: <strong>{filtered.length}</strong> من {guideSections.length}</p>
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {filtered.map((section) => (
                <li key={section.anchor}>
                  <button type="button" onClick={() => openSection(section.anchor)} className="flex min-h-11 w-full items-start gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2.5 text-start text-[13px] font-bold leading-snug text-navy-800 hover:border-gold-300 hover:bg-gold-50">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-[10px] font-black text-gold-300">{section.n}</span>
                    <span>{cleanTitle(section.title)}</span>
                  </button>
                </li>
              ))}
            </ol>
            {filtered.length === 0 && <p className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-950">لا توجد نتيجة مطابقة. جرّب كلمة أبسط مثل «سكر» أو «جروح»، أو امسح البحث لعرض كل الأقسام.</p>}
            <div className="mt-4 flex flex-wrap gap-3">
              <button type="button" onClick={() => setOpen(new Set(filtered.map((s) => s.anchor)))} className="min-h-11 text-xs font-bold text-navy-700 underline">فتح كل النتائج</button>
              <button type="button" onClick={() => setOpen(new Set())} className="min-h-11 text-xs font-bold text-navy-700 underline">طي الكل</button>
            </div>
          </nav>

          <article className="mt-8 space-y-5">
            {filtered.map((section, sectionIndex) => {
              const isOpen = open.has(section.anchor)
              const prev = guideSections[section.n - 2]
              const next = guideSections[section.n]
              return (
                <section key={section.anchor} id={section.anchor} className="scroll-mt-24 rounded-3xl border border-slate-200 bg-white shadow-[0_4px_20px_rgba(11,27,61,0.06)] overflow-hidden">
                  <button type="button" aria-expanded={isOpen} aria-controls={`${section.anchor}-panel`} onClick={() => toggle(section.anchor)} className="flex w-full items-start gap-3 p-5 sm:p-7 text-start hover:bg-slate-50">
                    <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-sm font-black text-gold-300">{section.n}</span>
                    <span className="flex-1">
                      <span className="block text-base sm:text-2xl font-black leading-snug text-navy-950">{cleanTitle(section.title)}</span>
                      <span className="mt-1 block text-xs sm:text-sm leading-6 text-slate-600 line-clamp-2">{section.intro[0]}</span>
                    </span>
                    <span className="text-xs font-black text-navy-700">{isOpen ? 'طي ▲' : 'فتح ▼'}</span>
                  </button>

                  {isOpen && (
                    <div id={`${section.anchor}-panel`} className="border-t border-slate-100 px-5 pb-6 sm:px-7">
                      {section.cta && (
                        <a href={`${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(`عايز أستشير في: ${cleanTitle(section.title)}`)}`} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-[13px] font-black text-emerald-800">
                          <ChatBubbleOvalLeftEllipsisIcon className="w-4 h-4 text-emerald-600" /><span>استشارة نبض عبر واتساب عن هذا القسم</span>
                        </a>
                      )}
                      {section.intro.map((paragraph, index) => <p key={index} className="mt-3 text-sm sm:text-[15px] leading-8 text-slate-700 whitespace-pre-line">{paragraph}</p>)}
                      <div className="mt-4 space-y-3">
                        {section.boxes.map((box, boxIndex) => {
                          const tone = toneStyles[box.tone]; const Icon = tone.Icon
                          return (
                            <div key={boxIndex} className={`rounded-2xl border ${tone.wrap} px-4 py-3.5`}>
                              <p className={`flex items-center gap-2 text-sm sm:text-[15px] font-black ${tone.heading}`}><Icon className={`w-4 h-4 shrink-0 ${tone.dot}`} /><span>{box.heading}</span></p>
                              <ul className="mt-2 space-y-2">
                                {box.items.filter((item) => !/^\s*⚠\s*في أي طوارئ/.test(item)).map((item, itemIndex) => {
                                  const numbered = item.match(/^(\d{1,2})\s*\.\s*/)
                                  const symboled = /^[✖★⚠•▶◆●]/.test(item)
                                  return (
                                    <li key={itemIndex} className="flex items-start gap-2 text-[13px] sm:text-sm leading-8 text-slate-800">
                                      {numbered ? <span className={`mt-[5px] inline-flex h-[19px] min-w-[19px] shrink-0 items-center justify-center rounded-md border border-current/25 bg-white/70 px-1 text-[10px] font-black ${tone.dot}`}>{numbered[1]}</span> : symboled ? null : <span className={`mt-[13px] h-1.5 w-1.5 shrink-0 rounded-full bg-current ${tone.dot}`} aria-hidden="true" />}
                                      <span className="whitespace-pre-line">{numbered ? item.slice(numbered[0].length) : item}</span>
                                    </li>
                                  )
                                })}
                              </ul>
                            </div>
                          )
                        })}
                      </div>
                      <p className="mt-4 border-t border-dashed border-slate-200 pt-3 text-[11px] leading-6 text-slate-500">
                        {section.refs ? `${section.refs} ` : `المصادر العامة للتحقق: ${GUIDE_SOURCES.join('، ')}. `}آخر مراجعة تحريرية: {GUIDE_REVIEW_DATE}. المحتوى توعوي ولا يغني عن تقييم الطبيب.
                      </p>
                      <nav aria-label="تنقل بين أقسام التوصيات" className="mt-4 flex flex-wrap items-center gap-2">
                        <button type="button" onClick={() => scrollToGuideId('recommendations-index')} className="min-h-11 rounded-xl border border-navy-200 px-3 text-xs font-bold text-navy-800">رجوع للفهرس</button>
                        {prev && <button type="button" onClick={() => openSection(prev.anchor)} className="min-h-11 rounded-xl border border-slate-200 px-3 text-xs font-bold text-slate-800">السابق: {cleanTitle(prev.title)}</button>}
                        {next && <button type="button" onClick={() => openSection(next.anchor)} className="min-h-11 rounded-xl bg-navy-900 px-3 text-xs font-bold text-white">التالي: {cleanTitle(next.title)}</button>}
                        <Link href="/services" className="min-h-11 inline-flex items-center rounded-xl border border-gold-300 bg-gold-50 px-3 text-xs font-black text-navy-900">خدمات نبض ذات الصلة</Link>
                        <span className="text-[11px] text-slate-500">قسم {sectionIndex + 1} من النتائج الظاهرة</span>
                      </nav>
                    </div>
                  )}
                </section>
              )
            })}
          </article>

          <div className="mt-10 rounded-3xl border border-navy-100 bg-navy-50 p-6 text-center">
            <p className="text-sm font-black text-navy-800 mb-1">⚕️ إخلاء مسؤولية طبي</p>
            <p className="mx-auto max-w-2xl text-xs leading-7 text-medical-muted">{guideMeta.disclaimer} لا تبدأ أو توقف أو تغيّر دواءً اعتمادًا على الدليل، وراجع الطبيب خاصة في الحمل والرضاعة والأطفال وكبار السن وقصور الكلى أو الكبد. عند علامات خطر اتصل بالإسعاف 123 فورًا.</p>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-4">
              <a href={`tel:+2${guideMeta.nursePhone}`} className="inline-flex min-h-11 items-center gap-1 text-xs font-bold text-navy-700 hover:underline"><PhoneIcon className="w-3.5 h-3.5 text-gold-600" />طوارئ نبض: {guideMeta.nursePhone}</a>
              <a href="tel:123" className="inline-flex min-h-11 items-center gap-1 text-xs font-bold text-red-700 hover:underline"><PhoneIcon className="w-3.5 h-3.5" />الإسعاف: 123</a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <FloatingActions />
    </>
  )
}
