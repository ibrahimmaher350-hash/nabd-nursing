'use client'
/**
 * components/pwa/PwaInstall.tsx
 * تثبيت تطبيق نبض (PWA):
 *  - يسجّل الـ service worker ويحدّثه مع كل نشر.
 *  - زر «ثبّت التطبيق» واضح في الهيدر (PwaInstallButton) + بانر سفلي هادئ.
 *  - Android/Chrome/Edge: يستخدم beforeinstallprompt عند توفره.
 *  - iPhone/Android بدون زر متصفح: تعليمات خطوة بخطوة داخل نافذة.
 *  - إغلاق البانر أو رفض التثبيت = صمت 14 يومًا (localStorage).
 *  - يختفي كل شيء عند التثبيت أو التشغيل standalone.
 * لا بيانات مرضى ولا حسابات: التثبيت مجرد اختصار، والحجز يظل عبر واتساب.
 */

import { useEffect, useSyncExternalStore } from 'react'
import { ArrowDownTrayIcon, XMarkIcon } from '@heroicons/react/24/outline'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice?: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

type Platform = 'ios' | 'android' | 'desktop'

interface InstallState {
  ready: boolean
  standalone: boolean
  installed: boolean
  canPrompt: boolean
  busy: boolean
  bannerVisible: boolean
  instructionsOpen: boolean
  platform: Platform
  iosSafari: boolean
  inAppBrowser: boolean
}

const DISMISS_KEY = 'nabd_pwa_dismissed_until'
const INSTALLED_KEY = 'nabd_pwa_installed'
const DISMISS_DAYS = 14
const BANNER_DELAY_MS = 5000

const initialState: InstallState = {
  ready: false,
  standalone: false,
  installed: false,
  canPrompt: false,
  busy: false,
  bannerVisible: false,
  instructionsOpen: false,
  platform: 'desktop',
  iosSafari: false,
  inAppBrowser: false,
}

let state: InstallState = initialState
const listeners = new Set<() => void>()
let deferredPrompt: BeforeInstallPromptEvent | null = null
let initialized = false
let bannerTimer: number | undefined

function setState(patch: Partial<InstallState>) {
  state = { ...state, ...patch }
  listeners.forEach((fn) => fn())
}

function subscribe(fn: () => void) {
  listeners.add(fn)
  return () => {
    listeners.delete(fn)
  }
}

function getSnapshot() {
  return state
}

function getServerSnapshot() {
  return initialState
}

function useInstallState() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}

function storageGet(key: string): string | null {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

function storageSet(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    /* private mode etc. — banner logic still works for this session */
  }
}

function storageRemove(key: string) {
  try {
    window.localStorage.removeItem(key)
  } catch {
    /* ignore */
  }
}

function isStandalone(): boolean {
  const nav = window.navigator as Navigator & { standalone?: boolean }
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: minimal-ui)').matches ||
    window.matchMedia('(display-mode: fullscreen)').matches ||
    nav.standalone === true
  )
}

function detectPlatform(): Pick<InstallState, 'platform' | 'iosSafari' | 'inAppBrowser'> {
  const ua = window.navigator.userAgent
  const isIos =
    /iphone|ipad|ipod/i.test(ua) ||
    (/macintosh/i.test(ua) && window.navigator.maxTouchPoints > 1)
  const inAppBrowser = /FBAN|FBAV|Instagram|Line\/|Twitter|Snapchat/i.test(ua)
  if (isIos) {
    const iosSafari = /safari/i.test(ua) && !/crios|fxios|edgios|opios/i.test(ua)
    return { platform: 'ios', iosSafari, inAppBrowser }
  }
  if (/android/i.test(ua)) return { platform: 'android', iosSafari: false, inAppBrowser }
  return { platform: 'desktop', iosSafari: false, inAppBrowser }
}

function dismissCooldownActive(): boolean {
  const until = Number(storageGet(DISMISS_KEY) || 0)
  return Number.isFinite(until) && until > Date.now()
}

function startDismissCooldown() {
  storageSet(DISMISS_KEY, String(Date.now() + DISMISS_DAYS * 24 * 60 * 60 * 1000))
}

/** البانر يظهر مرة بهدوء: لا standalone، لا مثبّت، لا cooldown، وبعد مهلة قصيرة. */
function scheduleBanner() {
  if (bannerTimer !== undefined) return
  bannerTimer = window.setTimeout(() => {
    bannerTimer = undefined
    if (state.standalone || state.installed || dismissCooldownActive()) return
    // على سطح المكتب بدون install prompt لا نزعج بالبانر؛ زر الهيدر يكفي.
    if (state.platform === 'desktop' && !state.canPrompt) return
    setState({ bannerVisible: true })
  }, BANNER_DELAY_MS)
}

