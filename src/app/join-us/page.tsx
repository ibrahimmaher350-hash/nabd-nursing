import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRightIcon, UserGroupIcon } from '@heroicons/react/24/solid'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingActions from '@/components/layout/FloatingActions'
import { siteConfig } from '@/data/siteConfig'
import { buildPageMetadata, webPageSchema } from '@/lib/seo'
import JsonLd from '@/components/seo/JsonLd'

const FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdyT3OVdZzQlmh79HGhGx3XcSXTv8tsPFcvVWVEla_VRlcYEA/viewform'

const jobPoints = [
  'نطاق التقديم: جميع محافظات مصر.',
  'المواعيد: بالاتفاق وفقًا لتوافرك.',
  'المقابل: يُحتسب عن كل زيارة.',
]

const benefits = [
  'تختار المواعيد والحالات المناسبة لك.',
  'تعمل في محافظتك والمنطقة الأقرب إليك دون سفر بعيد.',
  'تصلك تفاصيل المهمة اللازمة قبل الزيارة، مع الحفاظ على خصوصية المريض وعدم تداول بياناته الحساسة.',
  'تحصل على متابعة وتوجيه من الفريق عند الحالات الصعبة.',
  'نتولى الحجز والتنسيق، وتركز أنت على تقديم الرعاية التمريضية.',
]

const steps = [
  'املأ نموذج التقديم الإلكتروني.',
  'أبلغنا عبر واتساب بعد إتمام النموذج.',
  'نراجع الطلب ونتواصل معك عند الحاجة لاستكمال البيانات أو ترتيب مقابلة.',
]

const WHATSAPP_CONFIRM_URL = `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
  'السلام عليكم أ. إبراهيم، تم تعبئة نموذج التقديم الإلكتروني للانضمام إلى فريق نبض للتمريض المنزلي بنجاح.'
)}`

const WHATSAPP_INQUIRY_URL = `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
  'السلام عليكم، لدي استفسار بخصوص التقديم للانضمام إلى فريق نبض للتمريض المنزلي.'
)}`

export const metadata: Metadata = buildPageMetadata({
  title: 'انضم لفريق نبض للتمريض المنزلي',
  description:
    'التقديم الإلكتروني للانضمام إلى فريق نبض للتمريض المنزلي بدمياط — نموذج التقديم، المستندات المطلوبة، والتواصل عبر واتساب.',
  path: '/join-us',
})

export default function JoinUsPage() {
  return (
    <>
      <JsonLd data={webPageSchema({ name: 'انضم لفريق نبض للتمريض المنزلي', description: 'التقديم الإلكتروني للانضمام إلى فريق نبض للتمريض المنزلي بدمياط — نموذج التقديم، المستندات المطلوبة، والتواصل عبر واتساب.', path: '/join-us', breadcrumb: [{ name: 'الرئيسية', path: '/' }, { name: 'انضم لفريقنا', path: '/join-us' }] })} />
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
                فرصة للعمل ضمن فريق نبض للتمريض المنزلي في محافظتك وقرب محل إقامتك، والتقديم متاح من جميع محافظات مصر.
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
              <p className="text-sm sm:text-base text-slate-800 leading-relaxed mb-4">
                إذا كنت خريج كلية أو معهد أو مدرسة تمريض حكومية، وترغب في تقديم الرعاية التمريضية داخل منزل المريض، يمكنك التقديم من هنا:
              </p>

              <a
                href={FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="block w-full text-center bg-navy-900 hover:bg-navy-800 text-white font-bold text-sm sm:text-base px-4 py-3.5 rounded-xl shadow-md transition-all mb-6"
              >
                املأ نموذج التقديم
              </a>

              <p className="text-sm sm:text-base text-slate-800 leading-relaxed mb-3">
                تشمل مهام الزيارات المنزلية: الحقن، والعناية بالجروح وتغيير الضمادات، والقسطرة، وأنابيب التغذية، ورعاية كبار السن، وفقًا لتعليمات الطبيب المعالج.
              </p>

              <ul className="space-y-2 text-sm sm:text-base text-slate-800 leading-relaxed list-none mb-6">
                {jobPoints.map((point) => (
                  <li key={point} className="flex gap-2"><span className="text-gold-600" aria-hidden="true">•</span><span>{point}</span></li>
                ))}
              </ul>

              <h3 className="text-base sm:text-lg font-black text-navy-900 mb-3">
                مميزات العمل مع نبض
              </h3>

              <ul className="space-y-2 text-sm sm:text-base text-slate-800 leading-relaxed list-none mb-6">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex gap-2"><span className="text-gold-600" aria-hidden="true">✓</span><span>{benefit}</span></li>
                ))}
              </ul>

              <p className="text-sm sm:text-base text-slate-800 leading-relaxed mb-6">
                🔹 المطلوب: كارنيه النقابة وصورة المؤهل.
                <br />
                📩 املأ نموذج التقديم وهنكلمك.
              </p>

              <p className="text-sm text-slate-600 leading-relaxed pt-4 border-t border-slate-100">
                إذا كنت تعرف ممرضًا أو ممرضة من خريجي التمريض الحكومي يبحث عن فرصة مماثلة، شارك معه{' '}
                <a
                  href={FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-navy-700 font-bold underline hover:text-navy-900"
                >
                  رابط نموذج التقديم للانضمام إلى فريق نبض
                </a>
                .
              </p>

              <a
                href={WHATSAPP_CONFIRM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp w-full justify-center text-sm sm:text-base px-5 py-3.5 mt-6"
              >
                <span>💬 إبلاغنا عبر واتساب بإتمام التقديم</span>
              </a>
            </section>

          </div>
        </div>
      <p className="section-container max-w-4xl pb-10 pt-6 text-center text-sm leading-relaxed text-slate-700">بإرسال نموذج التقديم فأنت توافق على استخدام بياناتك لمراجعة طلب الانضمام والتواصل معك، وفق <a className="font-bold text-navy-800 underline" href="/privacy-policy">سياسة الخصوصية</a>. لا ترسل بيانات مرضى أو معلومات طبية حساسة في النموذج.</p></main>

      <Footer />
      <FloatingActions />
    </>
  )
}
