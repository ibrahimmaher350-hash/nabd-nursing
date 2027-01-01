/**
 * app/(main)/page.tsx — نبض للتمريض المنزلي
 * Homepage — Server Component (SSG)
 */

import type { Metadata } from 'next'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import HeroSlider from '@/components/sections/HeroSlider'
import ConditionsGrid, { HomeCareBlock } from '@/components/sections/ConditionsGrid'
import HowItWorks from '@/components/sections/HowItWorks'
import ExploreNabd from '@/components/sections/ExploreNabd'
import WhyNabd from '@/components/sections/WhyNabd'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import FacebookPostSection from '@/components/sections/FacebookPostSection'
import FAQ from '@/components/sections/FAQ'
import FinalCTA from '@/components/sections/FinalCTA'
import OfficialLinksBlock from '@/components/sections/OfficialLinksBlock'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { siteConfig } from '@/data/siteConfig'
import { buildPageMetadata } from '@/lib/seo'

export const metadata: Metadata = buildPageMetadata({
  title: siteConfig.seo.defaultTitle,
  description: siteConfig.seo.defaultDescription,
  path: '/',
  keywords: siteConfig.seo.keywords,
})

// Revalidate every hour
export const revalidate = 3600

export default async function HomePage() {
  return (
    <>
      <Header />

      <main id="main-content">
        {/* 1. الواجهة — سلايدر بكارت صورة وشريط أرقام */}
        <HeroSlider />

        {/* 2. لماذا نبض + شريط الإحصائيات */}
        <WhyNabd />

        {/* 3. كل حالة… ليها الخدمة المناسبة */}
        <ConditionsGrid />

        {/* 5. رعاية كبار السن وطريحي الفراش في البيت */}
        <HomeCareBlock />

        {/* 6. خطوات الحجز */}
        <HowItWorks />

        {/* 7. تعرّف على نبض: الدليل الطبي / من نحن / انضم لفريقنا */}
        <ExploreNabd />

        {/* 8. آراء المرضى */}
        <TestimonialsSection />

        {/* 9. منشورات فيسبوك */}
        <AnimatedSection direction="up">
          <FacebookPostSection />
        </AnimatedSection>

        {/* 10. الأسئلة الشائعة */}
        <AnimatedSection direction="up">
          <FAQ />
        </AnimatedSection>

        {/* 11. الدعوة النهائية */}
        <AnimatedSection direction="up" amount={0.2}>
          <FinalCTA />
        </AnimatedSection>

        {/* 12. روابط نبض الرسمية */}
        <OfficialLinksBlock />
      </main>

      <Footer />
    </>
  )
}
