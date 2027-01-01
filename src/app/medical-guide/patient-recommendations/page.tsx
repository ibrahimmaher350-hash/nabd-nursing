import type { Metadata } from 'next'
import PatientRecommendationsClient from '@/components/medical-guide/PatientRecommendationsClient'
import { siteConfig } from '@/data/siteConfig'
import { buildPageMetadata, webPageSchema } from '@/lib/seo'
import JsonLd from '@/components/seo/JsonLd'

export const metadata: Metadata = buildPageMetadata({
  title: 'توصيات المرضى — الدليل الطبي بدمياط',
  description: siteConfig.descriptions.patientRecommendations,
  path: '/medical-guide/patient-recommendations',
  type: 'article',
  keywords: [
    'توصيات المرضى',
    'دليل طبي للمرضى',
    'رعاية مريض في البيت',
    'توصيات تمريضية',
    'تمريض منزلي دمياط',
    'العناية بمرضى السرطان في المنزل',
    'الوقاية من قرح الفراش',
  ],
})


export default function PatientRecommendationsPage() {
  return (
    <>
      <JsonLd data={webPageSchema({ type: 'MedicalWebPage', name: 'توصيات المرضى — الدليل الطبي | نبض للتمريض المنزلي', description: siteConfig.descriptions.patientRecommendations, path: '/medical-guide/patient-recommendations', breadcrumb: [{ name: 'الرئيسية', path: '/' }, { name: 'الدليل الطبي', path: '/medical-guide' }, { name: 'توصيات المرضى', path: '/medical-guide/patient-recommendations' }] })} />
      <PatientRecommendationsClient />
    </>
  )
}
