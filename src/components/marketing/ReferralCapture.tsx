'use client'
/**
 * components/marketing/ReferralCapture.tsx — نبض للتمريض المنزلي
 * يقرأ ?ref= من أي لينك يدخل الموقع ويحفظه في المتصفح، عشان يوصل في رسالة الحجز.
 */

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { readReferralFromUrl, storeReferral } from '@/lib/referral'

export default function ReferralCapture() {
  const pathname = usePathname()

  useEffect(() => {
    if (typeof window === 'undefined') return

    const capture = () => {
      const ref = readReferralFromUrl(window.location.search)
      if (ref) storeReferral(ref)
    }

    capture()
    window.addEventListener('popstate', capture)
    return () => window.removeEventListener('popstate', capture)
  }, [pathname])

  return null
}
