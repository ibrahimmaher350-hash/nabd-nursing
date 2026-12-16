/**
 * app/faq/page.tsx — نبض للتمريض المنزلي
 * صفحة الأسئلة الشائعة — محتوى ثابت (Server Component) قابل للفهرسة،
 * ومكتوب بصيغة سؤال/جواب واضحة لتقتبسه محركات البحث ومساعدات الذكاء الاصطناعي.
 */

import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingActions from '@/components/layout/FloatingActions'
import { ArrowRightIcon, PhoneIcon } from '@heroicons/react/24/solid'
import { siteConfig, getWhatsAppUrl } from '@/data/siteConfig'

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://nabd-nursing.vercel.app'

export const metadata: Metadata = {
  title: 'الأسئلة الشائعة عن التمريض المنزلي في دمياط',
  description:
    'أجوبة واضحة عن خدمة التمريض المنزلي في دمياط: مواعيد العمل، طريقة الحجز، الخدمات المتاحة، الأسعار، المستلزمات، ومناطق التغطية — من نبض للتمريض المنزلي.',
  alternates: { canonical: `${BASE_URL}/faq` },
  openGraph: {
    title: 'الأسئلة الشائعة عن التمريض المنزلي في دمياط | نبض',
    description:
      'مواعيد العمل، الحجز، الخدمات، الأسعار، ومناطق التغطية — أجوبة مباشرة من نبض للتمريض المنزلي في دمياط.',
    url: `${BASE_URL}/faq`,
    type: 'website',
    images: [
      {
        url: '/og-image-1200x630.jpg',
        width: 1200,
        height: 630,
        alt: 'نبض للتمريض المنزلي في دمياط',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'الأسئلة الشائعة عن التمريض المنزلي في دمياط | نبض',
    description:
      'مواعيد العمل، الحجز، الخدمات، الأسعار، ومناطق التغطية — أجوبة مباشرة من نبض للتمريض المنزلي في دمياط.',
    images: ['/og-image-1200x630.jpg'],
  },
}

type QA = { q: string; a: string }

const faqs: QA[] = [
  {
    q: 'إيه هي خدمة نبض للتمريض المنزلي؟',
    a: 'نبض خدمة تمريض ورعاية صحية منزلية في محافظة دمياط، بيقوم عليها أخصائي التمريض إبراهيم ماهر. الخدمة بتوصل للمريض في بيته: حقن، محاليل وريدية، غيار جروح، قسطرة بولية، رايل تغذية، سحب عينات تحاليل، ورعاية كبار السن.',
  },
  {
    q: 'الخدمة متاحة في أي مناطق؟',
    a: 'التغطية الأساسية مركز وبندر دمياط: وسط البلد، السنانية، السيالة، الشعراء، الأعصر، شطا، المنيا، عزب النهضة، حارة البرج، دمياط الجديدة، رأس البر، عزبة البرج، كفر البطيخ، فارسكور، الروضة، الزرقا، وكفر سعد. لو منطقتك خارج القائمة، كلّمنا على واتساب ونأكدلك.',
  },
  {
    q: 'إيه مواعيد العمل؟',
    a: 'الزيارات الرسمية من 8 صباحًا لحد 12 منتصف الليل. خارج المواعيد دي بنستقبل الحالات الطارئة على واتساب فقط.',
  },
  {
    q: 'إزاي أحجز زيارة تمريضية؟',
    a: 'الحجز عبر واتساب على 01001097896 أو بالاتصال المباشر، أو من صفحة الحجز على الموقع. ابعت الاسم، العنوان، نوع الخدمة، ورقم تليفون للتواصل، وهنأكدلك الموعد.',
  },
  {
    q: 'إيه الخدمات التمريضية المتاحة في البيت؟',
    a: 'جميع أنواع الحقن (عضل، وريد، تحت الجلد)، تركيب المحاليل والكانيولا، تركيب وتغيير القسطرة البولية، غيار الجروح والحروق وقرح الفراش وإزالة الغرز، تركيب أنبوبة التغذية (الرايل)، سحب عينات التحاليل من البيت، جلسات النيبولايزر، قياس العلامات الحيوية، ورعاية كبار السن وما بعد العمليات.',
  },
  {
    q: 'السعر بيتحدد إزاي؟',
    a: 'السعر بيختلف حسب نوع الإجراء وحالة المريض ومنطقة الزيارة، والمناطق الأبعد عن مركز دمياط عليها رسوم انتقال. الأسعار الاسترشادية لكل خدمة منشورة على صفحة الخدمات، والسعر النهائي بيتأكد قبل الزيارة.',
  },
  {
    q: 'هل محتاج وصفة طبية؟',
    a: 'بعض الخدمات زي المحاليل والأدوية الوريدية بتحتاج توجيه طبي لضمان سلامة المريض. الحقن والغيارات البسيطة مش شرط، وبنراجع معاك التفاصيل قبل الزيارة.',
  },
  {
    q: 'هل المستلزمات الطبية متوفرة؟',
    a: 'السعر بيغطي الخدمة المهنية والتعقيم. لو محتاج مستلزمات (سرنجات، محاليل، غيارات، قسطرة)، بنوفرها بسعر الصيدلية الفعلي، أو تقدر تجهزها بنفسك.',
  },
  {
    q: 'مين اللي بيعمل الزيارة؟',
    a: 'أخصائي التمريض إبراهيم ماهر وفريق نبض، بزيارة منزلية بمعايير مكافحة العدوى، ومتابعة لحالة المريض بعد الإجراء.',
  },
  {
    q: 'هل ينفع أحجز لمريض مسن أو طريح فراش؟',
    a: 'أيوه. رعاية كبار السن وطريحي الفراش من أساسيات الخدمة: متابعة العلامات الحيوية، تغيير الوضعيات، العناية بالجلد وقرح الفراش، ومتابعة الأدوية والمواعيد.',
  },
  {
    q: 'هل ينفع أحجز لأحد أفراد أسرتي؟',
    a: 'أيوه، أي فرد من العائلة يقدر يحجز وينسّق الزيارة نيابة عن المريض، بشرط توضيح بيانات المريض وعنوان الزيارة.',
  },
  {
    q: 'هل في خدمة سحب تحاليل من البيت؟',
    a: 'أيوه، بنسحب عينات الدم وسوائل الجسم من البيت، والعينة بتتنقل بسرعة لمعامل التحاليل في دمياط، والنتائج بتتسلم للمريض.',
  },
  {
    q: 'إيه اللي أحتاجه قبل الزيارة؟',
    a: 'جهّز مكان هادي وإضاءة كويسة، وروشتة الطبيب لو موجودة، وتقرير الحالة أو نتيجة التحاليل الأخيرة لو متوفرة، وبيانات الأدوية اللي المريض بياخدها.',
  },
  {
    q: 'هل الخدمة متاحة بعد العمليات الجراحية؟',
    a: 'أيوه، بنعمل غيار جروح العمليات، إزالة الغرز والدبابيس، متابعة الكانيولا والمحاليل، ورعاية المريض في فترة النقاهة في البيت.',
  },
  {
    q: 'إزاي أقيّم الخدمة؟',
    a: 'تقدر تكتب رأيك على جوجل من صفحة التقييم على الموقع، أو تبعتلنا رأيك على واتساب. آراء المرضى منشورة على صفحة التقييمات.',
  },
]

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${BASE_URL}/faq#faqpage`,
  inLanguage: 'ar-EG',
  mainEntity: faqs.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: BASE_URL },
    { '@type': 'ListItem', position: 2, name: 'الأسئلة الشائعة', item: `${BASE_URL}/faq` },
  ],
}

