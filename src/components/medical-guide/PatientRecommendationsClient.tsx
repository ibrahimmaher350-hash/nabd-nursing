'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingActions from '@/components/layout/FloatingActions'
import { guideMeta, guideSections, type GuideBoxTone, type GuideSection } from '@/data/patientRecommendations'
import { siteConfig } from '@/data/siteConfig'
import { cleanGuidePreview, matchesGuideSearch } from './guideUtils'
import {
  ArrowRightIcon,
  PhoneIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  ChatBubbleOvalLeftEllipsisIcon,
  MagnifyingGlassIcon,
} from '@heroicons/react/24/solid'

const toneStyles: Record<GuideBoxTone, { wrap: string; heading: string; dot: string; Icon: typeof CheckCircleIcon }> = {
  do: { wrap: 'border-emerald-200 bg-emerald-50/70', heading: 'text-emerald-900', dot: 'text-emerald-600', Icon: CheckCircleIcon },
  avoid: { wrap: 'border-rose-200 bg-rose-50/70', heading: 'text-rose-900', dot: 'text-rose-600', Icon: XCircleIcon },
  danger: { wrap: 'border-amber-300 bg-amber-50/80', heading: 'text-amber-900', dot: 'text-amber-600', Icon: ExclamationTriangleIcon },
  info: { wrap: 'border-navy-100 bg-navy-50/70', heading: 'text-navy-900', dot: 'text-gold-600', Icon: InformationCircleIcon },
}

function cleanTitle(title: string) {
  return title.replace(/^\s*\d+\.\s*/, '')
}

const isGenericEmergencyLine = (item: string) => /^\s*⚠\s*في أي طوارئ/.test(item)

/** أهم تحذير يظهر في البطاقة المغلقة: أول بند من صندوق الخطر، وإلا أول بند مما يجب تجنبه. */
function keyWarning(section: GuideSection): string | undefined {
  const danger = section.boxes.find((b) => b.tone === 'danger')?.items.find((item) => !isGenericEmergencyLine(item))
  const avoid = section.boxes.find((b) => b.tone === 'avoid')?.items[0]
  const text = danger || avoid
  return text ? cleanGuidePreview(text) : undefined
}

const tabs = [
  { href: '/medical-guide?tab=first-aid', label: '🚑 الإسعافات الأولية', active: false },
  { href: '/medical-guide?tab=prescriptions', label: '💊 الروشتات والأدوية', active: false },
  { href: '/medical-guide/patient-recommendations', label: '📋 توصيات المرضى', active: true },
]

const quickTopics = ['سكر', 'ضغط', 'قلب', 'كلى', 'جروح', 'قسطرة', 'سقوط', 'حمل', 'سرطان', 'أدوية']

