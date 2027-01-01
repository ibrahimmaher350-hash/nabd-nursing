import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingActions from '@/components/layout/FloatingActions'
import BlogSection from '@/components/sections/BlogSection'
import { getBlogProvider } from '@/lib/providers/BloggerProvider'
import { ArrowRightIcon } from '@heroicons/react/24/solid'
import { siteConfig } from '@/data/siteConfig'

export const metadata: Metadata = {
  title: 'المدونة الصحية',
  openGraph: { title: 'المدونة الصحية', description: siteConfig.descriptions.blog, url: siteConfig.officialLinks.blog, type: 'website' },
  description: siteConfig.descriptions.blog,
  alternates: { canonical: 'https://nabd-nursing.vercel.app/blog' },
}

export const revalidate = 3600

export default async function BlogPage() {
  const provider = getBlogProvider()
  const posts = await provider.getPosts(9)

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
                {siteConfig.descriptions.blog}
              </p>
            </div>
          </div>
        </section>

        <BlogSection posts={posts} />
      <p className="section-container pb-10 text-center text-sm text-slate-700">هذه المدونة الداخلية تعرض مقالات نبض الصحية، والأرشيف الأصلي متاح على <a className="font-bold text-navy-800 underline" href={siteConfig.officialLinks.blogger} target="_blank" rel="noopener noreferrer">أرشيف المدونة على Blogger</a>.</p></main>
      <Footer />
      <FloatingActions />
    </>
  )
}
