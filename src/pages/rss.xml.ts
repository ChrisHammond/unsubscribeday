import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
export async function GET({ site }: APIContext) {
  const guides = (await getCollection('guides')).sort((a, b) => b.data.reviewed.localeCompare(a.data.reviewed));
  return rss({
    title: 'National Unsubscribe Day',
    description: 'Guides for unsubscribing, blocking senders and reporting spam.',
    site: site!,
    items: guides.map(({id,data}) => ({ title:data.title, description:data.description, pubDate:new Date(data.reviewed + 'T12:00:00Z'), link:'/' + id + '/' })),
  });
}
