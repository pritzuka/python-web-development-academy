import { createFileRoute } from '@tanstack/react-router';
import Home from '@/components/site/home';
import { normaliseSiteUrl, siteDescription, siteTitle, structuredData } from '@/lib/seo';

const siteUrl = normaliseSiteUrl(import.meta.env['VITE_SITE_URL']);
const shareImage = `${siteUrl}media/share.jpg`;

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: siteTitle },
      { name: 'description', content: siteDescription },
      { property: 'og:title', content: siteTitle },
      { property: 'og:description', content: siteDescription },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'Tekzbyte Learnz' },
      { name: 'twitter:card', content: 'summary_large_image' },
      ...(siteUrl ? [
        { property: 'og:url', content: siteUrl },
        { property: 'og:image', content: shareImage },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: 'Tekzbyte Learnz: Learn Today. Build Tomorrow.' },
        { name: 'twitter:image', content: shareImage },
      ] : []),
    ],
    links: siteUrl ? [{ rel: 'canonical', href: siteUrl }] : [],
    scripts: [{ type: 'application/ld+json', children: JSON.stringify(structuredData(siteUrl)) }],
  }),
  component: Home,
});
