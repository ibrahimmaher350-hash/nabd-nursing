/**
 * app/(main)/page.tsx — نبض للتمريض المنزلي
 * Homepage — Server Component (SSG)
 */

import type { Metadata } from 'next'
import Image from 'next/image'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import HeroSection from '@/components/sections/HeroSection'
import ServicesGrid from '@/components/sections/ServicesGrid'
import NursePromo from '@/components/sections/NursePromo'
import WhyNabd from '@/components/sections/WhyNabd'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import FacebookPostSection from '@/components/sections/FacebookPostSection'
import FAQ from '@/components/sections/FAQ'
import FinalCTA from '@/components/sections/FinalCTA'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { siteConfig } from '@/data/siteConfig'

export const metadata: Metadata = {
  title: siteConfig.seo.defaultTitle,
  description: siteConfig.seo.defaultDescription,
  alternates: { canonical: 'https://nabd-nursing.vercel.app/' },
}

// Revalidate every hour
export const revalidate = 3600

export default async function HomePage() {
  return (
    <>
      <Header />

      <main id="main-content">
        {/* 1. Hero Section */}
        <HeroSection />

        {/* 2. Featured Services (Square cards) */}
        <ServicesGrid featured />

        {/* 2b. بوستر دمياط */}
        <section
          className="section-container section-padding"
          aria-label="نبض للتمريض المنزلي في دمياط"
        >
          <div className="mx-auto max-w-4xl">
            <Image
              src="/poster-damietta.jpg"
              alt="بوستر نبض للتمريض المنزلي في دمياط: ممرض يعتني بمريض مسن في بيته، وعليه خدمات الحقن وغيار الجروح والقسطرة ورعاية كبار السن ورقم التواصل"
              width={2048}
              height={2036}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 896px"
              loading="lazy"
              className="w-full h-auto rounded-2xl sm:rounded-3xl shadow-card-lg border border-medical-border"
            />
          </div>
        </section>

        {/* 3. Nurse Promo */}
        <NursePromo />

        {/* 4. Why Nabd */}
        <WhyNabd />

        {/* 5. Patient Testimonials */}
        <TestimonialsSection />

        {/* 6. Facebook Post Section */}
        <AnimatedSection direction="up">
          <FacebookPostSection />
        </AnimatedSection>

        {/* 7. FAQ */}
        <AnimatedSection direction="up">
          <FAQ />
        </AnimatedSection>

        {/* 8. Final CTA */}
        <AnimatedSection direction="up" amount={0.2}>
          <FinalCTA />
        </AnimatedSection>
      </main>

      <Footer />
    </>
  )
}
