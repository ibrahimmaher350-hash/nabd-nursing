import type { MetadataRoute } from 'next'
import { services } from '@/data/services'
import { absoluteUrl } from '@/lib/seo'
import { getBlogProvider } from '@/lib/providers/BloggerProvider'

/**
 * Canonical, indexable, 200-OK routes only (no redirects, no /offline,
 * no API routes, no query-string variants such as /booking?service=).
 *
 * No lastModified: stamping every URL with "now" on each request is a
 * false freshness signal that Google learns to ignore. Omit it until
 * real per-page modification dates exist.
 */
const MAIN_ROUTES: Array<{
  path: string
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency']
  priority: number
}> = [
  { path: '/', changeFrequency: 'daily', priority: 1.0 },
  { path: '/services', changeFrequency: 'weekly', priority: 0.95 },
  { path: '/nursing-damietta', changeFrequency: 'weekly', priority: 0.95 },
  { path: '/booking', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/medical-guide', changeFrequency: 'weekly', priority: 0.9 },
  {
    path: '/medical-guide/patient-recommendations',
    changeFrequency: 'monthly',
    priority: 0.85,
  },
  { path: '/reviews', changeFrequency: 'weekly', priority: 0.85 },
  { path: '/blog', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/join-us', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/about', changeFrequency: 'monthly', priority: 0.75 },
  { path: '/contact', changeFrequency: 'monthly', priority: 0.75 },
  { path: '/medical-disclaimer', changeFrequency: 'monthly', priority: 0.5 },
  { path: '/privacy-policy', changeFrequency: 'yearly', priority: 0.4 },
]

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const mainRoutes: MetadataRoute.Sitemap = MAIN_ROUTES.map((route) => ({
    url: absoluteUrl(route.path),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    alternates: {
      languages: {
        'ar-EG': absoluteUrl(route.path),
        'x-default': absoluteUrl(route.path),
      },
    },
  }))

  const serviceRoutes: MetadataRoute.Sitemap = services
    .filter((s) => s.active)
    .map((service) => ({
      url: absoluteUrl(`/services/${service.slug}`),
      changeFrequency: 'weekly' as const,
      priority: 0.85,
      alternates: {
        languages: {
          'ar-EG': absoluteUrl(`/services/${service.slug}`),
          'x-default': absoluteUrl(`/services/${service.slug}`),
        },
      },
    }))

  const posts = await getBlogProvider().getPosts(50)
  const blogRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    ...(post.publishedAt ? { lastModified: new Date(post.publishedAt) } : {}),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
    alternates: {
      languages: {
        'ar-EG': absoluteUrl(`/blog/${post.slug}`),
        'x-default': absoluteUrl(`/blog/${post.slug}`),
      },
    },
  }))

  return [...mainRoutes, ...serviceRoutes, ...blogRoutes]
}
