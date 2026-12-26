// Makes /<slug>/og.jpg (1200x630) for a piece published on the site and points the page's
// og:image / twitter:image at it. Run from the repo root:
//   NODE_PATH=$(npm root -g) node tools/make_share_image.js <slug>
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const root = path.resolve(__dirname, '..');
const slug = process.argv[2];
const page = path.join(root, slug, 'index.html');
let html = fs.readFileSync(page, 'utf8');
const pick = re => (html.match(re) || [, ''])[1].replace(/<[^>]+>/g, '').trim();
const title = pick(/<h1 id="ttl">([\s\S]*?)<\/h1>/);
const kind = pick(/<p class="kick">[\s\S]*?<b>([^<]*)<\/b>/);
const date = pick(/<time[^>]*>([^<]*)<\/time>/);
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const size = title.length > 90 ? 50 : title.length > 60 ? 58 : 66;
const card = `<!DOCTYPE html><html><head><meta charset="utf-8"><link rel="stylesheet" href="file://${root}/fonts.css">
<style>body{margin:0;width:1200px;height:630px;background:#1E3A5F;color:#fff;font-family:'IBM Plex Sans',sans-serif;display:flex;flex-direction:column;justify-content:space-between;padding:64px 72px;box-sizing:border-box}
.k{font-size:22px;color:#C9D6E8;letter-spacing:.02em}.k b{font-weight:500;color:#fff}
.bar{width:44px;height:3px;background:#fff;margin-bottom:24px}
h1{margin:0;font:400 ${size}px/1.08 'Newsreader',serif;letter-spacing:-.01em;max-width:1040px}
.f{display:flex;justify-content:space-between;font-size:22px;color:#DCE4EF}.f b{font-weight:500;color:#fff}</style></head>
<body><div class="k"><b>${esc(kind)}</b> · ${esc(date)}</div><div><div class="bar"></div><h1>${esc(title)}</h1></div><div class="f"><b>Ali Murat Kurşun</b><span>alimuratkursun.com</span></div></body></html>`;
(async () => {
  const tmp = path.join(require('os').tmpdir(), 'share-card.html');
  fs.writeFileSync(tmp, card);
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || '/opt/pw-browsers/chromium' });
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await p.goto('file://' + tmp); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(200);
  await p.screenshot({ path: path.join(root, slug, 'og.jpg'), type: 'jpeg', quality: 88 });
  await b.close();
  const img = `https://alimuratkursun.com/${slug}/og.jpg`;
  html = html.replace(/<meta property="og:image" content="[^"]*">/, `<meta property="og:image" content="${img}">`);
  if (!/twitter:card/.test(html)) html = html.replace(/(<meta property="og:image"[^>]*>)/, `$1\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta name="twitter:card" content="summary_large_image">\n<meta name="twitter:site" content="@alimuratkursun">`);
  html = html.replace(/<meta name="twitter:image" content="[^"]*">\n?/, '');
  fs.writeFileSync(page, html);
  console.log('ok', img);
})();
