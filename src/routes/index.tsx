import { createFileRoute } from '@tanstack/react-router';
import Home from '@/components/site/home';
export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Tekzbyte Learnz — Learn Today. Build Tomorrow.' },
    { name: 'description', content: 'Explore practical courses in Python, AI, data science, app development and more. Find your next skill with Tekzbyte Learnz.' },
    { property: 'og:title', content: 'Tekzbyte Learnz — Learn Today. Build Tomorrow.' },
    { property: 'og:description', content: 'Practical learning and professional skill development for the digital world.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Home,
});
