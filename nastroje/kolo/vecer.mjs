// the whole evening, step by step, at one size
import { D, doMomentu, ulozene, spusti, strana, urob, chyby, OUT } from './h.mjs';
const roz = process.argv[2] ?? '1366x768', w = ['1366x768','390x844'].includes(roz) ? roz.split('x')[0] : roz, kto = 'veri', len = (process.argv[3] ?? '').split(',').filter(Boolean);
const DNI = { veri: { exkurzia: [urob.co('stranka:exkurzia:idem')], vyhra: [urob.co('odkaz:vyhra'), urob.co('stranka:vyhra:vyplnit')], 'rozky-2': [urob.odp('rozky', 'zijem', 3)], 'uprimne-2': [urob.odp('uprimne', 'jasne', 5)], 'matika-8': [urob.odp('akademia', 'tlieskat', 9)], 'nastenka-3': [urob.co('fotka:langos:8b')], ziadost: [urob.ukaz('ziadost', 'mama')] } };
const { vstupy, stav } = doMomentu('zzz', DNI[kto]); const koniec = [...vstupy, { u: 'poloz' }]; const b = await spusti();
const krok = async (nazov, vecer, f) => { if (len.length && !len.includes(nazov)) return; const s = await strana(b, roz, ulozene(koniec, null, { vecer: { krok: vecer, odpovede: {}, naostro: false } }), { stoji: false }); const foto = n => s.screenshot({ path: `${OUT}v-${w}-${n}.png` }); try { await f(s, foto); } catch (e) { console.log(roz, nazov, e.message.split('\n')[0]); } await s.context().close(); };
const cakaj = (s, ms) => s.waitForTimeout(ms);
await Promise.all([
  krok('os', 'os', async (s, foto) => {
    await cakaj(s, 900); await foto('os1'); await cakaj(s, 3000); await foto('os2');
    const [W, H] = roz.split('x').map(Number), x = W * .4; for (let k = 0; k < 6; k++) { await s.mouse.move(x, H * .8); await s.mouse.down(); for (let i = 1; i <= 12; i++) { await s.mouse.move(x, H * .8 - i * H * .045); await cakaj(s, 16); } if (k === 2) await foto('os3'); await s.mouse.up(); if (k === 3) { await cakaj(s, 900); await foto('os4'); } }
    await s.evaluate(() => { const i = document.querySelector('.os-vstup'); i.focus(); }); for (let i = 0; i < 26; i++) await s.keyboard.press('ArrowUp'); await cakaj(s, 900); await foto('os5'); await s.keyboard.press('Home'); await cakaj(s, 1600); await foto('os6');
  }),
  krok('vidno', 'vidno', async (s, foto) => { await cakaj(s, 4200); await foto('vidno1'); await cakaj(s, 11500); await foto('vidno2'); }),
  krok('slovo', 'slovo', async (s, foto) => { await cakaj(s, 500); await foto('slovo0'); await cakaj(s, 3000); await foto('slovo'); }),
  krok('otazka', 'otazka', async (s, foto) => { await cakaj(s, 1800); await foto('otazka1'); await s.click('.slovo-struna:nth-child(4)'); await cakaj(s, 900); await foto('otazka2'); }),
  krok('spat', 'spat', async (s, foto) => {
    await cakaj(s, 2100); await foto('spat1'); await s.click('.uzol:nth-child(2)'); await cakaj(s, 3600); await foto('spat2'); await cakaj(s, 1900); await foto('spat2b'); await s.click('.vecer-dole .tl.tiche'); await cakaj(s, 1500); await foto('spat3'); await cakaj(s, 1600); await foto('spat4');
    await s.waitForSelector('.telefon', { timeout: 9000 }); await cakaj(s, 1600); await foto('spat5');
    await s.evaluate(() => { window.M.t?.h.urob({ u: 'ukaz', sprava: 'vyhra', komu: 'kubo' }); const v = window.M.v; void v; }); await cakaj(s, 200);
    const t = await s.evaluate(() => !!window.M.t); if (!t) console.log('telefon v Späť nie je prístupný'); await s.waitForSelector('.kridla-obal', { timeout: 22000 }); await cakaj(s, 1900); await foto('spat6'); await cakaj(s, 1500); await foto('spat7'); await cakaj(s, 3000); await foto('spat8'); await cakaj(s, 5000); await foto('spat9'); await s.waitForFunction(() => document.querySelector('.vecer-dole .tl:last-child').classList.contains('hlavne'), null, { timeout: 25000 }); await cakaj(s, 700); await foto('spat10');
  }),
  krok('odraz', 'odraz', async (s, foto) => { await cakaj(s, 2800); await foto('odraz'); await s.emulateMedia({ media: 'print' }); await foto('papier'); }),
]);
console.log(roz, chyby.length ? [...new Set(chyby)].join('\n') : 'bez chýb'); await b.close();
