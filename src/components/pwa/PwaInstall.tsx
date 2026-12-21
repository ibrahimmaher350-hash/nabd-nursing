'use client'
/**
 * components/pwa/PwaInstall.tsx
 * Registers the service worker and shows a small install button when the
 * browser fires `beforeinstallprompt` (Android/Chrome/Edge). On iOS the
 * banner stays hidden — Safari installs through Share → Add to Home Screen.
 */

import { useEffect, useState } from 'react'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice?: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

const HIDDEN_PREFIXES = ['/app', '/admin', '/login', '/dashboard', '/medical-record']

export default function PwaInstall() {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null)
  const [visible, setVisible] = useState(false)
  const [busy, setBusy] = useState(false)
  const [heroInView, setHeroInView] = useState(false)

  // 1. Register the service worker, then take every new deploy silently
  useEffect(() => {
    if (typeof window === 'undefined') return
    if (!('serviceWorker' in navigator)) return
    if (window.location.protocol !== 'https:' && window.location.hostname !== 'localhost') return

    let registration: ServiceWorkerRegistration | null = null
    let reloading = false
    let reloadWhenHidden = false
    let lastCheck = 0
    const hadController = Boolean(navigator.serviceWorker.controller)

    // Never reload out from under someone typing in a form; wait until they leave the page.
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

    // A new worker took control: refresh so the running page is the new build.
    const onControllerChange = () => {
      if (!hadController || reloading) return
      if (isEditing()) {
        reloadWhenHidden = true
        return
      }
      reload()
    }

    // The build id inside /sw.js changes on every deploy, so re-checking it is
    // what moves an already-installed copy onto the new build.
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
        .register('/sw.js', { updateViaCache: 'none' })
        .then((reg) => {
          registration = reg
          checkForUpdate(true)
        })
        .catch(() => {
          /* registration is best-effort; the site works without it */
        })
    }

    navigator.serviceWorker.addEventListener('controllerchange', onControllerChange)
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('focus', onFocus)

    if (document.readyState === 'complete') register()
    else window.addEventListener('load', register, { once: true })

    const interval = window.setInterval(() => checkForUpdate(), 30 * 60 * 1000)

    return () => {
      navigator.serviceWorker.removeEventListener('controllerchange', onControllerChange)
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('focus', onFocus)
      window.clearInterval(interval)
    }
  }, [])

  // 2. Capture the install prompt
  useEffect(() => {
    const onPrompt = (event: Event) => {
      event.preventDefault()
      const path = window.location.pathname
      if (HIDDEN_PREFIXES.some((p) => path.startsWith(p))) return
      setDeferred(event as BeforeInstallPromptEvent)
      setVisible(true)
    }
    const onInstalled = () => {
      setVisible(false)
      setDeferred(null)
    }

    window.addEventListener('beforeinstallprompt', onPrompt)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  // Keep the floating install banner from covering the end of the page content
  useEffect(() => {
    if (!visible) return
    const previous = document.body.style.paddingBottom
    document.body.style.paddingBottom = '104px'
    return () => {
      document.body.style.paddingBottom = previous
    }
  }, [visible])

  // Keep the banner off the hero on the home page so it never covers the hero buttons
  useEffect(() => {
    const hero = document.getElementById('hero')
    if (!hero || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) => setHeroInView(entry.isIntersecting),
      { rootMargin: '0px 0px -40% 0px' }
    )
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  const install = async () => {
    if (!deferred) return
    setBusy(true)
    try {
      await deferred.prompt()
      await deferred.userChoice
    } catch {
      /* the prompt can only be used once */
    } finally {
      setBusy(false)
      setDeferred(null)
      setVisible(false)
    }
  }

  if (!visible || !deferred || heroInView) return null

  return (
    <div
      className="fixed bottom-4 inset-x-4 z-40 mx-auto flex max-w-sm items-center gap-3 rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-[0_12px_40px_rgba(11,27,61,0.18)] backdrop-blur no-print"
      role="dialog"
      aria-label="تثبيت تطبيق نبض"
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-950 text-lg">
        📲
      </div>
      <div className="min-w-0 flex-1 text-start">
        <p className="text-xs font-black text-navy-900">ثبّت تطبيق نبض</p>
        <p className="text-[11px] text-slate-500">افتحه من شاشتك الرئيسية في ثانية.</p>
      </div>
      <button
        type="button"
        onClick={install}
        disabled={busy}
        className="shrink-0 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-black text-white transition hover:bg-emerald-700 disabled:opacity-60"
      >
        {busy ? '...' : 'تثبيت'}
      </button>
      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label="إغلاق"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-base text-slate-400 hover:text-slate-600"
      >
        ✕
      </button>
    </div>
  )
}
