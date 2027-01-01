'use client'
/**
 * components/medical-guide/FirstAidSection.tsx — نبض للتمريض المنزلي
 * بطاقة قصيرة: عنوان وخلاصة وأهم تحذير، وباقي البروتوكول عند الفتح فقط.
 */

import { useState, useMemo, useEffect } from 'react'
import {
  MagnifyingGlassIcon,
  XMarkIcon,
  PhoneIcon,
  ExclamationTriangleIcon,
  ShieldExclamationIcon,
  UserGroupIcon,
  ChevronDownIcon,
  ChevronUpIcon,
} from '@heroicons/react/24/solid'
import { firstAidDatabase, FIRST_AID_CATEGORIES } from '@/data/firstAidData'
import { cleanGuidePreview, isDistinctText, matchesGuideSearch, scrollToGuideId } from './guideUtils'

const POPULAR_SEARCHES = [
  { label: 'شرقة واختناق 🫁', query: 'شرقة' },
  { label: 'إنعاش CPR ❤️', query: 'cpr' },
  { label: 'إغماء / فقدان وعي 💫', query: 'اغماء' },
  { label: 'حروق ومياه سخنة 🔥', query: 'حرق' },
  { label: 'نزيف وجروح 🩸', query: 'نزيف' },
  { label: 'تشنجات وصرع ⚡', query: 'تشنج' },
  { label: 'جلطة مخ FAST 🧠', query: 'جلطة' },
  { label: 'نوبة قلبية وجع صدر 💔', query: 'قلبية' },
]

const severityBadge = {
  critical: { label: 'طوارئ قصوى 123', classes: 'bg-red-600 text-white', icon: '🚨', iconClasses: 'bg-red-100 text-red-600' },
  urgent: { label: 'إصابة عاجلة', classes: 'bg-amber-500 text-white', icon: '⚠️', iconClasses: 'bg-amber-100 text-amber-600' },
  moderate: { label: 'إسعافات أولية', classes: 'bg-navy-600 text-white', icon: 'ℹ️', iconClasses: 'bg-blue-100 text-blue-600' },
} as const

