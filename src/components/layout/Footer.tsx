'use client'
/**
 * components/layout/Footer.tsx — نبض للتمريض المنزلي
 * Dark-blue footer restored to the approved bottom-of-page layout.
 */

import Link from 'next/link'
import Image from 'next/image'
import { PhoneIcon } from '@heroicons/react/24/solid'
import { siteConfig } from '@/data/siteConfig'
import { analytics } from '@/lib/analytics'

const quickLinks = [
  { href: '/services', label: 'خدمات التمريض 🩺' },
  { href: '/reviews', label: 'آراء عملائنا ⭐' },
  { href: '/nursing-damietta', label: 'تمريض منزلي في دمياط 📍' },
  { href: '/about', label: 'من نحن 🏥' },
  { href: '/medical-guide', label: 'الإسعافات والروشتات 💊🚑' },
  { href: '/blog', label: 'المدونة الطبية ✍️ ↗' },
  { href: '/contact', label: 'تواصل معنا' },
]

const platformButtons = [
  { href: siteConfig.officialLinks.facebookPage, label: 'صفحة نبض', icon: 'f' },
  { href: siteConfig.founderLinks.facebook, label: 'إبراهيم ماهر', icon: '👤' },
  { href: siteConfig.officialLinks.facebookGroup, label: 'جروب نبض', icon: 'f' },
  { href: '/blog', label: 'مدونة نبض', icon: '📰', internal: true },
  { href: siteConfig.officialLinks.googleMaps, label: 'على Google', icon: 'G' },
  { href: siteConfig.officialLinks.googleReview, label: '⭐ التقييمات ⭐', icon: '', gold: true },
]

