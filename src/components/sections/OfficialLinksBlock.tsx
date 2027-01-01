import Link from 'next/link'
import { ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline'
import { nabdFounderLinks, nabdOfficialLinks } from '@/data/siteConfig'

const officialLinks = [
  { href: '/', label: 'الموقع الرسمي', external: false },
  { href: '/services', label: 'خدماتنا', external: false },
  { href: '/medical-guide', label: 'الدليل الطبي', external: false },
  { href: '/reviews', label: 'التقييمات', external: false },
  { href: '/blog', label: 'المدونة', external: false },
  { href: '/join-us', label: 'انضم إلينا', external: false },
  { href: '/contact', label: 'تواصل معنا', external: false },
  { href: nabdOfficialLinks.googleMaps, label: 'Google Maps', external: true },
  { href: nabdOfficialLinks.googleReview, label: 'تقييم Google', external: true },
  { href: nabdOfficialLinks.blogger, label: 'Blogger', external: true },
  { href: nabdOfficialLinks.facebookPage, label: 'Facebook', external: true },
  { href: nabdOfficialLinks.facebookGroup, label: 'مجموعة Facebook', external: true },
  { href: nabdOfficialLinks.instagram, label: 'Instagram', external: true },
  { href: nabdOfficialLinks.telegram, label: 'Telegram', external: true },
  { href: nabdOfficialLinks.cezmaStore, label: 'متجر Cezma', external: true },
] as const

const founderLinks = [
  { href: nabdFounderLinks.facebook, label: 'Facebook المؤسس' },
  { href: nabdFounderLinks.linkedin, label: 'LinkedIn المؤسس' },
  { href: nabdFounderLinks.portfolio, label: 'ملف المؤسس' },
] as const

const linkClassName =
  'inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:border-gold-300/70 hover:bg-white/15 hover:text-gold-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300'

export default function OfficialLinksBlock() {
  return (
    <section
      aria-labelledby="official-links-title"
      className="bg-gradient-to-b from-[#0B2A6B] via-[#0A1F52] to-[#07163D] px-4 py-12 text-white sm:px-6 sm:py-14"
    >
      <div className="mx-auto w-full max-w-6xl text-center">
        <h2 id="official-links-title" className="text-2xl font-extrabold sm:text-3xl">
          نبض في مكان واحد
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
          روابط نبض الرسمية للخدمات والمحتوى الطبي والتقييمات والمنصات.
        </p>

        <nav aria-label="روابط نبض الرسمية" className="mt-7 flex flex-wrap justify-center gap-2.5">
          {officialLinks.map((link) =>
            link.external ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="me noopener noreferrer"
                className={linkClassName}
              >
                {link.label}
                <ArrowTopRightOnSquareIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            ) : (
              <Link key={link.label} href={link.href} className={linkClassName}>
                {link.label}
              </Link>
            ),
          )}
        </nav>

        <div className="mx-auto mt-8 max-w-3xl border-t border-white/15 pt-5">
          <p className="text-xs font-semibold text-white/60">روابط شخصية للمؤسس</p>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {founderLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center rounded-full px-3 py-1.5 text-xs font-medium text-white/70 transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