export default function PatientRecommendationsClient() {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState<Set<string>>(() => new Set())
  const filtered = useMemo(
    () =>
      guideSections.filter((section) =>
        matchesGuideSearch(query, [section.title, section.intro, section.boxes.flatMap((b) => [b.heading, ...b.items])]),
      ),
    [query],
  )

  const toggle = (anchor: string) =>
    setOpen((prev) => {
      const next = new Set(prev)
      if (next.has(anchor)) next.delete(anchor)
      else next.add(anchor)
      return next
    })

  return (
    <>
      <Header />
      <main id="main-content" className="min-h-screen bg-slate-50 text-slate-900 pb-28 sm:pb-20">
        <div className="sticky top-0 z-40 bg-red-700 text-white px-4 py-2 text-center text-xs sm:text-sm font-black shadow">
          علامات خطر أو حالة تهدد الحياة؟ <a href="tel:123" className="underline underline-offset-2">اتصل بالإسعاف 123 فورًا</a> ولا تؤخر النقل بسبب قراءة الدليل.
        </div>

        <section className="bg-gradient-to-b from-navy-950 via-navy-900 to-navy-800 text-white pt-6 pb-10 px-4">
          <div className="section-container max-w-4xl text-center">
            <div className="flex items-center justify-between mb-5">
              <Link href="/medical-guide" className="inline-flex min-h-11 items-center gap-1.5 text-xs sm:text-sm font-bold text-white/80 hover:text-white bg-white/10 border border-white/20 px-3.5 py-2.5 rounded-xl">
                <ArrowRightIcon className="w-4 h-4 text-gold-400" />
                <span>الدليل الطبي</span>
              </Link>
              <Link href="/services" className="text-xs font-bold text-gold-300 hover:underline">
                خدمات التمريض المنزلي 🩺
              </Link>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-white mb-2 leading-[1.35]">
              توصيات <span className="text-gold-400">المرضى</span> 📋
            </h1>
            <p className="text-slate-300 text-sm leading-7 max-w-xl mx-auto">
              {guideSections.length} قسمًا للرعاية اليومية في البيت. ابحث بالحالة وافتح القسم المناسب فقط.
            </p>
          </div>
        </section>

        <section className="section-container max-w-4xl px-4 -mt-6">
          <div className="bg-navy-950/95 p-1.5 rounded-2xl border-2 border-white/15 shadow-2xl grid grid-cols-3 sm:flex items-stretch gap-1.5">
            {tabs.map((tab) =>
              tab.active ? (
                <span key={tab.href} aria-current="page" className="flex-1 min-h-11 py-3 px-1.5 rounded-xl font-black text-[11px] sm:text-sm text-center bg-gradient-to-r from-gold-500 to-gold-600 text-navy-950">
                  {tab.label}
                </span>
              ) : (
                <Link key={tab.href} href={tab.href} className="flex-1 min-h-11 py-3 px-1.5 rounded-xl font-black text-[11px] sm:text-sm text-center text-slate-300 hover:text-white hover:bg-white/10">
                  {tab.label}
                </Link>
              ),
            )}
          </div>
        </section>

        <div className="section-container max-w-5xl px-4 mt-6">
          <div className="rounded-3xl border border-navy-100 bg-white p-5 shadow-sm">
            <label className="relative block">
              <span className="sr-only">بحث فوري في توصيات المرضى</span>
              <MagnifyingGlassIcon className="w-5 h-5 text-slate-400 absolute start-4 top-1/2 -translate-y-1/2" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ابحث بالحالة أو العرض... (سكر، قسطرة، قرح فراش، سقوط، حمل)"
                className="w-full min-h-12 rounded-2xl border-2 border-slate-200 bg-slate-50 ps-12 pe-4 text-sm font-bold focus:border-navy-600 focus:bg-white focus:outline-none"
              />
            </label>
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              {quickTopics.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  aria-pressed={query === topic}
                  onClick={() => setQuery(topic)}
                  className={`min-h-9 rounded-full px-3 text-xs font-bold border ${query === topic ? 'bg-navy-900 text-white' : 'bg-slate-100 text-slate-800 border-slate-200'}`}
                >
                  {topic}
                </button>
              ))}
              {query && (
                <button type="button" onClick={() => setQuery('')} className="min-h-9 px-2 text-xs font-black text-red-700 underline">
                  مسح البحث
                </button>
              )}
              <span className="text-xs text-slate-600 ms-auto">
                النتائج: <strong>{filtered.length}</strong> من {guideSections.length}
              </span>
              {open.size > 0 && (
                <button type="button" onClick={() => setOpen(new Set())} className="min-h-9 px-2 text-xs font-bold text-navy-700 underline">
                  طي الكل
                </button>
              )}
            </div>
            {filtered.length === 0 && (
              <p className="mt-3 rounded-2xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-950">
                لا توجد نتيجة مطابقة. جرّب كلمة أبسط مثل «سكر» أو «جروح»، أو امسح البحث لعرض كل الأقسام.
              </p>
            )}
          </div>

          <article className="mt-5 space-y-3">
            {filtered.map((section) => {
              const isOpen = open.has(section.anchor)
              const warning = keyWarning(section)
              return (
                <section key={section.anchor} id={section.anchor} className="scroll-mt-24 rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${section.anchor}-panel`}
                    onClick={() => toggle(section.anchor)}
                    className="flex w-full items-start gap-3 p-4 sm:p-5 text-start hover:bg-slate-50"
                  >
                    <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-sm font-black text-gold-300">{section.n}</span>
                    <span className="flex-1 min-w-0">
                      <span className="block text-base sm:text-xl font-black leading-snug text-navy-950">{cleanTitle(section.title)}</span>
                      {section.intro[0] && <span className="mt-1 block text-sm leading-6 text-slate-600 line-clamp-2">{section.intro[0]}</span>}
                      {warning && (
                        <span className="mt-2 block rounded-xl bg-red-50 border border-red-100 px-3 py-2 text-xs leading-6 text-red-900 line-clamp-2">
                          <strong>⚠ أهم تحذير:</strong> {warning}
                        </span>
                      )}
                      <span className="mt-2 inline-block text-xs font-black text-navy-700">{isOpen ? 'طي التفاصيل ▲' : 'افتح التوصيات ▼'}</span>
                    </span>
                  </button>

                  {isOpen && (
                    <div id={`${section.anchor}-panel`} className="border-t border-slate-100 px-4 pb-5 sm:px-5">
                      {section.intro.slice(1).map((paragraph, index) => (
                        <p key={index} className="mt-3 text-sm leading-8 text-slate-700 whitespace-pre-line">
                          {paragraph}
                        </p>
                      ))}
                      <div className="mt-3 space-y-3">
                        {section.boxes.map((box, boxIndex) => {
                          const tone = toneStyles[box.tone]
                          const Icon = tone.Icon
                          return (
                            <div key={boxIndex} className={`rounded-2xl border ${tone.wrap} px-4 py-3.5`}>
                              <p className={`flex items-center gap-2 text-sm sm:text-[15px] font-black ${tone.heading}`}>
                                <Icon className={`w-4 h-4 shrink-0 ${tone.dot}`} />
                                <span>{box.heading}</span>
                              </p>
                              <ul className="mt-2 space-y-2">
                                {box.items
                                  .filter((item) => !isGenericEmergencyLine(item))
                                  .map((item, itemIndex) => {
                                    const numbered = item.match(/^(\d{1,2})\s*\.\s*/)
                                    const symboled = /^[✖★⚠•▶◆●]/.test(item)
                                    return (
                                      <li key={itemIndex} className="flex items-start gap-2 text-sm leading-8 text-slate-800">
                                        {numbered ? (
                                          <span className={`mt-[5px] inline-flex h-[19px] min-w-[19px] shrink-0 items-center justify-center rounded-md border border-current/25 bg-white/70 px-1 text-[10px] font-black ${tone.dot}`}>
                                            {numbered[1]}
                                          </span>
                                        ) : symboled ? null : (
                                          <span className={`mt-[13px] h-1.5 w-1.5 shrink-0 rounded-full bg-current ${tone.dot}`} aria-hidden="true" />
                                        )}
                                        <span className="whitespace-pre-line">{numbered ? item.slice(numbered[0].length) : item}</span>
                                      </li>
                                    )
                                  })}
                              </ul>
                            </div>
                          )
                        })}
                      </div>
                      {section.cta && (
                        <a
                          href={`${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(`عايز أستشير في: ${cleanTitle(section.title)}`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-[13px] font-black text-emerald-800"
                        >
                          <ChatBubbleOvalLeftEllipsisIcon className="w-4 h-4 text-emerald-600" />
                          <span>استشارة نبض عبر واتساب عن هذا القسم</span>
                        </a>
                      )}
                    </div>
                  )}
                </section>
              )
            })}
          </article>

          <div className="mt-8 rounded-3xl border border-navy-100 bg-navy-50 p-5 text-center">
            <p className="text-sm font-black text-navy-800 mb-1">⚕️ تنبيه طبي</p>
            <p className="mx-auto max-w-2xl text-xs leading-7 text-medical-muted">
              هذا الدليل للتوعية العامة وليس بديلًا عن فحص الطبيب أو خطة العلاج الفردية. لا تبدأ أو توقف أو تغيّر دواءً اعتمادًا عليه، وراجع الطبيب خاصة في الحمل والرضاعة والأطفال وكبار السن وقصور الكلى أو الكبد. عند علامات خطر اتصل بالإسعاف 123 فورًا.
            </p>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
              <a href={`tel:+2${guideMeta.nursePhone}`} className="inline-flex min-h-11 items-center gap-1 text-xs font-bold text-navy-700 hover:underline">
                <PhoneIcon className="w-3.5 h-3.5 text-gold-600" />
                طوارئ نبض: {guideMeta.nursePhone}
              </a>
              <a href="tel:123" className="inline-flex min-h-11 items-center gap-1 text-xs font-bold text-red-700 hover:underline">
                <PhoneIcon className="w-3.5 h-3.5" />
                الإسعاف: 123
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <FloatingActions />
    </>
  )
}
