/**
 * Sends an optional offers/news notification to subscribed devices only.
 * No booking, appointment, patient, single-device, or service-group targeting.
 */
import { createHash, timingSafeEqual } from 'crypto'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const schema = z.object({
  title: z.string().trim().min(1).max(120),
  body: z.string().trim().min(1).max(500),
  url: z.string().trim().max(500).optional(),
})

function authorized(request: NextRequest) {
  const secret = process.env.NOTIFICATIONS_ADMIN_SECRET
  const supplied = request.headers.get('authorization')?.replace(/^Bearer\s+/i, '')
  if (!secret || !supplied) return false
  const a = createHash('sha256').update(secret).digest()
  const b = createHash('sha256').update(supplied).digest()
  return timingSafeEqual(a, b)
}

export async function POST(request: NextRequest) {
  if (!authorized(request)) return NextResponse.json({ success: false, error: 'غير مصرح' }, { status: 401 })
  const parsed = schema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) return NextResponse.json({ success: false, error: 'بيانات غير صالحة' }, { status: 400 })

  const projectId = process.env.FIREBASE_ADMIN_PROJECT_ID
  const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL
  const privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, '\n')
  if (!projectId || !clientEmail || !privateKey) {
    return NextResponse.json({ success: false, error: 'الإشعارات غير مهيأة على الخادم' }, { status: 503 })
  }

  try {
    const { initializeApp, getApps, cert } = await import('firebase-admin/app')
    const { getMessaging } = await import('firebase-admin/messaging')
    if (!getApps().length) initializeApp({ credential: cert({ projectId, clientEmail, privateKey }) })
    await getMessaging().send({
      topic: 'nabd_offers_news',
      notification: { title: parsed.data.title, body: parsed.data.body },
      data: { type: 'offer_or_news', url: parsed.data.url || '/' },
      webpush: { fcmOptions: { link: parsed.data.url || '/' } },
    })
    return NextResponse.json({ success: true, message: 'تم إرسال إشعار العروض والجديد' })
  } catch {
    return NextResponse.json({ success: false, error: 'تعذر إرسال الإشعار' }, { status: 500 })
  }
}
