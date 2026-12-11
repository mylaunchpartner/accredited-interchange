const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const repo = '/home/claude/accredited-interchange';
const logo = 'data:image/png;base64,' + fs.readFileSync(repo + '/assets/ai-logo-mark-inverted.png').toString('base64');

const pages = [
  { slug: 'high-risk-merchant-account', eyebrow: 'High-risk merchant accounts', h1: 'Turned away?', h2: 'We work with you.', sub: 'Accounts that accept Visa and Mastercard, including for MATCH-listed businesses.', ind: 'Select your industry', match: 0 },
  { slug: 'match-list-merchant-account', eyebrow: 'MATCH-listed merchants', h1: 'On the MATCH list?', h2: 'Many stop there. We don’t.', sub: 'We look at why you were listed, what has changed, and how to present it to a bank.', ind: 'Select your industry', match: 1 },
  { slug: 'peptide-payment-processing', eyebrow: 'RUO peptide payment processing', h1: 'Selling RUO peptides?', h2: 'Accept cards.', sub: 'What banks review, how to keep your site compliant, and a file we prepare with you.', ind: 'RUO / research peptides', match: 0 },
  { slug: 'cbd-merchant-account', eyebrow: 'CBD and hemp merchant accounts', h1: 'CBD brand?', h2: 'Keep taking cards.', sub: 'Merchant accounts for hemp-derived CBD brands and retailers, including after a shutdown.', ind: 'CBD / hemp', match: 0 },
  { slug: 'gaming-merchant-account', eyebrow: 'Gaming and gambling', h1: 'Gaming merchant', h2: 'accounts that fit.', sub: 'Casino where licensed, sweepstakes, skill games, fantasy sports, bingo and lottery.', ind: 'Gaming', match: 0 },
  { slug: 'high-risk-industries', eyebrow: 'High-risk industries', h1: 'High-risk industry?', h2: 'Not a dead end.', sub: 'Nutraceuticals, vape, crypto, telemarketing, debt relief, credit repair and more.', ind: 'Nutraceuticals', match: 0 },
];

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const html = p => `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box}body{margin:0}
.c{width:1200px;height:630px;position:relative;overflow:hidden;background:linear-gradient(120deg,#231C5C 0%,#141433 55%,#12304A 100%);font-family:Inter,sans-serif;color:#C9CBE3}
.brand{position:absolute;left:72px;top:56px;display:flex;align-items:center;gap:16px;font:600 24px 'Space Grotesk';color:#fff}
.brand img{width:72px;height:72px;margin:-18px -10px -18px -14px}
.l{position:absolute;left:72px;top:150px;width:560px}
.eb{font:700 15px Inter;letter-spacing:3px;text-transform:uppercase;color:#3DDC84;margin:0}
.rule{width:40px;height:4px;background:#16B866;margin:12px 0 22px}
h1{margin:0;font:700 62px/1.04 'Space Grotesk';letter-spacing:-.03em;color:#fff}
h1 span{color:#3DDC84;display:block}
.sub{margin:22px 0 0;font-size:23px;line-height:1.42;color:#D6D8F0}
.url{position:absolute;left:72px;bottom:52px;font:600 21px Inter;color:#3DDC84}
.card{position:absolute;right:72px;top:118px;width:400px;background:#fff;border-radius:16px;padding:24px;box-shadow:0 40px 80px -30px rgba(0,0,0,.7);color:#2A2B45}
.ct{font:700 21px 'Space Grotesk';color:#141433;margin:0 0 16px}
.g{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.f{font:600 12px Inter;color:#2A2B45;margin-bottom:10px}
.i{margin-top:5px;height:40px;border:1px solid #DADCEB;border-radius:8px;padding:0 12px;display:flex;align-items:center;font:400 14px Inter;color:#9A9BB0}
.i.v{color:#141433;justify-content:space-between}
.seg{margin-top:5px;display:grid;grid-template-columns:repeat(3,1fr);border:1px solid #DADCEB;border-radius:8px;overflow:hidden;font:600 13px Inter}
.seg div{padding:10px 0;text-align:center;color:#4A4B63}.seg div+div{border-left:1px solid #DADCEB}
.seg .on{background:#EEF0FF;color:#4F46E5}
.btn{margin-top:6px;background:#4F46E5;color:#fff;border-radius:10px;padding:14px;text-align:center;font:700 15px Inter}
.stripe{position:absolute;left:0;right:0;bottom:0;height:8px;display:flex}.stripe div:first-child{flex:1;background:#16B866}.stripe div:last-child{flex:1.6;background:#4F46E5}
</style></head><body><div class="c">
<div class="brand"><svg width="62" height="28" viewBox="30 60 380 100" aria-hidden="true"><circle cx="195" cy="110" r="45" fill="none" stroke="#fff" stroke-width="5"></circle><path d="M35 90 C 70 82, 95 75, 130 72 C 155 71, 180 100, 195 141 C 205 118, 225 90, 255 87 C 310 80, 360 100, 405 143 C 375 109, 320 96, 255 97 C 230 99, 208 128, 195 154 C 182 108, 158 84, 130 83 C 100 83, 65 85, 35 90 Z" fill="#fff"></path></svg>Accredited Interchange</div>
<div class="l"><p class="eb">${esc(p.eyebrow)}</p><div class="rule"></div>
<h1>${esc(p.h1)}<span>${esc(p.h2)}</span></h1><p class="sub">${esc(p.sub)}</p></div>
<div class="url">accreditedinterchange.com</div>
<div class="card"><p class="ct">Get a high-risk account review</p>
<div class="g"><div class="f">Name<div class="i">Full name</div></div><div class="f">Business name<div class="i">Business</div></div></div>
<div class="f">Industry<div class="i v">${esc(p.ind)}<span style="color:#6B6C85">&#9662;</span></div></div>
<div class="f">Currently MATCH-listed?<div class="seg"><div class="${p.match===1?'on':''}">Yes</div><div>No</div><div>Not sure</div></div></div>
<div class="btn">Request my review</div></div>
<div class="stripe"><div></div><div></div></div>
</div></body></html>`;

(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  for (const p of pages) {
    await pg.setContent(html(p), { waitUntil: 'networkidle' });
    await pg.evaluate(() => document.fonts.ready);
    const out = path.join(repo, 'assets', `accredited-og-${p.slug}.jpg`);
    await pg.locator('.c').screenshot({ path: out, type: 'jpeg', quality: 90 });
    console.log(out);
  }
  await b.close();
})();
