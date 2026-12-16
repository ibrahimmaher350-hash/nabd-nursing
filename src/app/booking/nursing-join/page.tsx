/**
 * app/booking/nursing-join/page.tsx — انضمام التمريض
 * النص من إبراهيم بالحرف. التنسيق فقط: عنوان، نقاط، والرابط زرار.
 */

import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRightIcon } from '@heroicons/react/24/solid'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingActions from '@/components/layout/FloatingActions'

export const metadata: Metadata = {
  title: 'انضمام التمريض',
  description: 'انضمام ممرضين وممرضات لفريق نبض للتمريض المنزلي — زيارات منزلية في كل محافظات مصر.',
  alternates: { canonical: 'https://nabd-nursing.vercel.app/booking/nursing-join' },
}

const jobPoints = [
  '🔹 الشغل: زيارات منزلية (حقن، غيار جروح، قسطرة، أنابيب تغذية، رعاية مسنين).',
  '🔹 المحافظات: كل محافظات مصر.',
  '🔹 المواعيد: بالاتفاق على حسب المتاح ليك.',
  '🔹 المرتب: بالزيارة.',
]

const benefits = [
  '• إنت اللي تختار مواعيدك والحالات اللي تناسبك.',
  '• شغل في محافظتك والمنطقة الأقرب ليك — مفيش سفر.',
  '• بنجهزلك تفاصيل الحالة قبل الزيارة (التشخيص، المطلوب، عنوان المريض).',
  '• متابعة وتوجيه من الفريق في أي حالة صعبة.',
  '• الحجز والتواصل مع المريض علينا — إنت بتروح تعمل شغلك بس.',
]

export default function NursingJoinPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <section className="bg-slate-50 py-8 sm:py-14">
          <div className="section-container">
            <div className="max-w-2xl mx-auto mb-6 flex items-center justify-between">
              <Link
                href="/booking"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-600 hover:text-navy-900 bg-white hover:bg-slate-100 border border-slate-200 px-3.5 py-1.5 rounded-xl transition-all shadow-xs group"
              >
                <ArrowRightIcon className="w-4 h-4 text-navy-600 transition-transform group-hover:translate-x-1" />
                <span>الحجز</span>
              </Link>
              <Link
                href="/join-us"
                className="text-xs font-bold text-navy-600 hover:text-navy-800 hover:underline"
              >
                صفحة التسجيل
              </Link>
            </div>

            <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-slate-200/90 shadow-xl p-6 sm:p-8 text-start">
              <h1 className="text-xl sm:text-2xl font-black text-navy-900 mb-4 leading-relaxed">
                🩺 بندوّر على ممرضين وممرضات ينضموا لفريق نبض للتمريض المنزلي «زيارات منزلية» — في كل محافظات مصر.
              </h1>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
                لو إنت خريج معهد أو مدرسة أو كلية تمريض حكومي، وبتحب الشغل مع المريض في بيته — سجّل بياناتك من هنا:
              </p>

              <a
                href="https://nabd-nursing.vercel.app/join-us"
                className="btn-primary w-full justify-center py-3.5 text-sm sm:text-base mb-6"
              >
                <span dir="ltr">https://nabd-nursing.vercel.app/join-us</span>
              </a>

              <ul className="space-y-2 text-sm sm:text-base text-slate-700 leading-relaxed list-none mb-6">
                {jobPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <h2 className="text-base sm:text-lg font-black text-navy-900 mb-3">
                ✅ مميزات العمل معانا:
              </h2>

              <ul className="space-y-2 text-sm sm:text-base text-slate-700 leading-relaxed list-none mb-6">
                {benefits.map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-2">
                🔹 المطلوب: كارنيه النقابة وصورة المؤهل.
              </p>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
                📩 املا الفورم وهنكلمك.
              </p>

              <p className="text-sm text-slate-600 leading-relaxed pt-4 border-t border-slate-100">
                ضيف كمان لو تعرف حد تمريض حكومي معتمد بيدور علي فرصة زي دي ابعتله البوست
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingActions />
    </>
  )
}
