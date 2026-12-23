// Карточки с одной цифрой для пересылки: node tools/kartochki.mjs [id ...]
// Берёт строку card: { n, t, s } из шапки статьи и рисует public/cards/<id>.png, 1080×1080.
import { existsSync } from 'node:fs';
import { mkdir, readFile, readdir } from 'node:fs/promises';
import { chromium } from 'playwright-core';

const dir = 'src/content/posts';
const only = process.argv.slice(2);
const font = async f => `data:font/woff2;base64,${(await readFile(`public/fonts/${f}.woff2`)).toString('base64')}`;
const [U, M, mark] = [await font('unbounded'), await font('montserrat'), await readFile('public/favicon.svg', 'utf8')];
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const html = c => `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:U;src:url(${U});font-weight:200 900}@font-face{font-family:M;src:url(${M});font-weight:100 900}
*{box-sizing:border-box;margin:0}body{width:1080px;height:1080px;padding:84px;display:flex;flex-direction:column;color:#fff;font-family:M;
background:radial-gradient(80% 70% at 100% 0,rgba(255,107,107,.24),transparent 65%),radial-gradient(80% 60% at 0 100%,rgba(54,226,180,.2),transparent 65%),#0e1116;border-bottom:18px solid #36e2b4}
.top{display:flex;align-items:center;gap:22px;font:800 40px U}.top svg{width:76px;height:76px}
b{display:block;margin-top:auto;font:800 170px/1 U;white-space:nowrap;width:max-content}
p{margin-top:40px;font:600 50px/1.32 M}.s{margin-top:auto;display:flex;justify-content:space-between;align-items:end;gap:40px;font:500 26px/1.35 M;color:#aab4c3}.s i{font:700 30px U;color:#36e2b4}
</style><div class="top">${mark}ИЗНАНКА</div><b>${esc(c.n)}</b><p>${esc(c.t)}</p><div class="s"><span>Источник: ${esc(c.s)}</span><i>iznanka26.com</i></div>`;

const local = '/opt/pw-browsers/chromium';
const browser = await chromium.launch(existsSync(local) ? { executablePath: local } : { channel: 'chrome' });
try {
  await mkdir('public/cards', { recursive: true });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1080 } });
  for (const f of (await readdir(dir)).filter(f => f.endsWith('.md'))) {
    const id = f.slice(0, -3);
    const m = (await readFile(`${dir}/${f}`, 'utf8')).match(/^card: \{ n: "(.*?)", t: "(.*?)", s: "(.*?)" \}$/m);
    if (!m || (only.length && !only.includes(id))) continue;
    await page.setContent(html({ n: m[1], t: m[2], s: m[3] }));
    const fits = await page.evaluate(async () => {
      await document.fonts.ready;
      const b = document.querySelector('b');
      const k = Math.min(1, 912 / b.offsetWidth);
      b.style.fontSize = `${Math.floor(170 * k)}px`;
      return document.documentElement.scrollHeight <= 1080;
    });
    if (!fits) throw new Error(`Текст карточки ${id} не помещается`);
    await page.screenshot({ path: `public/cards/${id}.png` });
    console.log(id);
  }
} finally { await browser.close(); }
