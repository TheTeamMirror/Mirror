// what the other scripts leave out: menus, a profile, an address, reporting, calls, the laid-down phone, merged cards
import { spusti, strana, doMomentu, ulozene, urob, chyby, OUT } from './h.mjs';
const roz = process.argv[2], w = roz.split('x')[0], b = await spusti(), VER = { exkurzia: [urob.co('odkaz:exkurzia'), urob.co('stranka:exkurzia:idem')], vyhra: [urob.co('odkaz:vyhra'), urob.co('stranka:vyhra:vyplnit')], 'nastenka-3': [urob.co('fotka:langos:8b')] };
const vyhra = doMomentu('vyhra', VER).vstupy, prihl = doMomentu('prihlasenie', VER).vstupy, noc = doMomentu('ziadost', VER).vstupy, rano = doMomentu('matika-8').vstupy;
const Z = [
  ['menu', vyhra, { a: 'vlakno', id: 'vyhra' }, async s => { await s.locator('.sprava .bub').last().click({ position: { x: 60, y: 6 } }); }],
  ['adresa', vyhra, { a: 'vlakno', id: 'vyhra' }, async s => { const r = await s.locator('.odkaz').first().boundingBox(); await s.mouse.move(r.x + 40, r.y + 8); await s.mouse.down(); await s.waitForTimeout(700); await s.mouse.up(); }],
  ['komu', vyhra, { a: 'vlakno', id: 'vyhra' }, async s => { await s.locator('.sprava .bub').last().click({ position: { x: 60, y: 6 } }); await s.locator('.akcia', { hasText: 'Ukázať' }).click(); }],
  ['preposlat', vyhra, { a: 'vlakno', id: 'vyhra' }, async s => { await s.locator('.sprava .bub').last().click({ position: { x: 60, y: 6 } }); await s.locator('.akcia', { hasText: 'Preposlať' }).click(); }],
  ['nahlasit', vyhra, { a: 'vlakno', id: 'vyhra' }, async s => { await s.locator('.sprava .bub').last().click({ position: { x: 60, y: 6 } }); await s.locator('.akcia', { hasText: 'Nahlásiť' }).click(); }],
  ['profil', vyhra, { a: 'vlakno', id: 'vyhra' }, async s => { await s.locator('.kto').click(); }],
  ['profil-nina', rano, { a: 'vlakno', id: 'nina' }, async s => { await s.locator('.kto').click(); }],
  ['hovor', prihl, { a: 'vlakno', id: 'mama' }, async s => { await s.locator('[aria-label^="Zavolať"]').click(); await s.waitForTimeout(3200); }],
  ['lezi', prihl, { a: 'plocha' }, async s => { await s.evaluate(() => { window.M.t.d.stoji = false; }); await s.locator('.dole .poloz').click(); await s.waitForTimeout(1500); }],
  ['karty', prihl, { a: 'spravy' }, async s => { await s.evaluate(() => { window.M.t.d.stoji = false; }); await s.waitForTimeout(3600); }],
  ['karty-nast', prihl, { a: 'nastavenia' }, async s => { await s.evaluate(() => { window.M.t.d.stoji = false; }); await s.waitForTimeout(3600); }],
  ['karty-rozh', prihl, { a: 'vlakno', id: 'nina' }, async s => { await s.evaluate(() => { window.M.t.d.stoji = false; }); await s.waitForTimeout(3600); }],
];
for (let i = 0; i < Z.length; i += 5) await Promise.all(Z.slice(i, i + 5).map(async ([n, v, kde, f]) => { const s = await strana(b, roz, ulozene(v, kde)); try { await f(s); } catch (e) { console.log(n, e.message.split('\n')[0]); } await s.waitForTimeout(700); await s.screenshot({ path: `${OUT}i-${w}-${n}.png` }); await s.context().close(); }));
console.log(roz, chyby.length ? [...new Set(chyby)].join('\n') : 'bez chýb'); await b.close();
