import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { url } from '../rubrics';
export async function GET(context) {
  const posts = (await getCollection('posts', p => !p.data.draft)).sort((a,b)=>+b.data.date-+a.data.date);
  return rss({ title: 'Изнанка', description: 'Ставрополье без пропаганды', site: context.site,
    items: posts.map(p => ({ title: p.data.title, description: p.data.description, pubDate: p.data.date, link: url(p) })), customData: '<language>ru</language>' });
}
