'use client'
/**
 * components/sections/ConditionsGrid.tsx — كل حالة… ليها الخدمة المناسبة
 * بطاقات حسب حالة المريض، وكل بطاقة بتوصل لصفحة الخدمة المناسبة وللحجز على واتساب
 */

import Link from 'next/link'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { services as allServices } from '@/data/services'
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
 * هيدر أزرق متقلّب تلقائيًا — يعرض خدمات نبض الـ15 بنفس أسلوب بلوك الرعاية الممتدة:
 * شارة تصنيف + عنوان كبير + وصف قصير + 4 نقاط + حجز واتساب وتفاصيل الخدمة.
 * يتوقف مؤقتًا عند اللمس/المرور/التركيز، ويحترم تقليل الحركة.
 */
export function HomeCareBlock() {
  const { getWhatsAppUrl, isServiceActive } = useSettings()
  const pool = useMemo(
    () => allServices.filter((service) => isServiceActive(service.id, service.active)),
    [isServiceActive]
  )
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduceMotion = useReducedMotion()
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const go = useCallback(
    (next: number) => {
      if (pool.length === 0) return
      setIndex(((next % pool.length) + pool.length) % pool.length)
    },
    [pool.length]
  )

  useEffect(() => {
    if (reduceMotion || paused || pool.length <= 1) return
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % pool.length)
    }, 4200)
    return () => clearInterval(timer)
  }, [paused, reduceMotion, pool.length])

  useEffect(
    () => () => {
      if (resumeTimer.current) clearTimeout(resumeTimer.current)
    },
    []
  )

  const pause = () => {
    if (resumeTimer.current) clearTimeout(resumeTimer.current)
    setPaused(true)
  }
  const resume = () => {
    if (resumeTimer.current) clearTimeout(resumeTimer.current)
    resumeTimer.current = setTimeout(() => setPaused(false), 1800)
  }

  if (pool.length === 0) return null
  const service = pool[index % pool.length]
  const points = (service.whatWeOffer.length > 0 ? service.whatWeOffer : [service.shortDescription]).slice(0, 4)

  return (
    <section
      id="home-care"
      className="overflow-x-clip bg-gradient-primary py-10 text-white sm:py-14"
      aria-labelledby="home-care-heading"
      aria-roledescription="carousel"
      aria-label="خدمات نبض للتمريض المنزلي"
      onMouseEnter={pause}
      onMouseLeave={resume}
      onTouchStart={pause}
      onTouchEnd={resume}
      onFocusCapture={pause}
      onBlurCapture={resume}
    >
      <div className="section-container">
        <div className="mb-5 flex items-center justify-between gap-3">
          <p className="text-xs font-black tracking-wide text-gold-300">خدمات نبض في البيت</p>
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="text-[11px] font-bold tabular-nums text-white/75">
              {index + 1} / {pool.length}
            </span>
            <span className="h-1 w-20 overflow-hidden rounded-full bg-white/20 sm:w-28">
              <span
                className="block h-full rounded-full bg-gold-400 transition-all duration-500 motion-reduce:transition-none"
                style={{ width: `${((index + 1) / pool.length) * 100}%` }}
              />
            </span>
          </div>
        </div>

        <div className="[perspective:1000px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={service.id}
              initial={reduceMotion ? false : { opacity: 0, y: 16, rotateX: 6 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12, rotateX: -6 }}
              transition={{ duration: reduceMotion ? 0.01 : 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
              style={{ transformOrigin: '50% 55%' }}
              className="grid items-center gap-6 lg:grid-cols-2 lg:gap-12"
            >
              <div className="min-w-0">
                <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold">
                  <span className="icon-motion shrink-0 text-sm" aria-hidden="true">{service.iconEmoji}</span>
                  <span className="truncate">{service.category}</span>
                </span>
                <h2 id="home-care-heading" className="mt-3 break-words text-2xl font-extrabold leading-snug sm:text-3xl">
                  {service.name}
                  <span className="block text-gold-300">رعاية متكاملة في البيت</span>
                </h2>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/80">
                  {service.shortDescription}
                </p>

                <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                  <a
                    href={getWhatsAppUrl(service.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => analytics.clickWhatsApp('rotating_services_header')}
                    className="btn-whatsapp justify-center px-6 py-3.5 text-sm active:scale-95"
                  >
                    احجز الخدمة عبر واتساب
                  </a>
                  <Link
                    href={`/services/${service.slug}`}
                    onClick={() => analytics.viewService(service.id, service.name)}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/20"
                  >
                    تفاصيل الخدمة
                    <ChevronLeftIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="grid min-w-0 grid-cols-2 gap-2.5 sm:gap-3">
                {points.map((point) => (
                  <div
                    key={point}
                    className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.07] p-3.5 backdrop-blur-sm sm:p-4"
                  >
                    <span className="icon-motion inline-block text-lg" aria-hidden="true">{service.iconEmoji}</span>
                    <p className="mt-1.5 line-clamp-3 break-words text-[12px] font-bold leading-relaxed text-white sm:text-[13px]">
                      {point}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="الخدمة السابقة"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 active:scale-95"
          >
            <ChevronLeftIcon className="h-4 w-4 rotate-180" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="الخدمة التالية"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 active:scale-95"
          >
            <ChevronLeftIcon className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  )
}
