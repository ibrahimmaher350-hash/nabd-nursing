/**
 * components/ui/ServiceOfferBanner.tsx — نبض للتمريض المنزلي
 * بانر عرض خاص يظهر أعلى صفحة الخدمة المرتبطة بالعرض بتصميم عالي التباين
 */

import Link from 'next/link'
import { SparklesIcon, CalendarDaysIcon } from '@heroicons/react/24/solid'
import { type NabdOffer } from '@/data/offers'
import { siteConfig } from '@/data/siteConfig'

interface ServiceOfferBannerProps {
  offer: NabdOffer
}

const BADGE_COLORS = {
  gold: 'bg-gold-500 text-white',
  emerald: 'bg-emerald-500 text-white',
  red: 'bg-red-500 text-white',
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr)
  return d.toLocaleDateString('ar-EG-u-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' })
}

export default function ServiceOfferBanner({ offer }: ServiceOfferBannerProps) {
  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(offer.whatsappMessage)}`

  return (
    <div
      className="relative rounded-3xl overflow-hidden shadow-xl border border-navy-700/80 text-white"
      style={{
        backgroundColor: '#0B122E',
        backgroundImage: 'linear-gradient(145deg, #0B122E 0%, #162357 55%, #0B122E 100%)',
      }}
      role="region"
      aria-label={`عرض خاص: ${offer.title}`}
    >
      {/* Gold glow top-end */}
      <div
        className="absolute -top-8 -end-8 w-48 h-48 rounded-full bg-gold-400/10 blur-2xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 p-5 sm:p-6">
        {/* Top label */}
        <div className="flex items-center gap-2 mb-3">
          <span className="flex items-center gap-1.5 bg-gold-500 text-white text-xs font-black px-3 py-1 rounded-full shadow-gold">
            <SparklesIcon className="w-3.5 h-3.5" aria-hidden="true" />
            عرض حصري
          </span>
          <span className="flex items-center gap-1 text-gold-300 text-xs font-semibold">
            <CalendarDaysIcon className="w-3.5 h-3.5 text-gold-400" aria-hidden="true" />
            حتى {formatDate(offer.validUntil)}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-white font-extrabold text-base sm:text-lg leading-snug mb-1">
          <span className="text-2xl me-2">{offer.emoji}</span>
          {offer.title}
        </h3>
        <p className="text-slate-200 text-xs sm:text-sm leading-relaxed mb-4">
          {offer.subtitle}
        </p>

        {/* Packages compact list */}
        <div className="flex flex-col gap-2.5 mb-5">
          {offer.packages.map((pkg, i) => (
            <div
              key={i}
              className="flex items-start gap-3 bg-[#121B42] border border-navy-500/60 rounded-xl px-3.5 py-3 shadow-md"
            >
              <span className="text-xl shrink-0" aria-hidden="true">
                {i === 0 ? '🩸' : i === 1 ? '🩸' : '💰'}
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  {pkg.badge && (
                    <span
                      className={`text-[11px] font-black px-2 py-0.5 rounded-full ${
                        BADGE_COLORS[pkg.badgeColor ?? 'gold']
                      }`}
                    >
                      {pkg.badge}
                    </span>
                  )}
                  <p className="font-extrabold text-sm text-white">
                    {pkg.highlight && (
                      <span className="text-gold-400 font-black">
                        {pkg.highlight} خصم —{' '}
                      </span>
                    )}
                    {pkg.label}
                  </p>
                </div>
                {pkg.gift && (
                  <p className="text-xs mt-1 text-emerald-300 font-bold">
                    🎁 {pkg.gift}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex flex-col xs:flex-row gap-2.5">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp flex-1 justify-center text-sm sm:text-base font-bold py-3 shadow-md"
          >
            <svg
              className="w-4 h-4 shrink-0"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            احجز العرض الآن
          </a>
          <Link
            href="/services"
            className="inline-flex items-center justify-center gap-1.5 bg-[#121B42] hover:bg-navy-700 border border-navy-500/60 text-slate-200 hover:text-white font-bold rounded-2xl px-4 py-3 text-sm transition-colors"
          >
            كل الخدمات والعروض
          </Link>
        </div>
      </div>
    </div>
  )
}
