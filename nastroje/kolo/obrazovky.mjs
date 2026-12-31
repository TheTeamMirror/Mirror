import { spusti, strana, doMomentu, ulozene, urob, chyby, OUT } from './h.mjs';
const b = await spusti(), rano = doMomentu('taktika-2', { 'matika-8': [urob.odp('akademia', 'tlieskat', 3)] }), vyhra = doMomentu('vyhra'), vecer = doMomentu('ziadost', { vyhra: [urob.co('odkaz:vyhra'), urob.co('stranka:vyhra:vyplnit')], 'nastenka-3': [urob.co('fotka:langos:8b')] }), poobede = doMomentu('uprimne-2', { exkurzia: [urob.co('stranka:exkurzia:idem')], 'rozky-2': [urob.odp('rozky', 'zijem')] }), prihl = doMomentu('strazi-2', { vyhra: [urob.co('stranka:vyhra:vyplnit')] });
const Z = [
  ['plocha', vecer, { a: 'plocha' }], ['spravy', vecer, { a: 'spravy' }], ['kubo', rano, { a: 'vlakno', id: 'kubo' }], ['oznamy', rano, { a: 'trieda', v: 'oznamy' }], ['vyhra', vyhra, { a: 'vlakno', id: 'vyhra' }], ['tomas', vecer, { a: 'vlakno', id: 'tomas' }],
  ['nina', poobede, { a: 'vlakno', id: 'nina' }], ['prud', vecer, { a: 'prud' }], ['fotky', vecer, { a: 'fotky' }], ['fotka', vecer, { a: 'fotky', id: 'macka', kam: '8b' }], ['posta', vecer, { a: 'posta' }], ['mail', vecer, { a: 'posta', id: 'nina' }],
  ['web', vecer, { a: 'web' }], ['webexk', rano, { a: 'web', id: 'exkurzia' }], ['webvyhra', vyhra, { a: 'web', id: 'vyhra' }], ['hovory', vecer, { a: 'hovory' }], ['nastavenia', prihl, { a: 'nastavenia' }], ['ucet', prihl, { a: 'nastavenia', cast: 'ucet' }],
];
const [rozmer] = process.argv.slice(2), predpona = rozmer.split('x')[0];
for (let i = 0; i < Z.length; i += 6) await Promise.all(Z.slice(i, i + 6).map(async ([n, m, kde]) => { const s = await strana(b, rozmer, ulozene(m.vstupy, kde)); await s.waitForTimeout(1300); await s.screenshot({ path: `${OUT}o-${predpona}-${n}.png` }); await s.context().close(); }));
console.log(chyby.length ? [...new Set(chyby)].join('\n') : 'bez chýb'); await b.close();
