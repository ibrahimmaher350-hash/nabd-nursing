'use client'
/**
 * components/ui/NotificationPrompt.tsx — زر تفعيل الإشعارات (داخل الهيدر)
 * زر أيقونة صغير جوه صف الهيدر، وسطر توضيح تحت الصف عند الرفض.
 * مافيش أي عنصر عائم: كل حاجة جوه تدفق الصفحة فمش بتغطي أي محتوى.
 * ولا يُطلب إذن المتصفح إلا بعد ضغط المستخدم على الزر.
 */

import { useState, useEffect, useSyncExternalStore } from 'react'
import { BellIcon, CheckCircleIcon } from '@heroicons/react/24/solid'
import { disableNotifications, requestNotificationPermission, getNotificationStatus } from '@/lib/firebase/fcm'
import { analytics } from '@/lib/analytics'
import {
  getNotificationUiState,
  setNotificationUiState,
  subscribeNotificationUiState,
} from './notificationState'

// تسجيل التوكن بيحصل مرة واحدة بس لكل تحميل صفحة
let registrationStarted = false

export default function NotificationButton() {
  const [ready, setReady] = useState(false)
  const state = useSyncExternalStore(
    subscribeNotificationUiState,
    getNotificationUiState,
    getNotificationUiState
  )

  useEffect(() => {
    const status = getNotificationStatus()
    if (status === 'unsupported') {
      setNotificationUiState({ visible: false })
      setReady(true)
      return
    }

    const enabled = localStorage.getItem('nabd_notif_enabled')

    if (status === 'granted' && enabled === 'true') {
      setNotificationUiState({ visible: true, done: true, denied: false })
      setReady(true)
      return
    }

    setNotificationUiState({
      visible: true,
      done: enabled === 'true',
      denied: status === 'denied',
    })
    setReady(true)
  }, [])

  const handleAllow = async () => {
    if (state.loading) return
    if (state.done) {
      setNotificationUiState({ loading: true })
      const disabled = await disableNotifications()
      if (disabled) {
        localStorage.removeItem('nabd_notif_enabled')
        setNotificationUiState({ done: false, denied: false, visible: true })
      }
      setNotificationUiState({ loading: false })
      return
    }
    setNotificationUiState({ loading: true })
    try {
      const token = await requestNotificationPermission()
      if (token) {
        localStorage.setItem('nabd_notif_enabled', 'true')
        analytics.notificationGranted()
        setNotificationUiState({ done: true, denied: false, visible: true })
      } else {
        // المتصفح رافض: أظهر سطر التوضيح تحت الهيدر
        setNotificationUiState({ denied: getNotificationStatus() === 'denied' })
      }
    } catch {
      setNotificationUiState({ denied: getNotificationStatus() === 'denied' })
    } finally {
      setNotificationUiState({ loading: false })
    }
  }

  if (!ready || !state.visible) return null

  const { done, denied, loading } = state

  const look = done
    ? 'bg-emerald-50 text-emerald-600 border-emerald-200'
    : denied
      ? 'bg-amber-50 text-amber-600 border-amber-200'
      : 'bg-gold-50 text-gold-600 border-gold-200'

  const label = done
    ? 'إشعارات العروض والجديد مفعّلة — اضغط للإيقاف'
    : denied
      ? 'الإشعارات مرفوضة — اسمح بها من إعدادات المتصفح'
      : 'تفعيل إشعارات عروض نبض والجديد اختياريًا'

  return (
    <button
      type="button"
      onClick={handleAllow}
      disabled={loading}
      aria-label={label}
      title={label}
      className={`relative flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl border shadow-xs transition-all active:scale-95 no-print ${look} ${
        loading ? 'opacity-60' : ''
      } ${done ? 'cursor-pointer' : ''}`}
    >
      {done ? (
        <CheckCircleIcon className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
      ) : (
        <BellIcon className={`w-4.5 h-4.5 sm:w-5 sm:h-5 ${loading ? 'animate-pulse' : ''}`} />
      )}
      {denied && !done && (
        <span className="absolute -top-0.5 -right-0.5 block w-2 h-2 rounded-full bg-amber-500 ring-2 ring-white" />
      )}
    </button>
  )
}

/** سطر توضيح يظهر تحت صف الهيدر لما المتصفح يرفض الإشعارات (جوه التدفق، مش عائم) */
export function NotificationNote() {
  const state = useSyncExternalStore(
    subscribeNotificationUiState,
    getNotificationUiState,
    getNotificationUiState
  )

  if (!state.denied || state.done) return null

  return (
    <p className="mt-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] font-medium leading-relaxed text-amber-900 no-print">
      الإشعارات مرفوضة في المتصفح. اضغط أيقونة القفل أو الإعدادات جانب عنوان الموقع واسمح بالإشعارات،
      بعدها اضغط زر الجرس فوق.
    </p>
  )
}
