import type { Metadata } from 'next'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingActions from '@/components/layout/FloatingActions'
import { siteConfig } from '@/data/siteConfig'

export const metadata: Metadata = {
  title: 'سياسة الخصوصية',
  description: 'سياسة خصوصية نبض للتمريض المنزلي بمركز وبندر دمياط: الحجز المباشر عبر WhatsApp، وعدم وجود نظام مواعيد أو سجل مرضى على الموقع، وإشعارات العروض الاختيارية.',
  alternates: { canonical: 'https://nabd-nursing.vercel.app/privacy-policy' },
  openGraph: {
    title: 'سياسة الخصوصية',
    description: 'كيف يتعامل نبض للتمريض المنزلي مع التواصل عبر WhatsApp والانضمام للفريق وإشعارات العروض والجديد.',
    url: 'https://nabd-nursing.vercel.app/privacy-policy',
    type: 'website',
  },
}

const sections = [
  {
    title: 'لا نظام حجز أو مواعيد أو سجل مرضى على الموقع',
    body: 'الموقع لا يحتوي على نظام حجز داخلي أو جدول مواعيد أو سجل مرضى أو كود مريض، ولا يخزن بيانات مرضى. الحجز والتنسيق يتم مباشرة عبر محادثة WhatsApp الرسمية أو الاتصال الهاتفي، وما ترسله هناك يخضع أيضًا لسياسة خصوصية WhatsApp.',
  },
  {
    title: 'بيانات التواصل والانضمام للفريق',
    body: 'عند التواصل عبر WhatsApp قد تشارك اسمك ورقمك ومنطقتك ونوع الخدمة وما يلزم لتنسيق زيارة آمنة. عند التقديم للانضمام للفريق عبر نموذج Google قد نطلب بيانات مهنية ووسيلة تواصل. لا ترسل صور مستندات أو بيانات طبية حساسة إلا عند طلبها صراحة ولغرض واضح.',
  },
  {
    title: 'إشعارات العروض والجديد الاختيارية',
    body: 'إذا فعّلت الإشعارات بموافقتك الصريحة، نستخدم رمز إشعارات الجهاز للاشتراك في موضوع عام لعروض نبض والجديد فقط. لا يرتبط الاشتراك بحجز أو موعد أو ملف مريض، ولا نخزن رمز الجهاز في قاعدة بيانات خاصة بنا. يمكنك إيقاف الإشعارات من زر الجرس أو من إعدادات المتصفح في أي وقت.',
  },
  {
    title: 'مقدمو الخدمات',
    body: 'قد تمر البيانات عبر خدمات نستخدمها للتشغيل مثل WhatsApp وGoogle Forms وFirebase Cloud Messaging للإشعارات الاختيارية وVercel لاستضافة الموقع وأدوات قياس عند تفعيلها. يخضع تعامل كل خدمة لسياسة الخصوصية الخاصة بها، ونقتصر على مشاركة الحد الأدنى اللازم.',
  },
  {
    title: 'الاحتفاظ والأمان وحقوقك',
    body: 'لا نحتفظ بسجل مرضى على الموقع. يمكنك طلب معرفة البيانات المرتبطة برقمك في محادثات التواصل أو تصحيحها أو حذفها متى لم يكن الاحتفاظ بها لازمًا لخدمة جارية أو التزام إداري. لا توجد وسيلة نقل أو تخزين إلكترونية آمنة بنسبة مطلقة.',
  },
  {
    title: 'التخزين المحلي وقياس الاستخدام',
    body: 'قد يستخدم الموقع تخزينًا محليًا لتذكر اختيارك بشأن الإشعارات أو تشغيل التطبيق، وأدوات قياس لفهم استخدام الصفحات. لا يستخدم التخزين المحلي لإنشاء ملف مريض أو جدول مواعيد.',
  },
  {
    title: 'الطوارئ',
    body: 'الموقع وWhatsApp ليسا بديلًا عن الإسعاف. في الحالات المهددة للحياة اتصل بالإسعاف 123 فورًا ولا تنتظر ردًا عبر الموقع.',
  },
]

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="min-h-screen bg-slate-50 pb-28 pt-10 sm:pb-20">
        <section className="section-container max-w-3xl">
          <h1 className="text-3xl font-black text-navy-900">سياسة الخصوصية</h1>
          <p className="mt-3 leading-relaxed text-slate-700">
            آخر تحديث: 1 يناير 2027. توضح هذه السياسة كيف يتعامل {siteConfig.brand.name} مع بياناتك عند استخدام الموقع أو الحجز المباشر عبر WhatsApp أو التقديم للانضمام للفريق أو تفعيل إشعارات العروض والجديد.
          </p>
          <div className="mt-8 space-y-4">
            {sections.map((section) => (
              <article key={section.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-xl font-black text-navy-800">{section.title}</h2>
                <p className="mt-2 leading-relaxed text-slate-700">{section.body}</p>
              </article>
            ))}
          </div>
          <p className="mt-8 rounded-2xl bg-navy-50 p-5 font-bold text-navy-800">
            للتواصل بشأن الخصوصية: <a className="underline" href={`tel:${siteConfig.contact.phoneE164}`}>{siteConfig.contact.phone}</a>
          </p>
        </section>
      </main>
      <Footer />
      <FloatingActions />
    </>
  )
}