const WhatsAppIcon = () => (
  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

const TelegramIcon = () => (
  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0011.944 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
  </svg>
)

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer
      className="relative overflow-hidden border-t border-navy-800 bg-gradient-to-b from-[#060E24] via-[#091738] to-[#040A1A] text-white"
      role="contentinfo"
      aria-label="تذييل الصفحة"
    >
      <div className="pointer-events-none absolute inset-0 flex select-none items-center justify-center overflow-hidden opacity-[0.03]" aria-hidden="true">
        <span className="whitespace-nowrap text-[14vw] font-black uppercase tracking-widest text-white">NABD CARE</span>
      </div>

      <div className="section-container relative z-10 py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="group mb-5 flex items-center gap-3 transition-opacity hover:opacity-90" title="العودة للصفحة الرئيسية">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-white/20 bg-white group-hover:scale-105 group-hover:transition-transform">
                <Image src="/logo.jpg" alt={siteConfig.brand.logoAlt} fill className="object-contain p-1" sizes="80px" />
              </div>
              <div>
                <p className="text-xl font-extrabold leading-tight group-hover:text-gold-300">نبض للتمريض المنزلي</p>
                <p className="mt-1 text-sm text-white/60">مركز وبندر دمياط، مصر</p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-white/70">خدمات التمريض والرعاية الصحية المنزلية في دمياط</p>
            <p className="mt-4 text-sm font-semibold italic text-gold-300">رعايتك الصحية تبدأ من مكانك، ونحن أقرب إليك.</p>
          </div>

          <div>
            <h3 className="mb-4 text-base font-bold text-white">روابط سريعة</h3>
            <ul className="flex flex-col gap-3" role="list">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/70 transition-colors duration-200 hover:text-gold-300">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-base font-bold text-white">قانوني</h3>
            <ul className="flex flex-col gap-3" role="list">
              <li><Link href="/medical-disclaimer" className="text-sm text-white/70 transition-colors duration-200 hover:text-gold-300">إخلاء المسؤولية الطبي</Link></li>
              <li><Link href="/privacy-policy" className="text-sm text-white/70 transition-colors duration-200 hover:text-gold-300">سياسة الخصوصية</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-base font-bold text-white">الاتصال والحجز</h3>
            <div className="space-y-2 text-sm leading-relaxed text-white/75">
              <p>الزيارات الرسمية من 8:00 صباحًا حتى 12:00 منتصف الليل</p>
              <p>خدمة الطوارئ متاحة 24 ساعة، وتُنسق خارج مواعيد الزيارات الرسمية عبر واتساب</p>
              <p>في حالات الطوارئ داخل نطاق خدمتنا، نسعى للوصول إليك خلال 5 دقائق</p>
            </div>
            <div className="mt-4 flex flex-col gap-3">
              <a href={siteConfig.contact.callUrl} className="flex items-center gap-2 text-sm font-semibold text-white/90 transition-colors hover:text-gold-300" onClick={() => analytics.clickCall('footer')}>
                <PhoneIcon className="h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                <span dir="ltr">01001097896</span>
              </a>
              <a href={siteConfig.officialLinks.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-semibold text-gold-400 transition-colors hover:text-gold-300" onClick={() => analytics.clickWhatsApp('footer')}>
                <WhatsAppIcon />
                <span>مراسلة نبض عبر واتساب</span>
              </a>
              <a href={siteConfig.officialLinks.telegram} target="_blank" rel="me noopener noreferrer" className="flex items-center gap-2 text-sm font-semibold text-gold-400 transition-colors hover:text-gold-300">
                <TelegramIcon />
                <span>Telegram</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <h3 className="mb-4 text-sm font-semibold text-white/60">منصات نبض الرسمية</h3>
          <div className="grid grid-cols-2 gap-3">
            {platformButtons.map((button) => {
              const className = `flex min-h-14 items-center justify-center gap-2 rounded-2xl border px-3 py-3 text-center text-sm font-bold transition-colors ${button.gold ? 'border-gold-500/70 bg-gold-500/15 text-gold-300 hover:bg-gold-500/25' : 'border-white/10 bg-white/[0.07] text-white hover:bg-white/[0.12] hover:text-gold-300'}`
              const content = <>{button.icon && <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white font-black text-navy-800">{button.icon}</span>}<span>{button.label}</span></>
              return button.internal ? (
                <Link key={button.label} href={button.href} className={className}>{content}</Link>
              ) : (
                <a key={button.label} href={button.href} target="_blank" rel="me noopener noreferrer" className={className}>{content}</a>
              )
            })}
            <a href={siteConfig.founderLinks.linkedin} target="_blank" rel="me noopener noreferrer" className="col-span-2 flex min-h-14 items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.07] px-3 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-white/[0.12] hover:text-gold-300">
              <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-xs font-black text-navy-800">in</span>
              <span>لينكدإن — إبراهيم ماهر</span>
            </a>
            <a href={siteConfig.officialLinks.cezmaStore} target="_blank" rel="me noopener noreferrer" className="col-span-2 flex min-h-14 items-center justify-center gap-2 rounded-2xl border border-gold-500/70 bg-gold-500/15 px-3 py-3 text-center text-sm font-bold text-gold-300 transition-colors hover:bg-gold-500/25">
              <span aria-hidden="true">🛒</span>
              <span>متجر نبض على سيزما (Cezma)</span>
              <span aria-hidden="true">👜</span>
            </a>
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t border-white/10">
        <div className="section-container py-4">
          <p className="text-center text-xs leading-relaxed text-red-300">⚠️ في الحالات الطارئة أو الأعراض الخطيرة، اتصل بخدمات الطوارئ أو توجه لأقرب قسم طوارئ. نبض ليس بديلاً عن طوارئ المستشفيات.</p>
        </div>
      </div>
      <div className="relative z-10 border-t border-white/10">
        <div className="section-container py-4">
          <p className="text-center text-xs text-white/70">© {currentYear} {siteConfig.brand.name} — {siteConfig.location.footerLocation} — جميع الحقوق محفوظة</p>
        </div>
      </div>
    </footer>
  )
}
