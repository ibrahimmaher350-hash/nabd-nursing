/**
 * components/sections/FounderSection.tsx — نبض للتمريض المنزلي
 * سكشن «مؤسس نبض»: صورة + الاسم واللقب + سطري الخبرة.
 */

import Image from 'next/image'
import Link from 'next/link'
import { CheckBadgeIcon } from '@heroicons/react/24/solid'
import AnimatedNumber from '@/components/ui/AnimatedNumber'
import { siteConfig } from '@/data/siteConfig'

export default function FounderSection() {
  return (
    <section className="section-padding bg-slate-50" aria-labelledby="founder-heading">
      <div className="section-container max-w-5xl">
        {/* ── البطاقة الشخصية ── */}
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card-lg">
          <div className="grid gap-6 p-6 sm:grid-cols-[220px_1fr] sm:gap-8 sm:p-8">
            <div className="mx-auto w-full max-w-[220px]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-slate-200 bg-navy-900">
                <Image
                  src="/nabd-hero.jpg"
                  alt="أ. أ. إبراهيم ماهر — مؤسس نبض للتمريض المنزلي"
                  fill
                  sizes="(max-width: 640px) 220px, 220px"
                  className="object-cover object-top"
                />
              </div>
            </div>

            <div className="text-start">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-50 px-3 py-1 text-[11px] font-bold text-gold-700">
                <CheckBadgeIcon className="h-3.5 w-3.5" />
                مؤسس نبض
              </span>

              <h2 id="founder-heading" className="mt-3 text-xl font-black text-navy-900 sm:text-2xl">
                أ. أ. إبراهيم ماهر — مؤسس نبض للتمريض المنزلي
              </h2>
              <p className="mt-1 text-sm font-bold text-gold-600">أخصائي تمريض</p>

              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-gold-500">✓</span>
                  <span>خبرة في تمريض الحالات الحرجة والطوارئ، و<AnimatedNumber value={siteConfig.facts.experienceYears} /> عامًا من الخبرة في التمريض المنزلي</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-gold-500">✓</span>
                  <span><AnimatedNumber value={siteConfig.facts.successfulCases} /> حالة نجاح</span>
                </li>
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                <Link
                  href="/booking"
                  className="rounded-xl bg-navy-900 px-4 py-2.5 text-xs font-bold text-white transition-all hover:bg-navy-800 active:scale-95"
                >
                  احجز زيارة تمريضية
                </Link>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