function initInstall() {
  if (initialized || typeof window === 'undefined') return
  initialized = true

  const standalone = isStandalone()
  const installed = standalone || storageGet(INSTALLED_KEY) === '1'
  setState({ ready: true, standalone, installed, ...detectPlatform() })
  if (!standalone && !installed) scheduleBanner()

  // Android/Chrome/Edge: المتصفح جاهز للتثبيت — نمسك الحدث ونعرض زرنا بدل شريط المتصفح.
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault()
    deferredPrompt = event as BeforeInstallPromptEvent
    // المتصفح يقول إن التثبيت متاح ⇒ ليس مثبّتًا حاليًا، مهما قال التخزين المحلي.
    storageRemove(INSTALLED_KEY)
    setState({ canPrompt: true, installed: false })
    if (!state.standalone && !dismissCooldownActive()) scheduleBanner()
  })

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null
    storageSet(INSTALLED_KEY, '1')
    setState({ installed: true, canPrompt: false, bannerVisible: false, instructionsOpen: false })
  })

  // لو فُتح التطبيق المثبّت لاحقًا في نفس التبويب، اختفِ فورًا.
  const standaloneQuery = window.matchMedia('(display-mode: standalone)')
  const onDisplayMode = () => {
    if (isStandalone()) {
      setState({ standalone: true, installed: true, bannerVisible: false, instructionsOpen: false })
    }
  }
  if (typeof standaloneQuery.addEventListener === 'function') {
    standaloneQuery.addEventListener('change', onDisplayMode)
  }
}

/** ضغطة «ثبّت التطبيق»: prompt المتصفح إن وُجد، وإلا تعليمات المنصة. */
async function requestInstall() {
  if (state.standalone || state.installed || state.busy) return

  if (!deferredPrompt) {
    setState({ instructionsOpen: true, bannerVisible: false })
    return
  }

  setState({ busy: true })
  try {
    await deferredPrompt.prompt()
    const choice = await deferredPrompt.userChoice
    if (choice?.outcome === 'accepted') {
      storageSet(INSTALLED_KEY, '1')
      setState({ installed: true, bannerVisible: false })
    } else {
      // رفض صريح من نافذة المتصفح: لا نكرر الإزعاج قريبًا.
      startDismissCooldown()
      setState({ bannerVisible: false })
    }
  } catch {
    /* الـ prompt يُستخدم مرة واحدة فقط */
    setState({ bannerVisible: false })
  } finally {
    deferredPrompt = null
    setState({ busy: false, canPrompt: false })
  }
}

function dismissBanner() {
  startDismissCooldown()
  setState({ bannerVisible: false })
}

/** تسجيل الـ service worker ثم أخذ كل نشر جديد بصمت. */
function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return
  if (window.location.protocol !== 'https:' && window.location.hostname !== 'localhost') return

  let registration: ServiceWorkerRegistration | null = null
  let reloading = false
  let reloadWhenHidden = false
  let lastCheck = 0
  const hadController = Boolean(navigator.serviceWorker.controller)

  // لا نعيد التحميل فوق من يكتب في نموذج؛ ننتظر حتى يترك الصفحة.
  const isEditing = () => {
    const el = document.activeElement
    if (!el) return false
    const tag = el.tagName
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT'
  }

  const reload = () => {
    if (reloading) return
    reloading = true
    window.location.reload()
  }

  const onControllerChange = () => {
    if (!hadController || reloading) return
    if (isEditing()) {
      reloadWhenHidden = true
      return
    }
    reload()
  }

  // معرّف البناء داخل /sw.js يتغير مع كل نشر، فإعادة فحصه هي ما ينقل
  // النسخة المثبّتة إلى البناء الجديد.
  const checkForUpdate = (force = false) => {
    if (!registration) return
    if (document.visibilityState !== 'visible') return
    const now = Date.now()
    if (!force && now - lastCheck < 60 * 1000) return
    lastCheck = now
    registration.update().catch(() => {})
  }

  const onFocus = () => checkForUpdate()

  const onVisibility = () => {
    if (document.visibilityState === 'hidden') {
      if (reloadWhenHidden) reload()
      return
    }
    checkForUpdate()
  }

  const register = () => {
    navigator.serviceWorker
      .register('/sw.js', { scope: '/', updateViaCache: 'none' })
      .then((reg) => {
        registration = reg
        checkForUpdate(true)
      })
      .catch(() => {
        /* التسجيل best-effort؛ الموقع يعمل بدونه */
      })
  }

  navigator.serviceWorker.addEventListener('controllerchange', onControllerChange)
  document.addEventListener('visibilitychange', onVisibility)
  window.addEventListener('focus', onFocus)

  if (document.readyState === 'complete') register()
  else window.addEventListener('load', register, { once: true })

  window.setInterval(() => checkForUpdate(), 30 * 60 * 1000)
}

