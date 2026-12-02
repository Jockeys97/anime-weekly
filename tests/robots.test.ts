import { expect, it } from 'vitest';
import robots from '../app/robots';

it('blocks scraper crawlers but keeps search crawlers and /api/ rules', () => {
  const rules = robots().rules as { userAgent: string | string[]; allow?: string; disallow?: string | string[] }[];
  expect(rules[0]).toEqual({ userAgent: '*', allow: '/', disallow: '/api/' });
  const blocked = rules.find(rule => Array.isArray(rule.userAgent))!;
  expect(blocked.disallow).toBe('/');
  expect(blocked.userAgent).toEqual(expect.arrayContaining(['GPTBot', 'ExaSearchBot', 'meta-externalagent', 'Google-Extended', 'ClaudeBot']));
  for (const allowed of ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'PerplexityBot']) expect(blocked.userAgent).not.toContain(allowed);
});
