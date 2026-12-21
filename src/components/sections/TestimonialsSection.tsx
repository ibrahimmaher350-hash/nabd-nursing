'use client'
/**
 * components/sections/TestimonialsSection.tsx — نبض للتمريض المنزلي
 * آراء العملاء مع scroll-triggered animations
 */

import Link from 'next/link'
import { testimonialsData } from '@/data/testimonialsData'
import {
  StarIcon,
  HeartIcon,
  ArrowLeftIcon,
  SparklesIcon,
} from '@heroicons/react/24/solid'
import { StaggerContainer, StaggerItem, fadeInUp } from '@/components/ui/AnimatedSection'
import AnimatedSection from '@/components/ui/AnimatedSection'

export default function TestimonialsSection() {
  const featuredReviews = testimonialsData.filter((t) => t.isFeatured).slice(0, 6)

  return (
    <section id="testimonials" className="section-padding bg-gradient-to-b from-white via-slate-50 to-white border-y border-medical-border relative overflow-hidden">
      <div className="section-container">
        {/* Header */}
        <AnimatedSection direction="up" className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 bg-gold-50 border border-gold-200 text-gold-900 rounded-full px-4 py-1 text-xs font-bold mb-3 shadow-sm">
            <HeartIcon className="w-3.5 h-3.5 text-gold-500" />
            <span>ثقة نعتز بها من أهالي دمياط الكرام</span>
          </div>

          <h2 className="section-title">
            آراء عملائنا في <span className="text-gold-600">خدمات نبض</span>
          </h2>

          <p className="section-subtitle mt-2">
            شهادات وتجارب حقيقية نعتز بها من أهالينا الكرام، ونحرص دائماً على تقديم رعاية تمريضية آمنة ومعقمة داخل منازلكم في دمياط.
          </p>

          {/* Aggregate Rating Badge */}
          <div className="mt-4 inline-flex items-center gap-2 bg-white border border-slate-200 rounded-2xl px-4 py-2 shadow-sm">
            <div className="flex items-center gap-0.5 text-gold-400">
              {[...Array(5)].map((_, i) => (
                <StarIcon key={i} className="w-4 h-4 fill-gold-400" />
              ))}
            </div>
            <span className="text-xs sm:text-sm font-extrabold text-navy-800">
              5.0 من 5.0
            </span>
            <span className="text-xs text-medical-muted">
              (استناداً إلى {testimonialsData.length} تقييماً ورأياً)
            </span>
          </div>
        </AnimatedSection>

        {/* كروت الآراء — سحب أفقي على الموبايل وشبكة على الشاشات الكبيرة */}
        <div className="-mx-4 mb-3 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3">
          {featuredReviews.map((item) => (
            <article
              key={item.id}
              className="group relative flex w-[86%] shrink-0 snap-center flex-col justify-between overflow-hidden rounded-2xl border border-medical-border bg-white p-5 shadow-sm transition-all hover:border-gold-400/60 hover:shadow-card-lg md:w-auto"
            >
              <span className="pointer-events-none absolute -top-2 start-4 select-none font-serif text-6xl leading-none text-gold-500/15">
                &ldquo;
              </span>

              <div className="relative">
                <div className="mb-2.5 flex items-center gap-0.5 text-gold-400">
                  {[...Array(item.rating)].map((_, i) => (
                    <StarIcon key={i} className="h-3.5 w-3.5 fill-gold-400" />
                  ))}
                </div>
                <p className="text-[15px] leading-[1.9] text-slate-700">{item.text}</p>
              </div>

              <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-navy-700 to-navy-900 text-xs font-extrabold text-white ring-2 ring-gold-300">
                    {item.author.charAt(0)}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[13px] font-bold text-navy-800">
                      {item.author}
                    </span>
                    <span className="block text-[10px] text-slate-500">
                      {item.source === 'google' ? 'تقييم موثق على جوجل' : 'من السوشيال ميديا'}
                    </span>
                  </span>
                </div>
                <span className="shrink-0 text-[10px] font-extrabold text-gold-700">
                  5.0 ★
                </span>
              </div>
            </article>
          ))}
        </div>

        <p className="mb-8 text-center text-[11px] font-bold text-slate-500 md:hidden">
          اسحب لليسار تشوف باقي الآراء ←
        </p>

        {/* View All Reviews Button */}
        <AnimatedSection direction="up" delay={0.05} className="text-center">
          <Link
            href="/reviews"
            className="inline-flex items-center gap-2 bg-gradient-primary hover:opacity-90 text-white font-black text-xs sm:text-sm px-6 py-3.5 rounded-2xl shadow-md hover:shadow-lg transition-all border border-gold-400/50 group"
          >
            <SparklesIcon className="w-4 h-4 text-gold-400" />
            <span>عرض جميع تقييمات العملاء ({testimonialsData.length})</span>
            <ArrowLeftIcon className="w-4 h-4 text-gold-300 transition-transform group-hover:-translate-x-1" />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  )
}