/**
 * زر «ثبّت التطبيق» للهيدر والقائمة.
 * variant: header-pill (سطح مكتب) | header-icon (جوال) | menu (قائمة الجوال)
 */
export function PwaInstallButton({
  variant,
  onAction,
}: {
  variant: 'header-pill' | 'header-icon' | 'menu'
  onAction?: () => void
}) {
  const install = useInstallState()

  useEffect(() => {
    initInstall()
  }, [])

  if (!install.ready || install.standalone || install.installed) return null

  const handleClick = () => {
    onAction?.()
    void requestInstall()
  }

  if (variant === 'header-icon') {
    return (
      <button
        type="button"
        onClick={handleClick}
        disabled={install.busy}
        aria-label="ثبّت التطبيق"
        title="ثبّت التطبيق"
        className="flex h-9 w-9 items-center justify-center rounded-xl border border-gold-200 bg-gold-50 text-gold-700 shadow-xs transition active:scale-95 disabled:opacity-60 sm:h-10 sm:w-10"
      >
        <ArrowDownTrayIcon className="h-5 w-5" aria-hidden="true" />
      </button>
    )
  }

  if (variant === 'menu') {
    return (
      <button
        type="button"
        onClick={handleClick}
        disabled={install.busy}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-3 text-sm font-black text-white transition active:scale-[0.98] disabled:opacity-60"
      >
        <ArrowDownTrayIcon className="h-5 w-5 text-gold-400" aria-hidden="true" />
        {install.busy ? 'جارٍ التثبيت…' : 'ثبّت التطبيق'}
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={install.busy}
      className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-gold-300 bg-gold-50 px-4 py-2.5 text-xs font-black text-navy-900 transition hover:bg-gold-100 active:scale-[0.98] disabled:opacity-60 xl:inline-flex xl:text-sm"
    >
      <ArrowDownTrayIcon className="h-4 w-4 text-gold-600" aria-hidden="true" />
      {install.busy ? 'جارٍ التثبيت…' : 'ثبّت التطبيق'}
    </button>
  )
}

function instructionSteps(install: InstallState): { title: string; steps: string[]; note?: string } {
  if (install.platform === 'ios') {
    if (!install.iosSafari) {
      return {
        title: 'ثبّت تطبيق نبض على iPhone',
        steps: [
          'افتح هذا الموقع في متصفح Safari.',
          'اضغط زر المشاركة أسفل الشاشة.',
          'اختر «إضافة إلى الشاشة الرئيسية» ثم «إضافة».',
        ],
        note: 'هيظهر «نبض» على شاشتك الرئيسية كأي تطبيق.',
      }
    }
    return {
      title: 'ثبّت تطبيق نبض على iPhone',
      steps: [
        'اضغط زر المشاركة أسفل شاشة Safari.',
        'مرّر لأسفل واختر «إضافة إلى الشاشة الرئيسية».',
        'اضغط «إضافة» أعلى الشاشة.',
      ],
      note: 'هيظهر «نبض» على شاشتك الرئيسية كأي تطبيق.',
    }
  }

  if (install.platform === 'android') {
    return {
      title: 'ثبّت تطبيق نبض على Android',
      steps: [
        install.inAppBrowser
          ? 'افتح هذا الموقع في متصفح Chrome أولًا.'
          : 'اضغط قائمة المتصفح (النقاط الثلاث) أعلى الشاشة.',
        'اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».',
        'أكّد بالضغط على «تثبيت».',
      ],
      note: 'هيظهر «نبض» على شاشتك الرئيسية كأي تطبيق.',
    }
  }

  return {
    title: 'ثبّت تطبيق نبض',
    steps: [
      'اضغط أيقونة التثبيت في شريط عنوان المتصفح، أو افتح قائمة المتصفح.',
      'اختر «تثبيت نبض للتمريض المنزلي».',
      'أكّد بالضغط على «تثبيت».',
    ],
    note: 'يعمل التثبيت في Chrome وEdge. لو لم يظهر الخيار، جرّب فتح الموقع من هاتفك.',
  }
}

function InstructionsDialog() {
  const install = useInstallState()

  useEffect(() => {
    if (!install.instructionsOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setState({ instructionsOpen: false })
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [install.instructionsOpen])

  if (!install.instructionsOpen || install.standalone || install.installed) return null

  const { title, steps, note } = instructionSteps(install)
  const close = () => setState({ instructionsOpen: false })

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-navy-950/60 p-3 backdrop-blur-sm no-print sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={close}
    >
      <div
        className="w-full max-w-md rounded-3xl bg-white p-5 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-4 flex items-start gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/icons/icon-192.png"
            alt=""
            width={48}
            height={48}
            className="h-12 w-12 shrink-0 rounded-2xl border border-slate-100"
          />
          <div className="min-w-0 flex-1">
            <h2 className="text-base font-black text-navy-900">{title}</h2>
            <p className="text-xs leading-relaxed text-slate-500">
              وصول سريع للحجز والخدمات من شاشتك الرئيسية — من غير حساب ولا بيانات.
            </p>
          </div>
          <button
            type="button"
            onClick={close}
            autoFocus
            aria-label="إغلاق"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition active:scale-95"
          >
            <XMarkIcon className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <ol className="flex flex-col gap-3">
          {steps.map((step, index) => (
            <li key={step} className="flex items-start gap-3">
              <span
                dir="ltr"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy-900 text-xs font-black text-gold-400"
              >
                {index + 1}
              </span>
              <span className="pt-0.5 text-sm font-bold leading-relaxed text-slate-800">{step}</span>
            </li>
          ))}
        </ol>

        {note && <p className="mt-4 text-xs leading-relaxed text-slate-500">{note}</p>}
        <p className="mt-2 text-xs leading-relaxed text-slate-500">
          لو التطبيق مثبّت بالفعل، افتحه من أيقونة «نبض» على الشاشة الرئيسية.
        </p>

        <button
          type="button"
          onClick={close}
          className="mt-5 w-full rounded-xl bg-navy-900 px-4 py-3 text-sm font-black text-white transition active:scale-[0.98]"
        >
          فهمت
        </button>
      </div>
    </div>
  )
}

/**
 * المكوّن الرئيسي (يُركَّب مرة واحدة في layout):
 * تسجيل الـ service worker + بانر التثبيت + نافذة التعليمات.
 */
export default function PwaInstall() {
  const install = useInstallState()

  useEffect(() => {
    initInstall()
    registerServiceWorker()
  }, [])

  // البانر ثابت أسفل الشاشة؛ نترك مسافة حتى لا يغطي نهاية المحتوى.
  useEffect(() => {
    if (!install.bannerVisible) return
    const previous = document.body.style.paddingBottom
    document.body.style.paddingBottom = '128px'
    return () => {
      document.body.style.paddingBottom = previous
    }
  }, [install.bannerVisible])

  const showBanner =
    install.ready && install.bannerVisible && !install.standalone && !install.installed

  return (
    <>
      {showBanner && (
        <div
          className="fixed bottom-[calc(env(safe-area-inset-bottom,0px)+12px)] left-1/2 z-50 flex w-[calc(100%-24px)] max-w-md -translate-x-1/2 items-center gap-3 rounded-3xl border border-slate-200 bg-white/95 p-3 shadow-[0_16px_48px_rgba(11,18,46,0.22)] backdrop-blur no-print"
          role="region"
          aria-label="تثبيت تطبيق نبض"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/icons/icon-192.png"
            alt=""
            width={48}
            height={48}
            className="h-12 w-12 shrink-0 rounded-2xl border border-slate-100"
          />
          <div className="min-w-0 flex-1 text-start">
            <p className="text-sm font-black text-navy-900">ثبّت تطبيق نبض</p>
            <p className="text-[11px] leading-relaxed text-slate-500">
              افتحه من شاشتك الرئيسية في ثانية — الحجز والخدمات على طول.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void requestInstall()}
            disabled={install.busy}
            className="shrink-0 rounded-xl bg-navy-900 px-3.5 py-2.5 text-xs font-black text-white transition hover:bg-navy-800 active:scale-95 disabled:opacity-60"
          >
            {install.busy ? 'جارٍ…' : 'ثبّت التطبيق'}
          </button>
          <button
            type="button"
            onClick={dismissBanner}
            aria-label="إغلاق"
            title="إغلاق"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
          >
            <XMarkIcon className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      )}
      <InstructionsDialog />
    </>
  )
}
