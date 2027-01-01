'use client'
/**
 * components/services/ServicesFilter.tsx
 * تصفح وتصفية الخدمات — بطاقات مربعة متجاورة، والضغط يفتح التفاصيل كاملاً وحجز الواتساب
 */

import { useState } from 'react'
import { siteConfig } from '@/data/siteConfig'
import Link from 'next/link'
import { services, serviceCategories, type ServiceCategory } from '@/data/services'
import { analytics } from '@/lib/analytics'
import { ChevronLeftIcon } from '@heroicons/react/24/outline'

export default function ServicesFilter() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory | 'all'>('all')

  const filtered = activeCategory === 'all'
    ? services.filter((s) => s.active)
    : services.filter((s) => s.active && s.category === activeCategory)

  return (
    <div className="bg-slate-50 min-h-[70vh]">
      {/* Category filter pills */}
      <div className="sticky top-16 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200 shadow-xs">
        <div className="section-container py-3">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
            <button
              onClick={() => setActiveCategory('all')}
              className={`shrink-0 rounded-full text-xs sm:text-sm font-bold px-4 py-2 transition-all ${
                activeCategory === 'all'
                  ? 'bg-navy-900 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
              aria-pressed={activeCategory === 'all'}
            >
              الكل ({services.filter((s) => s.active).length})
            </button>
            {serviceCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 rounded-full text-xs sm:text-sm font-bold px-4 py-2 transition-all ${
                  activeCategory === cat
                    ? 'bg-navy-900 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
                aria-pressed={activeCategory === cat}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Services square grid */}
      <div className="section-container section-padding">
        <p className="text-slate-500 text-xs sm:text-sm mb-5 font-medium">
          عرض {filtered.length} خدمة {activeCategory !== 'all' ? `ضمن تصنيف "${activeCategory}"` : ''} · اضغط على أي بطاقة لعرض صفحة الخدمة كاملة
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {filtered.map((service) => (
            <Link
              key={service.id}
              href={`/services/${service.slug}`}
              onClick={() => analytics.viewService(service.id, service.name)}
              className="group relative bg-white rounded-2xl border border-slate-200/90 shadow-[0_2px_12px_rgba(11,27,61,0.06)] hover:shadow-[0_8px_24px_rgba(11,27,61,0.12)] hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-200 flex flex-col items-center justify-between p-3.5 sm:p-4 min-h-[175px] sm:min-h-[190px] h-full text-center cursor-pointer overflow-hidden"
              aria-label={`${service.name} — عرض تفاصيل الخدمة`}
            >
              {/* Background accent */}
              <div className="absolute inset-0 bg-gradient-to-br from-slate-50/70 to-white opacity-80 group-hover:opacity-100 transition-opacity" />

              {/* Icon Badge */}
              <div className="relative z-10 w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-2xl sm:text-3xl shadow-2xs group-hover:scale-105 transition-transform shrink-0">
                <span aria-hidden="true">{service.iconEmoji}</span>
              </div>

              {/* Service Name (Heading) — Bold, high contrast and fully visible */}
              <div className="relative z-10 w-full my-auto py-1">
                <h3 className="text-xs sm:text-sm font-black text-navy-950 leading-snug line-clamp-2 group-hover:text-gold-700 transition-colors">
                  {service.name}
                </h3>
              </div>

              {/* Bottom Section: Price & Location */}
              <div className="relative z-10 w-full flex flex-col items-center gap-1 shrink-0 pt-0.5">
                <span className="inline-block text-[10px] sm:text-[11px] font-black text-navy-950 bg-gold-50 border border-gold-300/80 px-2 py-0.5 rounded-lg shadow-2xs max-w-full whitespace-normal text-center leading-tight">
                  {service.priceRange || `من ${siteConfig.facts.priceFrom} إلى ${siteConfig.facts.priceTo} جنيه — تُؤكد قبل الزيارة`}
                </span>
                {service.medicalWarning && (
                  <span className="text-[9px] font-bold text-red-700 bg-red-50 border border-red-200 rounded-md px-1.5 py-0.5">
                    تحتاج توجيه طبيب
                  </span>
                )}
                <span className="text-[9.5px] sm:text-[10px] text-slate-500 font-bold group-hover:text-gold-700 transition-colors">
                  مركز وبندر دمياط • تفاصيل
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
