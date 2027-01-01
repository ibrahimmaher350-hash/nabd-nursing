'use client'
/**
 * components/sections/WhyNabd.tsx — مميزات نبض
 * إحصائيات ومميزات خدمة التمريض المنزلي
 */

import { StaggerContainer, StaggerItem, fadeInUp } from '@/components/ui/AnimatedSection'
import AnimatedSection from '@/components/ui/AnimatedSection'
import AnimatedNumber from '@/components/ui/AnimatedNumber'
import { siteConfig } from '@/data/siteConfig'

const stats = [
  { value: siteConfig.facts.successfulCases, suffix: '', label: 'حالة نجاح' },
  { value: siteConfig.facts.satisfactionPercent, suffix: '%', label: 'رضا العملاء' },
  { value: 24, suffix: ' ساعة', label: 'خدمة طوارئ' },
  { value: siteConfig.facts.experienceYears, suffix: '+ عامًا', label: 'من الخبرة' },
]

const features = [
  {
    emoji: '🩺',
    title: 'رعاية تمريضية متكاملة',
    description: 'من الحقن وتركيب الكانيولا إلى رعاية الجروح المعقدة والقرح السريرية.',
    color: 'from-navy-50 to-gold-50 border-navy-100',
    iconBg: 'bg-navy-100',
  },
  {
    emoji: '🛡️',
    title: 'أعلى معايير الأمان',
    description: 'تطبيق إجراءات مكافحة عدوى وتعقيم دقيقة لكل زيارة منزلية.',
    color: 'from-gold-50 to-gold-50 border-gold-100',
    iconBg: 'bg-gold-100',
  },
  {
    emoji: '⚡',
    title: 'استجابة طوارئ سريعة',
    description: 'تصل خدمة الطوارئ خلال 5 دقائق في حالات الطوارئ فقط داخل نطاق الخدمة.',
    color: 'from-gold-50 to-gold-50 border-gold-100',
    iconBg: 'bg-gold-100',
  },
  {
    emoji: '🤝',
    title: 'اهتمام إنساني فائق',
    description: 'تعامل راقٍ وصبور مع كبار السن والمرضى لتخفيف آلامهم وإراحتهم.',
    color: 'from-gold-50 to-gold-50 border-gold-100',
    iconBg: 'bg-gold-100',
  },
  {
    emoji: '📋',
    title: 'متابعة طبية دقيقة',
    description: 'قياس العلامات الحيوية وتسجيل تطور الحالة ومشاركتها مع الطبيب المعالج.',
    color: 'from-gold-50 to-gold-50 border-gold-100',
    iconBg: 'bg-gold-100',
  },
  {
    emoji: '💬',
    title: 'حجز مباشر وسهل',
    description: 'تواصل فوري وحجز مباشر عبر واتساب دون الحاجة لملء نماذج معقدة.',
    color: 'from-gold-50 to-gold-50 border-gold-100',
    iconBg: 'bg-gold-100',
  },
]

export default function WhyNabd() {
  return (
    <section id="why-nabd" className="bg-slate-50 py-10 sm:py-16" aria-labelledby="why-heading">
      <div className="section-container">
        {/* Header */}
        <AnimatedSection direction="up" className="text-center mb-8 sm:mb-10">
          <h2 id="why-heading" className="section-title">
            لماذا تختار نبض؟
          </h2>
          <p className="section-subtitle">
            رعاية تمريضية داخل البيت بإجراءات أمان وتعقيم دقيقة، وتعامل راقٍ مع كبار السن والمرضى.
          </p>
        </AnimatedSection>

        {/* Feature Cards Grid */}
        <StaggerContainer
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4 mb-10"
          amount={0.08}
        >
          {features.map((feature) => (
            <StaggerItem key={feature.title} variants={fadeInUp}>
              <div
                className={`rounded-2xl bg-white border border-slate-200/90 p-5 flex items-start gap-3.5 hover:shadow-card-lg transition-all duration-300 hover:-translate-y-1 hover:border-gold-200 h-full`}
              >
                <div
                  className={`icon-motion w-11 h-11 rounded-2xl ${feature.iconBg} flex items-center justify-center text-xl shrink-0 shadow-xs`}
                  aria-hidden="true"
                >
                  {feature.emoji}
                </div>
                <div>
                  <h3 className="font-bold text-navy-800 text-sm sm:text-base mb-1">{feature.title}</h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{feature.description}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Stats strip */}
        <AnimatedSection className="rounded-3xl bg-gradient-primary p-6 sm:p-8 text-white shadow-xl" amount={0.3}>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
            {stats.map((stat, i) => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl sm:text-3xl lg:text-4xl font-black text-gold-300 leading-none">
                  <AnimatedNumber value={stat.value} suffix={stat.suffix} delay={i * 120} />
                </p>
                <p className="text-white/80 text-xs sm:text-sm mt-1.5 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
