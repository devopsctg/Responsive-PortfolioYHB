// Generador local de las cuatro portadas. Requiere Node y Puppeteer o puppeteer-core + CHROME_PATH.
// Ejecutar desde la raíz del proyecto con node scripts/social-cards.cjs.
const fs = require('node:fs');
const { createHash } = require('node:crypto');
const browser = require(process.env.CHROME_PATH ? 'puppeteer-core' : 'puppeteer');
const read = path => fs.readFileSync(path, 'utf8');
const data = (path, type) => 'data:' + type + ';base64,' + fs.readFileSync(path).toString('base64');
const photo = data('assets/img/profile-img.webp', 'image/webp');
const cards = [
  { slug: 'home', page: '', lines: ['Yared Henriquez', 'Security Researcher'], marks: ['sentinel', 'lolbas', 'atomic', 'sigma'] },
  { slug: 'research-hub', page: 'research/', lines: ['Security', 'Research'], marks: ['sigma', 'elastic', 'atomic', 'lolbas'] },
  { slug: 'research-openssh', page: 'research/windows-openssh-indirect-execution/', lines: ['Windows', 'OpenSSH'], marks: ['sentinel', 'sigma'] },
  { slug: 'research-bigdiskbuster', page: 'research/bigdiskbuster-fsutil-defense-evasion/', lines: ['BigDiskBuster', 'Detection'], marks: ['atomic', 'elastic'] }
];

// Fuentes de los símbolos: sigmahq.io/images/logo.svg, elastic.co/favicon.svg,
// Azure Public Service Icons (10248) y la imagen de LOLBAS del portafolio.
// El matraz es una ilustración propia, no el logotipo de Red Canary.
const projects = {
  sentinel: ['Sentinel', 'sentinel.svg'],
  sigma: ['Sigma', 'sigma.svg'],
  lolbas: ['LOLBAS', 'lolbas_official_logo.webp'],
  atomic: ['Atomic Red Team', 'lab-mark.svg'],
  elastic: ['Elastic', 'elastic.svg']
};
function projectMarks(marks, accent) {
  const pair = marks.length === 2;
  const size = pair ? 148 : 116;
  return marks.map((key, i) => {
    const [name, file] = projects[key];
    const src = data('assets/img/' + file, file.endsWith('.svg') ? 'image/svg+xml' : 'image/webp');
    const right = i >= marks.length / 2;
    const y = pair ? 290 : (i % 2 ? 421 : 153);
    const pos = right ? 'right' : 'left';
    return `<div style="position:absolute;${pos}:0;top:${y-size/2}px;width:326px;text-align:center">
      <svg width="290" height="180" style="position:absolute;top:${size/2-90}px;${pos}:0;transform:scaleX(${right ? -1 : 1})" fill="none" stroke="${accent}" stroke-width="2.5">
        <g opacity=".5"><path d="M0 90H163M0 38H49L101 90M0 142H49L101 90M163 90H258"/>
        <circle cx="266" cy="90" r="7"/></g><circle cx="49" cy="38" r="4" fill="${accent}"/>
      </svg>
      <img src="${src}" alt="" width="${size}" height="${size}" style="display:block;position:relative;box-sizing:border-box;padding:${size*.18}px;object-fit:contain;background:#18191d;border:2px solid #36363b;filter:grayscale(1) brightness(1.35);border-radius:50%;margin:0 auto;box-shadow:0 7px 18px #06080812">
      <div style="margin-top:14px;font-size:26px;font-weight:600;letter-spacing:-.02em">${name}</div>
      ${key === 'atomic' ? '<div style="font-size:20px;opacity:.78">Red Canary</div>' : ''}
    </div>`;
  }).join('');
}

const fonts = process.env.CARD_FONTS
  ? `<style>@font-face{font-family:Bricolage;src:url(${data(process.env.CARD_FONTS + '/bricolage-grotesque-latin.woff2','font/woff2')});font-weight:400 800}</style>`
  : '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;600;700;800&amp;display=swap">';

