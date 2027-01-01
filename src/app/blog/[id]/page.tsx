import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingActions from '@/components/layout/FloatingActions'
import { getFeedPost } from '@/lib/providers/BloggerProvider'
import { siteConfig } from '@/data/siteConfig'
import { ArrowRightIcon } from '@heroicons/react/24/solid'

export const revalidate = 1800

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const post = await getFeedPost(siteConfig.social.blogger, params.id)
  if (!post) return { title: 'مقال غير موجود' }
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `${siteConfig.brand.url}/blog/${post.id}` },
    openGraph: {
      title: post.title,
      description: post.summary,
      type: 'article',
      images: post.thumbnail ? [post.thumbnail] : undefined,
    },
  }
}

export default async function BlogPostPage({ params }: { params: { id: string } }) {
  const post = await getFeedPost(siteConfig.social.blogger, params.id)
  if (!post) notFound()

  const dateFormat = new Intl.DateTimeFormat('ar-EG-u-nu-latn', { dateStyle: 'long' })

  return (
    <>
      <Header />
      <main id="main-content" className="bg-slate-50 pb-16">
        <section className="bg-gradient-primary py-8 sm:py-10">
          <div className="section-container max-w-3xl">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-white/80 hover:text-white bg-white/10 hover:bg-white/20 border border-white/20 px-3.5 py-2.5 rounded-xl transition-all"
            >
              <ArrowRightIcon className="w-4 h-4 text-gold-400" />
              <span>كل المقالات</span>
            </Link>
            <h1 className="mt-4 text-xl sm:text-3xl font-black text-white leading-snug">{post.title}</h1>
            <p className="mt-2 text-xs sm:text-sm text-white/70 font-bold">
              {dateFormat.format(new Date(post.publishedAt))}
            </p>
          </div>
        </section>

        <article className="section-container max-w-3xl py-8">
          <div className="nabd-card bg-white border border-medical-border p-5 sm:p-8">
            <div
              className="blog-article text-sm sm:text-base leading-loose text-slate-800 [&_h2]:text-lg [&_h2]:font-black [&_h2]:text-navy-800 [&_h2]:mt-5 [&_h2]:mb-2 [&_h3]:font-black [&_h3]:text-navy-800 [&_h3]:mt-4 [&_h3]:mb-2 [&_ul]:list-disc [&_ul]:ps-6 [&_ol]:list-decimal [&_ol]:ps-6 [&_img]:rounded-xl [&_img]:my-3 [&_img]:max-w-full [&_a]:text-gold-700 [&_a]:underline [&_blockquote]:border-s-4 [&_blockquote]:border-gold-300 [&_blockquote]:ps-4 [&_blockquote]:text-slate-600"
              // المحتوى من مدونة نبض الرسمية بعد تنضيفه من السكربتات والأحداث
              dangerouslySetInnerHTML={{ __html: post.content ?? '' }}
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={`https://wa.me/${siteConfig.contact.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-sm px-5 py-3"
            >
              استفسر عن خدمة تمريض منزلية
            </a>
            <Link href="/services" className="btn-secondary text-sm px-5 py-3">
              تصفح الخدمات
            </Link>
          </div>
        </article>
      </main>
      <Footer />
      <FloatingActions />
    </>
  )
}
