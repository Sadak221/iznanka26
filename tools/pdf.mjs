// PDF больших разборов для пересылки в чатах. Запускается после astro build и печатает готовые страницы.
// Берёт разборы от MIN_WORDS слов; `pdf: false` в шапке статьи отключает файл.
// Ссылка на PDF появляется на странице, только если файл собрался: ошибка здесь не мешает выпуску сайта.
import { createServer } from 'node:http';
import { existsSync } from 'node:fs';
import { mkdir, readFile, readdir, stat, writeFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { chromium } from 'playwright-core';
import { PDFDocument } from 'pdf-lib';

const MIN_WORDS = 700;
const DIST = 'dist';
const SITE = 'https://iznanka26.com';
const SLOT = '<span data-pdf></span>'; // место для ссылки на странице статьи
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2' };

// белая бумага вместо тёмного экрана, без меню и блоков сайта
const PRINT = `
:root{--bg:#fff;--panel:#f2f5f7;--panel2:#e8edf0;--ink:#1a2027;--head:#0e1116;--muted:#5a6573;--line:#cfd6dd;--mint:#0a8f6d;--red:#cf3434;--ru:#8b98a8}
html,body{background:#fff}
.top,footer,.prog,.more,.pdf,.kart,.tell,.share{display:none!important}
.prose,.prose em,.lede{color:#1a2027!important}
h1,h2,h3,h4,.prose strong,.by b,.cols .c span,.verdict .q p,.prose blockquote p,.prose figure.quote blockquote p{color:#0e1116!important}
.prose blockquote p:last-child:not(:first-child){color:#5a6573!important}
.ahead{padding-top:0}.ahead h1{font-size:34px}
.prose{font-size:15px;line-height:1.6}.lede{font-size:17px}
.prose h2{font-size:21px;margin-top:30px}
.col,.prose>*,.prose figure.chart,.prose figure.doc,.prose .tbl{width:100%!important}
.hero-ph{padding:0;margin-bottom:28px}.hero-ph .ph{aspect-ratio:21/9}
.tbl{overflow:visible}.tbl table{min-width:0;font-size:12px}.tbl th,.tbl td{padding:7px 9px}
.b i{print-color-adjust:exact}*{print-color-adjust:exact;-webkit-print-color-adjust:exact}
h2,h3,h4{break-after:avoid}figure,tr,.fact,blockquote,.cr{break-inside:avoid}p{orphans:3;widows:3}
.pdfhead{display:flex;justify-content:space-between;align-items:center;font-family:U;font-weight:800;font-size:18px;color:#0e1116;border-bottom:3px solid #0a8f6d;padding-bottom:12px;margin-bottom:26px}
.pdfhead span:last-child{font-size:12px;font-weight:500;color:#0a8f6d}`;

const field = (front, key) => front.match(new RegExp(`^${key}:\\s*["']?([^"'\\n]+)`, 'm'))?.[1].trim();

async function longReads() {
  const dir = 'src/content/posts';
  const out = [];
  for (const f of (await readdir(dir)).filter(f => f.endsWith('.md'))) {
    const [, front, ...rest] = (await readFile(join(dir, f), 'utf8')).split(/^---\s*$/m);
    const words = rest.join('---').replace(/<[^>]+>/g, ' ').split(/\s+/).length;
    if ((field(front, 'rubric') ?? 'razbor') !== 'razbor' || field(front, 'draft') === 'true' || field(front, 'pdf') === 'false' || words < MIN_WORDS) continue;
    out.push({ id: f.slice(0, -3), title: field(front, 'title'), date: new Date(field(front, 'date')) });
  }
  return out;
}

function serve() {
  const server = createServer(async (req, res) => {
    let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (path.endsWith('/')) path += 'index.html';
    try {
      const body = await readFile(join(DIST, path));
      res.writeHead(200, { 'content-type': TYPES[extname(path)] ?? 'application/octet-stream' }).end(body);
    } catch { res.writeHead(404).end(); }
  });
  return new Promise(done => server.listen(0, '127.0.0.1', () => done(server)));
}

async function print(browser, base, post) {
  const page = await browser.newPage({ viewport: { width: 794, height: 1123 }, locale: 'ru-RU' });
  // наружу ничего не ходит: сборка не должна попадать в статистику посещений
  await page.route('**/*', r => (r.request().url().startsWith(base) ? r.continue() : r.abort()));
  await page.goto(`${base}/razbory/${post.id}/`, { waitUntil: 'load' });
  await page.addStyleTag({ content: PRINT });
  await page.evaluate(async ({ site, base }) => {
    const head = document.createElement('div');
    head.className = 'pdfhead';
    head.innerHTML = '<span>ИЗНАНКА</span><span>Ставрополье без прикрас · iznanka26.com</span>';
    document.querySelector('.ahead').prepend(head);
    for (const a of document.querySelectorAll('a[href]')) if (a.href.startsWith(base)) a.href = site + a.href.slice(base.length);
    // уменьшаем картинки: файл должен быстро открываться с телефона
    // блок «Читайте также» в PDF скрыт, а его ленивые картинки не загрузились бы никогда
    document.querySelectorAll('.more, .kart, .share').forEach(e => e.remove());
    for (const img of document.images) {
      img.loading = 'eager';
      await img.decode().catch(() => {});
      if (!img.naturalWidth) continue;
      const k = Math.min(1, 1100 / img.naturalWidth);
      const c = Object.assign(document.createElement('canvas'), { width: img.naturalWidth * k, height: img.naturalHeight * k });
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); ctx.drawImage(img, 0, 0, c.width, c.height);
      img.src = c.toDataURL('image/jpeg', 0.78);
      await img.decode();
    }
    await document.fonts.ready;
  }, { site: SITE, base });
  const small = 'font:8px sans-serif;color:#5a6573;width:100%;padding:0 16mm;display:flex;justify-content:space-between';
  const raw = await page.pdf({
    format: 'A4', printBackground: true, displayHeaderFooter: true, margin: { top: '14mm', bottom: '18mm', left: '16mm', right: '16mm' },
    headerTemplate: '<span></span>',
    footerTemplate: `<div style="${small}"><span>iznanka26.com/razbory/${post.id}/</span><span><span class="pageNumber"></span> из <span class="totalPages"></span></span></div>`,
  });
  await page.close();
  // свойства файла: только издание, статья и дата выхода, без следов программы и времени сборки
  const doc = await PDFDocument.load(raw, { updateMetadata: false });
  doc.setTitle(post.title, { showInWindowTitleBar: true });
  doc.setAuthor('Изнанка'); doc.setCreator('iznanka26.com'); doc.setProducer('iznanka26.com');
  doc.setCreationDate(post.date); doc.setModificationDate(post.date);
  return doc.save();
}

