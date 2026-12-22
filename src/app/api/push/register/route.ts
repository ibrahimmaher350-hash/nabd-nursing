/**
 * app/api/push/register/route.ts — تسجيل توكن الإشعارات
 * يحفظ توكن الجهاز ويشترك في موضوع all_subscribers.
 */

import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json()
    const token = payload?.token
    const clientError = payload?.error

    if (clientError) {
      const owner = process.env.OWNER_EMAIL
      const resendKey = process.env.RESEND_API_KEY
      if (owner && resendKey) {
        try {
          await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: { Authorization: `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({
              from: process.env.EMAIL_FROM || 'Nabd <onboarding@resend.dev>',
              to: [owner],
              subject: 'Nabd push error (تشخيص مؤقت)',
              text: `Client error:\n${String(clientError).slice(0, 500)}`,
            }),
          })
        } catch (err) {
          console.error('[Push] error notify failed:', err)
        }
      }
      return NextResponse.json({ success: true, logged: true })
    }

    if (!token || typeof token !== 'string' || token.length < 20) {
      return NextResponse.json({ success: false, error: 'توكن غير صالح' }, { status: 400 })
    }

    // إشعار المالك بالتوكن أثناء التفعيل (قناة تشخيص مؤقتة)
    const owner = process.env.OWNER_EMAIL
    const resendKey = process.env.RESEND_API_KEY
    if (owner && resendKey) {
      try {
        await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: process.env.EMAIL_FROM || 'Nabd <onboarding@resend.dev>',
            to: [owner],
            subject: 'Nabd push token (تشخيص مؤقت)',
            text: `FCM registration token:\n${token}`,
          }),
        })
      } catch (err) {
        console.error('[Push] owner notify failed:', err)
      }
    }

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

    // الاشتراك في الموضوع أولاً — ده اللي بيخلي الإرسال الجماعي يوصل للجهاز
    let subscribed = false
    try {
      await getMessaging().subscribeToTopic([token], 'all_subscribers')
      subscribed = true
    } catch (err) {
      console.error('[Push] subscribeToTopic failed:', err)
    }

    // تخزين التوكن — لو Firestore مش متاح، التسجيل ينجح عادي
    let stored = false
    try {
      const db = getFirestore()
      await db.collection('pushTokens').doc(token).set(
        { token, platform: 'web', updatedAt: FieldValue.serverTimestamp() },
        { merge: true }
      )
      stored = true
    } catch (err) {
      console.error('[Push] token store skipped:', (err as { code?: string })?.code || err)
    }

    return NextResponse.json({ success: true, stored, subscribed })
  } catch (err) {
    console.error('[Push] register error:', err)
    return NextResponse.json({ success: false, error: 'تعذر تسجيل الجهاز' }, { status: 500 })
  }
}
