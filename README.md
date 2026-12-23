# Изнанка

Сайт iznanka26.com. Astro, GitHub Pages.

- Статьи: `src/content/posts/*.md`. Черновик: `draft: true` во frontmatter.
- Графики: HTML-блоки `<figure class="chart">` прямо в markdown (см. первую статью).
- После каждого пуша в `main` сайт собирается и отправляет страницы в Яндекс и Bing через IndexNow.
- Поисковики: `seoTitle` и `seoDescription` во frontmatter меняют заголовок и описание только в выдаче. Заметно правите вышедший текст: поставьте `updated: ГГГГ-ММ-ДД`, дата уйдёт в карту сайта и разметку.
Сборка: `npm run build` собирает сайт, потом `tools/pdf.mjs` печатает PDF больших разборов (от 700 слов) в `dist/pdf/`. Выключить для статьи: `pdf: false` в шапке.
Telegram: адрес канала в `src/site.ts`, пока пусто, ссылка не показывается.
