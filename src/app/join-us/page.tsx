import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRightIcon,
  ArrowTopRightOnSquareIcon,
  ExclamationCircleIcon,
  UserGroupIcon,
} from '@heroicons/react/24/solid'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingActions from '@/components/layout/FloatingActions'
import { siteConfig } from '@/data/siteConfig'

const FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdyT3OVdZzQlmh79HGhGx3XcSXTv8tsPFcvVWVEla_VRlcYEA/viewform'

const jobPoints = [
  '• المحافظات: كل محافظات مصر.',
  '• المواعيد: بالاتفاق حسب المتاح ليك.',
  '• المرتب: بالزيارة.',
]

const benefits = [
  '• إنت اللي تختار مواعيدك والحالات اللي تناسبك.',
  '• شغل في محافظتك والمنطقة الأقرب ليك — مفيش سفر.',
  '• بنجهزلك تفاصيل الحالة قبل الزيارة (التشخيص، المطلوب، عنوان المريض).',
  '• متابعة وتوجيه من الفريق في أي حالة صعبة.',
  '• الحجز والتواصل مع المريض علينا — إنت بتروح تعمل شغلك بس.',
]

const WHATSAPP_CONFIRM_URL = `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
  'السلام عليكم أستاذ إبراهيم، تم تعبئة نموذج التقديم الإلكتروني للانضمام إلى فريق نبض للتمريض المنزلي بنجاح.'
)}`

const WHATSAPP_INQUIRY_URL = `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
  'السلام عليكم، لدي استفسار بخصوص التقديم للانضمام إلى فريق نبض للتمريض المنزلي.'
)}`

export const metadata: Metadata = {
  title: 'انضم لفريقنا',
  description:
    'التقديم الإلكتروني للانضمام إلى فريق نبض للتمريض المنزلي بدمياط — نموذج التقديم، المستندات المطلوبة، والتواصل عبر واتساب.',
  alternates: { canonical: 'https://nabd-nursing.vercel.app/join-us' },
  openGraph: {
    title: 'انضم لفريقنا',
    description:
      'نشكركم على اهتمامكم بالانضمام إلى فريق نبض للتمريض المنزلي. قدّم الآن عبر نموذج التقديم الإلكتروني.',
    url: 'https://nabd-nursing.vercel.app/join-us',
    type: 'website',
  },
}

