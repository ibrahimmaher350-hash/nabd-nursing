/**
 * app/api/push/register/route.ts — تسجيل توكن الإشعارات
 * يحفظ توكن الجهاز ويشترك في موضوع all_subscribers.
 */

import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { token } = await request.json()
    if (!token || typeof token !== 'string' || token.length < 20) {
      return NextResponse.json({ success: false, error: 'توكن غير صالح' }, { status: 400 })
    }

    // سجل مؤقت للتشخيص أثناء التفعيل (يُقرأ من سجلات Vercel)
    console.log('[Push] token:', token)

    const projectId = process.env.FIREBASE_ADMIN_PROJECT_ID
    if (!projectId) {
      // لم تُضبط مفاتيح الخادم بعد — نكتفي بالنجاح الصامت حتى لا يتعطل العميل
      return NextResponse.json({ success: true, stored: false })
    }

    const { initializeApp, getApps, cert } = await import('firebase-admin/app')
    const { getMessaging } = await import('firebase-admin/messaging')
    const { getFirestore, FieldValue } = await import('firebase-admin/firestore')

    if (!getApps().length) {
      initializeApp({
        credential: cert({
          projectId,
          clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL,
          privateKey: process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, '\n'),
        }),
      })
    }

    const db = getFirestore()
    await db.collection('pushTokens').doc(token).set(
      { token, platform: 'web', updatedAt: FieldValue.serverTimestamp() },
      { merge: true }
    )

    try {
      await getMessaging().subscribeToTopic([token], 'all_subscribers')
    } catch (err) {
      console.error('[Push] subscribeToTopic failed:', err)
    }

    return NextResponse.json({ success: true, stored: true })
  } catch (err) {
    console.error('[Push] register error:', err)
    return NextResponse.json({ success: false, error: 'تعذر تسجيل الجهاز' }, { status: 500 })
  }
}
