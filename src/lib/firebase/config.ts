/**
 * Firebase client for optional offer/news push notifications only.
 * No Auth, Firestore, patient records, appointments, or booking data.
 */
import { initializeApp, getApps, type FirebaseApp } from 'firebase/app'
import { getMessaging, isSupported, type Messaging } from 'firebase/messaging'

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
}

let app: FirebaseApp | undefined
let messaging: Messaging | null = null

function getFirebaseApp(): FirebaseApp | undefined {
  if (!firebaseConfig.apiKey || !firebaseConfig.projectId || !firebaseConfig.appId) return undefined
  if (!app) app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig)
  return app
}

export async function getMessagingInstance(): Promise<Messaging | null> {
  if (typeof window === 'undefined') return null
  try {
    const firebaseApp = getFirebaseApp()
    if (!firebaseApp || !(await isSupported())) return null
    messaging ??= getMessaging(firebaseApp)
    return messaging
  } catch {
    return null
  }
}

export const VAPID_KEY = process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY ?? ''
