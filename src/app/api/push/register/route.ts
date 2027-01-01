/**
 * Optional offers/news push subscription.
 * Subscribes/unsubscribes the device token to one public topic only.
 * The token is not stored in a database and is never linked to a patient or appointment.
 */
import { NextRequest, NextResponse } from 'next/server'

const TOPIC = 'nabd_offers_news'

async function messagingClient() {
  const projectId = process.env.FIREBASE_ADMIN_PROJECT_ID
  const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL
  const privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, '\n')
  if (!projectId || !clientEmail || !privateKey) return null
  const { initializeApp, getApps, cert } = await import('firebase-admin/app')
  const { getMessaging } = await import('firebase-admin/messaging')
  if (!getApps().length) initializeApp({ credential: cert({ projectId, clientEmail, privateKey }) })
  return getMessaging()
}

async function handle(request: NextRequest, subscribe: boolean) {
  try {
    const { token } = await request.json()
    if (typeof token !== 'string' || token.length < 20 || token.length > 4096) {
      return NextResponse.json({ success: false, error: 'توكن غير صالح' }, { status: 400 })
    }
    const messaging = await messagingClient()
    if (!messaging) return NextResponse.json({ success: false, error: 'الإشعارات غير مهيأة على الخادم' }, { status: 503 })
    if (subscribe) await messaging.subscribeToTopic([token], TOPIC)
    else await messaging.unsubscribeFromTopic([token], TOPIC)
    return NextResponse.json({ success: true, subscribed: subscribe })
  } catch {
    return NextResponse.json({ success: false, error: 'تعذر تحديث اشتراك الإشعارات' }, { status: 500 })
  }
}

export const POST = (request: NextRequest) => handle(request, true)
export const DELETE = (request: NextRequest) => handle(request, false)
