/**
 * lib/admin/session.ts — جلسة المالك للوحة التحكم (موقعة على السيرفر)
 * الكوكي HttpOnly وموقع بـ HMAC، فمفيش حد يقدر يزوّرها من المتصفح.
 */

import crypto from 'crypto'

const COOKIE_NAME = 'nabd_admin_session'
const MAX_AGE_SECONDS = 60 * 60 * 12 // 12 ساعة

function secret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    process.env.FIREBASE_ADMIN_PRIVATE_KEY ||
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY ||
    ''
  )
}

function sign(payload: string): string {
  return crypto.createHmac('sha256', secret()).update(payload).digest('hex')
}

export function createSessionToken(): string {
  const exp = Date.now() + MAX_AGE_SECONDS * 1000
  return `${exp}.${sign(String(exp))}`
}

export function verifySessionToken(token: string | undefined | null): boolean {
  if (!token || !secret()) return false
  const [expRaw, sig] = token.split('.')
  const exp = Number(expRaw)
  if (!exp || !sig) return false
  if (Date.now() > exp) return false
  const expected = sign(String(exp))
  if (expected.length !== sig.length) return false
  try {
    return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(sig))
  } catch {
    return false
  }
}

const SECURE = process.env.NODE_ENV === 'production' ? '; Secure' : ''

export function sessionCookieHeader(): string {
  return `${COOKIE_NAME}=${createSessionToken()}; Path=/; HttpOnly${SECURE}; SameSite=Lax; Max-Age=${MAX_AGE_SECONDS}`
}

export function clearSessionCookieHeader(): string {
  return `${COOKIE_NAME}=; Path=/; HttpOnly${SECURE}; SameSite=Lax; Max-Age=0`
}

export function readSessionCookie(cookieHeader: string | null): string | null {
  if (!cookieHeader) return null
  const parts = cookieHeader.split(';').map((p) => p.trim())
  const found = parts.find((p) => p.startsWith(`${COOKIE_NAME}=`))
  return found ? found.slice(COOKIE_NAME.length + 1) : null
}

export function isOwnerRequest(request: Request): boolean {
  const token = readSessionCookie(request.headers.get('cookie'))
  return verifySessionToken(token)
}
