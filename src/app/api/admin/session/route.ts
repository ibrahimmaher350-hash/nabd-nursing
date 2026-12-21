/**
 * app/api/admin/session/route.ts — فتح/قفل جلسة المالك للوحة التحكم
 * PIN المالك بيتقارن على السيرفر بمتغير ADMIN_PIN، وبعدها بيتعمل كوكي موقع.
 */

import { NextRequest, NextResponse } from 'next/server'
import { sessionCookieHeader, clearSessionCookieHeader, isOwnerRequest } from '@/lib/admin/session'

export async function GET(request: NextRequest) {
  return NextResponse.json({ authenticated: isOwnerRequest(request) })
}

export async function POST(request: NextRequest) {
  const expected = process.env.ADMIN_PIN
  if (!expected || !(process.env.ADMIN_SESSION_SECRET || process.env.FIREBASE_ADMIN_PRIVATE_KEY || process.env.NEXT_PUBLIC_FIREBASE_API_KEY)) {
    return NextResponse.json(
      { success: false, error: 'جلسة المالك غير مهيأة على السيرفر' },
      { status: 500 }
    )
  }

  let pin = ''
  try {
    const body = await request.json()
    pin = String(body?.pin ?? '').trim()
  } catch {
    return NextResponse.json({ success: false, error: 'بيانات غير صالحة' }, { status: 400 })
  }

  if (!pin || pin !== expected.trim()) {
    return NextResponse.json({ success: false, error: 'الرمز غير صحيح' }, { status: 401 })
  }

  const res = NextResponse.json({ success: true })
  res.headers.set('Set-Cookie', sessionCookieHeader())
  return res
}

export async function DELETE() {
  const res = NextResponse.json({ success: true })
  res.headers.set('Set-Cookie', clearSessionCookieHeader())
  return res
}