async function main() {
  const posts = await longReads();
  const server = await serve();
  const base = `http://127.0.0.1:${server.address().port}`;
  const local = '/opt/pw-browsers/chromium';
  let browser;
  try {
    browser = await chromium.launch(existsSync(local) ? { executablePath: local } : { channel: 'chrome' });
    await mkdir(join(DIST, 'pdf'), { recursive: true });
    for (const post of posts) {
      const file = join(DIST, 'pdf', `${post.id}.pdf`);
      await writeFile(file, await print(browser, base, post));
      const mb = (await stat(file)).size / 1048576;
      const html = join(DIST, 'razbory', post.id, 'index.html');
      const page = await readFile(html, 'utf8');
      if (!page.includes(SLOT)) throw new Error(`Нет места для ссылки на странице ${post.id}`);
      const link = `<a class="pdf" href="/pdf/${post.id}.pdf" download>Скачать PDF, ${mb.toFixed(1).replace('.', ',')} МБ <span>чтобы переслать в чат</span></a>`;
      await writeFile(html, page.replace(SLOT, link));
      console.log(`PDF ${post.id}: ${mb.toFixed(2)} МБ`);
    }
  } finally {
    await browser?.close();
    server.close();
  }
}

// зависший браузер не должен держать выпуск сайта
setTimeout(() => { console.log('::warning::PDF не успели собраться за две минуты'); process.exit(0); }, 120_000).unref();

main().catch(e => console.log(`::warning::PDF не собраны, сайт выйдет без части ссылок на них: ${e.message}`));
