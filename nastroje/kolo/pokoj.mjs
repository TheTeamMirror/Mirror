// the evening and the phone with reduced motion
import { spusti, strana, doMomentu, ulozene, urob, chyby, OUT } from './h.mjs';
const roz = process.argv[2], w = roz.split('x')[0], b = await spusti(), VER = { exkurzia: [urob.co('odkaz:exkurzia'), urob.co('stranka:exkurzia:idem')], vyhra: [urob.co('odkaz:vyhra'), urob.co('stranka:vyhra:vyplnit')], 'rozky-2': [urob.odp('rozky', 'zijem', 3)], ziadost: [urob.ukaz('ziadost', 'mama')] };
const koniec = [...doMomentu('zzz', VER).vstupy, { u: 'poloz' }], noc = doMomentu('ziadost', VER).vstupy;
const v = k => ulozene(koniec, null, { vecer: { krok: k, odpovede: {}, naostro: true } }), foto = (s, n) => s.screenshot({ path: `${OUT}p-${w}-${n}.png` }), X = { reducedMotion: 'reduce' };
await Promise.all([
  (async () => { const s = await strana(b, roz, v('os'), { ...X, stoji: false }); await s.waitForTimeout(900); await foto(s, 'os1'); await s.locator('.os-prepinac button').nth(1).click(); await s.waitForTimeout(300); await foto(s, 'os2'); await s.locator('.os-pokoj').evaluate(e => { e.scrollTop = 0; }); await s.waitForTimeout(200); await foto(s, 'os3'); })(),
  (async () => { const s = await strana(b, roz, v('vidno'), { ...X, stoji: false }); await s.waitForTimeout(900); await foto(s, 'vidno'); await s.locator('.vecer-dole .tl').last().click(); await s.waitForTimeout(500); await foto(s, 'vidnob'); })(),
  (async () => { const s = await strana(b, roz, v('spat'), { ...X, stoji: false }); await s.waitForTimeout(700); await foto(s, 'spat1'); await s.locator('.uzol').nth(1).click(); await s.waitForSelector('.telefon', { timeout: 9000 }); await s.waitForTimeout(700); await foto(s, 'spat2'); await s.evaluate(() => { window.M.t?.h.urob({ u: 'ukaz', sprava: 'vyhra', komu: 'kubo' }); }); await s.waitForSelector('.kridla-obal', { timeout: 22000 }); await s.waitForTimeout(1200); await foto(s, 'spat3'); })(),
  (async () => { const s = await strana(b, roz, v('odraz'), { ...X, stoji: false }); await s.waitForTimeout(900); await foto(s, 'odraz'); })(),
  (async () => { const s = await strana(b, roz, ulozene(noc, { a: 'plocha' }), X); await s.waitForTimeout(500); await foto(s, 'plocha'); })(),
]);
console.log(roz, chyby.length ? [...new Set(chyby)].join('\n') : 'bez chýb'); await b.close();