export default function JoinUsPage() {
  return (
    <>
      <Header />

      <main id="main-content" className="min-h-[85vh] bg-medical-gray pb-24 sm:pb-16">
        {/* Hero Section */}
        <section className="bg-gradient-primary py-8 sm:py-12 text-white">
          <div className="section-container">
            {/* Top Back Navigation */}
            <div className="flex items-center justify-between mb-6 max-w-4xl mx-auto">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-white/80 hover:text-white bg-white/10 hover:bg-white/20 border border-white/20 px-3.5 py-1.5 rounded-xl transition-all group"
              >
                <ArrowRightIcon className="w-4 h-4 text-gold-400 transition-transform group-hover:translate-x-1" />
                <span>الصفحة الرئيسية</span>
              </Link>
              <a
                href={WHATSAPP_INQUIRY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-gold-300 hover:text-gold-200 hover:underline"
              >
                💬 استفسار التوظيف عبر واتساب
              </a>
            </div>

            <div className="text-center">
              <span className="inline-flex items-center gap-1.5 bg-white/10 border border-white/20 text-gold-300 text-xs sm:text-sm font-bold px-4 py-1.5 rounded-full mb-3">
                <UserGroupIcon className="w-4 h-4" />
                <span>بوابة التوظيف وانضمام الكوادر التمريضية</span>
              </span>
              <h1 className="!text-2xl sm:!text-3xl lg:!text-4xl font-extrabold text-white mb-2">
                انضم لفريقنا
              </h1>
              <p className="text-slate-200 text-sm sm:text-base max-w-xl mx-auto font-medium">
                فرصة للعمل ضمن نخبة فريق نبض للتمريض المنزلي في مركز وبندر دمياط ومحيطها
              </p>
            </div>
          </div>
        </section>

        <div className="section-container -mt-6">
          <div className="max-w-4xl mx-auto flex flex-col gap-6 sm:gap-8">
            {/* ── نص وظيفة التمريض ── */}
            <section
              className="nabd-card p-6 sm:p-8 bg-white border border-medical-border shadow-lg"
              aria-label="وظيفة التمريض — زيارات منزلية"
            >
              <h2 className="text-lg sm:text-xl font-black text-navy-900 leading-relaxed mb-4">
                🩺 بنبحث عن ممرضين وممرضات ينضموا لفريق نبض للتمريض المنزلي — «زيارات منزلية» في كل محافظات مصر.
              </h2>

              <p className="text-sm sm:text-base text-slate-800 leading-relaxed mb-4">
                لو إنت خريج معهد أو مدرسة أو كلية تمريض حكومي، وبتحب تشتغل مع المريض في بيته — سجّل بياناتك من هنا:
              </p>

              <a
                href={FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="block w-full text-center bg-navy-900 hover:bg-navy-800 text-white font-bold text-[11px] sm:text-xs leading-relaxed px-4 py-3 rounded-xl shadow-md transition-all mb-6 break-all"
              >
                {FORM_URL}
              </a>

              <p className="text-sm sm:text-base text-slate-800 leading-relaxed mb-3">
                شغل الزيارة بيتضمن: حقن، غيار جروح، قسطرة، أنابيب تغذية، ورعاية مسنين.
              </p>

              <ul className="space-y-2 text-sm sm:text-base text-slate-800 leading-relaxed list-none mb-6">
                {jobPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <h3 className="text-base sm:text-lg font-black text-navy-900 mb-3">
                ✅ مميزات العمل معانا:
              </h3>

              <ul className="space-y-2 text-sm sm:text-base text-slate-800 leading-relaxed list-none mb-6">
                {benefits.map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>

              <p className="text-sm sm:text-base text-slate-800 leading-relaxed mb-6">
                🔹 المطلوب: كارنيه النقابة وصورة المؤهل.
                <br />
                📩 املا الفورم وهنكلمك.
              </p>

              <p className="text-sm text-slate-600 leading-relaxed pt-4 border-t border-slate-100">
                📤 ولو تعرف حد تمريض حكومي معتمد بيدور على فرصة زي دي، ابعتله{' '}
                <a
                  href={FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-navy-700 font-bold underline hover:text-navy-900"
                >
                  اللينك ده
                </a>
                .
              </p>
            </section>

            {/* ── الرسالة الافتتاحية للتقديم ── */}
            <section
              className="nabd-card p-6 sm:p-8 bg-white border border-medical-border shadow-lg"
              aria-label="تعليمات ونموذج التقديم للانضمام إلى فريق نبض"
            >
              <div className="space-y-5 text-slate-800 text-sm sm:text-base leading-relaxed">
                <div className="space-y-3">
                  <p className="text-base sm:text-lg font-medium text-navy-900">
                    نشكركم على اهتمامكم بالانضمام إلى فريق{' '}
                    <strong className="font-black text-navy-950">نبض للتمريض المنزلي</strong>.
                  </p>

                  <p>
                    يُرجى التكرّم بتعبئة نموذج التقديم الإلكتروني الآتي بدقة، مع إرفاق المستندات المطلوبة
                    (الصور الشخصية، كارنيه النقابة، السيرة الذاتية، الشهادات والدورات التدريبية):
                  </p>
                </div>

                {/* Notes Box */}
                <div className="bg-amber-50/70 border border-amber-200/90 rounded-2xl p-4 sm:p-5">
                  <div className="flex items-center gap-2 font-black text-navy-900 text-sm sm:text-base mb-3">
                    <ExclamationCircleIcon className="w-5 h-5 text-amber-600 shrink-0" />
                    <span>ملاحظات:</span>
                  </div>
                  <ul className="space-y-2.5 text-slate-800 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-amber-700 font-black mt-0.5">•</span>
                      <span>يتطلب النموذج تسجيل الدخول بحساب Google لتمكين رفع الملفات.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-700 font-black mt-0.5">•</span>
                      <span>
                        الحقول المعلّمة بعلامة (<span className="text-red-600 font-black">*</span>) إلزامية.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-700 font-black mt-0.5">•</span>
                      <span>بعد الانتهاء من تعبئة النموذج وإدخال البيانات، يُرجى إبلاغنا عبر واتساب بإتمام التقديم.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-700 font-black mt-0.5">•</span>
                      <span>سيتم مراجعة الطلبات والتواصل مع المرشحين المناسبين عبر واتساب.</span>
                    </li>
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={FORM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-navy-900 hover:bg-navy-800 text-white font-black text-sm px-5 py-3.5 rounded-xl shadow-md transition-all flex-1"
                    >
                      <span>فتح نموذج التقديم الإلكتروني</span>
                      <ArrowTopRightOnSquareIcon className="w-4 h-4 text-gold-400 shrink-0" />
                    </a>
                    <a
                      href={WHATSAPP_CONFIRM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-whatsapp justify-center text-sm px-5 py-3.5 rounded-xl flex-1"
                    >
                      <span>💬 إبلاغنا عبر واتساب بإتمام التقديم</span>
                    </a>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
      <FloatingActions />
    </>
  )
}
