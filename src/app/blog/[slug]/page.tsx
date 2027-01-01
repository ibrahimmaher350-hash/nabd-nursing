import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRightIcon } from '@heroicons/react/24/solid'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingActions from '@/components/layout/FloatingActions'
import JsonLd from '@/components/seo/JsonLd'
import { getBlogProvider } from '@/lib/providers/BloggerProvider'
import { buildPageMetadata, webPageSchema } from '@/lib/seo'

export const revalidate = 3600

interface Props {
  params: { slug: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getBlogProvider().getPostBySlug(decodeURIComponent(params.slug))
  if (!post) return buildPageMetadata({ title: 'المقال غير موجود', description: 'المقال المطلوب غير متاح حاليًا في مدونة نبض.', path: '/blog', index: false })
  return buildPageMetadata({
    title: post.title,
    description: post.summary || post.title,
    path: `/blog/${post.slug}`,
    type: 'article',
    image: post.thumbnail,
    imageAlt: `صورة مقال: ${post.title}`,
    keywords: post.labels,
  })
}

export default async function BlogPostPage({ params }: Props) {
  const post = await getBlogProvider().getPostBySlug(decodeURIComponent(params.slug))
  if (!post) notFound()

  const date = post.publishedAt
    ? new Intl.DateTimeFormat('ar-EG-u-nu-latn', { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(post.publishedAt))
    : ''

  return (
    <>
      <JsonLd data={webPageSchema({ type: 'MedicalWebPage', name: post.title, description: post.summary, path: `/blog/${post.slug}`, breadcrumb: [{ name: 'الرئيسية', path: '/' }, { name: 'المدونة الصحية', path: '/blog' }, { name: post.title, path: `/blog/${post.slug}` }] })} />
      <Header />
      <main id="main-content" className="bg-white pb-24 sm:pb-16">
        <article className="section-container max-w-3xl py-8 sm:py-12">
          <Link href="/blog" className="mb-6 inline-flex items-center gap-1.5 text-sm font-bold text-navy-800 hover:underline">
            <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
            العودة إلى المدونة
          </Link>

          {post.labels && post.labels.length > 0 && (
            <div className="mb-3 flex flex-wrap gap-1.5">
              {post.labels.slice(0, 4).map((label) => <span key={label} className="badge-navy text-xs">{label}</span>)}
            </div>
          )}

          <h1 className="text-2xl font-black leading-snug text-navy-900 sm:text-3xl">{post.title}</h1>
          {date && <p className="mt-3 text-sm text-medical-muted">نُشر في {date}</p>}

          {post.thumbnail && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={post.thumbnail} alt={`صورة مقال: ${post.title}`} className="mt-6 aspect-video w-full rounded-2xl object-cover" loading="eager" decoding="async" referrerPolicy="no-referrer" />
          )}

          {post.contentHtml ? (
            <div
              className="mt-7 space-y-4 text-base leading-loose text-slate-800 [&_a]:font-bold [&_a]:text-navy-800 [&_a]:underline [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-black [&_h2]:text-navy-900 [&_h3]:mt-6 [&_h3]:text-lg [&_h3]:font-black [&_h3]:text-navy-900 [&_img]:mx-auto [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-2xl [&_li]:ms-5 [&_li]:list-disc [&_p]:leading-loose [&_table]:w-full [&_table]:overflow-x-auto"
              dangerouslySetInnerHTML={{ __html: post.contentHtml }}
            />
          ) : (
            <p className="mt-7 text-base leading-loose text-slate-800">{post.summary}</p>
          )}

          <div className="mt-10 rounded-2xl border border-medical-border bg-slate-50 p-5 text-sm leading-relaxed text-slate-700">
            <p>المحتوى توعوي عام ومش بديل عن فحص الطبيب.</p>
            <p className="mt-2">
              المصدر الأصلي:{' '}
              <a href={post.url} target="_blank" rel="noopener noreferrer" className="font-bold text-navy-800 underline">
                مدونة نبض على Blogger
              </a>
            </p>
          </div>
        </article>
      </main>
      <Footer />
      <FloatingActions />
    </>
  )
}
