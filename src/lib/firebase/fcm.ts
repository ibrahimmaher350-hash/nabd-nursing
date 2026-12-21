/**
 * lib/firebase/fcm.ts — نبض للتمريض المنزلي
 * Firebase Cloud Messaging helpers — push notifications.
 */

import { getToken, onMessage } from 'firebase/messaging'
import { getMessagingInstance, VAPID_KEY } from './config'

/**
 * Request notification permission and get FCM token.
 * Returns null if user denies or browser doesn't support.
 */
export async function requestNotificationPermission(): Promise<string | null> {
  if (typeof window === 'undefined') return null

  try {
    const permission = await Notification.requestPermission()
    if (permission !== 'granted') {
      try {
        await fetch('/api/push/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ error: `permission:${permission}` }),
        })
      } catch {
        /* ignore */
      }
      return null
    }

    const messaging = await getMessagingInstance()
    if (!messaging) return null

    // استخدم service worker الإشعارات المخصص بدل الافتراضي
    let registration: ServiceWorkerRegistration | undefined
    try {
      registration = await navigator.serviceWorker.register('/firebase-messaging-sw.js')
      await navigator.serviceWorker.ready
    } catch (err) {
      console.error('[FCM] SW register failed:', err)
    }

    const token = await getToken(
      messaging,
      registration ? { vapidKey: VAPID_KEY, serviceWorkerRegistration: registration } : { vapidKey: VAPID_KEY }
    )

    if (token) {
      // سجّل التوكن على الخادم واشترك في موضوع الإشعارات
      try {
        await fetch('/api/push/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token }),
        })
      } catch (err) {
        console.error('[FCM] register token failed:', err)
      }
    }

    return token || null
  } catch (err) {
    console.error('[FCM] Error getting token:', err)
    try {
      await fetch('/api/push/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ error: String((err as Error)?.message || err) }),
      })
    } catch {
      /* ignore */
    }
    return null
  }
}

/**
 * Listen for foreground messages.
 */
export async function onForegroundMessage(
  callback: (payload: {
    notification?: { title?: string; body?: string }
    data?: Record<string, string>
  }) => void
): Promise<() => void> {
  const messaging = await getMessagingInstance()
  if (!messaging) return () => {}

  const unsubscribe = onMessage(messaging, callback)
  return unsubscribe
}

/**
 * Check if notifications are supported and permission granted.
 */
export function getNotificationStatus(): 'granted' | 'denied' | 'default' | 'unsupported' {
  if (typeof window === 'undefined') return 'unsupported'
  if (!('Notification' in window)) return 'unsupported'
  return Notification.permission as 'granted' | 'denied' | 'default'
}
