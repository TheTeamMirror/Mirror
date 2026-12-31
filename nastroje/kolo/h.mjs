// harness: opens the app in any moment of Monday. A save is a name and a list of inputs, so any moment can be written down.
import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);
export const pw = require('playwright'); const M = process.env.KOREN ?? new URL('../../', import.meta.url).href;
export const { PONDELOK: D } = await import(M + 'pribeh/pondelok.ts'); const { krok, zaciatok } = await import(M + 'jadro/stroj.ts');
import { mkdirSync } from 'node:fs'; import { fileURLToPath } from 'node:url';
export const OUT = fileURLToPath(new URL('./von/', import.meta.url)).replaceAll('\\', '/'); mkdirSync(OUT, { recursive: true });
/* plays until `po` has landed; `co[id]` = inputs right after that message */
export function doMomentu(po, co = {}) {
  let s = zaciatok(D, 'Miki'); const v = []; let n = 0; const urob = e => { const r = krok(D, s, e); if (r.stav === s) return []; s = r.stav; v.push(e); return r.deje.flatMap(d => d.d === 'prislo' ? [d.zapis.id] : []); };
  while (s.front.length && !s.koniec && n++ < 2000) { let konec = false; for (const id of urob({ u: 'dalej' })) { for (const e of co[id] ?? []) urob(e); if (id === po) konec = true; } if (konec) break; }
  return { vstupy: v, stav: s };
}
export const ulozene = (vstupy, kde, x = {}) => JSON.stringify({ verzia: 1, meno: 'Miki', den: 'po', pribeh: 1, vstupy, vecer: null, zvuk: false, kde, naostro: false, ...x });
export const chyby = [];
export async function spusti(x = {}) { return pw.chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=d3d11', '--enable-gpu'], ...x }); }
export async function strana(b, rozmer, save, { mobil, url = process.env.ADRESA ?? 'http://127.0.0.1:5188/', stoji = true, ...x } = {}) {
  const [w, h] = rozmer.split('x').map(Number); mobil ??= w < 700; const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: mobil ? 2 : 1, hasTouch: mobil, isMobile: mobil, ...x }), s = await c.newPage(); s.setDefaultTimeout(4000);
  s.on('pageerror', e => chyby.push(rozmer + ' ' + e.message)); s.on('console', m => { if (m.type() === 'error') chyby.push(rozmer + ' ' + m.text()); });
  if (save) await s.addInitScript(t => { if (!sessionStorage.getItem('uz')) { localStorage.setItem('mirror2', t); sessionStorage.setItem('uz', '1'); } }, save);
  await s.goto(url, { timeout: 20000 }); if (stoji) { await s.waitForFunction(() => window.M?.t || document.querySelector('.prvy,.vecer'), null, { timeout: 9000 }).catch(() => {}); await s.evaluate(() => { if (window.M?.t) window.M.t.d.stoji = true; }); } await s.waitForTimeout(700); return s;
}
export const urob = { odp: (u, o, za = 4) => ({ u: 'odpoved', uzol: u, odpoved: o, za }), co: c => ({ u: 'urob', co: c }), ukaz: (s, k) => ({ u: 'ukaz', sprava: s, komu: k }), prep: (s, k) => ({ u: 'preposli', sprava: s, kam: k }) };
