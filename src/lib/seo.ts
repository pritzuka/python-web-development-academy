import { courses, WHATSAPP_NUMBER } from './enquiry';

// Set by the GitHub Pages workflow to the site's real public address; empty elsewhere, so no address is ever guessed.
export function normaliseSiteUrl(value: string | undefined) { return value ? `${value.replace(/\/+$/, '')}/` : ''; }
export const siteTitle = 'Tech Courses in Kerala & Online | Tekzbyte Learnz';
export const siteDescription = 'Practical Python, AI, data science, app development and digital marketing courses in Kerala and online. Beginner to advanced. Enquire on WhatsApp.';

export function structuredData(siteUrl: string) {
  const organization = `${siteUrl}#organization`;
  const founder = `${siteUrl}#founder`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'EducationalOrganization', '@id': organization, name: 'Tekzbyte Learnz', slogan: 'Learn. Create. Innovate.',
        description: 'Tekzbyte Learnz is the education initiative of Tekzbyte, offering practical technology and professional skills courses in Kerala and online, from beginner to advanced levels.',
        areaServed: [{ '@type': 'AdministrativeArea', name: 'Kerala, India' }, 'Online'],
        telephone: `+${WHATSAPP_NUMBER}`, founder: { '@id': founder },
        parentOrganization: { '@type': 'Organization', name: 'Tekzbyte', url: 'https://irfann-eight.vercel.app/' },
        contactPoint: { '@type': 'ContactPoint', contactType: 'course enquiries', telephone: `+${WHATSAPP_NUMBER}`, url: `https://wa.me/${WHATSAPP_NUMBER}` },
        ...(siteUrl ? { url: siteUrl, logo: `${siteUrl}favicon.svg`, image: `${siteUrl}media/share.jpg` } : {}),
      },
      {
        '@type': 'Person', '@id': founder, name: 'Irfan N', jobTitle: 'Founder & CEO', url: 'https://irfann-eight.vercel.app/',
        worksFor: { '@type': 'Organization', name: 'Tekzbyte' },
        knowsAbout: ['Software Engineering', 'AI & Chatbot Development', 'Web, App & Game Development', 'Digital Marketing', 'SEO & Generative Engine Optimisation', 'Digital Business Consulting'],
        ...(siteUrl ? { image: `${siteUrl}media/irfan-founder.webp` } : {}),
      },
      { '@type': 'WebSite', '@id': `${siteUrl}#website`, name: 'Tekzbyte Learnz', inLanguage: 'en', publisher: { '@id': organization }, ...(siteUrl ? { url: siteUrl } : {}) },
      {
        '@type': 'ItemList', name: 'Featured courses at Tekzbyte Learnz',
        itemListElement: courses.map((course, index) => ({
          '@type': 'ListItem', position: index + 1,
          item: { '@type': 'Course', name: course.title, description: course.description, about: course.category, provider: { '@id': organization } },
        })),
      },
    ],
  };
}

export function sitemapXml(siteUrl: string) {
  const escaped = siteUrl.replaceAll('&', '&amp;');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${escaped}</loc></url>\n</urlset>\n`;
}

export function llmsText(siteUrl: string) {
  return `# Tekzbyte Learnz

> ${siteDescription}

Tekzbyte Learnz is the education initiative of Tekzbyte, founded by Irfan N (Founder & CEO), who has worked in programming education and freelancing since 2020. Courses are available in Kerala and online; the team confirms format, schedule and requirements for each course.

## Featured courses

${courses.map(course => `- [${course.title}](${siteUrl}#courses): ${course.description}`).join('\n')}

These are a selection. Ask the team about other technology courses.

## Contact

- [WhatsApp enquiries](https://wa.me/${WHATSAPP_NUMBER}): +${WHATSAPP_NUMBER}
- [Website](${siteUrl})
`;
}
