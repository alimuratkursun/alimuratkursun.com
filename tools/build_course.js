// Builds a course page and its syllabus PDF from teaching/<slug>/course.json.
// Run from the repo root:  NODE_PATH=$(npm root -g) node tools/build_course.js humanities
// Writes teaching/<slug>/index.html and teaching/<slug>/syllabus.pdf
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const root = path.resolve(__dirname, '..');
const slug = process.argv[2];
const dir = path.join(root, 'teaching', slug);
const C = JSON.parse(fs.readFileSync(path.join(dir, 'course.json'), 'utf8'));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const rich = s => esc(s).replace(/&lt;(\/?)i&gt;/g, '<$1i>');           // allow <i> in book titles
const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const day = d => { const [y, m, dd] = d.split('-').map(Number); return `${dd} ${M[m - 1]}`; };
const pdfName = `${C.short.replace(/[^A-Za-z0-9]+/g, '-')}-Syllabus-${C.term.replace(/\s+/g, '-')}.pdf`;

/* ---------- shared content blocks ---------- */
const infoRows = C.info.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${k === 'E-mail' ? `<a href="mailto:${esc(v)}">${esc(v)}</a>` : esc(v)}</dd></div>`).join('');
const desc = C.description.map(p => `<p>${rich(p)}</p>`).join('\n');
const approach = C.approach ? `<p>${rich(C.approach.intro)}</p><ul class="tk">${C.approach.items.map(([k, v]) => `<li><b>${esc(k)}:</b> ${rich(v)}</li>`).join('')}</ul><p>${rich(C.approach.outro)}</p>` : '';
const books = C.books ? C.books.map(b => `<p class="bk">${rich(b.text)}</p>`).join('') + (C.readingNote ? `<p class="mute">${rich(C.readingNote)}</p>` : '') : '';
const assess = `${C.assessment.intro ? `<p>${rich(C.assessment.intro)}</p>` : ''}<dl class="as">${C.assessment.items.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${rich(v)}</dd></div>`).join('')}</dl>`;
const longDay = d => { const [y, m, dd] = d.split('-').map(Number); return `${dd} ${['January','February','March','April','May','June','July','August','September','October','November','December'][m - 1]} ${y}`; };
const updated = C.updated ? `<p class="upd">Last updated ${longDay(C.updated)}</p>` : '';
const notices = (C.notices || []).length ? `<div class="nt">${C.notices.map(n => `<p><b>${day(n.date)}</b> ${rich(n.text)}</p>`).join('')}</div>` : '';
const policies = C.policies ? `<h2>${esc(C.policies.title)}</h2><p>${rich(C.policies.text)}</p>` : '';
const yr = C.weeks.some(w => (w.date || w[1]).slice(0, 4) !== (C.weeks[0].date || C.weeks[0][1]).slice(0, 4));
const dayY = d => `${day(d)} ${d.slice(0, 4)}`;
const weeks = Array.isArray(C.weeks[0])
  ? `<table class="wk"><thead><tr><th>Week</th><th>Date</th><th>Topic</th><th>Reading</th></tr></thead><tbody>${C.weeks.map(([n, d, t, r]) => `<tr${n ? '' : ' class="ex"'}><td>${esc(n)}</td><td>${day(d)}</td><td>${n ? esc(t) : `<b>${esc(t)}</b>`}</td><td>${esc(r)}</td></tr>`).join('')}</tbody></table>`
  : `<div class="wl">${C.weeks.map(w => `<div class="wi${w.n ? '' : ' ex'}${w.note ? ' off' : ''}"><div class="wn">${w.n ? `Week ${esc(w.n)}` : ''}<span>${dayY(w.date)}</span></div><div class="wb"><h3>${esc(w.topic)}${w.note ? ` <em>${esc(w.note)}</em>` : ''}</h3>${w.due ? `<p class="due">Due: ${esc(w.due)}</p>` : ''}${w.reading ? `<p class="rdg">Reading: ${esc(w.reading)}</p>` : ''}${w.readings ? `<ul class="rd">${w.readings.map(r => `<li>${r}</li>`).join('')}</ul>` : ''}</div></div>`).join('')}</div>`;

/* ---------- web page ---------- */
const shell = fs.readFileSync(path.join(root, 'talks', 'index.html'), 'utf8');
let head = shell.slice(0, shell.indexOf('<main'));
const tail = `\n<script>{const hdr=document.getElementById('hdr'),tog=document.getElementById('tog');if(tog)tog.addEventListener('click',()=>{const o=hdr.classList.toggle('open');tog.setAttribute('aria-expanded',o)})}</script>\n</body>\n</html>\n`;
const fix = s => s.replace(/(href|src)="\.\.\//g, '$1="../../').replace(/ aria-current="page"/g, '');
head = fix(head).replace('<a href="../../teaching/">Teaching</a>', '<a href="../../teaching/" aria-current="page">Teaching</a>');
const title = `${C.short} · Syllabus · Ali Murat Kurşun`;
const descMeta = `Syllabus for ${C.title}, ${C.level.toLowerCase()} course taught by Ali Murat Kurşun at Marmara University, ${C.term}.`;
head = head.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
  .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(descMeta)}">`)
  .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(title)}">`)
  .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(descMeta)}">`)
  .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="https://alimuratkursun.com/teaching/${slug}/">`)
  .replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="https://alimuratkursun.com/teaching/${slug}/">`)
  .replace('</style>', `
.sy{max-width:860px;padding-block:clamp(36px,5vw,56px) 80px}
.sy .kick{font-size:14px;color:var(--mute);letter-spacing:.02em}.sy .kick b{font-weight:500;color:var(--acc)}
.sy h1{margin-top:10px;font-size:clamp(34px,5vw,48px);line-height:1.1}
.sy .dept{margin-top:10px;color:var(--soft)}
.sy .dl{margin-top:22px}.nt{margin-top:22px;padding:14px 18px;border-left:3px solid var(--acc);background:var(--band);font-size:15px}.nt p+p{margin-top:6px}.nt b{font-weight:500;margin-right:6px}.upd{margin-top:48px;font-size:13px;color:var(--mute)}.sy .btn{display:inline-flex;align-items:center;min-height:44px;padding:0 18px;font-size:14px;font-weight:500;text-decoration:none;background:var(--acc);color:var(--on);border:1px solid var(--acc)}.sy .btn:hover{opacity:.9}
.sy h2{margin-top:44px;font-family:'Newsreader',Georgia,serif;font-weight:400;font-size:26px;line-height:1.2}.sy h2::before{content:"";display:block;width:32px;height:2px;background:var(--acc);margin-bottom:14px}
.sy h2+p,.sy h2+ul,.sy h2+dl,.sy h2+table{margin-top:14px}
.sy p+p{margin-top:12px}.sy .mute{color:var(--mute);font-size:15px;margin-top:10px}
.ci{margin-top:28px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px 32px;padding:20px 0;border-block:1px solid var(--line)}
.ci dt,.as dt{font-size:13px;color:var(--mute)}.ci dd,.as dd{margin:2px 0 0;font-size:15px;overflow-wrap:anywhere}
.tk{margin:12px 0;padding-left:20px}.tk li+li{margin-top:6px}
.bk{font-family:'Newsreader',Georgia,serif;font-size:19px;line-height:1.45}
.as{margin:14px 0 0;display:grid;gap:10px}.as div{display:grid;grid-template-columns:140px 1fr;gap:16px;padding-top:10px;border-top:1px solid var(--line)}
.wk{width:100%;border-collapse:collapse;font-size:15px}.wk th{text-align:left;font-size:13px;font-weight:500;color:var(--mute);padding:8px 10px;border-bottom:1px solid var(--ink)}
.wk td{padding:11px 10px;border-bottom:1px solid var(--line);vertical-align:top}.wk td:first-child{width:52px;color:var(--mute)}.wk td:nth-child(2){width:80px;white-space:nowrap}.wk td:last-child{width:170px;color:var(--soft)}
.wk tr.ex td{background:var(--band)}
.wl{border-top:1px solid var(--ink)}.wi{display:grid;grid-template-columns:110px 1fr;gap:20px;padding:16px 0;border-bottom:1px solid var(--line)}
.wn{font-size:14px;font-weight:500}.wn span{display:block;font-weight:400;color:var(--mute)}
.wi h3{margin:0;font-family:'Newsreader',Georgia,serif;font-weight:500;font-size:20px;line-height:1.3}.wi h3 em{font-family:'IBM Plex Sans',sans-serif;font-style:normal;font-size:13px;font-weight:500;color:var(--mute);border:1px solid var(--line);padding:1px 7px;margin-left:6px;vertical-align:3px}
.wi.ex{background:var(--band);padding-inline:12px;margin-inline:-12px}.wi.off h3{color:var(--mute)}
.due{margin-top:6px;font-size:14px;font-weight:500;color:var(--acc)}.rdg{margin-top:4px;font-size:15px;color:var(--soft)}
.rd{margin:8px 0 0;padding-left:18px;font-size:15px;color:var(--soft)}.rd li+li{margin-top:5px}.rd a{color:var(--acc)}
@media(max-width:760px){.wi{grid-template-columns:1fr;gap:6px}.wn span{display:inline;margin-left:8px}.ci{grid-template-columns:1fr 1fr}.wk td:last-child,.wk th:last-child{display:none}.as div{grid-template-columns:1fr;gap:2px}}
</style>`);
const page = `${head}<main class="w sy">
<p class="kick"><b>Syllabus</b> · ${esc(C.level)} · ${esc(C.term)}</p>
<h1>${esc(C.title)}</h1>
<p class="dept">${esc(C.department)}</p>
${notices}
<div class="dl"><a class="btn" href="${pdfName}" download>Download syllabus (PDF)</a></div>
<dl class="ci">${infoRows}</dl>
<h2>Course description</h2>
${desc}
${approach ? `<h2>Approach</h2>\n${approach}` : ''}
${books ? `<h2>Course book</h2>\n${books}` : ''}
<h2>Weekly schedule</h2>
${weeks}
<h2>Assessment</h2>
${assess}
${policies}
${updated}
</main>${tail}`;
fs.writeFileSync(path.join(dir, 'index.html'), page);

