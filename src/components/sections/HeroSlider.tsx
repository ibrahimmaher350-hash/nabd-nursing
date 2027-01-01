'use client'
/**
 * components/sections/HeroSlider.tsx — واجهة البداية
 * كارت صورة كبير بحواف دائرية، نص فوقه، شريط أرقام تحته — نفس باترن مواقع الرعاية المنزلية
 */

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { services as allServices } from '@/data/services'
import { PhoneIcon, ShieldCheckIcon } from '@heroicons/react/24/solid'
import { ChevronRightIcon, ChevronLeftIcon } from '@heroicons/react/24/outline'
import { analytics } from '@/lib/analytics'
import { useSettings } from '@/context/SettingsContext'
import { siteConfig } from '@/data/siteConfig'

type Slide = {
  badge: string
  title: string
  highlight: string
  subtitle: string
  chips: string[]
}

const slides: Slide[] = [
  {
    badge: 'خدمة موثوقة في دمياط',
    title: 'رعاية طبية',
    highlight: 'في راحة بيتك',
    subtitle:
      'طاقم تمريضي مدرّب ومؤهل لتقديم الرعاية السريرية والمتابعة الطبية لك ولعائلتك داخل المنزل.',
    chips: ['رعاية كبار السن والعمليات', 'تمريض منزلي داخل البيت'],
  },
  {
    badge: 'كل حالة… ليها الخدمة المناسبة',
    title: 'قسطرة وغيار جروح',
    highlight: 'وحقن ومحاليل في البيت',
    subtitle:
      'اختار الحالة اللي محتاجها وهنوصلك بالخدمة التمريضية المناسبة، بأدوات معقمة ومخصصة لكل مريض.',
    chips: ['قسطرة بولية', 'غيار جروح وقرح', 'سحب تحاليل من المنزل'],
  },
  {
    badge: 'مواعيد واضحة قبل الحجز',
    title: 'زيارات رسمية',
    highlight: 'وطوارئ 24 ساعة',
    subtitle:
      'مواعيد واضحة وتنسيق مباشر عبر واتساب قبل الزيارة، من غير نماذج ولا انتظار.',
    chips: ['حجز مباشر عبر واتساب', 'تأكيد الموعد والسعر قبل الزيارة'],
  },
]


