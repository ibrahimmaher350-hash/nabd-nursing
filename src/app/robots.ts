import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/seo'

/**
 * Public pages are open to search engines, Facebook/Google crawlers and
 * AI discovery/answer crawlers (the business wants to be found and cited
 * by AI assistants; see /llms.txt). Only API routes and the offline
 * fallback are excluded. No booking/appointment/patient system exists
 * on this site, so nothing patient-related is crawlable.
 */
const DISALLOW = ['/api/', '/offline']

const AI_AND_SOCIAL_CRAWLERS = [
  // OpenAI / ChatGPT
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  // Anthropic / Claude
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  // Perplexity
  'PerplexityBot',
  'Perplexity-User',
  // Google AI + Apple AI
  'Google-Extended',
  'Applebot-Extended',
  // Meta AI + Facebook link previews
  'Meta-ExternalAgent',
  'Meta-ExternalFetcher',
  'FacebookBot',
  'facebookexternalhit',
  // X/Twitter, LinkedIn, WhatsApp/Telegram link previews
  'Twitterbot',
  'LinkedInBot',
  'WhatsApp',
  'TelegramBot',
  // Other answer engines
  'CCBot',
  'cohere-ai',
  'DuckAssistBot',
  'YouBot',
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: DISALLOW },
      { userAgent: AI_AND_SOCIAL_CRAWLERS, allow: '/', disallow: DISALLOW },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
