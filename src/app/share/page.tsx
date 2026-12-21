/**
 * app/share/page.tsx — نبض للتمريض المنزلي
 * صفحة توليد لينك الترشيح (?ref=) لصاحب الترشيح.
 */

import type { Metadata } from 'next'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import ShareClient from './ShareClient'

export const metadata: Metadata = {
  title: 'رشّح صاحبك وخد خصم 15%',
  description:
    'اكتب اسمك ورقمك وهنطلعلك لينك ترشيح خاص بيك لنبض للتمريض المنزلي بدمياط، وخد خصم 15% على حجزك الجاي.',
  alternates: { canonical: 'https://nabd-nursing.vercel.app/share' },
  robots: { index: false, follow: true },
}

export default function SharePage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <ShareClient />
      </main>
      <Footer />
    </>
  )
}