/* ---------- teaching index ---------- */
{
  const all = fs.readdirSync(path.join(root, 'teaching')).filter(d => fs.existsSync(path.join(root, 'teaching', d, 'course.json')))
    .map(d => JSON.parse(fs.readFileSync(path.join(root, 'teaching', d, 'course.json'), 'utf8')));
  const groups = JSON.parse(fs.readFileSync(path.join(root, 'teaching', 'courses.json'), 'utf8'));
  const pdfOf = c => `${c.short.replace(/[^A-Za-z0-9]+/g, '-')}-Syllabus-${c.term.replace(/\s+/g, '-')}.pdf`;
  const item = name => {
    const c = all.find(x => x.title === name);
    if (!c) return `<li class="tc"><h3>${esc(name)}</h3></li>`;
    const first = c.description[0].split(/(?<=\.)\s/)[0];
    return `<li class="tc"><h3><a href="${c.slug}/">${esc(c.title)}</a></h3><p class="tm">${esc(c.level)} · ${esc(c.term)}</p><p>${rich(first)}</p><p class="tl"><a href="${c.slug}/">Syllabus →</a><a href="${c.slug}/${pdfOf(c)}" download>PDF</a></p></li>`;
  };
  let ih = fs.readFileSync(path.join(root, 'talks', 'index.html'), 'utf8');
  ih = ih.slice(0, ih.indexOf('<main')).replace(/(href|src)="\.\.\//g, '$1="../').replace(/ aria-current="page"/g, '').replace('<a href="../teaching/">Teaching</a>', '<a href="../teaching/" aria-current="page">Teaching</a>');
  const td = 'Courses taught by Ali Murat Kurşun at the Department of International Relations, Marmara University, with syllabi and reading lists.';
  ih = ih.replace(/<title>[^<]*<\/title>/, '<title>Teaching · Ali Murat Kurşun</title>')
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${td}">`)
    .replace(/<meta property="og:title" content="[^"]*">/, '<meta property="og:title" content="Teaching · Ali Murat Kurşun">')
    .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${td}">`)
    .replace(/<link rel="canonical" href="[^"]*">/, '<link rel="canonical" href="https://alimuratkursun.com/teaching/">')
    .replace(/<meta property="og:url" content="[^"]*">/, '<meta property="og:url" content="https://alimuratkursun.com/teaching/">')
    .replace('</style>', `
.th{max-width:860px;padding-block:clamp(36px,5vw,56px) 80px}.th h1{font-size:clamp(34px,5vw,48px);line-height:1.1}.th .lead{margin-top:12px;color:var(--soft)}
.th h2{margin:44px 0 0;font-family:'Newsreader',Georgia,serif;font-weight:400;font-size:26px}.th h2::before{content:"";display:block;width:32px;height:2px;background:var(--acc);margin-bottom:14px}
.th .pg{margin-top:4px;font-size:14px;color:var(--mute)}.th ul{list-style:none;margin:14px 0 0;padding:0;border-top:1px solid var(--ink)}
.tc{padding:16px 0;border-bottom:1px solid var(--line)}.tc h3{margin:0;font-family:'Newsreader',Georgia,serif;font-weight:500;font-size:21px;line-height:1.3}.tc h3 a{color:inherit;text-decoration:none}.tc h3 a:hover{color:var(--acc)}
.tc .tm{margin-top:3px;font-size:14px;color:var(--mute)}.tc p+p{margin-top:6px}.tc p{font-size:15px;color:var(--soft)}.tc .tl{display:flex;gap:18px;font-size:14px;font-weight:500}.tc .tl a{color:var(--acc)}
</style>`);
  const tpage = `${ih}<main class="w th">
<h1>Teaching</h1>
<p class="lead">Courses taught at the Department of International Relations, Marmara University.</p>
${groups.map(g => `<h2>${esc(g.level)}</h2><p class="pg">${esc(g.programme)}</p><ul>${g.courses.map(item).join('')}</ul>`).join('\n')}
</main>${tail}`;
  fs.writeFileSync(path.join(root, 'teaching', 'index.html'), tpage);
}

/* ---------- syllabus PDF ---------- */
const pdfHtml = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${esc(C.title)} · Syllabus</title>
<link rel="stylesheet" href="file://${root}/fonts.css"><style>
@page{size:A4;margin:18mm 18mm 20mm}*{box-sizing:border-box}
body{margin:0;font:9.4pt/1.5 'IBM Plex Sans',sans-serif;color:#1B1B1B}a{color:inherit;text-decoration:none}
.hd{padding-bottom:12pt;border-bottom:1.5pt solid #1E3A5F}
.k{font-size:8.6pt;color:#555A60;letter-spacing:.02em}.k b{color:#1E3A5F;font-weight:500}
h1{margin:5pt 0 0;font:400 22pt/1.1 'Newsreader',serif}.dept{margin-top:4pt;color:#33373C}
.ci{margin:10pt 0 0;display:grid;grid-template-columns:repeat(3,1fr);gap:6pt 14pt}
.ci dt{font-size:7.8pt;color:#555A60}.ci dd{margin:0;font-size:9pt}
h2{margin:14pt 0 5pt;padding-top:6.5pt;font:500 12.5pt/1.2 'Newsreader',serif;break-after:avoid;break-inside:avoid;background:linear-gradient(#1E3A5F,#1E3A5F) no-repeat 0 0/20pt 1.5pt}
p{margin:0}p+p{margin-top:5pt}.mute{color:#555A60;font-size:8.6pt;margin-top:4pt}
.tk{margin:5pt 0;padding-left:14pt}.tk li+li{margin-top:2pt}
.bk{font-family:'Newsreader',serif;font-size:10.5pt}
.as{margin:6pt 0 0}.as div{display:grid;grid-template-columns:30mm 1fr;gap:4mm;padding:3pt 0;border-top:.5pt solid #E3E3E0}.as dt{color:#555A60}.as dd{margin:0}
.wk{width:100%;border-collapse:collapse;font-size:8.8pt}.wk th{text-align:left;font-weight:500;color:#555A60;font-size:7.8pt;padding:3pt 5pt;border-bottom:.8pt solid #1B1B1B}
.wk td{padding:4pt 5pt;border-bottom:.5pt solid #E3E3E0;vertical-align:top}.wk tr{break-inside:avoid}.wk td:first-child{width:11mm;color:#555A60}.wk td:nth-child(2){width:15mm}.wk td:last-child{width:34mm;color:#33373C}
.wk tr.ex td{background:#F6F6F4}
.nt{margin-top:8pt;padding:5pt 8pt;border-left:2pt solid #1E3A5F;background:#F6F6F4}.nt b{font-weight:500;margin-right:4pt}.upd{margin-top:14pt;font-size:7.8pt;color:#555A60}
.wl{border-top:.8pt solid #1B1B1B}.wi{display:grid;grid-template-columns:22mm 1fr;gap:4mm;padding:5pt 0;border-bottom:.5pt solid #E3E3E0;break-inside:avoid}
.wn{font-weight:500;font-size:8.8pt}.wn span{display:block;font-weight:400;color:#555A60}
.wi h3{margin:0;font:500 10.5pt/1.3 'Newsreader',serif}.wi h3 em{font:500 7.5pt 'IBM Plex Sans',sans-serif;font-style:normal;color:#555A60;border:.5pt solid #C9C9C5;padding:0 4pt;margin-left:4pt}
.wi.ex{background:#F6F6F4;padding-inline:4pt;margin-inline:-4pt}.wi.off h3{color:#555A60}
.due{margin-top:2pt;font-size:8.6pt;font-weight:500;color:#1E3A5F}.rdg{margin-top:2pt;font-size:8.6pt;color:#33373C}
.rd{margin:3pt 0 0;padding-left:12pt;font-size:8.6pt;color:#33373C}.rd li+li{margin-top:2pt}.rd a{color:#1E3A5F}
</style></head><body>
<div class="hd"><div class="k"><b>Syllabus</b> · ${esc(C.level)} · ${esc(C.term)}</div><h1>${esc(C.title)}</h1><div class="dept">${esc(C.department)}</div>
<dl class="ci">${infoRows}</dl></div>${notices}
<h2>Course description</h2>${desc}
${approach ? `<h2>Approach</h2>${approach}` : ''}
${books ? `<h2>Course book</h2>${books}` : ''}
<h2>Weekly schedule</h2>${weeks}
<h2>Assessment</h2>${assess}
${policies}
${updated}
</body></html>`;
(async () => {
  const tmp = path.join(require('os').tmpdir(), `syllabus-${slug}.html`);
  fs.writeFileSync(tmp, pdfHtml);
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || '/opt/pw-browsers/chromium' });
  const p = await b.newPage();
  await p.goto('file://' + tmp); await p.evaluate(() => document.fonts.ready);
  const out = path.join(dir, pdfName);
  await p.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true, displayHeaderFooter: true, headerTemplate: '<span></span>',
    footerTemplate: `<div style="width:100%;padding:0 18mm;font:7.5pt sans-serif;color:#555A60;display:flex;justify-content:space-between"><span>${esc(C.short)} · Syllabus · ${esc(C.term)}</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>` });
  await b.close();
  console.log('ok', path.relative(root, out));
})();
