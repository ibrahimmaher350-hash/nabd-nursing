'use client'
/**
 * components/sections/ConditionsGrid.tsx — كل حالة… ليها الخدمة المناسبة
 * بطاقات حسب حالة المريض، وكل بطاقة بتوصل لصفحة الخدمة المناسبة وللحجز على واتساب
 */

import Link from 'next/link'
import { ChevronLeftIcon } from '@heroicons/react/24/outline'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { useSettings } from '@/context/SettingsContext'
import { analytics } from '@/lib/analytics'

type Condition = {
  emoji: string
  title: string
  points: string[]
  serviceSlug: string
  serviceName: string
}

const conditions: Condition[] = [
  {
    emoji: '💧',
    title: 'احتباس أو تغيير قسطرة',
    points: ['احتباس بول', 'تغيير قسطرة دوري', 'رعاية فتحة القسطرة'],
    serviceSlug: 'urinary-catheter',
    serviceName: 'تركيب وتغيير القسطرة البولية',
  },
  {
    emoji: '🩹',
    title: 'جروح وقرح محتاجة غيار',
    points: ['قرح القدم السكري', 'جروح ما بعد العمليات', 'قرح الفراش'],
    serviceSlug: 'wound-care',
    serviceName: 'غيار الجروح',
  },
  {
    emoji: '💉',
    title: 'حقن ومحاليل في البيت',
    points: ['حقن عضل ووريد', 'تركيب محلول وريدي', 'تركيب وتغيير كانيولا'],
    serviceSlug: 'home-injections',
    serviceName: 'جميع أنواع الحقن',
  },
  {
    emoji: '🧪',
    title: 'تحاليل من غير مشوار',
    points: ['سحب عينات من المنزل', 'تنسيق مع المعمل', 'استلام النتائج'],
    serviceSlug: 'home-sample-collection',
    serviceName: 'سحب عينات التحاليل من المنزل',
  },
  {
    emoji: '🛏️',
    title: 'كبار السن وطريحي الفراش',
    points: ['تغيير الوضعية', 'نظافة شخصية', 'الوقاية من قرح الفراش'],
    serviceSlug: 'elderly-care',
    serviceName: 'رعاية كبار السن',
  },
  {
    emoji: '🏥',
    title: 'رعاية بعد العمليات',
    points: ['متابعة الجرح والغيار', 'قياس العلامات الحيوية', 'إرشاد أهل المريض'],
    serviceSlug: 'post-operative-care',
    serviceName: 'الرعاية بعد العمليات',
  },
  {
    emoji: '🩺',
    title: 'سكر وضغط ومتابعة مزمنة',
    points: ['قياس السكر والضغط', 'تنظيم مواعيد الأدوية', 'تسجيل العلامات الحيوية'],
    serviceSlug: 'chronic-care',
    serviceName: 'رعاية الحالات المزمنة',
  },
  {
    emoji: '🍼',
    title: 'أنبوب تغذية (رايل)',
    points: ['تركيب أنبوب التغذية', 'تغييره في موعده', 'تعليم طريقة التغذية'],
    serviceSlug: 'feeding-tube',
    serviceName: 'تركيب أنبوب التغذية المعدية (الرايل)',
  },
]

