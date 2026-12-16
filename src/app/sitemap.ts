import type { MetadataRoute } from 'next'
import { services } from '@/data/services'

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://nabd-nursing.vercel.app'

// تاريخ آخر تحديث فعلي للمحتوى (يُحدَّث مع كل دفعة تعديلات على المحتوى).
// استخدام تاريخ ثابت أدق من new Date() لأن lastmod اللي بيتغير كل طلب بيتجاهله جوجل.
const CONTENT_UPDATED = new Date('2026-12-17T00:00:00.000Z')

export default function sitemap(): MetadataRoute.Sitemap {
  const currentDate = CONTENT_UPDATED

  // 1. Static Canonical Main Routes (Only 200 OK indexable pages, no redirects)
  const mainRoutes: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/services`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/booking`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/medical-guide`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/reviews`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/faq`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${BASE_URL}/join-us`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/medical-disclaimer`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ]

  // 2. Dynamic Service Detail Pages
  const serviceRoutes: MetadataRoute.Sitemap = services
    .filter((s) => s.active)
    .map((service) => ({
      url: `${BASE_URL}/services/${service.slug}`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.85,
    }))

  return [...mainRoutes, ...serviceRoutes]
}
