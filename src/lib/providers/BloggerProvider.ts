/**
 * lib/providers/BloggerProvider.ts — نبض للتمريض المنزلي
 * يجلب مقالات مدونة نبض الرسمية من خلاصة Blogger العامة تلقائيًا،
 * مع كاش ساعة واحدة، لعرضها وقراءتها داخل موقع نبض نفسه.
 * محتوى عام فقط؛ لا بيانات مرضى أو مواعيد.
 */

export interface BlogPost {
  id: string
  slug: string
  title: string
  /** رابط المقال الأصلي على Blogger (للمصدر فقط) */
  url: string
  summary: string
  contentHtml?: string
  thumbnail?: string
  publishedAt: string
  labels?: string[]
  author?: string
}

export interface BlogProvider {
  getPosts(count?: number): Promise<BlogPost[]>
  getPostBySlug(slug: string): Promise<BlogPost | null>
}

interface BloggerFeedEntry {
  id?: { $t?: string }
  title?: { $t?: string }
  published?: { $t?: string }
  content?: { $t?: string }
  summary?: { $t?: string }
  author?: Array<{ name?: { $t?: string } }>
  category?: Array<{ term?: string }>
  link?: Array<{ rel?: string; href?: string }>
  media$thumbnail?: { url?: string }
}

function stripHtml(html: string): string {
  return html
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim()
}

/** تنظيف HTML القادم من مدونة نبض الرسمية قبل عرضه داخل الموقع. */
export function sanitizeBlogHtml(html: string): string {
  return html
    .replace(/<(script|style|iframe|object|embed|form|link|meta|base)[\s\S]*?(?:<\/\1>|\/?>)/gi, '')
    .replace(/\son\w+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/(href|src)\s*=\s*(["'])\s*javascript:[\s\S]*?\2/gi, '$1="#"')
    .replace(/<a\s/gi, '<a rel="noopener noreferrer" ')
}

function slugFromUrl(url: string): string {
  try {
    const parts = new URL(url).pathname.split('/').filter(Boolean)
    return decodeURIComponent(parts[parts.length - 1] ?? '').replace(/\.html$/i, '')
  } catch {
    return ''
  }
}

function firstImage(html: string): string | undefined {
  const match = html.match(/<img[^>]+src=["']([^"']+)["']/i)
  return match?.[1]?.replace(/^http:/i, 'https:')
}

export class BloggerProvider implements BlogProvider {
  private readonly blogUrl: string

  constructor(config: { blogUrl: string }) {
    this.blogUrl = config.blogUrl.replace(/\/$/, '')
  }

  private async fetchFeed(count: number): Promise<BlogPost[]> {
    const feedUrl = `${this.blogUrl}/feeds/posts/default?alt=json&max-results=${count}`
    const res = await fetch(feedUrl, {
      next: { revalidate: 3600 },
      headers: { accept: 'application/json' },
    })
    if (!res.ok) throw new Error(`Blogger feed error: ${res.status}`)
    const data = (await res.json()) as { feed?: { entry?: BloggerFeedEntry[] } }
    return (data.feed?.entry ?? []).map((entry) => this.mapEntry(entry)).filter((p) => p.title && p.slug)
  }

  async getPosts(count = 12): Promise<BlogPost[]> {
    try {
      return await this.fetchFeed(count)
    } catch (err) {
      console.error('[BloggerProvider] Error fetching feed:', err)
      return []
    }
  }

  async getPostBySlug(slug: string): Promise<BlogPost | null> {
    try {
      const posts = await this.fetchFeed(50)
      return posts.find((post) => post.slug === slug) ?? null
    } catch {
      return null
    }
  }

  private mapEntry(entry: BloggerFeedEntry): BlogPost {
    const url = entry.link?.find((l) => l.rel === 'alternate')?.href ?? this.blogUrl
    const contentHtml = entry.content?.$t ?? ''
    const summarySource = entry.summary?.$t || contentHtml
    return {
      id: entry.id?.$t ?? url,
      slug: slugFromUrl(url),
      title: stripHtml(entry.title?.$t ?? ''),
      url,
      summary: stripHtml(summarySource).slice(0, 220),
      contentHtml: sanitizeBlogHtml(contentHtml),
      thumbnail: entry.media$thumbnail?.url?.replace(/^http:/i, 'https:') ?? firstImage(contentHtml),
      publishedAt: entry.published?.$t ?? '',
      labels: entry.category?.map((c) => c.term).filter(Boolean) as string[] | undefined,
      author: entry.author?.[0]?.name?.$t,
    }
  }
}

import { siteConfig } from '@/data/siteConfig'

let _blogProvider: BlogProvider | null = null

export function getBlogProvider(): BlogProvider {
  if (!_blogProvider) {
    _blogProvider = new BloggerProvider({ blogUrl: siteConfig.blog.bloggerUrl })
  }
  return _blogProvider
}
