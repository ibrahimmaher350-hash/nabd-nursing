'use client'
/**
 * components/sections/HeroSlider.tsx — واجهة البداية
 * كارت صورة كبير بحواف دائرية، نص فوقه، شريط أرقام تحته — نفس باترن مواقع الرعاية المنزلية
 */

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import { PhoneIcon, ShieldCheckIcon } from '@heroicons/react/24/solid'
import { ChevronRightIcon, ChevronLeftIcon } from '@heroicons/react/24/outline'
import { analytics } from '@/lib/analytics'
import { useSettings } from '@/context/SettingsContext'

type Slide = {
  badge: string
  title: string
  highlight: string
  subtitle: string
  chips: string[]
}

const slides: Slide[] = [
  {
    badge: 'تمريض منزلي في دمياط',
    title: 'رعاية طبية',
    highlight: 'في راحة بيتك',
    subtitle:
      'طاقم تمريضي مدرّب ومؤهل لتقديم الرعاية السريرية والمتابعة الطبية لك ولعائلتك داخل المنزل.',
    chips: ['زيارات من ٨ ص حتى ١٢ م', 'طوارئ على واتساب', 'رعاية كبار السن والعمليات'],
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
    title: 'زيارات من ٨ صباحًا',
    highlight: 'حتى ١٢ منتصف الليل',
    subtitle:
      'خارج المواعيد الطوارئ على واتساب فقط، والحجز والتأكيد على نفس الرقم بدون نماذج طويلة.',
    chips: ['دمياط والمناطق المحيطة', 'تأكيد الموعد على واتساب', 'متابعة بعد الزيارة'],
  },
]

const stats = [
  { value: '٨ص – ١٢م', label: 'مواعيد الزيارات اليومية' },
  { value: '١٥+', label: 'خدمة تمريضية منزلية' },
  { value: 'دمياط', label: 'بندر دمياط والمناطق المحيطة' },
  { value: 'واتساب', label: 'حجز وتواصل مباشر' },
]

export default function HeroSlider() {
  const { getWhatsAppUrl, getCallUrl, settings } = useSettings()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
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
                alt=""
                fill
                priority
                sizes="100vw"
                className="object-cover object-[50%_4%]"
              />
            </div>
            {/* ديسكتوب: صورة الممرض على الشمال */}
            <Image
              src="/images/nurse-cutout.webp"
              alt=""
              width={340}
              height={820}
              priority
              sizes="30vw"
              className="pointer-events-none absolute bottom-0 end-0 hidden h-[118%] w-auto max-w-none object-contain object-top sm:block"
            />

            {/* تعتيم ليقرأ النص */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#050D24]/35 via-[#050D24]/85 to-[#050D24] sm:hidden" />
            <div className="absolute inset-0 hidden bg-gradient-to-l from-[#050D24]/95 via-[#050D24]/60 to-transparent sm:block" />
          </div>

          {/* المحتوى */}
          <div className="relative z-10 flex min-h-[610px] items-end px-5 pb-24 pt-[255px] sm:min-h-[500px] sm:items-center sm:px-10 sm:py-14 lg:min-h-[540px] lg:px-14">
            <div className="w-full max-w-xl text-white sm:max-w-lg">
              {slides.map((slide, i) => (
                <div
                  key={slide.badge}
                  className={i === index ? 'block' : 'hidden'}
                  aria-hidden={i === index ? undefined : true}
                >
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[11px] font-bold backdrop-blur-md sm:text-xs">
                    <ShieldCheckIcon className="h-3.5 w-3.5 shrink-0 text-gold-400" />
                    {slide.badge}
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-400 opacity-75" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold-500" />
                    </span>
                  </span>

                  {i === 0 ? (
                    <h1 className="mt-4 text-[1.85rem] font-black leading-[1.35] tracking-tight sm:text-4xl lg:text-[3.15rem]">
                      نبض للتمريض المنزلي
                      <span className="mt-1 block bg-gradient-to-r from-gold-300 via-gold-200 to-gold-400 bg-clip-text pb-1.5 text-transparent">
                        {slide.title} {slide.highlight}
                      </span>
                    </h1>
                  ) : (
                    <p className="mt-4 text-[1.6rem] font-black leading-[1.38] tracking-tight sm:text-3xl lg:text-[2.6rem]">
                      {slide.title}
                      <span className="mt-1 block bg-gradient-to-r from-gold-300 via-gold-200 to-gold-400 bg-clip-text pb-1.5 text-transparent">
                        {slide.highlight}
                      </span>
                    </p>
                  )}

                  <p className="mt-3 max-w-md text-[13px] leading-relaxed text-white/80 sm:text-sm">
                    {slide.subtitle}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-2">
                    {slide.chips.map((chip) => (
                      <li
                        key={chip}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-medium text-white/90"
                      >
                        <span className="text-[10px] text-gold-400">✓</span>
                        {chip}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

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
          <div className="absolute bottom-5 start-5 z-20 flex items-center gap-2 sm:bottom-8 sm:start-8">
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="الشريحة التالية"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition hover:bg-white/25"
            >
              <ChevronRightIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="الشريحة السابقة"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition hover:bg-white/25"
            >
              <ChevronLeftIcon className="h-4 w-4" />
            </button>
            <div className="ms-1 flex items-center gap-1.5">
              {slides.map((slide, i) => (
                <button
                  key={slide.badge}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`الشريحة ${i + 1}`}
                  aria-current={i === index}
                  className={`h-1.5 rounded-full transition-all ${
                    i === index ? 'w-6 bg-gold-400' : 'w-1.5 bg-white/40'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* شريط الأرقام */}
        <div className="relative z-20 mt-4 rounded-2xl border border-slate-100 bg-white px-3 py-4 shadow-[0_12px_40px_rgba(5,13,36,0.14)] sm:-mt-10 sm:px-6 sm:py-5">
          <dl className="grid grid-cols-2 gap-y-4 sm:grid-cols-4 sm:gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <dt className="text-base font-black text-navy-700 sm:text-xl">{stat.value}</dt>
                <dd className="mt-1 text-[10.5px] font-medium leading-tight text-slate-500 sm:text-xs">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
