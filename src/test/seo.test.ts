import { describe, expect, it } from 'vitest';
import { courses } from '@/lib/enquiry';
import { llmsText, normaliseSiteUrl, sitemapXml } from '@/lib/seo';

describe('Search files', () => {
  const siteUrl = normaliseSiteUrl('https://example.github.io/learnz');
  it('lists the public address in the sitemap', () => expect(sitemapXml(siteUrl)).toContain('<loc>https://example.github.io/learnz/</loc>'));
  it('describes every featured course to AI assistants', () => { for (const course of courses) expect(llmsText(siteUrl)).toContain(course.title); });
  it('tells AI assistants where courses are available', () => expect(llmsText(siteUrl)).toContain('Courses are available in Kerala and online'));
});