function layout({slug, lines, marks}) {
  const home = slug === 'home';
  const ink = '#f6f4f0';
  const accent = '#ff574b';
  const paper = '#0c0d0f';
  const face = home ? 164 : 64;
  const mountain = data('assets/img/relay.webp', 'image/webp');
  const avatar = `<img src="${photo}" width="${face}" height="${face}" style="border-radius:50%;outline:2px solid ${accent};outline-offset:${home ? 7 : 4}px" alt="">`;
  const brand = `<div style="font-size:38px;font-weight:800;letter-spacing:-.045em"><span style="color:${accent};font-family:monospace">&gt;_</span> Dev101x</div>`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">${fonts}</head>
<body style="margin:0;overflow:hidden;color:${ink};background:${paper};font-family:Bricolage,'Bricolage Grotesque',sans-serif">
  <img src="${mountain}" width="1200" height="630" style="position:absolute;inset:0;object-fit:cover;object-position:70% center;opacity:.32" alt="">
  <svg width="1200" height="630" style="position:absolute;inset:0" fill="${accent}">
    <pattern id="dots" width="30" height="30" patternUnits="userSpaceOnUse"><circle cx="15" cy="15" r="1.35" opacity=".15"/></pattern>
    <path d="M0 0h380v630H0z M820 0h380v630H820z" fill="url(#dots)"/>
    <path d="M296 64h22m-11-11v22m575-11h22m-11-11v22M296 566h22m-11-11v22m575-11h22m-11-11v22" stroke="${accent}" stroke-width="2"/>
  </svg>
  ${projectMarks(marks, accent)}
  <main style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:${home ? 42 : 56}px;white-space:nowrap">
    ${home ? avatar : brand}
    <h1 style="margin:0;text-align:center;line-height:1.02;font-size:${home ? 76 : 112}px;letter-spacing:-.048em;font-weight:800">
      <span>${lines[0]}</span>
      <span style="display:block;color:${accent};${home ? 'margin-top:12px;font-size:46px;font-weight:600;letter-spacing:-.03em' : ''}">${lines[1]}</span>
    </h1>
    ${home ? brand : `<div style="display:flex;align-items:center;gap:22px;font-size:34px;font-weight:600;letter-spacing:-.03em">${avatar} Yared Henriquez</div>`}
  </main>
</body></html>`;
}

async function render() {
  const chrome = await browser.launch({ executablePath: process.env.CHROME_PATH, headless:true });
  let sitemap = read('sitemap.xml');
  try {
    const page = await chrome.newPage();
    await page.setViewport({width:180, height:180});
    await page.setContent('<body style="margin:0;background:#0c0d0f">' + read('assets/img/dev101x.svg') + '</body>');
    await page.screenshot({path:'assets/img/dev101x-180.png'});
    await page.setViewport({width:1200, height:630});
    for (const card of cards) {
      await page.setContent(layout(card));
      await page.evaluate(async () => {
        await Promise.all([...document.images].map(img => img.decode()));
        await document.fonts.ready;
        if (![...document.fonts].some(f => f.status === 'loaded')) throw Error('No se pudo cargar Bricolage Grotesque');
        const h = document.querySelector('h1');
        const size = parseFloat(getComputedStyle(h).fontSize);
        h.style.fontSize = Math.min(size, Math.floor(size * 550 / h.getBoundingClientRect().width)) + 'px';
        for (const item of document.querySelector('main').children) {
          const r = item.getBoundingClientRect();
          if (r.left < 310 || r.right > 890 || r.top < 42 || r.bottom > 588) throw Error('Revisar recorte central');
        }
      });
      const file = 'assets/img/og-' + card.slug + '.jpg';
      const bytes = await page.screenshot({type:'jpeg',quality:92,path:file});
      const version = createHash('sha256').update(bytes).digest('hex').slice(0,12);
      const pattern = new RegExp('assets/img/og-' + card.slug + '\\.(?:jpg|png)(?:\\?v=[a-f0-9]+)?', 'g');
      const url = file + '?v=' + version;
      const html = card.page + 'index.html';
      fs.writeFileSync(html,read(html).replace(pattern,url).replace('image/png" property="og:image:type','image/jpeg" property="og:image:type').replace('property="og:image:type" content="image/png','property="og:image:type" content="image/jpeg'));
      sitemap = sitemap.replace(pattern,url);
      console.log(url, bytes.length);
    }
    fs.writeFileSync('sitemap.xml',sitemap);
  } finally { await chrome.close(); }
}

render().catch(err => { console.error(err); process.exitCode = 1; });
