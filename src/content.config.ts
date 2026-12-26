import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    // дата и настоящее время выхода с часовым поясом (2026-12-26T09:40:00+03:00): их видят Google News и лента RSS
    date: z.coerce.date(),
    // дата заметной правки вышедшего текста: уходит поисковикам, на странице не показывается
    updated: z.coerce.date().optional(),
    // заголовок (до ~65 знаков) и описание (до ~170) для выдачи поисковиков; на странице остаются title и description
    seoTitle: z.string().max(75).optional(),
    seoDescription: z.string().max(180).optional(),
    kicker: z.string(),
    rubric: z.enum(['razbor', 'proverka', 'cifra', 'voyna', 'ceny', 'puls', 'korotko', 'nedelya']).default('razbor'),
    draft: z.boolean().default(false),
    // false: не делать PDF для пересылки, даже если разбор большой (tools/pdf.mjs)
    pdf: z.boolean().default(true),
    cover: z.string().optional(),
    // обложка с фото: файл public/foto/<id>.webp готовит tools/foto.py, подпись и автор обязательны
    photo: z.object({ src: z.string(), alt: z.string(), caption: z.string(), author: z.string(), license: z.string(), url: z.string().url(), pos: z.string().default('50% 50%') }).optional(),
    figs: z.array(z.object({ n: z.string(), l: z.string(), r: z.string().optional() })).optional(),
    // карточка с одной цифрой: tools/kartochki.mjs рисует public/cards/<id>.png
    card: z.object({ n: z.string(), t: z.string(), s: z.string() }).optional(),
    fact: z.object({ n: z.string(), t: z.string() }).optional(),
    verdict: z.object({ v: z.string(), tone: z.enum(['red', 'amber', 'mint']).default('red'), claim: z.string(), who: z.string() }).optional(),
  }),
});
export const collections = { posts };