export default function HeroSlider() {
  const { getWhatsAppUrl, getCallUrl, settings } = useSettings()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduceMotion = useReducedMotion()
  const timer = useRef<ReturnType<typeof setInterval> | null>(null)

  const go = useCallback((next: number) => {
    setIndex(((next % slides.length) + slides.length) % slides.length)
  }, [])

  useEffect(() => {
    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || paused) return
    timer.current = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length)
    }, 7000)
    return () => {
      if (timer.current) clearInterval(timer.current)
    }
  }, [paused])

  return (
    <section id="hero" className="relative bg-[#050D24] pb-16 pt-4 sm:pt-6" aria-label="الواجهة الرئيسية">
      <div className="section-container">
        <div
          className="relative overflow-hidden rounded-[1.75rem] sm:rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-[#050D24] via-[#0A1734] to-[#132B63] shadow-[0_20px_60px_rgba(5,13,36,0.45)]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          aria-roledescription="carousel"
        >
          {/* الخلفية: تدرج كحلي + صورة الممرض */}
          <div className="absolute inset-0" aria-hidden="true">
            <div className="absolute -top-24 end-1/4 h-72 w-72 rounded-full bg-gold-500/15 blur-[120px]" />

            {/* موبايل: باند صورة فوق */}
            <div className="absolute inset-x-0 top-0 h-[42%] sm:hidden">
              <Image
                src="/images/nurse-band.webp"
                alt="ممرض نبض للتمريض المنزلي في مركز وبندر دمياط"
                fill
                priority
                fetchPriority="high"
                sizes="100vw"
                className="object-cover object-[50%_4%]"
              />
            </div>
            {/* ديسكتوب: صورة الممرض على الشمال */}
            <Image
              src="/images/nurse-cutout.webp"
              alt=""
              aria-hidden="true"
              width={340}
              height={820}
              sizes="(max-width: 640px) 1px, 340px"
              className="pointer-events-none absolute bottom-0 end-0 hidden h-[118%] w-auto max-w-none object-contain object-top sm:block"
            />

            {/* تعتيم ليقرأ النص */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#050D24]/35 via-[#050D24]/85 to-[#050D24] sm:hidden" />
            <div className="absolute inset-0 hidden bg-gradient-to-l from-[#050D24]/95 via-[#050D24]/60 to-transparent sm:block" />
          </div>

          {/* المحتوى */}
          <div className="relative z-10 flex min-h-[610px] items-end px-5 pb-24 pt-[255px] sm:min-h-[500px] sm:items-center sm:px-10 sm:py-14 lg:min-h-[540px] lg:px-14">
            <div className="w-full max-w-xl text-white sm:max-w-lg">
              {/* عنوان ثابت لمحركات البحث وقارئات الشاشة */}
              <h1 className="sr-only">
                تمريض منزلي في دمياط — رعاية طبية في راحة بيتك
              </h1>

              {/* كارت المحتوى: تقليب/تبديل سلس بين الشرائح */}
              <div className="min-h-[218px] [perspective:900px] sm:min-h-[238px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={index}
                    initial={reduceMotion ? false : { opacity: 0, y: 14, rotateX: 7 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10, rotateX: -7 }}
                    transition={{ duration: reduceMotion ? 0.01 : 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
                    style={{ transformOrigin: '50% 60%' }}
                  >
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[11px] font-bold backdrop-blur-md sm:text-xs">
                      <ShieldCheckIcon className="icon-motion h-3.5 w-3.5 shrink-0 text-gold-400" />
                      {slides[index].badge}
                      <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-400 opacity-75 motion-reduce:animate-none" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold-500" />
                      </span>
                    </span>

                    <p className="mt-4 text-[1.85rem] font-black !leading-[1.5] tracking-tight sm:text-4xl lg:text-[3.15rem]">
                      {index === 0 ? 'تمريض منزلي في دمياط' : slides[index].title}
                      <span className="mt-1 block bg-gradient-to-r from-gold-300 via-gold-200 to-gold-400 bg-clip-text pb-1.5 text-transparent">
                        {index === 0
                          ? `${slides[index].title} ${slides[index].highlight}`
                          : slides[index].highlight}
                      </span>
                    </p>

                    <p className="mt-3 max-w-md text-[13px] leading-relaxed text-white/80 sm:text-sm">
                      {slides[index].subtitle}
                    </p>

                    <ul className="mt-4 flex flex-wrap gap-2">
                      {slides[index].chips.map((chip) => (
                        <li
                          key={chip}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-medium text-white/90"
                        >
                          <span className="text-[10px] text-gold-400" aria-hidden="true">✓</span>
                          {chip}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* ساعات العمل ونطاق الخدمة — الموضع الأساسي في الواجهة */}
              <ul className="mt-6 space-y-1.5 rounded-2xl border border-white/15 bg-white/5 px-3.5 py-3 text-[12px] leading-relaxed text-white/90 sm:text-[13px]">
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-gold-400">•</span>
                  <span>{siteConfig.facts.hours}</span>
                </li>
                
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-gold-400">•</span>
                  <span>{siteConfig.facts.coverage}</span>
                </li>
              </ul>

              {/* الأزرار */}
              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => analytics.clickWhatsApp('hero_cta')}
                  className="btn-whatsapp justify-center py-3.5 px-6 text-sm shadow-lg transition-all active:scale-95 sm:text-base"
                >
                  <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  <span>احجز عبر واتساب الآن</span>
                </a>

                <a
                  href={getCallUrl()}
                  onClick={() => analytics.clickCall('hero_call')}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-md transition-all hover:bg-white/20 active:scale-95 sm:text-base"
                >
                  <PhoneIcon className="h-5 w-5 text-gold-400" aria-hidden="true" />
                  <span dir="ltr">{settings.phone}</span>
                </a>
              </div>
            </div>
          </div>

          {/* أزرار التنقل */}
          <div className="absolute bottom-5 start-5 z-30 flex items-center gap-2 sm:bottom-8 sm:start-8">
            <div className="ms-0.5 flex items-center">
              {slides.map((slide, i) => (
                <button
                  key={slide.badge}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`عرض الشريحة ${i + 1} من ${slides.length}: ${slide.badge}`}
                  aria-current={i === index}
                  className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-white/10"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all ${
                      i === index ? 'w-6 bg-gold-400' : 'w-1.5 bg-white/40'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* كروت الخدمات المتحركة */}
        <ServiceFlipCard />
      </div>
    </section>
  )
}

/**
 * كارت خدمة واحد قابل للتقليب: يتبدّل بسلاسة بين كل الخدمات،
 * مع تنقّل يدوي وإيقاف عند المرور/اللمس/التركيز، واحترام تقليل الحركة.
 */
function ServiceFlipCard() {
  const { isServiceActive } = useSettings()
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

  // تبديل تلقائي كل 3.2 ثانية — يتوقف مع تقليل الحركة أو الإيقاف المؤقت
  useEffect(() => {
    if (reduceMotion || paused || pool.length <= 1) return
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % pool.length)
    }, 3200)
    return () => clearInterval(timer)
  }, [paused, reduceMotion, pool.length])

  useEffect(() => () => {
    if (resumeTimer.current) clearTimeout(resumeTimer.current)
  }, [])

  const pause = () => {
    if (resumeTimer.current) clearTimeout(resumeTimer.current)
    setPaused(true)
  }
  const resume = () => {
    if (resumeTimer.current) clearTimeout(resumeTimer.current)
    resumeTimer.current = setTimeout(() => setPaused(false), 1500)
  }

  if (pool.length === 0) return null
  const service = pool[index % pool.length]

  return (
    <div
      className="relative z-10 mx-auto mt-3 w-full max-w-3xl sm:-mt-8"
      onMouseEnter={pause}
      onMouseLeave={resume}
      onTouchStart={pause}
      onTouchEnd={resume}
      onFocusCapture={pause}
      onBlurCapture={resume}
      aria-roledescription="carousel"
      aria-label="خدمات تمريضية منزلية"
    >
      <div className="flex items-stretch gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label="الخدمة السابقة"
          className="flex w-8 shrink-0 items-center justify-center rounded-xl border border-slate-200/90 bg-white text-navy-800 shadow-[0_4px_16px_rgba(11,27,61,0.08)] transition hover:border-gold-300 hover:text-gold-700 active:scale-95 sm:w-10"
        >
          <ChevronRightIcon className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* الكارت الواحد — ارتفاع ثابت عشان مفيش قفزة أثناء التقليب */}
        <div className="min-h-[82px] min-w-0 flex-1 [perspective:900px] sm:min-h-[88px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={service.id}
              initial={reduceMotion ? false : { opacity: 0, rotateX: 72, y: 6 }}
              animate={{ opacity: 1, rotateX: 0, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, rotateX: -72, y: -6 }}
              transition={{ duration: reduceMotion ? 0.01 : 0.38, ease: [0.25, 0.46, 0.45, 0.94] }}
              style={{ transformOrigin: '50% 50%' }}
              className="h-full"
            >
              <Link
                href={`/services/${service.slug}`}
                onClick={() => analytics.viewService(service.id, service.name)}
                className="flex h-full items-center gap-2.5 rounded-2xl border border-slate-200/90 bg-white px-3 py-2.5 shadow-[0_8px_24px_rgba(11,27,61,0.12)] transition-colors hover:border-gold-300 sm:gap-3.5 sm:px-4"
                aria-label={`${service.name} — تفاصيل الخدمة والحجز`}
              >
                <span
                  className="icon-motion flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-navy-100 bg-navy-50 text-2xl sm:h-12 sm:w-12"
                  aria-hidden="true"
                >
                  {service.iconEmoji}
                </span>
                <span className="min-w-0 flex-1 text-start">
                  <span className="block truncate text-[13px] font-black text-navy-900 sm:text-base">
                    {service.name}
                  </span>
                  <span className="mt-0.5 line-clamp-1 block text-[11px] leading-relaxed text-slate-600 sm:line-clamp-2 sm:text-xs">
                    {service.shortDescription}
                  </span>
                  <span className="mt-1 flex flex-wrap items-center gap-2">
                    {service.priceRange && (
                      <span
                        dir="ltr"
                        className="inline-block rounded-lg border border-gold-300/80 bg-gold-50 px-2 py-0.5 text-[10.5px] font-black text-gold-700 sm:text-[11px]"
                      >
                        {service.priceRange}
                      </span>
                    )}
                    <span className="text-[11px] font-bold text-navy-700 sm:text-xs">
                      التفاصيل والحجز ←
                    </span>
                  </span>
                </span>
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>

        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label="الخدمة التالية"
          className="flex w-8 shrink-0 items-center justify-center rounded-xl border border-slate-200/90 bg-white text-navy-800 shadow-[0_4px_16px_rgba(11,27,61,0.08)] transition hover:border-gold-300 hover:text-gold-700 active:scale-95 sm:w-10"
        >
          <ChevronLeftIcon className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* مؤشر التقدم */}
      <div className="mt-1.5 flex items-center justify-center gap-2" aria-hidden="true">
        <span className="text-[10.5px] font-bold tabular-nums text-white/70">
          {index + 1} / {pool.length}
        </span>
        <span className="h-1 w-20 overflow-hidden rounded-full bg-white/20">
          <span
            className="block h-full rounded-full bg-gold-400 transition-all duration-500 motion-reduce:transition-none"
            style={{ width: `${((index + 1) / pool.length) * 100}%` }}
          />
        </span>
      </div>
    </div>
  )
}
