import { getCollection } from 'astro:content';

export const site = {
  name: 'Rashmi Ranjan Rath',
  description:
    'Rashmi Ranjan Rath writes about delivery pipelines, cloud infrastructure and application code, using public projects you can run yourself.',
  github: 'https://github.com/rrrgit25',
  source: 'https://github.com/rrrgit25/rrrgit25.github.io',
};

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

/** Published articles, newest first. Drafts show only in `npm run dev`. */
export async function getArticles() {
  const articles = await getCollection('writing', ({ data }) => import.meta.env.DEV || !data.draft);
  return articles.sort(
    (a, b) =>
      b.data.published.valueOf() - a.data.published.valueOf() || a.id.localeCompare(b.id, 'en'),
  );
}

export async function getProjects() {
  return (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
}

/** Tools used in the public projects, grouped as on the project map. */
export const skills = [
  {
    area: 'Cloud and delivery',
    tools: [
      'AWS',
      'Google Cloud',
      'Terraform',
      'Kubernetes',
      'Helm',
      'Argo CD',
      'GitHub Actions',
      'Jenkins',
      'Prometheus',
      'CloudWatch',
    ],
  },
  { area: 'Back end', tools: ['Java', 'Spring Boot', 'Spring AI', 'Python', 'FastAPI', 'Flask'] },
  {
    area: 'Front end and mobile',
    tools: ['React', 'Angular', 'TypeScript', 'Kotlin', 'Jetpack Compose'],
  },
];

export const readingTime = ({ body = '' }: { body?: string }) =>
  `${Math.max(1, Math.round(body.split(/\s+/).length / 220))} min read`;
