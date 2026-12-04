import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRightIcon,
  ArrowTopRightOnSquareIcon,
  CheckCircleIcon,
  ClipboardDocumentCheckIcon,
  DocumentTextIcon,
  ExclamationCircleIcon,
  IdentificationIcon,
  PhotoIcon,
  AcademicCapIcon,
  UserGroupIcon,
} from '@heroicons/react/24/solid'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingActions from '@/components/layout/FloatingActions'
import { siteConfig } from '@/data/siteConfig'

const FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdyT3OVdZzQlmh79HGhGx3XcSXTv8tsPFcvVWVEla_VRlcYEA/viewform'

const WHATSAPP_CONFIRM_URL = `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
  'السلام عليكم أستاذ إبراهيم، تم تعبئة نموذج التقديم الإلكتروني للانضمام إلى فريق نبض للتمريض المنزلي بنجاح.'
)}`

const WHATSAPP_INQUIRY_URL = `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
  'السلام عليكم، لدي استفسار بخصوص التقديم للانضمام إلى فريق نبض للتمريض المنزلي.'
)}`

export const metadata: Metadata = {
  title: 'انضم لفريقنا | نبض للتمريض المنزلي',
  description:
    'التقديم الإلكتروني للانضمام إلى فريق نبض للتمريض المنزلي بدمياط — نموذج التقديم، المستندات المطلوبة، والتواصل عبر واتساب.',
  alternates: { canonical: 'https://nabd-nursing.vercel.app/join-us' },
  openGraph: {
    title: 'انضم لفريقنا | نبض للتمريض المنزلي',
    description:
      'نشكركم على اهتمامكم بالانضمام إلى فريق نبض للتمريض المنزلي. قدّم الآن عبر نموذج التقديم الإلكتروني.',
    url: 'https://nabd-nursing.vercel.app/join-us',
    type: 'website',
  },
}

const requiredDocs = [
  {
    icon: PhotoIcon,
    title: 'الصور الشخصية',
    desc: 'صورة شخصية حديثة وواضحة.',
  },
  {
    icon: IdentificationIcon,
    title: 'كارنيه النقابة',
    desc: 'صورة واضحة وسارية من كارنيه نقابة التمريض.',
  },
  {
    icon: DocumentTextIcon,
    title: 'السيرة الذاتية (CV)',
    desc: 'ملخص الخبرات السريرية والعملية السابقة.',
  },
  {
    icon: AcademicCapIcon,
    title: 'الشهادات والدورات التدريبية',
    desc: 'شهادات التخرج والدورات الطبية أو التمريضية المعتمدة.',
  },
]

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
            {/* ── الرسالة الافتتاحية الرسمية للتقديم ── */}
            <section
              className="nabd-card p-6 sm:p-8 bg-white border border-medical-border shadow-lg"
              aria-labelledby="join-message-heading"
            >
              <div className="flex items-center gap-3 pb-4 mb-5 border-b border-slate-100">
                <div className="w-11 h-11 rounded-2xl bg-navy-900 text-gold-400 flex items-center justify-center shrink-0 shadow-sm">
                  <ClipboardDocumentCheckIcon className="w-6 h-6" />
                </div>
                <div>
                  <h2 id="join-message-heading" className="text-lg sm:text-xl font-black text-navy-800">
                    دعوة التقديم الرسمي — نبض للتمريض المنزلي
                  </h2>
                  <p className="text-xs text-medical-muted font-medium">
                    يرجى قراءة التعليمات بعناية قبل تعبئة النموذج الإلكتروني
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-slate-800 text-sm sm:text-base leading-relaxed">
                <p className="text-base sm:text-lg font-medium text-navy-900">
                  نشكركم على اهتمامكم بالانضمام إلى فريق{' '}
                  <strong className="font-black text-navy-950">نبض للتمريض المنزلي</strong>.
                </p>

                <p>
                  يُرجى التكرّم بتعبئة نموذج التقديم الإلكتروني الآتي بدقة، مع إرفاق المستندات المطلوبة
                  (الصور الشخصية، كارنيه النقابة، السيرة الذاتية، الشهادات والدورات التدريبية):
                </p>

                {/* Form Link Box */}
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5">
                  <p className="font-extrabold text-navy-900 text-sm mb-2">رابط نموذج التقديم:</p>
                  <a
                    href={FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="block text-xs sm:text-sm font-bold text-blue-700 hover:text-blue-800 underline break-all mb-4 text-left"
                  >
                    {FORM_URL}
                  </a>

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

                {/* Inquiry & Signature */}
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-100">
                  <div className="flex items-center gap-2 text-sm sm:text-base">
                    <span className="font-bold text-navy-900">للاستفسار:</span>
                    <a
                      href={WHATSAPP_INQUIRY_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-black text-emerald-700 hover:text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl transition-colors"
                    >
                      <span dir="ltr">01001097896</span>
                      <span>(واتساب)</span>
                    </a>
                  </div>

                  <div className="text-sm text-navy-900 bg-slate-50 px-4 py-3 rounded-xl border border-slate-200/70">
                    <p className="text-slate-600 text-xs mb-0.5">وتفضلوا بقبول فائق الاحترام،</p>
                    <p className="font-black text-navy-900">الأستاذ/ إبراهيم ماهر</p>
                    <p className="text-xs font-bold text-gold-700">نبض للتمريض المنزلي</p>
                  </div>
                </div>
              </div>
            </section>

            {/* ── المستندات المطلوبة ── */}
            <section className="nabd-card p-6 sm:p-8 bg-white border border-medical-border shadow-md">
              <div className="flex items-center gap-2 mb-5">
                <CheckCircleIcon className="w-6 h-6 text-emerald-600 shrink-0" />
                <div>
                  <h2 className="text-base sm:text-lg font-black text-navy-800">
                    تأكد من تجهيز المستندات التالية قبل بدء النموذج
                  </h2>
                  <p className="text-xs text-medical-muted">
                    يفضل تجهيز صور واضحة أو ملفات PDF لسهولة رفعها داخل نموذج Google
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {requiredDocs.map((doc) => {
                  const Icon = doc.icon
                  return (
                    <div
                      key={doc.title}
                      className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200/80"
                    >
                      <div className="w-10 h-10 rounded-xl bg-navy-900/5 text-navy-800 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-gold-600" />
                      </div>
                      <div>
                        <h3 className="text-sm font-extrabold text-navy-900">{doc.title}</h3>
                        <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{doc.desc}</p>
                      </div>
                    </div>
                  )
                })}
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