export default function FirstAidSection() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => new Set())
  const [severityFilter, setSeverityFilter] = useState<'all' | 'critical' | 'urgent' | 'moderate'>('all')
  const [activeAgeGroup, setActiveAgeGroup] = useState<Record<string, string>>({})

  const filteredItems = useMemo(
    () =>
      firstAidDatabase.filter(
        (item) =>
          (selectedCategory === 'all' || item.category === selectedCategory) &&
          (severityFilter === 'all' || item.severity === severityFilter) &&
          matchesGuideSearch(searchQuery, [
            item.title,
            item.summary,
            item.categoryName,
            item.egyptianKeywords,
            item.generalSteps,
            item.donts,
            item.redFlags,
            item.whenToCallEmergency,
            item.whenToCallDoctor,
            item.precautions,
            item.ageVariations?.flatMap((v) => [v.label, ...v.steps, ...(v.warnings || [])]),
          ]),
      ),
    [searchQuery, selectedCategory, severityFilter],
  )

  useEffect(() => {
    const id = window.location.hash.replace('#first-aid-', '')
    if (id && firstAidDatabase.some((item) => item.id === id)) {
      setExpandedIds((prev) => new Set(prev).add(id))
      requestAnimationFrame(() => scrollToGuideId(`first-aid-${id}`))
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
    setSeverityFilter('all')
    setExpandedIds((prev) => new Set(prev).add(id))
    requestAnimationFrame(() => scrollToGuideId(`first-aid-${id}`))
  }

  const clearFilters = () => {
    setSearchQuery('')
    setSelectedCategory('all')
    setSeverityFilter('all')
  }

  return (
    <div id="first-aid-index" className="flex flex-col gap-4 scroll-mt-24">
      <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm">
        <h2 className="text-xl font-black text-navy-800 mb-3 text-center">
          دليل <span className="text-red-600">الإسعافات الأولية</span> 🚑
        </h2>
        <div className="max-w-xl mx-auto relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث بكلمة من الإصابة... (شرقة، حرق، إغماء، سكر، كسر)"
            aria-label="بحث في الإسعافات الأولية"
            className="w-full min-h-12 py-3 pe-12 ps-12 rounded-2xl bg-slate-50 text-navy-800 placeholder-medical-muted text-sm font-bold border-2 border-slate-200 focus:border-red-500 focus:bg-white focus:outline-none transition-all"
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
          <span className="text-[11px] text-slate-500 font-bold">شائع:</span>
          {POPULAR_SEARCHES.map((pill) => (
            <button
              key={pill.query}
              type="button"
              onClick={() => {
                setSearchQuery(pill.query)
                setSelectedCategory('all')
              }}
              className={`min-h-9 px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                searchQuery === pill.query
                  ? 'bg-red-600 text-white font-bold shadow'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
              }`}
            >
              {pill.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar" aria-label="تصفية حسب القسم">
        {FIRST_AID_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            aria-pressed={selectedCategory === cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`min-h-11 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold shrink-0 transition-all ${
              selectedCategory === cat.id
                ? 'bg-red-600 text-white shadow-md'
                : 'bg-white text-navy-700 hover:bg-navy-50 border border-medical-border'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2" aria-label="تصفية حسب الخطورة">
        {(
          [
            ['all', 'كل الخطورة'],
            ['critical', 'طوارئ قصوى'],
            ['urgent', 'عاجل'],
            ['moderate', 'إسعافات أولية'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={severityFilter === id}
            onClick={() => setSeverityFilter(id)}
            className={`min-h-11 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border ${
              severityFilter === id ? 'bg-navy-900 text-white border-navy-900' : 'bg-white text-navy-800 border-slate-200'
            }`}
          >
            {label}
          </button>
        ))}
        <span className="text-xs text-slate-600 ms-auto">
          النتائج: <strong className="text-navy-800">{filteredItems.length}</strong>
          {searchQuery && (
            <>
              {' '}عن <strong className="text-red-600">&quot;{searchQuery}&quot;</strong>
            </>
          )}
        </span>
        {expandedIds.size > 0 && (
          <button type="button" onClick={() => setExpandedIds(new Set())} className="min-h-11 px-2 text-xs font-bold text-navy-700 underline">
            طي الكل
          </button>
        )}
      </div>

      {filteredItems.length === 0 ? (
        <div className="nabd-card p-8 bg-white border border-medical-border text-center">
          <h3 className="text-lg font-black text-navy-700 mb-1">لم نجد حالة تطابق بحثك &quot;{searchQuery}&quot;</h3>
          <p className="text-sm text-slate-700 max-w-md mx-auto mb-4">جرّب كلمة أبسط مثل: حرق، شرقة، جرح، سكر، دوخة، كسر.</p>
          <button type="button" onClick={clearFilters} className="btn-secondary text-xs px-5 py-2.5 min-h-11">
            عرض جميع الإسعافات
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {filteredItems.map((item) => {
            const isExpanded = expandedIds.has(item.id)
            const badge = severityBadge[item.severity]
            const currentAge = activeAgeGroup[item.id] || 'general'
            const selectedAgeProtocol = item.ageVariations?.find((v) => v.ageGroup === currentAge)
            const dangerText = item.whenToCallEmergency || item.redFlags

            return (
              <article
                key={item.id}
                id={`first-aid-${item.id}`}
                className={`nabd-card bg-white border transition-all overflow-hidden scroll-mt-24 ${
                  item.severity === 'critical' ? 'border-red-200 shadow-md' : 'border-medical-border shadow-sm'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={`first-aid-panel-${item.id}`}
                  onClick={() => toggleExpand(item.id)}
                  className="w-full text-start p-4 flex items-start justify-between gap-3 cursor-pointer hover:bg-slate-50/70 transition-colors"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-lg shadow-sm ${badge.iconClasses}`}>
                      {badge.icon}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className={`text-[11px] font-black px-2 py-0.5 rounded-full ${badge.classes}`}>{badge.label}</span>
                        <span className="text-[11px] text-slate-600 font-bold">{item.categoryName}</span>
                      </div>
                      <h3 className="text-base sm:text-lg font-black text-navy-800 leading-snug">{item.title}</h3>
                      <p className="text-sm text-slate-700 mt-1 leading-6 line-clamp-2">{item.summary}</p>
                      {dangerText && (
                        <p className="mt-2 rounded-xl bg-red-50 border border-red-100 px-3 py-2 text-xs leading-6 text-red-900 line-clamp-2">
                          <strong>⚠ أهم تحذير:</strong> {cleanGuidePreview(dangerText)}
                        </p>
                      )}
                      <span className="mt-2 inline-block text-xs font-black text-navy-700">{isExpanded ? 'طي التفاصيل ▲' : 'افتح الخطوات ▼'}</span>
                    </div>
                  </div>
                  <div className="shrink-0 pt-1 text-navy-500">
                    {isExpanded ? <ChevronUpIcon className="w-5 h-5" /> : <ChevronDownIcon className="w-5 h-5" />}
                  </div>
                </button>

                {isExpanded && (
                  <div id={`first-aid-panel-${item.id}`} className="p-4 sm:p-5 border-t border-medical-border bg-white flex flex-col gap-4">
                    <div className="rounded-2xl border border-red-200 bg-red-50 p-4">
                      <h4 className="text-sm font-black text-red-900 mb-1 flex items-center gap-1.5">
                        <ExclamationTriangleIcon className="w-4 h-4 text-red-600" />
                        متى تطلب 123 أو الطبيب؟
                      </h4>
                      {dangerText && <p className="text-sm leading-7 text-red-950">{dangerText}</p>}
                      {isDistinctText(dangerText, item.redFlags) && (
                        <p className="text-sm leading-7 text-red-950 mt-1">
                          <strong>علامات الخطر:</strong> {item.redFlags}
                        </p>
                      )}
                      {item.whenToCallDoctor && <p className="text-sm leading-7 text-slate-800 mt-1">{item.whenToCallDoctor}</p>}
                    </div>

                    {item.precautions && item.precautions.length > 0 && (
                      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
                        <h4 className="text-sm font-black text-amber-950 mb-1">احتياطات خاصة</h4>
                        <ul className="space-y-1 text-sm leading-7 text-amber-950">
                          {item.precautions.map((x, i) => (
                            <li key={i}>• {x}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {item.ageVariations && item.ageVariations.length > 0 && (
                      <div>
                        <div className="flex items-center gap-2 mb-2 text-xs font-black text-navy-800">
                          <UserGroupIcon className="w-4 h-4 text-navy-600" />
                          <span>اختر الفئة العمرية:</span>
                        </div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <button
                            type="button"
                            aria-pressed={currentAge === 'general'}
                            onClick={() => setActiveAgeGroup((prev) => ({ ...prev, [item.id]: 'general' }))}
                            className={`min-h-11 px-3 py-1.5 rounded-xl text-xs font-bold ${
                              currentAge === 'general' ? 'bg-navy-700 text-white shadow-sm' : 'bg-white text-navy-700 border border-navy-200'
                            }`}
                          >
                            🧑 البالغين والجميع
                          </button>
                          {item.ageVariations.map((v) => (
                            <button
                              key={v.ageGroup}
                              type="button"
                              aria-pressed={currentAge === v.ageGroup}
                              onClick={() => setActiveAgeGroup((prev) => ({ ...prev, [item.id]: v.ageGroup }))}
                              className={`min-h-11 px-3 py-1.5 rounded-xl text-xs font-bold ${
                                currentAge === v.ageGroup ? 'bg-gold-500 text-navy-950 shadow-sm font-black' : 'bg-white text-navy-700 border border-navy-200'
                              }`}
                            >
                              {v.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <div>
                      <h4 className="text-sm font-black text-navy-800 mb-2">
                        📋 {selectedAgeProtocol ? `خطوات الإسعاف لـ (${selectedAgeProtocol.label}):` : 'خطوات الإسعاف خطوة بخطوة:'}
                      </h4>
                      <ol className="flex flex-col gap-2">
                        {(selectedAgeProtocol ? selectedAgeProtocol.steps : item.generalSteps).map((step, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-sm text-navy-900 leading-7">
                            <span className="w-5 h-5 rounded-full bg-navy-700 text-white flex items-center justify-center text-[10px] font-black shrink-0 mt-1">
                              {idx + 1}
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    {selectedAgeProtocol?.warnings && selectedAgeProtocol.warnings.length > 0 && (
                      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-7 text-amber-950">
                        <strong>تنبيه لهذه الفئة:</strong> {selectedAgeProtocol.warnings.join(' ')}
                      </div>
                    )}

                    {item.donts && item.donts.length > 0 && (
                      <div className="bg-red-50/80 border border-red-200 rounded-2xl p-4">
                        <div className="flex items-center gap-2 mb-2 text-sm font-black text-red-800">
                          <ShieldExclamationIcon className="w-4 h-4 text-red-600 shrink-0" />
                          <span>لا تفعل ❌</span>
                        </div>
                        <ul className="flex flex-col gap-1 ps-2">
                          {item.donts.map((dont, idx) => (
                            <li key={idx} className="text-sm text-red-900 leading-7 font-semibold list-disc list-inside">
                              {dont}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {item.relatedIds && item.relatedIds.length > 0 && (
                      <nav aria-label="بروتوكولات ذات صلة" className="flex flex-wrap gap-2">
                        <span className="text-xs font-black text-navy-800 py-2">ذات صلة:</span>
                        {item.relatedIds.map((rid) => {
                          const rel = firstAidDatabase.find((x) => x.id === rid)
                          return rel ? (
                            <button
                              key={rid}
                              type="button"
                              onClick={() => openItem(rid)}
                              className="min-h-11 rounded-xl border border-navy-200 bg-navy-50 px-3 text-xs font-bold text-navy-900"
                            >
                              {rel.title}
                            </button>
                          ) : null
                        })}
                      </nav>
                    )}

                    <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-medical-border">
                      <a href="tel:123" className="min-h-11 bg-red-600 hover:bg-red-700 text-white font-bold px-4 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 shadow">
                        <PhoneIcon className="w-3.5 h-3.5" />
                        <span>الإسعاف 123</span>
                      </a>
                      <a
                        href={`https://wa.me/201001097896?text=${encodeURIComponent(`استشارة إسعافية عاجلة بخصوص حالة: ${item.title}`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-whatsapp text-xs py-2 px-4 min-h-11"
                      >
                        استشارة تمريض نبض عبر واتساب
                      </a>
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
