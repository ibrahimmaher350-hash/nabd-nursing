/**
 * lib/providers/BloggerProvider.ts — نبض للتمريض المنزلي
 * Blogger API adapter — abstraction layer for blog content.
 * Swappable with Firestore/WordPress/Headless CMS in the future.
 */

export interface BlogPost {
  id: string
  title: string
  url: string
  summary: string
  thumbnail?: string
  publishedAt: string
  labels?: string[]
  author?: string
}

export interface BlogProvider {
  getPosts(count?: number): Promise<BlogPost[]>
  getPostById(id: string): Promise<BlogPost | null>
}

// ── Blogger Provider ──────────────────────────────────────────
export class BloggerProvider implements BlogProvider {
  private readonly blogUrl: string
  private readonly apiKey?: string
  private readonly blogId?: string

  constructor(config: { blogUrl: string; apiKey?: string; blogId?: string }) {
    this.blogUrl  = config.blogUrl
    this.apiKey   = config.apiKey
    this.blogId   = config.blogId
  }

  async getPosts(count = 6): Promise<BlogPost[]> {
    // If no API key/blogId configured, return empty (no crash)
    if (!this.apiKey || !this.blogId) {
      return this.getFallbackPosts()
    }

    try {
      const url = `https://www.googleapis.com/blogger/v3/blogs/${this.blogId}/posts?key=${this.apiKey}&maxResults=${count}&fields=items(id,title,url,summary,published,labels,author,images)`
      const res = await fetch(url, { next: { revalidate: 3600 } }) // 1 hour cache

      if (!res.ok) throw new Error(`Blogger API error: ${res.status}`)
      const data = await res.json()

      return (data.items ?? []).map(this.mapBloggerPost)
    } catch (err) {
      console.error('[BloggerProvider] Error fetching posts:', err)
      return this.getFallbackPosts()
    }
  }

  async getPostById(id: string): Promise<BlogPost | null> {
    if (!this.apiKey || !this.blogId) return null

    try {
      const url = `https://www.googleapis.com/blogger/v3/blogs/${this.blogId}/posts/${id}?key=${this.apiKey}`
      const res = await fetch(url, { next: { revalidate: 3600 } })
      if (!res.ok) return null
      const data = await res.json()
      return this.mapBloggerPost(data)
    } catch {
      return null
    }
  }

  private mapBloggerPost(post: Record<string, unknown>): BlogPost {
    return {
      id:          String(post.id ?? ''),
      title:       String(post.title ?? ''),
      url:         String(post.url ?? ''),
      summary:     String(post.summary ?? '').slice(0, 200),
      thumbnail:   (post.images as Array<{url: string}>)?.[0]?.url,
      publishedAt: String(post.published ?? ''),
      labels:      post.labels as string[] | undefined,
      author:      (post.author as {displayName?: string})?.displayName,
    }
  }

  // Fallback posts when API is not configured
  private getFallbackPosts(): BlogPost[] {
    return [
      {
        id: 'placeholder-1',
        title: 'أهمية الرعاية التمريضية المنزلية لكبار السن',
        url: 'https://nabdhomenursing.blogspot.com/',
        summary: 'تعرف على أهمية الرعاية التمريضية المنزلية في دعم صحة كبار السن ومساعدة الأسرة.',
        publishedAt: new Date().toISOString(),
        labels: ['رعاية كبار السن', 'تمريض منزلي'],
      },
      {
        id: 'placeholder-2',
        title: 'كيف تعتني بجرح ما بعد العملية في المنزل؟',
        url: 'https://nabdhomenursing.blogspot.com/',
        summary: 'إرشادات للعناية بالجروح الجراحية في المنزل لضمان التعافي السريع.',
        publishedAt: new Date().toISOString(),
        labels: ['العناية بالجروح', 'بعد العملية'],
      },
    ]
  }
}

// ── Blog Service Singleton ────────────────────────────────────
import { siteConfig } from '@/data/siteConfig'

let _blogProvider: BlogProvider | null = null

export function getBlogProvider(): BlogProvider {
  if (!_blogProvider) {
    _blogProvider = new BloggerProvider({
      blogUrl: siteConfig.blog.bloggerUrl,
      apiKey:  process.env.BLOGGER_API_KEY,
      blogId:  siteConfig.blog.blogId ?? undefined,
    })
  }
  return _blogProvider
}

// ── Public feed reader (no API key needed) ────────────────────
export interface BlogPostFull extends BlogPost {
  content?: string
}

function stripTags(html: string): string {
  return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
}

/** ينضّف HTML المدونة قبل عرضه داخل الموقع */
export function sanitizeBlogHtml(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<iframe[\s\S]*?<\/iframe>/gi, '')
    .replace(/\son\w+\s*=\s*"[^"]*"/gi, '')
    .replace(/\son\w+\s*=\s*'[^']*'/gi, '')
    .replace(/javascript:/gi, '')
}

interface FeedEntry {
  id: { $t: string }
  title: { $t: string }
  content?: { $t: string }
  summary?: { $t: string }
  published: { $t: string }
  author?: { name: { $t: string } }[]
  category?: { term: string }[]
  media$thumbnail?: { url: string }
  link?: { rel: string; href: string }[]
}

function mapEntry(entry: FeedEntry): BlogPostFull {
  const rawId = entry.id.$t
  const id = rawId.includes('post-') ? rawId.split('post-').pop()! : rawId
  const html = entry.content?.$t ?? entry.summary?.$t ?? ''
  const summary = stripTags(html).slice(0, 220)
  const alt = entry.link?.find((l) => l.rel === 'alternate')?.href ?? ''
  return {
    id,
    title: entry.title.$t,
    url: alt,
    summary,
    thumbnail: entry.media$thumbnail?.url?.replace('/s72-c/', '/s640/'),
    publishedAt: entry.published.$t,
    labels: entry.category?.map((c) => c.term) ?? [],
    author: entry.author?.[0]?.name.$t,
    content: sanitizeBlogHtml(html),
  }
}

export async function getFeedPosts(blogUrl: string, count = 9): Promise<BlogPostFull[]> {
  try {
    const res = await fetch(`${blogUrl.replace(/\/$/, '')}/feeds/posts/default?alt=json&max-results=${count}`, {
      next: { revalidate: 1800 },
    })
    if (!res.ok) return []
    const data = await res.json()
    const entries: FeedEntry[] = data?.feed?.entry ?? []
    return entries.map(mapEntry)
  } catch {
    return []
  }
}

export async function getFeedPost(blogUrl: string, id: string): Promise<BlogPostFull | null> {
  const posts = await getFeedPosts(blogUrl, 50)
  return posts.find((p) => p.id === id) ?? null
}
