// Runs after the GitHub Pages build, where the site's real public address is known.
import { appendFileSync, writeFileSync } from 'node:fs';
import { llmsText, normaliseSiteUrl, sitemapXml } from '../src/lib/seo';

const siteUrl = normaliseSiteUrl(process.env['VITE_SITE_URL']);
if (!siteUrl) throw new Error('VITE_SITE_URL is required');
const out = 'dist/client';
writeFileSync(`${out}/sitemap.xml`, sitemapXml(siteUrl));
writeFileSync(`${out}/llms.txt`, llmsText(siteUrl));
appendFileSync(`${out}/robots.txt`, `\nSitemap: ${siteUrl}sitemap.xml\n`);
