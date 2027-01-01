'use client'
/**
 * components/layout/Header.tsx — رأس الصفحة
 * قائمة عائمة احترافية وأنيقة بدون البار العلوي لتقليل التزاحم
 */

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  Bars3Icon,
  XMarkIcon,
  PhoneIcon,
} from '@heroicons/react/24/outline'
import { siteConfig } from '@/data/siteConfig'
import { analytics } from '@/lib/analytics'
import { useSettings } from '@/context/SettingsContext'
import TickerBar from '@/components/layout/TickerBar'
import NotificationButton, { NotificationNote } from '@/components/ui/NotificationPrompt'
import { PwaInstallButton } from '@/components/pwa/PwaInstall'

interface NavLinkItem {
  href: string
  label: string
  badge: string | null
  isExternal?: boolean
}

const navLinks: NavLinkItem[] = [
  { href: '/services',       label: 'خدماتنا',              badge: null },
  { href: '/nursing-damietta', label: 'تمريض منزلي في دمياط', badge: null },
  { href: '/reviews',        label: 'آراء العملاء',          badge: null },
  { href: '/medical-guide',  label: 'الدليل الطبي',          badge: null },
  { href: '/about',         label: 'من نحن',               badge: null },
  { href: '/join-us',        label: 'انضم لفريقنا',          badge: null },
  { href: '/blog', label: 'المدونة', badge: null },
  { href: '/contact',        label: 'تواصل معنا',            badge: null },
]

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { settings, getCallUrl, getWhatsAppUrl } = useSettings()

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 1024) setIsMenuOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isMenuOpen])

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <>
      {/* ── Floating Header ── */}
      <header
        className={`sticky top-0 z-[60] w-full transition-all duration-300 px-3 sm:px-6 no-print pt-2 ${
          isScrolled
            ? 'pb-2 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-[0_6px_20px_rgba(11,27,61,0.06)]'
            : 'pb-0 bg-transparent'
        }`}
        role="banner"
      >
        <div
          className={`max-w-7xl mx-auto rounded-2xl sm:rounded-full transition-all duration-300 ${
            isScrolled
              ? 'bg-white/95 backdrop-blur-md shadow-[0_12px_40px_rgba(11,27,61,0.15)] border border-slate-200/90 py-2 sm:py-2.5 px-4 sm:px-6'
              : 'bg-white/95 backdrop-blur-sm shadow-[0_6px_25px_rgba(11,27,61,0.08)] border border-slate-100 py-3 sm:py-3.5 px-4 sm:px-6'
          }`}
        >
          <div className="flex min-w-0 items-center justify-between gap-2">

            {/* ── اسم الموقع نص بدل صورة اللوجو ── */}
            <Link
              href="/"
              className="flex min-w-0 items-center gap-2 group"
              aria-label={`${siteConfig.brand.name} — الصفحة الرئيسية`}
              title="نبض للتمريض المنزلي"
              onClick={closeMenu}
            >
              <span className="flex h-10 min-w-0 items-center truncate text-[14px] font-black leading-none text-navy-900 transition-colors group-hover:text-gold-600 sm:h-11 sm:text-lg">
                نبض للتمريض المنزلي
              </span>
            </Link>

            {/* ── Desktop Navigation Links ── */}
            <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1.5" aria-label="القائمة الرئيسية">
              {navLinks.map((link) =>
                link.isExternal ? (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs xl:text-sm font-bold text-slate-700 hover:text-navy-900 hover:bg-slate-100/80 px-2.5 xl:px-3 py-2 rounded-full transition-all inline-flex items-center gap-1 whitespace-nowrap"
                  >
                    <span>{link.label}</span>
                    <span className="text-xs text-slate-400">↗</span>
                  </a>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-xs xl:text-sm font-bold text-slate-700 hover:text-navy-900 hover:bg-slate-100/80 px-2.5 xl:px-3 py-2 rounded-full transition-all inline-flex items-center gap-1 whitespace-nowrap"
                  >
                    <span>{link.label}</span>
                    {link.badge && (
                      <span className="bg-gold-500 text-white text-[10px] font-extrabold px-1.5 py-0.5 rounded-full leading-none">
                        {link.badge}
                      </span>
                    )}
                  </Link>
                )
              )}
            </nav>

            {/* ── الأزرار على الشمال: الإشعارات + اتصل + واتساب + القائمة ── */}
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* ── Desktop Action Buttons ── */}
            <div className="hidden lg:flex items-center gap-2.5">
              <PwaInstallButton variant="header-pill" />
              <a
                href={getCallUrl()}
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs xl:text-sm font-extrabold text-navy-800 bg-slate-100 hover:bg-slate-200 px-3.5 py-2.5 rounded-full transition-all border border-slate-200"
                onClick={() => analytics.clickCall('header')}
              >
                <PhoneIcon className="w-4 h-4 text-gold-600" />
                <span dir="ltr" className="whitespace-nowrap">{settings.phone}</span>
              </a>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs xl:text-sm font-black text-white bg-[#128C4B] hover:bg-[#0F7A40] px-5 py-2.5 rounded-full shadow-[0_4px_16px_rgba(37,211,102,0.32)] hover:shadow-[0_6px_20px_rgba(37,211,102,0.42)] hover:scale-[1.02] active:scale-[0.98] transition-all"
                onClick={() => analytics.clickWhatsApp('header')}
              >
                <span>احجز عبر واتساب</span>
                <span className="text-xs">💬</span>
              </a>
            </div>

            {/* ── زر الإشعارات — جوه صف الهيدر، مش عائم ── */}
            <NotificationButton />

            {/* ── Mobile Action Icons ── */}
            <div className="flex lg:hidden items-center gap-1.5 sm:gap-2">
              <PwaInstallButton variant="header-icon" />
              <a
                href={getCallUrl()}
                className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gold-50 text-gold-600 border border-gold-200 shadow-xs"
                aria-label="اتصل بنا"
                onClick={() => analytics.clickCall('header_mobile')}
              >
                <PhoneIcon className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
              </a>
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-slate-100 text-navy-800 border border-slate-200 shadow-xs"
                aria-label={isMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
                aria-expanded={isMenuOpen}
              >
                {isMenuOpen ? (
                  <XMarkIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                ) : (
                  <Bars3Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                )}
              </button>
            </div>
            </div>

          </div>

          {/* سطر توضيح حالة الإشعارات (يظهر فقط لو المتصفح رافض) */}
          <NotificationNote />
        </div>

        {/* ── Ticker Bar — شريط متحرك رفيع تحت الهيدر (النصوص من src/data/ticker.ts) ── */}
        {!isMenuOpen && (
          <div className="max-w-7xl mx-auto mt-1.5 sm:mt-2">
            <TickerBar />
          </div>
        )}
      </header>

      {/* ── Mobile Menu — شيت كامل الشاشة فوق الهيدر (مفيش تداخل ولا تكرار فتح/قفل) ── */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 z-[70] flex flex-col bg-white lg:hidden animate-[fadeIn_0.18s_ease-out_both]"
          role="dialog"
          aria-modal="true"
          aria-label="قائمة الموقع"
        >
          {/* صف علوي فيه اسم الموقع وزرار الإغلاق */}
          <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3">
            <span className="text-sm font-black text-navy-900">نبض للتمريض المنزلي</span>
            <button
              type="button"
              onClick={closeMenu}
              aria-label="إغلاق القائمة"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-navy-800 transition active:scale-95"
            >
              <XMarkIcon className="h-5 w-5" />
            </button>
          </div>

          {/* روابط القائمة */}
          <nav
            id="mobile-menu"
            className="flex flex-1 flex-col gap-1 overflow-y-auto overscroll-contain px-4 py-4"
            aria-label="القائمة الرئيسية المتنقلة"
          >
            {navLinks.map((link) =>
              link.isExternal ? (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  className="flex items-center gap-2.5 border-b border-slate-100 px-1 py-4 text-sm font-bold text-slate-800 transition-colors active:bg-slate-50"
                >
                  <span>{link.label}</span>
                  <span className="ms-auto text-xs text-slate-400">↗</span>
                </a>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="flex items-center gap-2.5 border-b border-slate-100 px-1 py-4 text-sm font-bold text-slate-800 transition-colors active:bg-slate-50"
                >
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className="rounded-full bg-gold-500 px-2 py-0.5 text-[10px] font-bold text-white">
                      {link.badge}
                    </span>
                  )}
                </Link>
              )
            )}
          </nav>

          {/* أزرار الحجز في آخر القائمة */}
          <div className="flex flex-col gap-2 border-t border-slate-200 bg-slate-50 px-4 py-4">
            <PwaInstallButton variant="menu" onAction={closeMenu} />
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="btn-whatsapp w-full justify-center py-3 text-sm"
            >
              💬 احجز عبر واتساب الآن
            </a>
            <a href={getCallUrl()} className="btn-call w-full justify-center py-3 text-sm">
              📞 اتصل بنا مباشرةً
            </a>
          </div>
        </div>
      )}
    </>
  )
}
