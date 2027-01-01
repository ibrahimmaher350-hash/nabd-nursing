/**
 * app/offline/page.tsx — Offline fallback (يخدمها الـ service worker عند انقطاع النت)
 * أرقام إنجليزية دائمًا، ولا بيانات مرضى.
 */
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'لا يوجد اتصال بالإنترنت',
  description: 'لا يوجد اتصال بالإنترنت حاليًا. تحقق من اتصالك وحاول مرة أخرى، أو تواصل مع نبض للتمريض المنزلي عبر الهاتف أو WhatsApp على 01001097896.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function OfflinePage() {
  return (
    <main className="min-h-screen bg-gradient-primary flex items-center justify-center p-4">
      <div className="text-center max-w-sm">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/icons/icon-192.png"
          alt="نبض للتمريض المنزلي"
          width={96}
          height={96}
          className="mx-auto mb-6 h-24 w-24 rounded-3xl bg-white p-1 shadow-lg"
        />
        <h1 className="text-2xl font-extrabold text-white mb-3">
          لا يوجد اتصال بالإنترنت
        </h1>
        <p className="text-white/70 text-base mb-8 leading-relaxed">
          تحقق من اتصالك بالإنترنت وحاول مرة أخرى.
          <br />
          وللحجز أو الاستفسار تواصل معنا مباشرة:
        </p>
        <div className="flex flex-col gap-3">
          {/* رابط مستند كامل حتى يعيد الـ service worker المحاولة من الشبكة */}
          <a href="/" className="btn-call w-full justify-center">
            إعادة المحاولة
          </a>
          <a
            href="https://wa.me/201001097896"
            className="btn-whatsapp w-full justify-center"
          >
            واتساب <span dir="ltr">01001097896</span>
          </a>
          <a href="tel:+201001097896" className="btn-call w-full justify-center">
            اتصل بنا <span dir="ltr">01001097896</span>
          </a>
        </div>
        <p className="mt-6 text-xs leading-relaxed text-white/50">
          مواعيد الزيارات من 8 صباحًا حتى 12 منتصف الليل، والطوارئ 24 ساعة داخل مركز وبندر دمياط.
        </p>
      </div>
    </main>
  )
}
