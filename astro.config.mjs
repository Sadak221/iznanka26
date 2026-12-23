import { readFileSync, readdirSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { RUBRICS } from './src/rubrics.ts';
import { ATTACKS } from './src/data/war.ts';

// Даты для карты сайта: у статьи updated или date, у рубрики и главной дата самого свежего материала.
const dates = {};
const bump = (path, d) => { if (!dates[path] || d > dates[path]) dates[path] = d; };
const dir = new URL('./src/content/posts/', import.meta.url);
for (const f of readdirSync(dir).filter(f => f.endsWith('.md'))) {
  const front = readFileSync(new URL(f, dir), 'utf8').split(/^---\s*$/m)[1];
  const get = k => front.match(new RegExp(`^${k}:\\s*["']?([^"'\\s#]+)`, 'm'))?.[1];
  if (get('draft') === 'true') continue;
  const d = new Date(get('updated') ?? get('date'));
  const rubric = `/${RUBRICS[get('rubric') ?? 'razbor'].path}/`;
  for (const p of [`${rubric}${f.slice(0, -3)}/`, rubric, '/']) bump(p, d);
}
const [day, month, year] = ATTACKS[0].d.split('.');
bump('/voyna/', new Date(`${year}-${month}-${day}`));

export default defineConfig({
  site: 'https://iznanka26.com',
  trailingSlash: 'always',
  integrations: [sitemap({
    serialize: item => ({ ...item, lastmod: dates[new URL(item.url).pathname]?.toISOString() }),
  })],
});
