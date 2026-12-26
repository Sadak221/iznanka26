// Карта для Google News: только материалы за последние два дня, так просит Google
// https://developers.google.com/search/docs/crawling-indexing/sitemaps/news-sitemap
import { getCollection } from 'astro:content';
import { url } from '../rubrics';
const esc = s => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
export async function GET({ site }) {
  const since = Date.now() - 2 * 864e5;
  const posts = (await getCollection('posts', p => !p.data.draft && +p.data.date >= since)).sort((a, b) => +b.data.date - +a.data.date);
  const items = posts.map(p => `<url><loc>${new URL(url(p), site)}</loc><news:news><news:publication><news:name>Изнанка</news:name><news:language>ru</news:language></news:publication><news:publication_date>${p.data.date.toISOString()}</news:publication_date><news:title>${esc(p.data.title)}</news:title></news:news></url>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">${items.join('')}</urlset>\n`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
