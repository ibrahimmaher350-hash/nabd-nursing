'use client'
/**
 * components/medical-guide/PrescriptionsSection.tsx — نبض للتمريض المنزلي
 * بطاقة قصيرة: عنوان وخلاصة وأهم تحذير، والأدوية والسلامة عند الفتح فقط.
 * مرجع تعليمي عام، لا وصف فردي.
 */

import { useState, useMemo, useEffect } from 'react'
import {
  MagnifyingGlassIcon,
  XMarkIcon,
  PhoneIcon,
  ExclamationTriangleIcon,
  ShieldCheckIcon,
  ChevronDownIcon,
  ChevronUpIcon,
} from '@heroicons/react/24/solid'
import { prescriptionsDatabase, PRESCRIPTION_CATEGORIES, ABDOMINAL_PAIN_DIAGNOSTIC_GUIDE } from '@/data/prescriptionsData'
import { siteConfig } from '@/data/siteConfig'
import { cleanGuidePreview, isDistinctText, matchesGuideSearch, scrollToGuideId } from './guideUtils'

const POPULAR_COMPLAINTS = [
  { label: 'ترجيع مستمر 🤢', query: 'ترجيع' },
  { label: 'إسهال ودوسنتاريا 💧', query: 'اسهال' },
  { label: 'مغص وتقلصات بطن ⚡', query: 'مغص' },
  { label: 'قولون وغازات 💨', query: 'قولون' },
  { label: 'إمساك 🧱', query: 'امساك' },
  { label: 'ضغط مرتفع وصداع 🩺', query: 'ضغط' },
  { label: 'سكر عالي وتنميل 🩸', query: 'سكر' },
  { label: 'سخونية أطفال 👶', query: 'سخونية' },
]

