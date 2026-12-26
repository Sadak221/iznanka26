import { statSync } from 'node:fs';
import rss from '@astrojs/rss';
import { getCollection, render } from 'astro:content';
import { url } from '../rubrics';
// Полный текст и обложка в каждой записи: без них агрегаторы и читалки показывают голый заголовок.
// Графики держатся на стилях сайта, в ленте они рассыпались бы: вместо них ссылка на страницу.
const body = (html, link, site) => html
  .replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/g, '')
  .replace(/<figure class="chart[\s\S]*?<\/figure>/g, `<p><a href="${link}">График на сайте «Изнанки»</a></p>`)
  .replace(/\s(?:class|style|loading)="[^"]*"/g, '')
  .replace(/(href|src)="\/(?!\/)/g, `$1="${site}`)
  .replace(/href="#/g, `href="${link}#`);
export async function GET(context) {
  const posts = (await getCollection('posts', p => !p.data.draft)).sort((a, b) => +b.data.date - +a.data.date);
  const items = await Promise.all(posts.map(async p => {
    await render(p);
    const link = new URL(url(p), context.site).href;
    const photo = p.data.photo;
    const img = photo && new URL(photo.src, context.site).href;
    const cover = photo ? `<figure><img src="${img}" alt="${photo.alt.replace(/"/g, '&quot;')}"><figcaption>${photo.caption}. Фото: ${photo.author}, ${photo.license}, обработка «Изнанки»</figcaption></figure>` : '';
    return { title: p.data.title, description: p.data.description, pubDate: p.data.date, link, content: cover + body(p.rendered?.html ?? '', link, context.site.href),
      ...(photo && { enclosure: { url: img, type: 'image/webp', length: statSync(`public${photo.src}`).size } }) };
  }));
  return rss({ title: 'Изнанка', description: 'Ставрополье без прикрас', site: context.site, items, customData: '<language>ru</language>' });
}
