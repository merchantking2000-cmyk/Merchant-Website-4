import { MetadataRoute } from 'next'

/**
 * robots.txt for musicalymerchant.com
 *
 * General crawlers are welcome — the site is a public artist site and search
 * engine discoverability is critical.
 *
 * AI / ML training crawlers are explicitly disallowed in line with the public
 * commitment in /reservation-of-rights, Section 9 (AI and Machine-Learning
 * Prohibition) and Section 10 (Text and Data Mining Opt-Out under Article 4(3)
 * of EU Directive 2019/790, UK CDPA §29A, and EU AI Act Article 53).
 *
 * The list below covers the major declared training crawlers as of May 2026.
 * It is non-exhaustive — undeclared crawlers are still subject to the legal
 * reservation on the Reservation of Rights page.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Default — allow general search engines, social media unfurlers, etc.
      {
        userAgent: '*',
        allow: '/',
      },

      // ─── AI / ML training crawlers — disallowed ──────────────────
      // OpenAI: https://platform.openai.com/docs/gptbot
      { userAgent: 'GPTBot', disallow: '/' },
      // OpenAI search crawler — used for ChatGPT browsing
      { userAgent: 'OAI-SearchBot', disallow: '/' },
      // OpenAI ChatGPT user-agent for live retrieval
      { userAgent: 'ChatGPT-User', disallow: '/' },
      // Common Crawl — feeds many LLM training datasets (CC-MAIN, etc.)
      { userAgent: 'CCBot', disallow: '/' },
      // Google's signal that opts out of Bard / Gemini / Vertex AI training
      // while preserving Search indexing
      { userAgent: 'Google-Extended', disallow: '/' },
      // Anthropic
      { userAgent: 'anthropic-ai', disallow: '/' },
      { userAgent: 'ClaudeBot', disallow: '/' },
      { userAgent: 'Claude-Web', disallow: '/' },
      // Perplexity AI
      { userAgent: 'PerplexityBot', disallow: '/' },
      // Meta — AI training signal
      { userAgent: 'FacebookBot', disallow: '/' },
      { userAgent: 'Meta-ExternalAgent', disallow: '/' },
      // ByteDance / TikTok
      { userAgent: 'Bytespider', disallow: '/' },
      // You.com
      { userAgent: 'YouBot', disallow: '/' },
      // Cohere
      { userAgent: 'cohere-ai', disallow: '/' },
      // Apple — opt-out signal for Apple Intelligence training
      { userAgent: 'Applebot-Extended', disallow: '/' },
      // Mistral
      { userAgent: 'MistralAI-User', disallow: '/' },
      // Diffbot
      { userAgent: 'Diffbot', disallow: '/' },
      // Omgili (BuzzSumo / web archive harvester)
      { userAgent: 'Omgilibot', disallow: '/' },
      { userAgent: 'omgili', disallow: '/' },
      // Amazon
      { userAgent: 'Amazonbot', disallow: '/' },
      // Image and video harvesters that do not respect editorial use
      { userAgent: 'ImagesiftBot', disallow: '/' },
      { userAgent: 'img2dataset', disallow: '/' },
    ],
    sitemap: 'https://musicalymerchant.com/sitemap.xml',
  }
}