export default function PrescriptionsSection() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => new Set())
  const [showAbdominalGuide, setShowAbdominalGuide] = useState(false)

  const filteredPrescriptions = useMemo(
    () =>
      prescriptionsDatabase.filter(
        (item) =>
          (selectedCategory === 'all' || item.category === selectedCategory) &&
          matchesGuideSearch(searchQuery, [
            item.titleArabic,
            item.titleEnglish,
            item.categoryName,
            item.commonComplaints,
            item.diagnosisSummary,
            item.causes,
            item.homeCareAndDiet,
            item.purpose,
            item.doNot,
            item.safetyNotes,
            item.whenToSeekCare,
            item.examinationAndWarnings.surgicalWarning,
            item.examinationAndWarnings.dehydrationSigns,
            item.examinationAndWarnings.redFlags,
            item.medicines.flatMap((m) => [m.tradeName, m.genericName, m.purpose, m.dosage]),
          ]),
      ),
    [searchQuery, selectedCategory],
  )

  useEffect(() => {
    const id = window.location.hash.replace('#prescription-', '')
    if (id && prescriptionsDatabase.some((item) => item.id === id)) {
      setExpandedIds((prev) => new Set(prev).add(id))
      requestAnimationFrame(() => scrollToGuideId(`prescription-${id}`))
    }
  }, [])

  const toggleExpand = (id: string) =>
    setExpandedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  const openItem = (id: string) => {
    setSearchQuery('')
    setSelectedCategory('all')
    setExpandedIds((prev) => new Set(prev).add(id))
    requestAnimationFrame(() => scrollToGuideId(`prescription-${id}`))
  }

  const clearFilters = () => {
    setSearchQuery('')
    setSelectedCategory('all')
  }

  const getWhatsAppUrl = (text: string) => {
    const cleanPhone = siteConfig.contact.whatsapp.replace(/[^0-9]/g, '')
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`
  }

  return (
    <div id="prescriptions-index" className="flex flex-col gap-4 scroll-mt-24">
      <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm">
        <h2 className="text-xl font-black text-navy-800 mb-1 text-center">
          الروشتات <span className="text-gold-600">المرجعية</span> ℞
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 text-center mb-4">
          مرجع تعليمي عام، لا وصف فردي. لا تبدأ أو توقف أو تغيّر دواءً دون طبيب.
        </p>
        <div className="max-w-xl mx-auto relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث بالعرض أو الدواء... (ترجيع، اسهال، مغص، قولون، ضغط)"
            aria-label="بحث في الروشتات المرجعية"
            className="w-full min-h-12 py-3 pe-12 ps-12 rounded-2xl bg-slate-50 text-slate-900 placeholder:text-slate-400 text-sm font-bold border-2 border-slate-200 focus:border-navy-600 focus:bg-white focus:outline-none transition-all"
            dir="rtl"
          />
          <MagnifyingGlassIcon className="w-5 h-5 text-slate-400 absolute start-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute end-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-700 flex items-center justify-center"
              aria-label="مسح البحث"
            >
              <XMarkIcon className="w-4 h-4" />
            </button>
          )}
        </div>
        <div className="mt-3 flex items-center justify-center gap-1.5 flex-wrap">
          <span className="text-[11px] text-slate-500 font-bold">شكاوى:</span>
          {POPULAR_COMPLAINTS.map((pill) => (
            <button
              key={pill.query}
              type="button"
              onClick={() => {
                setSearchQuery(pill.query)
                setSelectedCategory('all')
              }}
              className={`min-h-9 px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                searchQuery === pill.query
                  ? 'bg-navy-800 text-white font-bold shadow'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
              }`}
            >
              {pill.label}
            </button>
          ))}
        </div>
        <div className="mt-4 text-center">
          <button
            type="button"
            aria-expanded={showAbdominalGuide}
            onClick={() => setShowAbdominalGuide((prev) => !prev)}
            className="inline-flex min-h-11 items-center gap-2 bg-gold-400 hover:bg-gold-500 text-navy-950 px-4 py-2 rounded-xl font-bold text-xs transition-all"
          >
            <span>🧭 خريطة وجع البطن والمغص</span>
            {showAbdominalGuide ? <ChevronUpIcon className="w-3.5 h-3.5" /> : <ChevronDownIcon className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {showAbdominalGuide && (
        <div className="bg-white border-2 border-gold-400 rounded-3xl p-5 shadow-md">
          <div className="flex items-start justify-between gap-3 mb-3">
            <div>
              <h3 className="text-sm sm:text-base font-black text-slate-800">وجع البطن حسب مكانه</h3>
              <p className="text-xs text-slate-600">فرز أولي تعليمي، لا تشخيص نهائي.</p>
            </div>
            <button
              type="button"
              onClick={() => setShowAbdominalGuide(false)}
              aria-label="إغلاق خريطة وجع البطن"
              className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center"
            >
              <XMarkIcon className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {ABDOMINAL_PAIN_DIAGNOSTIC_GUIDE.map((guide) => (
              <div key={guide.id} className={`p-3.5 rounded-2xl border ${guide.isSurgicalAlert ? 'border-red-300 bg-red-50/70' : 'border-slate-200 bg-slate-50'}`}>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-black text-slate-900">📍 {guide.locationName}</span>
                  {guide.isSurgicalAlert && <span className="text-[10px] bg-red-600 text-white font-black px-2 py-0.5 rounded-full shrink-0">طوارئ جراحية</span>}
                </div>
                <p className="text-xs font-bold leading-6 text-slate-800 mb-1">{guide.symptomsAndColic}</p>
                {guide.purpose && <p className="text-[11px] leading-6 text-slate-600 mb-1">{guide.purpose}</p>}
                <p className="text-[11px] leading-6 text-slate-600 mb-1"><strong>السبب المحتمل:</strong> {guide.suspectedCause}</p>
                <p className="text-[11px] leading-6 text-slate-600 mb-1"><strong>الفحص:</strong> {guide.examinationKey}</p>
                <p className="text-xs leading-6 text-slate-800 mb-1"><strong>ماذا تفعل؟</strong> {guide.whatToDo}</p>
                {guide.safetyNotes?.length ? <p className="text-[11px] leading-6 text-amber-900"><strong>تنبيه:</strong> {guide.safetyNotes.join(' ')}</p> : null}
                {guide.doNot?.length ? <p className="text-[11px] leading-6 text-red-800"><strong>لا تفعل:</strong> {guide.doNot.join(' ')}</p> : null}
                {guide.whenToSeekCare && <p className="text-[11px] leading-6 text-red-700"><strong>متى تطلب رعاية عاجلة؟</strong> {guide.whenToSeekCare}</p>}
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery(guide.locationName.split(' ')[0])
                    setSelectedCategory('all')
                    setShowAbdominalGuide(false)
                  }}
                  className="min-h-11 text-xs font-black text-navy-700 hover:underline mt-1 block"
                >
                  عرض الروشتة الخاصة بهذه الحالة ⬅️
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar" aria-label="تصفية حسب القسم">
        {PRESCRIPTION_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            aria-pressed={selectedCategory === cat.id}
            onClick={() => {
              setSelectedCategory(cat.id)
              setSearchQuery('')
            }}
            className={`min-h-11 px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold shrink-0 transition-all ${
              selectedCategory === cat.id ? 'bg-navy-900 text-white shadow-md' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2 px-1 text-xs text-slate-600">
        <span>
          النتائج: <strong className="text-slate-900 font-black">{filteredPrescriptions.length}</strong>
          {searchQuery && (
            <>
              {' '}عن <strong className="text-navy-700 font-black">&quot;{searchQuery}&quot;</strong>
            </>
          )}
        </span>
        {expandedIds.size > 0 && (
          <button type="button" onClick={() => setExpandedIds(new Set())} className="min-h-11 px-2 text-xs font-bold text-navy-700 underline ms-auto">
            طي الكل
          </button>
        )}
      </div>

      {filteredPrescriptions.length === 0 ? (
        <div className="bg-white rounded-3xl p-8 border border-slate-200 text-center">
          <h3 className="text-base sm:text-lg font-black text-slate-800 mb-1">لم نجد روشتة تطابق بحثك &quot;{searchQuery}&quot;</h3>
          <p className="text-sm text-slate-600 max-w-md mx-auto mb-4">جرّب كلمة أبسط مثل: ترجيع، اسهال، مغص، قولون، ضغط، سكر، لوز.</p>
          <button type="button" onClick={clearFilters} className="min-h-11 bg-navy-800 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow hover:bg-navy-900">
            عرض جميع الروشتات ({prescriptionsDatabase.length} حالة)
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {filteredPrescriptions.map((prescription) => {
            const isExpanded = expandedIds.has(prescription.id)
            const dangerText = prescription.whenToSeekCare || prescription.examinationAndWarnings.redFlags

            return (
              <article
                key={prescription.id}
                id={`prescription-${prescription.id}`}
                className={`bg-white rounded-3xl border transition-all overflow-hidden scroll-mt-24 ${
                  isExpanded ? 'border-navy-400 shadow-xl ring-2 ring-navy-100' : 'border-slate-200 shadow-sm hover:border-slate-300'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={`prescription-panel-${prescription.id}`}
                  onClick={() => toggleExpand(prescription.id)}
                  className="w-full text-start p-4 flex items-start justify-between gap-3 cursor-pointer hover:bg-slate-50/70 transition-colors"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 bg-navy-50 text-navy-800 border border-navy-100">
                      <span className="text-base font-black font-serif leading-none">℞</span>
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] font-black px-2.5 py-0.5 rounded-full bg-gold-100 text-gold-900 border border-gold-200">
                        {prescription.categoryName}
                      </span>
                      <h3 className="text-base sm:text-lg font-black text-slate-900 leading-snug mt-1">{prescription.titleArabic}</h3>
                      <p className="text-sm text-slate-600 mt-1 leading-6 line-clamp-2">{prescription.diagnosisSummary}</p>
                      {dangerText && (
                        <p className="mt-2 rounded-xl bg-red-50 border border-red-100 px-3 py-2 text-xs leading-6 text-red-900 line-clamp-2">
                          <strong>⚠ أهم تحذير:</strong> {cleanGuidePreview(dangerText)}
                        </p>
                      )}
                      <span className="mt-2 inline-block text-xs font-black text-navy-700">{isExpanded ? 'طي التفاصيل ▲' : 'افتح الأدوية والسلامة ▼'}</span>
                    </div>
                  </div>
                  <span aria-hidden="true" className={`shrink-0 w-9 h-9 rounded-2xl flex items-center justify-center ${isExpanded ? 'bg-navy-800 text-white' : 'bg-slate-100 text-slate-600'}`}>
                    {isExpanded ? <ChevronUpIcon className="w-5 h-5" /> : <ChevronDownIcon className="w-5 h-5" />}
                  </span>
                </button>

                {isExpanded && (
                  <div id={`prescription-panel-${prescription.id}`} className="p-4 sm:p-5 border-t border-slate-200 bg-slate-50/50 flex flex-col gap-4">
                    <div className="rounded-2xl border border-red-200 bg-red-50 p-4">
                      <h4 className="text-sm font-black text-red-900 mb-1 flex items-center gap-1.5">
                        <ExclamationTriangleIcon className="w-4 h-4 text-red-600" />
                        متى تطلب 123 أو الطبيب؟
                      </h4>
                      {dangerText && <p className="text-sm leading-7 text-red-950">{dangerText}</p>}
                      {isDistinctText(dangerText, prescription.examinationAndWarnings.redFlags) && (
                        <p className="text-sm leading-7 text-red-950 mt-1">
                          <strong>علامات الخطر:</strong> {prescription.examinationAndWarnings.redFlags}
                        </p>
                      )}
                      {prescription.examinationAndWarnings.surgicalWarning && (
                        <p className="text-sm leading-7 text-amber-950 mt-1">
                          <strong>فحص البطن أو الجراحة:</strong> {prescription.examinationAndWarnings.surgicalWarning}
                        </p>
                      )}
                      {prescription.examinationAndWarnings.dehydrationSigns && (
                        <p className="text-sm leading-7 text-amber-950 mt-1">💧 {prescription.examinationAndWarnings.dehydrationSigns}</p>
                      )}
                    </div>

                    {isDistinctText(prescription.diagnosisSummary, prescription.purpose) && (
                      <p className="text-sm leading-7 text-slate-800">{prescription.purpose}</p>
                    )}

                    <div className="bg-white rounded-2xl p-4 border border-slate-200">
                      <h4 className="text-sm font-black text-slate-900 mb-1">عن الحالة وأسبابها</h4>
                      <p className="text-sm text-slate-800 leading-7">{prescription.diagnosisSummary}</p>
                      {prescription.causes.length > 0 && (
                        <ul className="mt-2 flex flex-col gap-1 ps-3 border-t border-slate-100 pt-2">
                          {prescription.causes.map((cause, cIdx) => (
                            <li key={cIdx} className="text-sm text-slate-700 list-disc list-inside leading-7">
                              {cause}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="bg-white rounded-2xl p-4 border border-slate-200">
                      <h4 className="text-sm font-black text-slate-900 mb-1">
                        <span className="font-serif text-navy-800">℞</span> الأدوية والجرعات المرجعية
                      </h4>
                      <p className="text-xs leading-6 text-slate-600 mb-3">
                        قد تكون بدائل لا تُجمع تلقائيًا. الجرعة المناسبة يحددها الطبيب حسب الحالة والأدوية المصاحبة والكلى والكبد والحمل والرضاعة والسن.
                      </p>
                      <div className="flex flex-col gap-2.5">
                        {prescription.medicines.map((med, mIdx) => (
                          <div key={mIdx} className="p-3 rounded-xl border border-slate-200 bg-slate-50/60">
                            <h5 className="text-sm font-black text-slate-900">💊 {med.tradeName}</h5>
                            <span className="text-[11px] text-slate-500 block">الاسم العلمي: {med.genericName}</span>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs leading-6 pt-2 mt-2 border-t border-slate-200/60">
                              <div>
                                <strong className="text-navy-800">الغرض:</strong> <span className="text-slate-700">{med.purpose}</span>
                              </div>
                              <div>
                                <strong className="text-navy-800">الجرعة المرجعية:</strong> <span className="text-slate-900 font-bold">{med.dosage}</span>
                              </div>
                            </div>
                            {med.safetyNotes?.length ? (
                              <p className="mt-2 text-[11px] leading-6 text-amber-900">
                                <strong>سلامة الدواء:</strong> {med.safetyNotes.join(' ')}
                              </p>
                            ) : null}
                            {med.doNot?.length ? (
                              <p className="mt-1 text-[11px] leading-6 text-red-800">
                                <strong>لا تفعل:</strong> {med.doNot.join(' ')}
                              </p>
                            ) : null}
                            {med.whenToSeekCare ? (
                              <p className="mt-1 text-[11px] leading-6 text-red-800">
                                <strong>اطلب تقييمًا عاجلًا:</strong> {med.whenToSeekCare}
                              </p>
                            ) : null}
                          </div>
                        ))}
                      </div>
                    </div>

                    {(prescription.safetyNotes?.length || prescription.doNot?.length) ? (
                      <div className="grid gap-3 sm:grid-cols-2">
                        {prescription.safetyNotes?.length ? (
                          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
                            <h4 className="text-sm font-black text-amber-950 mb-1">موانع واحتياطات وتداخلات</h4>
                            <ul className="space-y-1 text-sm leading-7 text-amber-950">
                              {prescription.safetyNotes.map((x, i) => (
                                <li key={i}>• {x}</li>
                              ))}
                            </ul>
                          </div>
                        ) : null}
                        {prescription.doNot?.length ? (
                          <div className="rounded-2xl border border-red-200 bg-red-50 p-4">
                            <h4 className="text-sm font-black text-red-900 mb-1">لا تفعل</h4>
                            <ul className="space-y-1 text-sm leading-7 text-red-950">
                              {prescription.doNot.map((x, i) => (
                                <li key={i}>• {x}</li>
                              ))}
                            </ul>
                          </div>
                        ) : null}
                      </div>
                    ) : null}

                    {prescription.homeCareAndDiet.length > 0 && (
                      <div className="bg-white rounded-2xl p-4 border border-slate-200">
                        <h4 className="text-sm font-black text-slate-900 mb-2">العناية المنزلية والتغذية والمتابعة</h4>
                        <ol className="space-y-2">
                          {prescription.homeCareAndDiet.map((x, i) => (
                            <li key={i} className="flex gap-2 text-sm leading-7 text-slate-800">
                              <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy-800 text-[10px] font-black text-white">{i + 1}</span>
                              <span>{x}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    )}

                    {prescription.relatedIds && prescription.relatedIds.length > 0 && (
                      <nav aria-label="روشتات ذات صلة" className="flex flex-wrap gap-2">
                        <span className="text-xs font-black text-navy-800 py-2">ذات صلة:</span>
                        {prescription.relatedIds.map((rid) => {
                          const rel = prescriptionsDatabase.find((x) => x.id === rid)
                          return rel ? (
                            <button
                              key={rid}
                              type="button"
                              onClick={() => openItem(rid)}
                              className="min-h-11 rounded-xl border border-navy-200 bg-white px-3 text-xs font-bold text-navy-900"
                            >
                              {rel.titleArabic}
                            </button>
                          ) : null
                        })}
                      </nav>
                    )}

                    <div className="rounded-2xl border border-navy-100 bg-navy-50 p-4">
                      <h5 className="text-sm font-black text-navy-900 mb-1 flex items-center gap-1.5">
                        <ShieldCheckIcon className="w-4 h-4 text-gold-600" />
                        {prescription.nursingService.serviceName}
                      </h5>
                      <p className="text-xs leading-6 text-slate-700 mb-3">{prescription.nursingService.serviceDescription}</p>
                      <div className="flex flex-wrap gap-2">
                        <a href="tel:123" className="min-h-11 bg-red-600 hover:bg-red-700 text-white font-bold px-4 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 shadow">
                          <PhoneIcon className="w-3.5 h-3.5" />
                          <span>الإسعاف 123</span>
                        </a>
                        <a
                          href={getWhatsAppUrl(prescription.nursingService.whatsappText)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-11 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black px-4 py-2 rounded-xl inline-flex items-center shadow"
                        >
                          طلب الخدمة عبر واتساب 📲
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}
