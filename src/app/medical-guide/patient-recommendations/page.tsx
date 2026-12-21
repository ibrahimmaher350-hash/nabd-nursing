/**
 * app/medical-guide/patient-recommendations/page.tsx — نبض للتمريض المنزلي
 * تاب «توصيات المرضى» داخل قسم الدليل الطبي.
 * المحتوى منقول حرفيًا من ملف Nabd_Patient_Recommendations_RTL.docx — 31 قسمًا.
 */

import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingActions from '@/components/layout/FloatingActions'
import { guideMeta, guideSections, type GuideBoxTone } from '@/data/patientRecommendations'
import { siteConfig } from '@/data/siteConfig'
import {
  ArrowRightIcon,
  PhoneIcon,
  BookOpenIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  ChatBubbleOvalLeftEllipsisIcon,
  ListBulletIcon,
} from '@heroicons/react/24/solid'

export const metadata: Metadata = {
  title: 'توصيات المرضى — الدليل الطبي | نبض للتمريض المنزلي بدمياط',
  description:
    'دليل توصيات المرضى من نبض للتمريض المنزلي بدمياط: 31 قسمًا تغطي الرعاية المركزة والحساسية والسكر والضغط والقلب والكلى والسرطان والرعاية التلطيفية والجروح والقسطرة والتغذية بالأنبوب والوقاية من السقوط وغيرها.',
  keywords: [
    'توصيات المرضى',
    'دليل طبي للمرضى',
    'رعاية مريض في البيت',
    'توصيات تمريضية',
    'تمريض منزلي دمياط',
    'العناية بمرضى السرطان في المنزل',
    'الوقاية من قرح الفراش',
  ],
  alternates: { canonical: 'https://nabd-nursing.vercel.app/medical-guide/patient-recommendations' },
  openGraph: {
    title: 'توصيات المرضى | نبض للتمريض المنزلي — دمياط',
    description:
      'إرشادات مبسطة للمرضى وأسرهم في 31 قسمًا: الرعاية المركزة، الحساسية، السكر، الضغط، القلب، الكلى، السرطان، الرعاية التلطيفية، الجروح، القسطرة، التغذية بالأنبوب، السقوط وغيرها.',
    url: 'https://nabd-nursing.vercel.app/medical-guide/patient-recommendations',
    type: 'article',
  },
}

const toneStyles: Record<
  GuideBoxTone,
  { wrap: string; heading: string; dot: string; Icon: typeof CheckCircleIcon }
> = {
  do: {
    wrap: 'border-emerald-200 bg-emerald-50/70',
    heading: 'text-emerald-900',
    dot: 'text-emerald-600',
    Icon: CheckCircleIcon,
  },
  avoid: {
    wrap: 'border-rose-200 bg-rose-50/70',
    heading: 'text-rose-900',
    dot: 'text-rose-600',
    Icon: XCircleIcon,
  },
  danger: {
    wrap: 'border-amber-300 bg-amber-50/80',
    heading: 'text-amber-900',
    dot: 'text-amber-600',
    Icon: ExclamationTriangleIcon,
  },
  info: {
    wrap: 'border-navy-100 bg-navy-50/70',
    heading: 'text-navy-900',
    dot: 'text-gold-600',
    Icon: InformationCircleIcon,
  },
}

/** يشيل رقم القسم من أول العنوان لأنه معروض في البادج — من غير تغيير أي كلمة */
function cleanTitle(title: string) {
  return title.replace(/^\s*\d+\.\s*/, '')
}

const tabs = [
  { href: '/medical-guide?tab=first-aid', label: '🚑 الإسعافات الأولية', active: false },
  { href: '/medical-guide?tab=prescriptions', label: '💊 الروشتات والأدوية', active: false },
  { href: '/medical-guide/patient-recommendations', label: '📋 توصيات المرضى', active: true },
]

