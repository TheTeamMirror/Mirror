// The unforgettable moments at real speed, as video. One browser at a time, so that the machine is not what is being filmed.
import { spusti, strana, doMomentu, ulozene, urob, chyby, OUT } from './h.mjs';
import { mkdirSync, renameSync } from 'node:fs';
const [, , roz = '390x844', ktore = ''] = process.argv, [w, h] = roz.split('x').map(Number), DIR = `${OUT}film/`; mkdirSync(DIR, { recursive: true });
const VER = { exkurzia: [urob.co('odkaz:exkurzia'), urob.co('stranka:exkurzia:idem')], vyhra: [urob.co('odkaz:vyhra'), urob.co('stranka:vyhra:vyplnit')], 'rozky-2': [urob.odp('rozky', 'zijem', 3)], ziadost: [urob.ukaz('ziadost', 'mama')] };
const koniec = [...doMomentu('zzz', VER).vstupy, { u: 'poloz' }], pred = doMomentu('taktika-2', { exkurzia: VER.exkurzia }).vstupy, vyhra = doMomentu('vyhra', { exkurzia: VER.exkurzia }).vstupy, noc = doMomentu('ziadost', VER).vstupy;
const v = (k, x = {}) => ulozene(koniec, null, { vecer: { krok: k, odpovede: {}, naostro: true }, ...x });
const SCENY = {
  // first touch: black, the line, the name, the crowd, four names, the first message
  dotyk: async b => { const s = await nahraj(b, 'dotyk', undefined); await s.waitForTimeout(3800); await tuk(s, '.prvy'); await s.waitForSelector('.cije button'); await s.waitForTimeout(3600); await s.locator('.cije button').nth(2).click(); await s.waitForTimeout(6500); return s; },
  // the prize falls into Kubo's typing
  vyhra: async b => { const s = await nahraj(b, 'vyhra', ulozene(pred, { a: 'vlakno', id: 'kubo' })); await s.waitForFunction(() => window.M?.t?.h.stav.zaznam.some(z => z.id === 'vyhra'), null, { timeout: 40000 }); await s.waitForTimeout(6000); return s; },
  // the countdown reaches zero and nothing happens
  nula: async b => { const s = await nahraj(b, 'nula', ulozene(vyhra, { a: 'vlakno', id: 'vyhra' })); await s.waitForFunction(() => /00:0[0-6]/.test(document.querySelector('[data-odpocet]')?.textContent ?? ''), null, { timeout: 80000 }); await s.waitForTimeout(13000); return s; },
  // putting the phone down; the phone becomes water, the axis stands up
  zrkadlo: async b => { const s = await nahraj(b, 'zrkadlo', ulozene([...doMomentu('zzz', VER).vstupy], { a: 'plocha' })); await s.waitForTimeout(1200); await s.locator('.dole button').nth(1).click(); await s.waitForSelector('.vecer[data-krok=os]', { timeout: 20000 }); await s.waitForTimeout(3500); const x = w * .4; for (let k = 0; k < 7; k++) { await s.mouse.move(x, h * .8); await s.mouse.down(); for (let i = 1; i <= 16; i++) { await s.mouse.move(x, h * (.8 - .036 * i)); await s.waitForTimeout(16); } await s.mouse.up(); await s.waitForTimeout(620); } await s.waitForTimeout(1500); return s; },
  // the silhouette
  silueta: async b => { const s = await nahraj(b, 'silueta', v('vidno')); await s.waitForTimeout(9000); return s; },
  // back: the braid, the knot, the messages un-arrive
  spat: async b => { const s = await nahraj(b, 'spat', v('spat')); await s.waitForTimeout(2600); await s.locator('.uzol').nth(1).click(); await s.waitForSelector('.telefon', { timeout: 30000 }); await s.waitForTimeout(2200); await s.evaluate(() => { window.M.t.h.urob({ u: 'ukaz', sprava: 'vyhra', komu: 'kubo' }); }); await s.waitForSelector('.kridla-obal', { timeout: 30000 }); await s.waitForTimeout(16000); return s; },
  // somebody is told: Tomáš is shown to Mama, by hand, the way a child would do it
  zelena: async b => { const s = await nahraj(b, 'zelena', ulozene(doMomentu('ziadost', { ...VER, ziadost: [] }).vstupy, { a: 'vlakno', id: 'tomas' })); await s.waitForSelector('.bub'); await s.waitForTimeout(1500); await s.click('text=Ukázať niekomu'); await s.waitForTimeout(1300); await s.click('.ludia button:has-text("Mama")'); await s.waitForTimeout(12000); return s; },
  odraz: async b => { const s = await nahraj(b, 'odraz', v('odraz')); await s.waitForTimeout(7000); return s; },
};
async function tuk(s, sel) { await s.locator(sel).click({ position: { x: w * .5, y: h * .55 } }); }
async function nahraj(b, meno, save) { const s = await strana(b, roz, save, { stoji: false, deviceScaleFactor: 1, recordVideo: { dir: DIR, size: { width: w, height: h } } }); s.__meno = meno; return s; }
const b = await spusti();
for (const k of ktore ? ktore.split(',') : Object.keys(SCENY)) { try { const s = await SCENY[k](b), f = s.video(); await s.context().close(); renameSync(await f.path(), `${DIR}${w}-${k}.webm`); console.log(k, 'ok'); } catch (e) { console.log(k, 'ZLE', e.message.split('\n')[0]); } }
console.log(chyby.length ? [...new Set(chyby)].join('\n') : 'bez chýb'); await b.close();
