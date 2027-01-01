/**
 * app/medical-guide/layout.tsx — نبض للتمريض المنزلي
 * Layout wrapper needed because page.tsx is 'use client' and cannot export metadata.
 */
import type { Metadata } from 'next'
import { siteConfig } from '@/data/siteConfig'
import { buildPageMetadata } from '@/lib/seo'

export const metadata: Metadata = {
  ...buildPageMetadata({
  title: 'الدليل الطبي الشامل — الإسعافات والروشتات',
  description: siteConfig.descriptions.medicalGuide,
  path: '/medical-guide',
  keywords: [
    'دليل طبي دمياط',
    'إسعافات أولية',
    'روشتات طبية',
    'الإنعاش القلبي الرئوي',
    'دليل الأدوية والجرعات',
    'تمريض منزلي دمياط',
    'طوارئ منزلية',
  ],
  }),
  // Keep the brand suffix for child routes (patient-recommendations);
  // a plain string title here would replace the root template.
  title: {
    default: 'الدليل الطبي الشامل — الإسعافات والروشتات',
    template: '%s | نبض للتمريض المنزلي',
  },
}

export default function MedicalGuideLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
