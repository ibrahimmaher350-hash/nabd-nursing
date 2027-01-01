'use client'
/**
 * components/layout/Footer.tsx — نبض للتمريض المنزلي
 * Premium footer with links, social, contact, and legal.
 */

import Link from 'next/link'
import Image from 'next/image'
import { PhoneIcon } from '@heroicons/react/24/solid'
import { siteConfig } from '@/data/siteConfig'
import { analytics } from '@/lib/analytics'
import { useSettings } from '@/context/SettingsContext'

const footerLinks = {
  main: [
    { href: '/services', label: 'خدمات التمريض المنزلي 🩺' },
    { href: '/nursing-damietta', label: 'تمريض منزلي في مركز وبندر دمياط' },
    { href: '/booking', label: 'الحجز المباشر عبر WhatsApp' },
    { href: '/medical-guide', label: 'الدليل التوعوي والإسعافات 🚑' },
    {
      href: '/medical-guide/patient-recommendations',
      label: 'توصيات المرضى — الدليل الطبي',
    },
    { href: '/reviews', label: 'آراء عملائنا ⭐' },
    { href: '/blog', label: 'المدونة الصحية ✍️', isExternal: false },
    { href: '/about', label: 'من نحن 🏥' },
    { href: '/join-us', label: 'انضم لفريق نبض' },
    { href: '/contact', label: 'تواصل معنا' },
  ],
  legal: [
    { href: '/medical-disclaimer', label: 'إخلاء المسؤولية الطبي' },
    { href: '/privacy-policy', label: 'سياسة الخصوصية' },
  ],
  // Official Nabd channels only (founder personal links live on /about).
  // rel="me" ties them to this site for Google/Meta/AI entity matching.
  official: [
    { href: siteConfig.officialLinks.facebookPage, label: 'صفحة فيسبوك الرسمية' },
    { href: siteConfig.officialLinks.facebookGroup, label: 'مجموعة فيسبوك' },
    { href: siteConfig.officialLinks.instagram, label: 'إنستجرام' },
    { href: siteConfig.officialLinks.blogger, label: 'أرشيف المدونة على Blogger' },
    { href: siteConfig.officialLinks.googleMaps, label: 'نبض على Google Maps' },
    { href: siteConfig.officialLinks.googleReview, label: 'تقييم نبض على Google' },
    { href: siteConfig.officialLinks.telegram, label: 'Telegram' },
    { href: siteConfig.officialLinks.cezmaStore, label: 'متجر نبض على Cezma' },
  ],
}

// WhatsApp SVG icon
const WhatsAppIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const { settings } = useSettings()

  return (
    <footer
      className="relative bg-gradient-to-b from-[#060E24] via-[#091738] to-[#040A1A] text-white overflow-hidden border-t border-navy-800"
      role="contentinfo"
      aria-label="تذييل الصفحة"
    >
      {/* CareHub-style subtle giant background watermark */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden opacity-[0.03] flex items-center justify-center" aria-hidden="true">
        <span className="text-[14vw] font-black tracking-widest text-white uppercase whitespace-nowrap">
          NABD CARE
        </span>
      </div>

      {/* ── Main Footer ── */}
      <div className="section-container py-12 sm:py-16 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              className="flex items-center gap-3 mb-5 group hover:opacity-90 transition-opacity"
              title="العودة للصفحة الرئيسية"
            >
              <div className="relative w-14 h-14 rounded-2xl overflow-hidden bg-white/10 border border-white/20 group-hover:scale-105 transition-transform">
                <Image
                  src="/logo.jpg"
                  alt={siteConfig.brand.logoAlt}
                  fill
                  className="object-contain p-1"
                  sizes="56px"
                />
              </div>
              <div>
                <p className="font-extrabold text-lg leading-tight group-hover:text-gold-300 transition-colors">{settings.businessName || 'نبض للتمريض المنزلي'}</p>
              </div>
            </Link>
            <p className="text-gold-300 text-sm font-semibold italic">
              {settings.tagline || siteConfig.brand.tagline}
            </p>
          </div>

          {/* Main Links */}
          <div>
            <h3 className="font-bold text-base mb-4 text-white">روابط سريعة</h3>
            <ul className="flex flex-col gap-2.5" role="list">
              {footerLinks.main.map((link) => (
                <li key={link.href}>
                  {link.isExternal ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/70 hover:text-gold-300 text-sm transition-colors duration-200 inline-flex items-center gap-1"
                    >
                      <span>{link.label}</span>
                      <span className="text-xs text-gold-400">↗</span>
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-white/70 hover:text-gold-300 text-sm transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="font-bold text-base mb-4 text-white">قانوني</h3>

            <ul className="flex flex-col gap-2.5" role="list">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-gold-300 text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="font-bold text-base mt-6 mb-4 text-white">منصات نبض الرسمية</h3>
            <ul className="flex flex-col gap-2.5" role="list">
              {footerLinks.official.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="text-white/70 hover:text-gold-300 text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + booking — مختصر: واتساب واتصال ومواعيد أساسية فقط */}
          <div>
            <h3 className="font-bold text-base mb-3 text-white">الاتصال والحجز</h3>
            <p className="mb-4 text-[12px] leading-relaxed text-white/75">
              الزيارات الرسمية من 8 صباحًا حتى 12 منتصف الليل، وخدمة الطوارئ متاحة 24 ساعة.
            </p>
            <div className="flex flex-col gap-2.5">
              <a
                href={siteConfig.officialLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gold-400 hover:text-gold-300 text-sm font-semibold transition-colors"
                onClick={() => analytics.clickWhatsApp('footer')}
              >
                <WhatsAppIcon />
                <span>مراسلة نبض عبر واتساب</span>
              </a>
              <a
                href={siteConfig.contact.callUrl}
                className="flex items-center gap-2 text-white/90 hover:text-gold-300 text-sm font-semibold transition-colors"
                onClick={() => analytics.clickCall('footer')}
              >
                <PhoneIcon className="w-4 h-4 text-gold-400 shrink-0" aria-hidden="true" />
                <span dir="ltr">01001097896</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── Emergency Notice ── */}
      <div className="border-t border-white/10">
        <div className="section-container py-4">
          <p className="text-center text-red-300 text-xs leading-relaxed">
            ⚠️ في الحالات الطارئة أو الأعراض الخطيرة، اتصل بخدمات الطوارئ أو توجه لأقرب قسم طوارئ. نبض ليس بديلاً عن طوارئ المستشفيات.
          </p>
        </div>
      </div>

      {/* ── Copyright ── */}
      <div className="border-t border-white/10">
        <div className="section-container py-4">
          <p className="text-center text-white/70 text-xs">
            © {currentYear} {siteConfig.brand.name} — {siteConfig.location.footerLocation} — جميع الحقوق محفوظة
          </p>
        </div>
      </div>
    </footer>
  )
}