export default function ConditionsGrid() {
  const { getWhatsAppUrl } = useSettings()

  return (
    <section id="conditions" className="bg-white" aria-labelledby="conditions-heading">
      <div className="section-container section-padding">
        <AnimatedSection direction="up" className="mx-auto mb-8 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-200 bg-gold-50 px-3 py-1 text-[11px] font-bold text-gold-700">
            حسب حالة المريض
          </span>
          <h2 id="conditions-heading" className="section-title mt-3">
            كل حالة… ليها الخدمة المناسبة
          </h2>
          <p className="section-subtitle">
            اختار الحالة اللي قدامك، وهنقولك الخدمة التمريضية المناسبة وتحجزها على واتساب في نفس الدقيقة.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {conditions.map((condition, i) => (
            <AnimatedSection key={condition.title} direction="up" delay={Math.min(i * 0.04, 0.24)}>
              <article className="group flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_2px_12px_rgba(11,27,61,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-gold-200 hover:shadow-[0_14px_34px_rgba(11,27,61,0.14)]">
                <div className="flex items-start gap-3">
                  <span
                    className="icon-motion flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-navy-100 bg-navy-50 text-xl"
                    aria-hidden="true"
                  >
                    {condition.emoji}
                  </span>
                  <h3 className="pt-0.5 text-sm font-black leading-snug text-navy-900">
                    {condition.title}
                  </h3>
                </div>

                <ul className="mt-3 space-y-1.5">
                  {condition.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-[11.5px] leading-snug text-slate-600">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold-500" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
                  <Link
                    href={`/services/${condition.serviceSlug}`}
                    onClick={() => analytics.viewService(condition.serviceSlug, condition.serviceName)}
                    className="inline-flex items-center gap-1 text-[10.5px] font-bold text-navy-700 transition-colors hover:text-gold-700"
                  >
                    {condition.serviceName}
                    <ChevronLeftIcon className="h-3 w-3" aria-hidden="true" />
                  </Link>
                  <a
                    href={getWhatsAppUrl(condition.serviceName)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => analytics.clickWhatsApp('conditions_card')}
                    className="rounded-lg bg-emerald-50 px-2 py-1 text-[10.5px] font-bold text-emerald-700 transition-colors hover:bg-emerald-100"
                  >
                    احجز
                  </a>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}

/**
 * رعاية كبار السن وطريحي الفراش في البيت — بلوك بمميزات + دعوة للحجز
 */
export function HomeCareBlock() {
  const { getWhatsAppUrl, getCallUrl, settings } = useSettings()

  const features = [
    { emoji: '🔄', title: 'تغيير الوضعية', text: 'حسب تعليمات الطبيب لتقليل قرح الفراش.' },
    { emoji: '🧼', title: 'نظافة شخصية', text: 'حمام سريري وترتيب المريض بأمان.' },
    { emoji: '🥣', title: 'تغذية ومتابعة', text: 'مساندة في التغذية وشرب السوائل.' },
    { emoji: '📋', title: 'تسجيل الحالة', text: 'قياس العلامات الحيوية ومتابعة تطور الجرح.' },
  ]

  return (
    <section id="home-care" className="bg-gradient-primary py-12 text-white sm:py-16" aria-labelledby="home-care-heading">
      <div className="section-container">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <AnimatedSection direction="up">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold">
              رعاية ممتدة
            </span>
            <h2 id="home-care-heading" className="mt-3 text-2xl font-extrabold leading-snug sm:text-3xl">
              كبار السن وطريحي الفراش…
              <span className="block text-gold-300">رعاية متكاملة في البيت</span>
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/80">
              زيارات منتظمة للمتابعة والوقاية من المضاعفات، مع تعليم أهل المريض طريقة التعامل اليومية،
              وتنسيق مع الطبيب المعالج عند الحاجة.
            </p>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <a
                href={getWhatsAppUrl('رعاية كبار السن')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => analytics.clickWhatsApp('home_care_block')}
                className="btn-whatsapp justify-center py-3.5 px-6 text-sm active:scale-95"
              >
                اطلب زيارة تمريضية
              </a>
              <a
                href={getCallUrl()}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/20"
              >
                <span dir="ltr">{settings.phone}</span>
              </a>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="up" delay={0.1}>
            <div className="grid grid-cols-2 gap-3">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-white/12 bg-white/[0.07] p-4 backdrop-blur-sm"
                >
                  <span className="icon-motion inline-block text-xl" aria-hidden="true">{feature.emoji}</span>
                  <h3 className="mt-2 text-sm font-bold text-white">{feature.title}</h3>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-white/70">{feature.text}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
