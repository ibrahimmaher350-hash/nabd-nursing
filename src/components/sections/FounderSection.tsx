/**
 * components/sections/FounderSection.tsx — نبض للتمريض المنزلي
 * سكشن «مؤسس نبض»: صورة + الاسم واللقب + سطري الخبرة + قائمة الشهادات.
 * النص مكتوب بالحرف اللي حدده إبراهيم.
 */

import Image from 'next/image'
import Link from 'next/link'
import { AcademicCapIcon, CheckBadgeIcon, ArrowLeftIcon } from '@heroicons/react/24/solid'
import { founderCertificates, founderCertificateGroups } from '@/data/founderCertificates'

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
                  alt="م/إبراهيم ماهر — مؤسس نبض للتمريض المنزلي"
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
                م/إبراهيم ماهر — مؤسس نبض للتمريض المنزلي
              </h2>
              <p className="mt-1 text-sm font-bold text-gold-600">أخصائي تمريض</p>

              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-gold-500">✓</span>
                  <span>خبرة 12 عامًا في تمريض الحالات الحرجة والطوارئ</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-gold-500">✓</span>
                  <span>خبرة تزيد عن 10 سنوات في مجال التمريض المنزلي</span>
                </li>
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                <Link
                  href="/booking"
                  className="rounded-xl bg-navy-900 px-4 py-2.5 text-xs font-bold text-white transition-all hover:bg-navy-800 active:scale-95"
                >
                  احجز زيارة تمريضية
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-navy-800 transition-all hover:border-gold-300 hover:bg-gold-50"
                >
                  عن نبض
                  <ArrowLeftIcon className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* ── الشهادات ── */}
        <div className="mt-8">
          <div className="mb-4 flex items-center gap-2">
            <AcademicCapIcon className="h-5 w-5 text-gold-500" />
            <h3 className="text-lg font-black text-navy-900 sm:text-xl">الشهادات والدورات</h3>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-600">
              {founderCertificates.length} شهادة
            </span>
          </div>
          <p className="mb-5 text-xs leading-relaxed text-slate-500">
            سجل الشهادات والدورات — وتواريخ الإصدار لا تعني أن الشهادة سارية حاليًا.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            {founderCertificateGroups.map((group) => {
              const items = founderCertificates.filter((c) => c.group === group)
              if (!items.length) return null
              return (
                <div key={group} className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                  <h4 className="mb-3 flex items-center justify-between text-sm font-black text-navy-900">
                    {group}
                    <span className="text-[11px] font-bold text-slate-400">{items.length}</span>
                  </h4>
                  <ul className="space-y-2.5">
                    {items.map((cert) => (
                      <li key={`${cert.group}-${cert.name}`} className="flex gap-3">
                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gold-50 text-gold-600">
                          <AcademicCapIcon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-bold leading-snug text-navy-900">{cert.name}</p>
                          <p className="mt-0.5 text-[11px] text-slate-500">
                            {cert.issuer} · {cert.hours ?? cert.date}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
