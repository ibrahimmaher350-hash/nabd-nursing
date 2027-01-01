import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingActions from '@/components/layout/FloatingActions'

import { getFeedPosts } from '@/lib/providers/BloggerProvider'
import { ArrowRightIcon } from '@heroicons/react/24/solid'
import { siteConfig } from '@/data/siteConfig'

export const metadata: Metadata = {
  title: 'المدونة الصحية',
  description: 'مقالات ونصائح صحية من مدونة نبض للتمريض المنزلي في دمياط.',
  alternates: { canonical: 'https://nabd-nursing.vercel.app/blog' },
}

export const revalidate = 3600

export default async function BlogPage() {
  // المقالات تُقرأ من خلاصة المدونة العامة (بدون مفتاح) وتُعرض داخل الموقع
  const posts = await getFeedPosts(siteConfig.social.blogger, 12)
  const dateFormat = new Intl.DateTimeFormat('ar-EG-u-nu-latn', { dateStyle: 'long' })

  return (
    <>
      <Header />
      <main id="main-content">
        <section className="bg-gradient-primary py-8 sm:py-12">
          <div className="section-container">
            {/* Top Back Navigation */}
            <div className="flex items-center justify-between mb-6 max-w-3xl mx-auto">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-white/80 hover:text-white bg-white/10 hover:bg-white/20 border border-white/20 px-3.5 py-2.5 rounded-xl transition-all group"
              >
                <ArrowRightIcon className="w-4 h-4 text-gold-400 transition-transform group-hover:translate-x-1" />
                <span>العودة للرئيسية</span>
              </Link>
              <Link
                href="/services"
                className="text-xs font-bold text-gold-300 hover:text-gold-200 hover:underline"
              >
                تصفح الخدمات 🩺
              </Link>
            </div>

            <div className="text-center">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
                المدونة الصحية
              </h1>
              <p className="text-white/70 text-base max-w-md mx-auto">
                نصائح ومعلومات صحية مفيدة من مدونة نبض للتمريض المنزلي
              </p>

            </div>
          </div>
        </section>

        <section className="bg-white">
          <div className="section-container section-padding">
            {posts.length === 0 ? (
              <p className="text-center text-sm text-slate-600">
                المقالات مش متاحة دلوقتي. جرّب تاني بعد شوية.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {posts.map((post) => (
                  <Link
                    key={post.id}
                    href={`/blog/${post.id}`}
                    className="nabd-card bg-white border border-medical-border overflow-hidden flex flex-col hover:shadow-card-lg transition-all"
                  >
                    {post.thumbnail && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={post.thumbnail}
                        alt=""
                        loading="lazy"
                        className="w-full h-40 object-cover"
                      />
                    )}
                    <div className="p-4 flex flex-col gap-2 flex-1">
                      <p className="text-[11px] font-bold text-medical-muted">
                        {dateFormat.format(new Date(post.publishedAt))}
                      </p>
                      <h2 className="text-sm sm:text-base font-black text-navy-800 leading-snug line-clamp-2">
                        {post.title}
                      </h2>
                      <p className="text-xs text-medical-muted line-clamp-3 leading-relaxed">{post.summary}</p>
                      <span className="mt-auto text-xs font-black text-gold-600">اقرا المقال كامل →</span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
      <FloatingActions />
    </>
  )
}
