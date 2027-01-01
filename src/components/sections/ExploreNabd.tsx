/**
 * components/sections/ExploreNabd.tsx — بوابات التعرف على نبض من الصفحة الرئيسية
 * الدليل الطبي / من نحن / انضم لفريقنا — كانت مخفية في القائمة الجانبية بس
 */

import Link from 'next/link'
import {
  BookOpenIcon,
  IdentificationIcon,
  UserPlusIcon,
  ArrowLeftIcon,
} from '@heroicons/react/24/outline'

const items = [
  {
    href: '/medical-guide',
    title: 'الدليل الطبي',
    desc: 'الإسعافات الأولية والروشتات الطبية — دليل مبسط تقدر ترجع له في أي وقت.',
    Icon: BookOpenIcon,
  },
  {
    href: '/about',
    title: 'من نحن',
    desc: 'مين نبض وإزاي بنشتغل: فريق تمريض مدرّب ورعاية داخل البيت في دمياط.',
    Icon: IdentificationIcon,
  },
  {
    href: '/join-us',
    title: 'انضم لفريقنا',
    desc: 'ممرض أو ممرضة وعايز تشتغل معانا؟ ابعت بياناتك من هنا.',
    Icon: UserPlusIcon,
  },
]

export default function ExploreNabd() {
  return (
    <section
      id="explore"
      className="section-padding bg-white"
      aria-labelledby="explore-title"
    >
      <div className="section-container">
        <div className="mx-auto mb-7 max-w-2xl text-center sm:mb-9">
          <h2 id="explore-title" className="section-title">
            تعرّف على <span className="text-gold-600">نبض</span> أكتر
          </h2>
          <p className="section-subtitle mt-2">
            تلات أبواب توصلك لكل حاجة محتاج تعرفها قبل ما تحجز.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 sm:gap-4">
          {items.map(({ href, title, desc, Icon }) => (
            <Link
              key={href}
              href={href}
              className="group flex items-start gap-3 rounded-2xl border border-medical-border bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-gold-400/70 hover:shadow-card-lg sm:flex-col sm:items-start sm:gap-3.5 sm:p-5"
            >
              <span className="icon-motion flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-400 shadow-sm">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="text-sm font-black text-navy-900 sm:text-base">{title}</span>
                  <ArrowLeftIcon
                    className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:-translate-x-1 group-hover:text-gold-600"
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-1 block text-[12px] leading-relaxed text-slate-600 sm:text-[13px]">
                  {desc}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
