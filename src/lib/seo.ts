/**
 * lib/seo.ts — نبض للتمريض المنزلي
 * Single builder for per-page metadata (canonical, Open Graph for
 * Facebook/WhatsApp, Twitter/X cards, robots) and page-level
 * Schema.org (WebPage + BreadcrumbList), so every route ships a
 * complete, consistent, page-specific head instead of inheriting
 * the homepage title/description when shared.
 */

import type { Metadata } from 'next'
import { siteConfig } from '@/data/siteConfig'

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://nabd-nursing.vercel.app'
).replace(/\/$/, '')

/** Absolute canonical URL for a site path ('/' stays the bare origin + '/'). */
export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path
  const clean = path.startsWith('/') ? path : `/${path}`
  return clean === '/' ? `${SITE_URL}/` : `${SITE_URL}${clean}`
}

export interface PageSeoInput {
  /** Page title. If it already contains the brand name it is used as-is
   *  (absolute); otherwise the root title template appends the brand. */
  title: string
  description: string
  /** Site path, e.g. '/services'. Used for canonical + og:url. */
  path: string
  keywords?: string[]
  type?: 'website' | 'article'
  /** Share image path; defaults to the 1200x630 brand image. */
  image?: string
  imageAlt?: string
  /** Set false for utility pages (offline, 404). */
  index?: boolean
}

export function buildPageMetadata(input: PageSeoInput): Metadata {
  const url = absoluteUrl(input.path)
  const image = input.image ?? siteConfig.seo.ogImage
  const imageAlt = input.imageAlt ?? siteConfig.seo.ogImageAlt
  const titleHasBrand = input.title.includes(siteConfig.brand.name)
  const socialTitle = titleHasBrand
    ? input.title
    : `${input.title} | ${siteConfig.brand.name}`
  const index = input.index ?? true

  return {
    title: titleHasBrand ? { absolute: input.title } : input.title,
    description: input.description,
    ...(input.keywords ? { keywords: input.keywords } : {}),
    alternates: {
      canonical: url,
      languages: {
        'ar-EG': url,
        'x-default': url,
      },
    },
    openGraph: {
      type: input.type ?? 'website',
      locale: 'ar_EG',
      url,
      siteName: siteConfig.brand.name,
      title: socialTitle,
      description: input.description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: imageAlt,
          type: 'image/jpeg',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description: input.description,
      images: [{ url: image, alt: imageAlt }],
    },
    robots: index
      ? {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
          },
        }
      : { index: false, follow: true },
  }
}

export interface BreadcrumbItem {
  name: string
  path: string
}

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

export interface WebPageSchemaInput {
  /** Schema.org page type, e.g. WebPage, AboutPage, ContactPage,
   *  CollectionPage, MedicalWebPage. */
  type?: string
  name: string
  description: string
  path: string
  breadcrumb?: BreadcrumbItem[]
}

/** WebPage node linked to the site-wide WebSite + organization graph. */
export function webPageSchema(input: WebPageSchemaInput) {
  const url = absoluteUrl(input.path)
  return {
    '@context': 'https://schema.org',
    '@type': input.type ?? 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: input.name,
    description: input.description,
    inLanguage: 'ar-EG-u-nu-latn',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: absoluteUrl(siteConfig.seo.ogImage),
      width: 1200,
      height: 630,
    },
    ...(input.breadcrumb
      ? {
          breadcrumb: {
            '@type': 'BreadcrumbList',
            itemListElement: input.breadcrumb.map((item, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: item.name,
              item: absoluteUrl(item.path),
            })),
          },
        }
      : {}),
  }
}