export default function PatientRecommendationsPage() {
  const emergencyLines = guideMeta.emergency.split('\n')
  const disclaimerLines = guideMeta.disclaimer.split('\n')

  return (
    <>
      <Header />

      <main id="main-content" className="min-h-screen bg-slate-50 text-slate-900 pb-28 sm:pb-20">
        {/* شريط الطوارئ الثابت — نفس نص الملف، ظاهر مع السكرول */}
        <div className="sticky top-0 z-40 border-b border-gold-400/50 bg-navy-950/95 px-3 py-2 backdrop-blur supports-[backdrop-filter]:bg-navy-950/80">
          <p className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 text-center text-[10.5px] font-bold leading-tight text-gold-200 sm:text-[12.5px]">
            <span aria-hidden="true">⚠</span>
            <span>في أي طوارئ: اتصل بممرضك المفضل</span>
            <span className="text-white">{guideMeta.nurseName}</span>
            <span aria-hidden="true" className="text-gold-400">—</span>
            <a href={`tel:+2${guideMeta.nursePhone}`} className="tabular-nums text-gold-300 underline decoration-gold-500/40 underline-offset-2 hover:text-gold-200" dir="ltr">
              {guideMeta.nursePhone}
            </a>
            <span aria-hidden="true" className="text-gold-400">—</span>
            <span>أو بالإسعاف</span>
            <a href={`tel:${guideMeta.ambulance}`} className="tabular-nums text-red-300 underline decoration-red-400/40 underline-offset-2 hover:text-red-200" dir="ltr">
              {guideMeta.ambulance}
            </a>
          </p>
        </div>
        {/* ── Hero ── */}
        <section className="bg-gradient-to-b from-navy-950 via-navy-900 to-navy-800 text-white pt-6 pb-12 sm:pt-10 sm:pb-16 px-4">
          <div className="section-container max-w-4xl text-center">
            <div className="flex items-center justify-between mb-6">
              <Link
                href="/medical-guide"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-white/80 hover:text-white bg-white/10 hover:bg-white/20 border border-white/20 px-3.5 py-2.5 rounded-xl transition-all group"
              >
                <ArrowRightIcon className="w-4 h-4 text-gold-400 transition-transform group-hover:translate-x-1" />
                <span>الدليل الطبي</span>
              </Link>
              <Link
                href="/services"
                className="text-xs font-bold text-gold-300 hover:text-gold-200 hover:underline"
              >
                خدمات التمريض المنزلي 🩺
              </Link>
            </div>

            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-4 py-1.5 mb-4 text-xs font-bold text-gold-300 shadow-sm">
              <ListBulletIcon className="w-4 h-4 text-gold-400" />
              <span>{guideSections.length} قسمًا — {guideMeta.brand} بدمياط</span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-3 leading-[1.35] pb-1.5">
              دليل <span className="text-gold-400">توصيات المرضى</span> 📋
            </h1>

            <p className="text-slate-300 text-xs sm:text-base leading-relaxed max-w-2xl mx-auto mb-6 whitespace-pre-line">
              {guideMeta.intro}
            </p>

            {/* سطر الطوارئ زي ما هو في الملف */}
            <div className="mx-auto max-w-xl rounded-2xl border-2 border-gold-400/60 bg-white/10 px-4 py-4 text-center backdrop-blur-sm">
              <p className="text-[11px] sm:text-sm font-black text-gold-300 mb-1">
                {emergencyLines[0]}
              </p>
              {emergencyLines.slice(1).map((line) => (
                <p key={line} className="text-sm sm:text-base font-black text-white leading-relaxed">
                  {line.includes(guideMeta.nursePhone) ? (
                    <>
                      {line.split(guideMeta.nursePhone)[0]}
                      <a
                        href={`tel:+2${guideMeta.nursePhone}`}
                        className="text-gold-300 hover:underline tabular-nums"
                        dir="ltr"
                      >
                        {guideMeta.nursePhone}
                      </a>
                      {line.split(guideMeta.nursePhone)[1]}
                    </>
                  ) : line.includes(guideMeta.ambulance) ? (
                    <>
                      {line.slice(0, line.lastIndexOf(guideMeta.ambulance))}
                      <a
                        href={`tel:${guideMeta.ambulance}`}
                        className="text-red-300 hover:underline tabular-nums"
                        dir="ltr"
                      >
                        {guideMeta.ambulance}
                      </a>
                    </>
                  ) : (
                    line
                  )}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* ── Tabs ── */}
        <section className="section-container max-w-4xl px-4 -mt-6 sm:-mt-8">
          <div className="bg-navy-950/95 p-1.5 rounded-2xl border-2 border-white/15 shadow-2xl grid grid-cols-3 sm:flex items-stretch gap-1.5">
            {tabs.map((tab) =>
              tab.active ? (
                <span
                  key={tab.href}
                  aria-current="page"
                  className="flex-1 py-2.5 sm:py-3 px-1.5 sm:px-3 rounded-xl font-black text-[10.5px] sm:text-sm text-center bg-gradient-to-r from-gold-500 to-gold-600 text-navy-950 shadow-lg leading-tight"
                >
                  {tab.label}
                </span>
              ) : (
                <Link
                  key={tab.href}
                  href={tab.href}
                  className="flex-1 py-2.5 sm:py-3 px-1.5 sm:px-3 rounded-xl font-black text-[10.5px] sm:text-sm text-center text-slate-300 hover:text-white hover:bg-white/10 transition-all leading-tight"
                >
                  {tab.label}
                </Link>
              )
            )}
          </div>
        </section>

        <div className="section-container max-w-5xl px-4 mt-8 sm:mt-10">
          {/* ── الفهرس ── */}
          <nav
            aria-label="فهرس الأقسام"
            className="rounded-3xl border border-navy-100 bg-white p-5 sm:p-7 shadow-sm"
          >
            <div className="flex items-center gap-2 mb-4">
              <BookOpenIcon className="w-5 h-5 text-gold-600" />
              <h2 className="text-lg sm:text-xl font-black text-navy-900">فهرس الأقسام</h2>
            </div>
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {guideSections.map((section) => (
                <li key={section.anchor}>
                  <a
                    href={`#${section.anchor}`}
                    className="group flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2.5 text-[12px] font-bold leading-snug text-navy-800 transition-all hover:border-gold-300 hover:bg-gold-50 hover:text-navy-950"
                  >
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-[10px] font-black text-gold-300 tabular-nums">
                      {section.n}
                    </span>
                    <span>{cleanTitle(section.title)}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {/* ── الأقسام ── */}
          <article className="mt-8 space-y-6">
            {guideSections.map((section) => (
              <section
                key={section.anchor}
                id={section.anchor}
                className="scroll-mt-24 rounded-3xl border border-slate-200 bg-white p-5 sm:p-7 shadow-[0_4px_20px_rgba(11,27,61,0.06)]"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-sm font-black text-gold-300 tabular-nums">
                    {section.n}
                  </span>
                  <h2 className="text-base sm:text-2xl font-black leading-snug text-navy-950">
                    {cleanTitle(section.title)}
                  </h2>
                </div>

                {section.cta && (
                  <a
                    href={`${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(
                      `عايز أستشير في: ${cleanTitle(section.title)}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-[11.5px] sm:text-[13px] font-black text-emerald-800 transition-all hover:border-emerald-300 hover:bg-emerald-100"
                  >
                    <ChatBubbleOvalLeftEllipsisIcon className="w-4 h-4 shrink-0 text-emerald-600" />
                    <span>تريد تطبيق هذا الإجراء عمليًا؟ تواصل مع ممرضك المفضل على واتساب — اضغط هنا</span>
                  </a>
                )}

                {section.intro.map((paragraph, index) => (
                  <p
                    key={index}
                    className="mt-3 text-[13px] sm:text-[15px] leading-[1.9] text-slate-700 whitespace-pre-line"
                  >
                    {paragraph}
                  </p>
                ))}

                <div className="mt-4 space-y-3">
                  {section.boxes.map((box, boxIndex) => {
                    const tone = toneStyles[box.tone]
                    const Icon = tone.Icon
                    return (
                      <div
                        key={boxIndex}
                        className={`rounded-2xl border ${tone.wrap} px-4 py-3.5`}
                      >
                        <p
                          className={`flex items-center gap-2 text-[13px] sm:text-[15px] font-black ${tone.heading}`}
                        >
                          <Icon className={`w-4 h-4 shrink-0 ${tone.dot}`} />
                          <span>{box.heading}</span>
                        </p>
                        <ul className="mt-2 space-y-2">
                          {box.items
                            .filter((item) => !/^\s*⚠\s*في أي طوارئ/.test(item))
                            .map((item, itemIndex) => {
                            const numbered = item.match(/^(\d{1,2})\s*\.\s*/)
                            const symboled = /^[✖★⚠•▶◆●]/.test(item)
                            return (
                              <li
                                key={itemIndex}
                                className="flex items-start gap-2 text-[12.5px] sm:text-[14px] leading-[1.9] text-slate-800"
                              >
                                {numbered ? (
                                  <span
                                    className={`mt-[3px] inline-flex h-[19px] min-w-[19px] shrink-0 items-center justify-center rounded-md border border-current/25 bg-white/70 px-1 text-[10px] font-black tabular-nums ${tone.dot}`}
                                  >
                                    {numbered[1]}
                                  </span>
                                ) : symboled ? null : (
                                  <span
                                    className={`mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-current ${tone.dot}`}
                                    aria-hidden="true"
                                  />
                                )}
                                <span className="whitespace-pre-line">
                                  {numbered ? item.slice(numbered[0].length) : item}
                                </span>
                              </li>
                            )
                          })}
                        </ul>
                      </div>
                    )
                  })}
                </div>

                {section.refs && (
                  <p className="mt-4 border-t border-dashed border-slate-200 pt-3 text-[11px] leading-relaxed text-slate-500">
                    {section.refs}
                  </p>
                )}
              </section>
            ))}
          </article>

          {/* ── إخلاء المسؤولية زي ما هو في الملف ── */}
          <div className="mt-10 rounded-3xl border border-navy-100 bg-navy-50 p-6 text-center">
            <p className="text-sm font-black text-navy-800 mb-1">⚕️ إخلاء مسؤولية طبي</p>
            {disclaimerLines.map((line) => (
              <p key={line} className="mx-auto max-w-2xl text-xs leading-relaxed text-medical-muted">
                {line}
              </p>
            ))}
            <div className="mt-3 flex flex-wrap items-center justify-center gap-4">
              <a
                href={`tel:+2${guideMeta.nursePhone}`}
                className="inline-flex items-center gap-1 text-xs font-bold text-navy-700 hover:underline"
              >
                <PhoneIcon className="w-3.5 h-3.5 text-gold-600" />
                <span>طوارئ نبض: {guideMeta.nursePhone}</span>
              </a>
              <a
                href={`tel:${guideMeta.ambulance}`}
                className="inline-flex items-center gap-1 text-xs font-bold text-red-700 hover:underline"
              >
                <PhoneIcon className="w-3.5 h-3.5 text-red-500" />
                <span>الإسعاف: {guideMeta.ambulance}</span>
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
