/**
 * app/medical-guide/layout.tsx — نبض للتمريض المنزلي
 * Layout wrapper needed because page.tsx is 'use client' and cannot export metadata.
 */
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'الدليل الطبي الشامل — الإسعافات والروشتات',
  description: 'دليل نبض التوعوي والمهني للإسعافات الأولية والروشتات المرجعية، مع تنبيهات السلامة وعلامات الخطر وحدود الرعاية المنزلية. لا يغني عن تقييم الطبيب أو وصف فردي.',
  keywords: [
    'دليل طبي دمياط',
    'إسعافات أولية',
    'روشتات طبية',
    'الإنعاش القلبي الرئوي',
    'دليل الأدوية والجرعات',
    'تمريض منزلي دمياط',
    'طوارئ منزلية',
  ],
  alternates: { canonical: 'https://nabd-nursing.vercel.app/medical-guide' },
  openGraph: {
    title: 'الدليل الطبي الشامل | نبض للتمريض المنزلي — دمياط',
    description: 'إسعافات أولية وروشتات مرجعية تعليمية مع تنبيهات سلامة واضحة من نبض للتمريض المنزلي بمركز وبندر دمياط.',
    url: 'https://nabd-nursing.vercel.app/medical-guide',
    type: 'website',
  },
}

export default function MedicalGuideLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
