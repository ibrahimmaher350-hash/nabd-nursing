/**
 * lib/referral.ts — نبض للتمريض المنزلي
 * تتبّع الترشيح: كود الإحالة (?ref=)، حفظه في المتصفح، وإضافة سطر الترشيح في رسالة واتساب.
 *
 * شكل الكود:  الاسم-الرقم   مثال: أحمد_علي-01001097896
 * ولو الكود قديم أو مش مفهوم، بنعرضه زي ما هو.
 */

export const REFERRAL_STORAGE_KEY = 'nabd_referral'
export const REFERRAL_EVENT = 'nabd_referral_updated'
export const REFERRAL_MAX_LENGTH = 80
export const REFERRER_NAME_MAX = 30

/** يشيل الرموز الخطرة ويقصّر ويوحّد المسافات. */
export function sanitizeReferral(value: string | null | undefined): string {
  if (!value) return ''
  let raw = value
  try {
    raw = decodeURIComponent(value)
  } catch {
    raw = value
  }
  return raw
    .replace(/[\u0000-\u001F\u007F<>"'`\\|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, REFERRAL_MAX_LENGTH)
    .trim()
}

/** أرقام فقط من رقم الموبايل. */
export function normalizePhone(value: string): string {
  return (value || '').replace(/[^\d]/g, '').replace(/^0020/, '').replace(/^20(?=1\d{9}$)/, '0').slice(0, 11)
}

/** يبني كود الإحالة من الاسم والرقم. */
export function buildReferralCode(name: string, phone: string): string {
  const cleanName = sanitizeReferral(name).replace(/\s+/g, '_').slice(0, REFERRER_NAME_MAX)
  const cleanPhone = normalizePhone(phone)
  if (!cleanName && !cleanPhone) return ''
  if (!cleanPhone) return cleanName
  if (!cleanName) return cleanPhone
  return `${cleanName}-${cleanPhone}`
}

/** يفك كود الإحالة لاسم ورقم. */
export function parseReferralCode(ref: string): { name: string; phone: string; raw: string } {
  const raw = sanitizeReferral(ref)
  if (!raw) return { name: '', phone: '', raw: '' }
  const match = raw.match(/^(.*?)-?(\d{9,11})$/)
  if (match && match[1]) {
    const name = match[1].replace(/_/g, ' ').trim()
    const phone = match[2]
    if (name) return { name, phone, raw }
  }
  return { name: raw.replace(/_/g, ' ').trim(), phone: '', raw }
}

/** نص الترشيح اللي بيتعرض في الرسالة. */
export function referralLabel(ref: string): string {
  const { name, phone, raw } = parseReferralCode(ref)
  if (!raw) return ''
  if (name && phone) return `${name} - ${phone}`
  return name || phone || raw
}

/** يقرأ ?ref= من نص الـquery string. */
export function readReferralFromUrl(search: string): string {
  try {
    const params = new URLSearchParams(search)
    return sanitizeReferral(params.get('ref'))
  } catch {
    return ''
  }
}

/** الترشيح المحفوظ في المتصفح. */
export function getStoredReferral(): string {
  if (typeof window === 'undefined') return ''
  try {
    return sanitizeReferral(window.localStorage.getItem(REFERRAL_STORAGE_KEY))
  } catch {
    return ''
  }
}

/** يحفظ الترشيح ويبلّغ باقي الصفحة. */
export function storeReferral(ref: string): void {
  if (typeof window === 'undefined') return
  const clean = sanitizeReferral(ref)
  if (!clean) return
  try {
    if (window.localStorage.getItem(REFERRAL_STORAGE_KEY) === clean) return
    window.localStorage.setItem(REFERRAL_STORAGE_KEY, clean)
    window.dispatchEvent(new Event(REFERRAL_EVENT))
  } catch {
    /* التخزين مش متاح */
  }
}

/** هل الموقع مفتوح كتطبيق مثبت؟ */
export function isStandaloneApp(): boolean {
  if (typeof window === 'undefined') return false
  try {
    const standalone = window.matchMedia?.('(display-mode: standalone)')?.matches
    const iosStandalone = (window.navigator as unknown as { standalone?: boolean })?.standalone === true
    return Boolean(standalone || iosStandalone)
  } catch {
    return false
  }
}

/** الأسطر اللي بتتضاف تلقائيًا في رسالة واتساب. */
export function referralLine(ref: string): string {
  const label = referralLabel(ref)
  return label ? `\nجاي من ترشيح: ${label}` : ''
}

export function appLine(): string {
  return isStandaloneApp() ? '\nحجز من التطبيق' : ''
}

/** يضيف سطر الترشيح وسطر التطبيق لرسالة واتساب (مرة واحدة لكل سطر). */
export function withReferral(message: string, ref: string): string {
  let out = message
  const refLine = referralLine(ref)
  if (refLine && !out.includes('جاي من ترشيح:')) out += refLine
  const app = appLine()
  if (app && !out.includes('حجز من التطبيق')) out += app
  return out
}
