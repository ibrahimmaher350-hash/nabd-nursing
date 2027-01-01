/**
 * Optional push notifications for Nabḍ offers and news only.
 * Explicit browser consent is required; no patient or appointment data is used.
 */
import { deleteToken, getToken, onMessage } from 'firebase/messaging'
import { getMessagingInstance, VAPID_KEY } from './config'

async function getRegistration() {
  if (!('serviceWorker' in navigator)) return undefined
  // Scope خاص بـ FCM (الافتراضي لدى Firebase): التسجيل على '/' كان يطرد
  // الـ service worker الرئيسي (/sw.js) المسؤول عن PWA والـ offline، والعكس.
  return navigator.serviceWorker.register('/firebase-messaging-sw.js', {
    scope: '/firebase-cloud-messaging-push-scope',
  })
}

async function getCurrentToken(): Promise<string | null> {
  const messaging = await getMessagingInstance()
  if (!messaging || !VAPID_KEY) return null
  const registration = await getRegistration()
  return getToken(messaging, registration ? { vapidKey: VAPID_KEY, serviceWorkerRegistration: registration } : { vapidKey: VAPID_KEY })
}

export async function requestNotificationPermission(): Promise<string | null> {
  if (typeof window === 'undefined' || !('Notification' in window)) return null
  try {
    if (await Notification.requestPermission() !== 'granted') return null
    const token = await getCurrentToken()
    if (!token) return null
    const response = await fetch('/api/push/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token }),
    })
    return response.ok ? token : null
  } catch {
    return null
  }
}

export async function disableNotifications(): Promise<boolean> {
  if (typeof window === 'undefined') return false
  try {
    const token = Notification.permission === 'granted' ? await getCurrentToken() : null
    if (token) {
      await fetch('/api/push/register', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token }),
      })
    }
    const messaging = await getMessagingInstance()
    if (messaging) await deleteToken(messaging)
    return true
  } catch {
    return false
  }
}

export async function onForegroundMessage(callback: (payload: {
  notification?: { title?: string; body?: string }
  data?: Record<string, string>
}) => void): Promise<() => void> {
  const messaging = await getMessagingInstance()
  return messaging ? onMessage(messaging, callback) : () => {}
}

export function getNotificationStatus(): 'granted' | 'denied' | 'default' | 'unsupported' {
  if (typeof window === 'undefined' || !('Notification' in window)) return 'unsupported'
  return Notification.permission
}