const whatsappUrl = getWhatsAppUrl()

export default function FaqPage() {
  return (
    <>
      <Header />

      <main id="main-content" className="min-h-[85vh] bg-medical-gray pb-24 sm:pb-16">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />

        <section className="bg-gradient-primary py-8 sm:py-12 text-white">
          <div className="section-container">
            <div className="flex items-center justify-between mb-6 max-w-4xl mx-auto">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-white/80 hover:text-white bg-white/10 hover:bg-white/20 border border-white/20 px-3.5 py-1.5 rounded-xl transition-all group"
              >
                <ArrowRightIcon className="w-4 h-4 text-gold-400 transition-transform group-hover:translate-x-1" />
                <span>الصفحة الرئيسية</span>
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-gold-300 hover:text-gold-200 hover:underline"
              >
                💬 اسأل على واتساب
              </a>
            </div>

            <div className="text-center max-w-3xl mx-auto">
              <span className="inline-block bg-white/10 border border-white/20 text-gold-300 text-xs sm:text-sm font-bold px-4 py-1.5 rounded-full mb-3">
                تمريض منزلي في دمياط
              </span>
              <h1 className="!text-2xl sm:!text-3xl lg:!text-4xl font-extrabold text-white mb-3">
                الأسئلة الشائعة
              </h1>
              <p className="text-slate-200 text-sm sm:text-base font-medium">
                كل اللي بيتسأل عن خدمة التمريض المنزلي في دمياط: المواعيد، الحجز، الخدمات،
                الأسعار، ومناطق التغطية.
              </p>
            </div>
          </div>
        </section>

        <div className="section-container -mt-6">
          <div className="max-w-4xl mx-auto flex flex-col gap-4">
            {faqs.map((item, index) => (
              <article
                key={item.q}
                className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm"
              >
                <h2 className="font-extrabold text-navy-900 text-base sm:text-lg mb-2 flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-navy-50 text-navy-800 font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {index + 1}
                  </span>
                  <span>{item.q}</span>
                </h2>
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed pr-9">
                  {item.a}
                </p>
              </article>
            ))}

            <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm">
              <h2 className="font-extrabold text-navy-900 text-base sm:text-lg mb-3">
                بيانات التواصل الرسمية
              </h2>
              <ul className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-1">
                <li>
                  <strong>الاسم:</strong> {siteConfig.brand.name} (Nabd Home Nursing)
                </li>
                <li>
                  <strong>المنطقة:</strong> مركز وبندر دمياط — محافظة دمياط، مصر
                </li>
                <li>
                  <strong>التليفون وواتساب:</strong>{' '}
                  <a href={siteConfig.contact.callUrl} className="text-navy-800 font-bold underline">
                    {siteConfig.contact.phone}
                  </a>
                </li>
                <li>
                  <strong>الموقع:</strong>{' '}
                  <a href={BASE_URL} className="text-navy-800 font-bold underline">
                    nabd-nursing.vercel.app
                  </a>
                </li>
                <li>
                  <strong>مواعيد الزيارات الرسمية:</strong> 8 صباحًا – 12 منتصف الليل،
                  والطوارئ خارج المواعيد على واتساب.
                </li>
              </ul>
            </section>

            <div className="bg-gradient-primary rounded-2xl p-6 sm:p-8 text-center text-white">
              <h2 className="text-lg sm:text-xl font-extrabold mb-2">
                سؤالك مش موجود؟ اسألنا على واتساب
              </h2>
              <p className="text-slate-200 text-sm mb-5">
                رد سريع على استفساراتك وتأكيد المواعيد على{' '}
                {siteConfig.contact.phone}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-gradient-gold text-navy-900 font-extrabold px-6 py-3 rounded-xl shadow-gold"
                >
                  💬 احجز أو اسأل على واتساب
                </a>
                <a
                  href={siteConfig.contact.callUrl}
                  className="inline-flex items-center justify-center gap-2 bg-white/10 border border-white/25 text-white font-bold px-6 py-3 rounded-xl"
                >
                  <PhoneIcon className="w-4 h-4" />
                  اتصل الآن
                </a>
              </div>
              <p className="text-slate-300 text-xs mt-4">
                شوف كمان:{' '}
                <Link href="/services" className="underline font-bold">
                  الخدمات والأسعار
                </Link>{' '}
                ·{' '}
                <Link href="/booking" className="underline font-bold">
                  صفحة الحجز
                </Link>{' '}
                ·{' '}
                <Link href="/reviews" className="underline font-bold">
                  آراء المرضى
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <FloatingActions />
    </>
  )
}
