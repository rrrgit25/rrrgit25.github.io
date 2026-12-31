import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getArticles, site } from '../site';

export async function GET(context: APIContext) {
  return rss({
    title: site.name,
    description: site.description,
    site: context.site!,
    items: (await getArticles()).map(({ id, data }) => ({
      title: data.title,
      description: data.summary,
      pubDate: data.published,
      link: `/writing/${id}/`,
    })),
  });
}
