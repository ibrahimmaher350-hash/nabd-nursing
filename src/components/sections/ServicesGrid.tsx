'use client'
/**
 * components/sections/ServicesGrid.tsx — شبكة الخدمات
 * بطاقات مربعة في صفين على الموبايل، الضغط يوسّع التفاصيل كاملاً
 */

import Link from 'next/link'
import { services, type NabdService } from '@/data/services'
import { analytics } from '@/lib/analytics'
import { ChevronLeftIcon } from '@heroicons/react/24/outline'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { useSettings } from '@/context/SettingsContext'

interface ServicesGridProps {
  featured?: boolean
  showFilter?: boolean
  category?: string
}

// ── بطاقة الخدمة ──
function ServiceCard({ service }: { service: NabdService }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      onClick={() => analytics.viewService(service.id, service.name)}
      className="group relative bg-white rounded-2xl border border-slate-200/90 shadow-[0_2px_12px_rgba(11,27,61,0.06)] hover:shadow-[0_14px_34px_rgba(11,27,61,0.16)] hover:-translate-y-1 active:scale-[0.97] transition-all duration-300 flex flex-col items-center justify-between p-3.5 sm:p-4 min-h-[175px] sm:min-h-[190px] h-full text-center cursor-pointer overflow-hidden"
      aria-label={`${service.name} — عرض تفاصيل الخدمة`}
    >
      {/* Gradient blob */}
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

      {/* Bottom Section: Price & Details */}
      <div className="relative z-10 w-full flex flex-col items-center gap-1 shrink-0 pt-0.5">
        {service.priceRange && (
          <span dir="ltr" className="inline-block text-[10px] sm:text-[11px] font-black text-navy-950 bg-gold-50 border border-gold-300/80 px-2 py-0.5 rounded-lg shadow-2xs max-w-full whitespace-normal text-center leading-tight">
            {service.priceRange}
          </span>
        )}
        <span className="text-[9.5px] sm:text-[10px] text-slate-500 font-bold group-hover:text-gold-700 transition-colors">
          مركز وبندر دمياط • تفاصيل
        </span>
      </div>
    </Link>
  )
}

// Skeleton card
export function ServiceCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-4 aspect-square flex flex-col items-center justify-center gap-2">
      <div className="skeleton w-12 h-12 rounded-2xl" />
      <div className="skeleton w-3/4 h-4 rounded-lg" />
      <div className="skeleton w-1/2 h-3 rounded-lg" />
    </div>
  )
}

export default function ServicesGrid({
  featured = false,
  showFilter = false,
  category,
}: ServicesGridProps) {
  const { isServiceActive } = useSettings()

  const displayedServices = featured
    ? services.filter((s) => isServiceActive(s.id, s.active)).slice(0, 6)
    : category
    ? services.filter((s) => isServiceActive(s.id, s.active) && s.category === category)
    : services.filter((s) => isServiceActive(s.id, s.active))

  return (
    <>
      <section
        id="services"
        className={`${featured ? 'bg-gradient-section' : 'bg-white'}`}
        aria-labelledby="services-heading"
      >
        <div className="section-container section-padding">
          {/* Header */}
          <AnimatedSection direction="up" className="text-center mb-8">
            <h2 id="services-heading" className="section-title">
              {featured ? 'أبرز خدماتنا التمريضية' : 'جميع خدمات التمريض المنزلي'}
            </h2>
            <p className="section-subtitle">
              اختر الخدمة التي تحتاجها واحجز فوراً عبر واتساب
            </p>
          </AnimatedSection>

          {/* Grid — 2 cols mobile, 3 desktop */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {displayedServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>

          {/* View all link (homepage only) */}
          {featured && (
            <AnimatedSection direction="up" delay={0.1} className="text-center mt-8">
              <Link
                href="/services"
                className="btn-secondary inline-flex items-center gap-2"
              >
                عرض جميع الخدمات (15 خدمة)
                <ChevronLeftIcon className="w-4 h-4" aria-hidden="true" />
              </Link>
            </AnimatedSection>
          )}
        </div>
      </section>
    </>
  )
}
