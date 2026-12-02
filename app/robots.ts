import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/seo';
import { sitemapUrls } from '@/lib/seo-sitemap';
export const revalidate = 86400;

// Crawlers that scrape /anime/** at volume without sending search traffic back
// (AI training, dataset and SEO-tool bots). Googlebot, Bingbot, OAI-SearchBot
// and PerplexityBot stay allowed: they cite the site in search answers.
// Many scrapers ignore robots.txt; the Vercel Firewall rules complete this.
const BLOCKED_CRAWLERS = [
  'GPTBot', 'ExaSearchBot', 'meta-externalagent', 'FacebookBot', 'PetalBot', 'SemrushBot', 'AhrefsBot',
  'Amazonbot', 'Bytespider', 'CCBot', 'ClaudeBot', 'anthropic-ai', 'Google-Extended',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: '/api/' },
      { userAgent: BLOCKED_CRAWLERS, disallow: '/' },
    ],
    sitemap: [new URL('/sitemap.xml', siteUrl()).href, ...sitemapUrls()],
  };
}
