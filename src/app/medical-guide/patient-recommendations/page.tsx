import type { Metadata } from 'next'
import PatientRecommendationsClient from '@/components/medical-guide/PatientRecommendationsClient'

export const metadata: Metadata = {
  title: 'توصيات المرضى — الدليل الطبي | نبض للتمريض المنزلي بدمياط',
  description:
    'دليل توصيات المرضى من نبض للتمريض المنزلي بدمياط: 31 قسمًا تغطي الرعاية المركزة والحساسية والسكر والضغط والقلب والكلى والسرطان والرعاية التلطيفية والجروح والقسطرة والتغذية بالأنبوب والوقاية من السقوط وغيرها.',
  keywords: [
    'توصيات المرضى',
    'دليل طبي للمرضى',
    'رعاية مريض في البيت',
    'توصيات تمريضية',
    'تمريض منزلي دمياط',
    'العناية بمرضى السرطان في المنزل',
    'الوقاية من قرح الفراش',
  ],
  alternates: { canonical: 'https://nabd-nursing.vercel.app/medical-guide/patient-recommendations' },
  openGraph: {
    title: 'توصيات المرضى | نبض للتمريض المنزلي — دمياط',
    description:
      'إرشادات مبسطة للمرضى وأسرهم في 31 قسمًا: الرعاية المركزة، الحساسية، السكر، الضغط، القلب، الكلى، السرطان، الرعاية التلطيفية، الجروح، القسطرة، التغذية بالأنبوب، السقوط وغيرها.',
    url: 'https://nabd-nursing.vercel.app/medical-guide/patient-recommendations',
    type: 'article',
  },
}


export default function PatientRecommendationsPage() {
  return <PatientRecommendationsClient />
}
