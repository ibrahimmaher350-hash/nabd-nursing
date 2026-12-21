'use client'
/**
 * components/ui/NotificationPrompt.tsx — زر تفعيل الإشعارات
 * زر ظاهر فقط، ولا يظهر أي طلب إذن من المتصفح إلا بعد ضغط المستخدم عليه.
 */

import { useState, useEffect } from 'react'
import { BellIcon, XMarkIcon, CheckCircleIcon } from '@heroicons/react/24/solid'
import { requestNotificationPermission, getNotificationStatus } from '@/lib/firebase/fcm'
import { analytics } from '@/lib/analytics'

export default function NotificationPrompt() {
  const [visible, setVisible] = useState(false)
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)
  const [denied, setDenied] = useState(false)

  useEffect(() => {
    const status = getNotificationStatus()
    const dismissed = localStorage.getItem('nabd_notif_dismissed')
    const enabled = localStorage.getItem('nabd_notif_enabled')

    if (status === 'granted') {
      // الإذن ممنوح بالفعل: سجّل التوكن بدون أي مطالبة
      setDone(true)
      requestNotificationPermission()
        .then((token) => {
          if (token) localStorage.setItem('nabd_notif_enabled', 'true')
        })
        .catch(() => {})
      return
    }

    if (enabled === 'true') setDone(true)
    if (status === 'denied') setDenied(true)
    // الزر يظهر دائمًا ما دام الإذن غير ممنوح — بدون الاعتماد على الإغلاق السابق
    if (status === 'default' || status === 'denied') setVisible(true)
  }, [])

  const handleAllow = async () => {
    setLoading(true)
    try {
      const token = await requestNotificationPermission()
      if (token) {
        localStorage.setItem('nabd_notif_enabled', 'true')
        analytics.notificationGranted()
        setDone(true)
        setVisible(false)
      }
    } finally {
      setLoading(false)
    }
  }

  const handleDismiss = () => {
    localStorage.setItem('nabd_notif_dismissed', 'true')
    setVisible(false)
  }

  if (done) {
    return (
      <div className="fixed bottom-24 sm:bottom-6 start-4 sm:start-6 z-40 max-w-[15rem] bg-white/95 backdrop-blur border border-medical-border rounded-2xl shadow-card px-3 py-2 flex items-center gap-2 no-print">
        <CheckCircleIcon className="w-4 h-4 text-emerald-600 shrink-0" />
        <span className="text-[11px] font-bold text-navy-700">الإشعارات مفعّلة</span>
      </div>
    )
  }

  if (!visible) return null

  return (
    <div className="fixed bottom-24 sm:bottom-6 start-4 sm:start-6 z-40 no-print">
      {denied && (
        <p className="mb-1.5 max-w-[16rem] rounded-xl bg-white/95 border border-amber-200 px-3 py-2 text-[11px] leading-relaxed text-amber-900 shadow">
          الإشعارات مرفوضة في المتصفح — اسمح بيها من إعدادات الموقع في المتصفح ثم اضغط الزر.
        </p>
      )}
      <div className="flex items-center gap-1.5">
        <button
          onClick={handleAllow}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-full bg-navy-900 text-white text-xs font-bold px-4 py-2.5 shadow-card-lg hover:bg-navy-800 active:scale-95 transition-all"
          aria-label="تفعيل الإشعارات"
        >
          <BellIcon className="w-4 h-4 text-gold-400" />
          {loading ? 'جارٍ التفعيل...' : 'فعّل الإشعارات'}
        </button>
        <button
          onClick={handleDismiss}
          className="rounded-full bg-white/95 border border-medical-border text-medical-muted p-2 hover:text-navy-700"
          aria-label="إغلاق زر الإشعارات"
        >
          <XMarkIcon className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  )
}
