import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingActions from '@/components/layout/FloatingActions'
import { PhoneIcon, ArrowRightIcon } from '@heroicons/react/24/solid'
import { siteConfig } from '@/data/siteConfig'
import { buildPageMetadata, webPageSchema } from '@/lib/seo'
import JsonLd from '@/components/seo/JsonLd'

export const metadata: Metadata = buildPageMetadata({
  title: 'تواصل مع نبض للتمريض المنزلي في دمياط',
  description: siteConfig.descriptions.contact,
  path: '/contact',
})

export default function ContactPage() {
  return (
    <>
      <JsonLd data={webPageSchema({ type: 'ContactPage', name: 'تواصل مع نبض للتمريض المنزلي في دمياط', description: siteConfig.descriptions.contact, path: '/contact', breadcrumb: [{ name: 'الرئيسية', path: '/' }, { name: 'تواصل معنا', path: '/contact' }] })} />
      <Header />

      <main id="main-content" className="min-h-[85vh] bg-medical-gray pb-24 sm:pb-16">
        {/* Hero Section */}
        <section className="bg-gradient-primary py-8 sm:py-12 text-white">
          <div className="section-container">
            {/* Top Back Navigation */}
            <div className="flex items-center justify-between mb-6 max-w-4xl mx-auto">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-white/80 hover:text-white bg-white/10 hover:bg-white/20 border border-white/20 px-3.5 py-2.5 rounded-xl transition-all group"
              >
                <ArrowRightIcon className="w-4 h-4 text-gold-400 transition-transform group-hover:translate-x-1" />
                <span>الصفحة الرئيسية</span>
              </Link>
              <a
                href="https://wa.me/201001097896?text=السلام+عليكم،+أريد+حجز+خدمة+تمريضية+منزلية"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-gold-300 hover:text-gold-200 hover:underline"
              >
                💬 احجز عبر واتساب
              </a>
            </div>

            <div className="text-center">
              <span className="inline-block bg-white/10 border border-white/20 text-gold-300 text-xs sm:text-sm font-bold px-4 py-1.5 rounded-full mb-3">
                خدمة تمريضية منزلية في دمياط
              </span>
              <h1 className="!text-2xl sm:!text-3xl lg:!text-4xl font-extrabold text-white mb-2">
                تواصل معنا
              </h1>
              <p className="text-slate-200 text-sm sm:text-base max-w-xl mx-auto font-medium">
                <span className="block">{siteConfig.facts.hours}</span>
                <span className="block">{siteConfig.facts.coverage}</span>
              </p>
            </div>
          </div>
        </section>

        <div className="section-container -mt-6">
          <div className="max-w-4xl mx-auto flex flex-col gap-8">

            {/* قنوات الاتصال المباشرة */}
            <div className="nabd-card p-6 sm:p-8 bg-white border border-medical-border shadow-lg">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">📞</span>
                <div>
                  <h2 className="text-lg sm:text-xl font-black text-navy-700">الاتصال المباشر</h2>
                  <p className="text-xs text-medical-muted">تواصل فوري للحالات الطارئة والحجوزات السريعة</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* Phone */}
                <a
                  href={siteConfig.contact.callUrl}
                  className="flex items-center gap-3.5 p-4 rounded-2xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-300/40 text-navy-800 transition-all group"
                  aria-label="اتصل هاتفياً"
                >
                  <div className="w-12 h-12 rounded-xl bg-gold-500 text-white flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform">
                    <PhoneIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs text-medical-muted font-bold block">اتصال هاتفي مباشر</span>
                    <span className="text-base font-black text-navy-800 tracking-wide" dir="ltr">01001097896</span>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/201001097896"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 p-4 rounded-2xl bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-300 text-emerald-900 transition-all group"
                  aria-label="محادثة واتساب"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#25D366] text-white flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform">
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                  </div>
                  <div>
                    <span className="text-xs text-medical-muted font-bold block">محادثة واتساب سريعة</span>
                    <span className="text-base font-black text-emerald-800 tracking-wide" dir="ltr">01001097896</span>
                  </div>
                </a>
              </div>
            </div>

            {/* المنصات والشبكات الاجتماعية */}
            <div className="nabd-card p-6 sm:p-8 bg-white border border-medical-border shadow-lg">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">🌐</span>
                <div>
                  <h2 className="text-lg sm:text-xl font-black text-navy-700">صفحاتنا ومنصاتنا</h2>
                  <p className="text-xs text-medical-muted">تابعنا وتواصل معنا عبر منصاتنا الرسمية</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* Facebook Page */}
                <a
                  href={siteConfig.officialLinks.facebookPage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 p-4 rounded-2xl border border-blue-100 hover:border-blue-300 hover:bg-blue-50/50 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#1877F2] text-white flex items-center justify-center shrink-0 shadow group-hover:scale-105 transition-transform">
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-sm text-navy-800 group-hover:text-navy-950">
                      صفحة فيسبوك الرسمية
                    </h3>
                    <p className="text-xs text-medical-muted mt-0.5">تابع آخر الأخبار والنصائح الطبية</p>
                  </div>
                  <span className="ms-auto text-xs text-blue-600 font-bold">زيارة ↗</span>
                </a>

                {/* Facebook Group */}
                <a
                  href={siteConfig.officialLinks.facebookGroup}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="flex items-center gap-3.5 p-4 rounded-2xl border border-blue-100 hover:border-blue-300 hover:bg-blue-50/50 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#1877F2] text-white flex items-center justify-center shrink-0 shadow group-hover:scale-105 transition-transform">
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 3a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm0 14c-2.5 0-4.7-1.3-6-3.2.1-1.9 3.9-2.9 6-2.9s5.9 1 6 2.9A7.2 7.2 0 0 1 12 19z"/>
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-sm text-navy-800 group-hover:text-navy-950">
                      جروب نبض على فيسبوك
                    </h3>
                    <p className="text-xs text-medical-muted mt-0.5">أسئلة وتجارب ونصائح من العائلة</p>
                  </div>
                  <span className="ms-auto text-xs text-blue-600 font-bold">زيارة ↗</span>
                </a>

                {[
                  { href: siteConfig.officialLinks.instagram, icon: '◎', title: 'إنستجرام نبض', text: '@nabd.nursing' },
                  { href: siteConfig.officialLinks.telegram, icon: '✈️', title: 'Telegram', text: 'راسلنا مباشرة' },
                  { href: siteConfig.officialLinks.googleReview, icon: '⭐', title: 'تقييم نبض على Google', text: 'شاركنا رأيك وتقييمك' },
                  { href: siteConfig.officialLinks.cezmaStore, icon: '🛒', title: 'متجر نبض على Cezma', text: 'المستلزمات والأجهزة الطبية' },
                  { href: siteConfig.officialLinks.reviews, icon: '💬', title: 'آراء عملاء نبض', text: 'تقييمات وتجارب منشورة' },
                  { href: siteConfig.officialLinks.joinUs, icon: '🤝', title: 'انضم لفريق نبض', text: 'فرص الانضمام لفريق التمريض' },
                ].map((item) => (
                  <a key={item.href} href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="me noopener noreferrer" className="flex items-center gap-3.5 p-4 rounded-2xl border border-navy-100 hover:border-navy-300 hover:bg-navy-50/50 transition-all group">
                    <div className="w-12 h-12 rounded-xl bg-navy-700 text-white flex items-center justify-center shrink-0 shadow group-hover:scale-105 transition-transform text-xl">{item.icon}</div>
                    <div className="min-w-0"><h3 className="font-bold text-sm text-navy-800 group-hover:text-navy-950">{item.title}</h3><p className="text-xs text-medical-muted mt-0.5">{item.text}</p></div>
                    <span className="ms-auto text-xs text-navy-600 font-bold">زيارة ↗</span>
                  </a>
                ))}
                <div className="sm:col-span-2 pt-2"><h3 className="font-black text-navy-800">روابط المؤسس الشخصية</h3><p className="text-xs text-medical-muted">روابط إبراهيم ماهر الشخصية، منفصلة عن منصات نبض الرسمية.</p></div>

                {/* Ibrahim profile */}
                <a
                  href={siteConfig.founderLinks.facebook}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="flex items-center gap-3.5 p-4 rounded-2xl border border-blue-100 hover:border-blue-300 hover:bg-blue-50/50 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-navy-700 text-white flex items-center justify-center shrink-0 shadow group-hover:scale-105 transition-transform text-xl">
                    👤
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-sm text-navy-800 group-hover:text-navy-950">
                      إبراهيم ماهر — مؤسس نبض (رابط شخصي)
                    </h3>
                    <p className="text-xs text-medical-muted mt-0.5">الملف الشخصي على فيسبوك</p>
                  </div>
                  <span className="ms-auto text-xs text-blue-600 font-bold">زيارة ↗</span>
                </a>

                {/* LinkedIn */}
                <a
                  href={siteConfig.founderLinks.linkedin}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="flex items-center gap-3.5 p-4 rounded-2xl border border-sky-100 hover:border-sky-300 hover:bg-sky-50/50 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#0A66C2] text-white flex items-center justify-center shrink-0 shadow group-hover:scale-105 transition-transform">
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z"/>
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-sm text-navy-800 group-hover:text-navy-950">
                      لينكدإن إبراهيم ماهر (رابط شخصي)
                    </h3>
                    <p className="text-xs text-medical-muted mt-0.5">الخبرة والشهادات المهنية</p>
                  </div>
                  <span className="ms-auto text-xs text-sky-600 font-bold">زيارة ↗</span>
                </a>

                <a href={siteConfig.founderLinks.portfolio} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3.5 p-4 rounded-2xl border border-slate-200 hover:bg-slate-50 transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-slate-700 text-white flex items-center justify-center shrink-0 shadow text-xl">🌐</div>
                  <div className="min-w-0"><h3 className="font-bold text-sm text-navy-800">الموقع الشخصي لإبراهيم ماهر</h3><p className="text-xs text-medical-muted mt-0.5">رابط شخصي للمؤسس</p></div>
                  <span className="ms-auto text-xs text-slate-600 font-bold">زيارة ↗</span>
                </a>

                {/* Google Business */}
                <a
                  href={siteConfig.officialLinks.googleMaps}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="flex items-center gap-3.5 p-4 rounded-2xl border border-emerald-100 hover:border-emerald-300 hover:bg-emerald-50/50 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 text-white flex items-center justify-center shrink-0 shadow group-hover:scale-105 transition-transform">
                    <svg className="w-6 h-6" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.4a5.5 5.5 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.6-5.2 3.6-8.8z"/>
                      <path fill="#34A853" d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.2-4 1.2-3.1 0-5.7-2.1-6.6-4.9H1.4v3.1A12 12 0 0 0 12 24z"/>
                      <path fill="#FBBC05" d="M5.4 14.4a7.2 7.2 0 0 1 0-4.6V6.7H1.4a12 12 0 0 0 0 10.8l4-3.1z"/>
                      <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.4 6.7l4 3.1C6.3 6.9 8.9 4.8 12 4.8z"/>
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-sm text-navy-800 group-hover:text-navy-950">
                      نبض على خرائط Google
                    </h3>
                    <p className="text-xs text-medical-muted mt-0.5">الموقع والتقييمات</p>
                  </div>
                  <span className="ms-auto text-xs text-emerald-600 font-bold">زيارة ↗</span>
                </a>

                {/* Blog */}
                <a
                  href={siteConfig.officialLinks.blogger}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 p-4 rounded-2xl border border-navy-100 hover:border-navy-300 hover:bg-navy-50/50 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-amber-600 text-white flex items-center justify-center shrink-0 shadow group-hover:scale-105 transition-transform text-xl">
                    ✍️
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-sm text-navy-800 group-hover:text-navy-950">
                      مدونة نبض على Blogger
                    </h3>
                    <p className="text-xs text-medical-muted mt-0.5">مقالات وإرشادات تمريضية موثوقة</p>
                  </div>
                  <span className="ms-auto text-xs text-navy-600 font-bold">زيارة ↗</span>
                </a>
              </div>
            </div>

          </div>
        </div>
      </main>

      <Footer />
      <FloatingActions />
    </>
  )
}
