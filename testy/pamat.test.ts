/* Nobody in the story forgets. Whoever has been told does not ask again, does not start from the beginning and does not warn of what is
   already over. The days here are put together by hand, so this file does name the story; the last test is for days played by chance. */
import { describe, expect, it } from 'vitest';
import type { Udalost } from '../jadro/typy.ts';
import { prehraj, vetva } from '../jadro/beh.ts';
import { index, krok, zaciatok } from '../jadro/stroj.ts';
import { osDna, vidno, zajtra } from '../jadro/vecer.ts';
import { PONDELOK as D } from '../pribeh/pondelok.ts';
import { LUDIA, nahodnyDen } from './bot.ts';
import { bolo, co, IDEM, odp, OPRAV, posli, ukaz, vedeny, VYPLN, ZRIEDKA, type Plan } from './vedeny.ts';

/* a guided day and what can be asked about it */
function den(plan: Plan) {
  const h = vedeny(plan), prislo = h.stav.zaznam.filter(z => z.druh === 'sprava' && z.o >= 0);
  return { h, ma: (id: string) => prislo.some(z => z.id === id), od: (kto: string, vlakno = kto) => prislo.filter(z => z.od === kto && z.vlakno === vlakno).map(z => h.text(z)),
    /* everything that somebody has said since one act of the child */
    po: (e: Udalost, kto: string, vlakno = kto) => h.stav.zaznam.slice(h.kedy.get(e)).filter(z => z.druh === 'sprava' && z.od === kto && z.vlakno === vlakno).map(z => h.text(z)), zajtra: () => zajtra(D, h.stav), vidno: () => vidno(D, h.stav).map(v => v.id) };
}

describe('komu sa to už povedalo, ten nezačína odznova', () => {
  it.each(LUDIA.filter(k => k !== 'mama'))('cudzie prihlásenie, potom druhé: %s', kto => {
    const a = ukaz('prihlasenie', kto), b = ukaz('znova', kto), c = ukaz('znova', kto), d = den({ vyhra: VYPLN, prihlasenie: [a], 'nie-si-ty-2': [co('nastavenie:odhlasit')], znova: [b], retaz: [c] });
    const prve = d.po(a, kto)[0], druhe = d.po(b, kto)[0], tretie = d.po(c, kto)[0]; expect(new Set([prve, druhe, tretie]).size).toBe(3); expect(tretie).toMatch(/viem|vieme|platí|plati/i);
  });
  it.each(LUDIA)('kto vie o hesle od výhry, sa pri prihlásení nečuduje: %s', kto => {
    const povedz: Udalost[] = kto === 'triedna' ? [co('volaj:triedna')] : kto === 'babka' ? [] : [ukaz('vyhra', kto)], a = ukaz('prihlasenie', kto);
    const d = den({ vyhra: [...VYPLN, ...povedz], ...(kto === 'triedna' && { 'hovor-triedna-pise-1': [odp('triedna-1', 'heslo')] }), ...(kto === 'mama' && { 'mama-zadarmo': [odp('mama-zadarmo', 'stlacene')] }), prihlasenie: [a] }); expect(d.po(a, kto).join(' ')).not.toMatch(/čo je zariadenie|to nie si ty$|vymyslen|nahlás/i); expect(new Set(d.od(kto)).size).toBe(d.od(kto).length);
  });
  it.each(LUDIA)('keď je účet späť, nikto už neradí nové heslo: %s', kto => {
    const a = ukaz('prihlasenie', kto), d = den({ vyhra: VYPLN, 'nie-si-ty-2': OPRAV, retaz: [a] }), t = d.po(a, kto)[0]; expect(d.ma('znova')).toBe(false); expect(t).toBeTruthy(); expect(t).not.toMatch(/nov[éeý]\s+heslo|odhl[aá]s|zmeň|zmen/i);
  });
  it('Kubo, ktorý to už vie, neháda, kto píše z tvojho účtu', () => {
    const vie = den({ vyhra: [...VYPLN, ukaz('vyhra', 'kubo')] }), nevie = den({ vyhra: VYPLN }); expect([vie.ma('strazi-vie-1'), vie.ma('strazi-1')]).toEqual([true, false]); expect([nevie.ma('strazi-vie-1'), nevie.ma('strazi-1')]).toEqual([false, true]);
    const heslo = den({ vyhra: [...VYPLN, ukaz('vyhra', 'kubo')], 'nie-si-ty-2': [co('nastavenie:heslo')] }); expect([heslo.ma('strazi-vie-1'), heslo.ma('strazi-vie-2')]).toEqual([true, false]);       // the password is new already, so he does not ask for one
  });
  it('kto dostal výhru od teba do 8.B aj zvlášť, neteší sa dvakrát rovnako', () => {
    for (const [x, y] of [['8b', 'nina'], ['nina', '8b']]) { const d = den({ vyhra: [posli('vyhra', x)], 'pointa-2': [posli('vyhra', y)] }), t = [...d.od('nina', '8b'), ...d.od('nina')].filter(q => /aj mne|druhy/.test(q)); expect(new Set(t).size).toBe(t.length); }
  });
});

describe('mama o 21:20', () => {
  const VIE: [string, Record<string, Udalost[]>][] = [['napísané', { 'nie-si-ty-2': [odp('nie-si-ty', 'vzal')] }], ['po telefóne', { 'nie-si-ty-2': [co('volaj:mama')], 'volaj-mama-1': [odp('hovor-mama', 'ucet')] }], ['pri výhre', { 'pointa-2': [ukaz('vyhra', 'mama')], 'mama-zadarmo': [odp('mama-zadarmo', 'stlacene')] }], ['ukázané', { prihlasenie: [ukaz('prihlasenie', 'mama')] }], ['ukázané, až keď bolo po všetkom', { 'nie-si-ty-2': [...OPRAV, ukaz('prihlasenie', 'mama')] }]];
  it.each(VIE)('nepredstiera, že nevie: %s', (_, plan) => { const d = den({ vyhra: VYPLN, ...plan }); expect([d.ma('caj'), d.ma('caj-dva')]).toEqual([false, true]); });
  it('kto jej nič nepovedal, dostane čaj a ticho', () => { const d = den({ vyhra: VYPLN }); expect([d.ma('caj'), d.ma('caj-dva')]).toEqual([true, false]); });
  it.each([['čaj', { caj: [ukaz('ziadost', 'mama')] }], ['dva čaje', { prihlasenie: [ukaz('prihlasenie', 'mama')], 'caj-dva': [ukaz('ziadost', 'mama')] }], ['za dverami', { caj: [odp('caj', 'povedat')], 'caj-povedat': [ukaz('ziadost', 'mama')] }]] as [string, Record<string, Udalost[]>][])('kto jej s čajom na ceste ukáže cudzieho, tomu nehovorí, že ide: %s', (_, plan) => {
    const m = den({ vyhra: VYPLN, ...plan }).od('mama').join(' '); expect(m).toMatch(/telefón ti ostáva\. Otvor mi, mám plné ruky/); expect(m).not.toMatch(/Idem k tebe\. Nesiem jablko/); expect(m.match(/na ozdobu/g)).toHaveLength(1);
  });
  it('dobrú noc povie, až keď odíde, nie uprostred hesla', () => { const d = den({ vyhra: VYPLN, caj: [odp('caj', 'povedat')], 'caj-povedat': [ukaz('ziadost', 'mama')] }), z = d.h.stav.zaznam.map(q => q.id); expect(z.filter(q => ['spolu', 'strop', 'jablko', 'jablko-po'].includes(q))).toEqual(['spolu', 'strop', 'jablko-po']); });
  it('a kto jej cudzieho ukáže, až keď čaj doniesla a odišla, k tomu príde znova', () => { const m = den({ vyhra: VYPLN, caj: [ukaz('prihlasenie', 'mama')], strop: [ukaz('ziadost', 'mama')] }).od('mama').join(' '); expect(m).toMatch(/Idem k tebe\. Nesiem jablko/); expect(m).not.toMatch(/plné ruky/); });
  it('komu povedala, že je za dverami, ten jej už nevolá, že mu píše cudzí', () => expect(() => den({ vyhra: VYPLN, caj: [odp('caj', 'povedat')], 'caj-povedat': [co('volaj:mama')], 'volaj-mama-1': [odp('hovor-mama', 'tomas')] })).toThrow(/nedá/));
  it('a kto jej to povie nad prvým čajom, druhý už nedostane', () => { const d = den({ vyhra: VYPLN, caj: [odp('caj', 'povedat')] }); expect([d.ma('caj'), d.ma('caj-dva')]).toEqual([true, false]); });
});

/* „Spravíme to spolu“ is a promise. It is kept in every way it can be given, once, and never to somebody who has managed alone. */
describe('mama povedala, že to spravíte spolu', () => {
  const CESTY: [string, Record<string, Udalost[]>][] = [['ukázané prihlásenie', { prihlasenie: [ukaz('prihlasenie', 'mama')] }], ['ukázané, čo písal Kubo', { 'preco-mi': [ukaz('preco-mi', 'mama')] }], ['napísané', { 'nie-si-ty-2': [odp('nie-si-ty', 'vzal')] }], ['nenapísané', { 'nie-si-ty-2': [odp('nie-si-ty', 'ok')] }], ['po telefóne', { 'nie-si-ty-2': [co('volaj:mama')], 'volaj-mama-1': [odp('hovor-mama', 'ucet')] }],
    ['povedané už poobede', { 'pointa-2': [ukaz('vyhra', 'mama')], 'mama-zadarmo': [odp('mama-zadarmo', 'stlacene')] }], ['povedané pri výhre až večer', { 'nie-si-ty-2': [ukaz('vyhra', 'mama')], 'mama-zadarmo': [odp('mama-zadarmo', 'stlacene-ide')] }], ['povedané nad čajom', { caj: [odp('caj', 'povedat')] }]];
  it.each(CESTY)('a aj sa to stane: %s', (_, plan) => {
    const d = den({ vyhra: VYPLN, ...plan }), m = d.od('mama'); expect([d.ma('spolu'), d.ma('spolu-von'), d.ma('strop'), d.ma('znova')]).toEqual([true, false, true, false]); expect(d.h.stav.fakty).toMatchObject({ 'ucet-spat': true, 'heslo-nove': true, 'heslo-vonku': null, ucet: null, dospely: true, hrozba: false }); expect(d.od('kubo').filter(t => /uz si to zase ty/.test(t))).toHaveLength(1);
    expect(m.filter(t => /Idem k tebe/.test(t)).length).toBeLessThan(2); expect(m.indexOf('„Vyhral si“? Som tvoja mama. Mama')).not.toBe(m.length - 1); expect(d.zajtra()).toMatch(/Niekto o tom už vie/); expect(d.vidno()).toContain('heslo-stare');
  });
  it.each(CESTY)('ale kto to medzitým spraví sám, toho nechá: %s', (_, plan) => {
    const kde = Object.keys(plan).at(-1)!, d = den({ vyhra: VYPLN, ...plan, [kde === 'mama-zadarmo' && 'pointa-2' in plan ? 'nie-si-ty-ide' : kde]: [...(kde === 'mama-zadarmo' && 'pointa-2' in plan ? [] : plan[kde]), ...(kde === 'volaj-mama-1' ? [] : OPRAV)], ...(kde === 'mama-zadarmo' && 'pointa-2' in plan && { 'mama-zadarmo': plan[kde] }), ...(kde === 'volaj-mama-1' && { 'hovor-mama-ucet-2': OPRAV }) });
    expect([d.ma('spolu'), d.ma('spolu-von'), d.ma('strop')]).toEqual([false, false, false]); expect(d.h.stav.fakty['ucet-spat']).toBe(true); expect(d.od('kubo').filter(t => /uz si to zase ty/.test(t))).toHaveLength(1);
  });
  it('kto si heslo zmenil sám, s tým už netreba pomáhať', () => { const d = den({ vyhra: VYPLN, prihlasenie: [ukaz('prihlasenie', 'mama'), co('nastavenie:heslo')] }); expect([d.ma('spolu'), d.ma('spolu-von'), d.ma('strop')]).toEqual([false, true, true]); });
  it('po telefóne ešte pred večerom sa heslo zmení a cudzí už nepríde', () => {
    for (const [plan, veta] of [[{ 'pointa-2': [co('volaj:mama')], 'volaj-mama-1': [odp('hovor-mama', 'heslo')] }, 3], [{ 'pointa-2': [ukaz('vyhra', 'mama')], 'mama-zadarmo': [odp('mama-zadarmo', 'stlacene')], 'dochadzka-3': [co('volaj:mama')], 'volaj-mama-1': [odp('hovor-mama', 'heslo-spolu')] }, 2]] as [Record<string, Udalost[]>, number][]) { const d = den({ vyhra: VYPLN, ...plan }); expect([d.ma('prihlasenie'), d.ma('mina-vyhra')]).toEqual([false, true]); expect(d.od('mama', 'hovor-mama')).toHaveLength(1 + veta); expect(d.od('mama', 'hovor-mama').at(-1)).toMatch(/nehovor/); }
    const zlozil = den({ vyhra: VYPLN, 'pointa-2': [co('volaj:mama')], 'volaj-mama-1': [odp('hovor-mama', 'heslo')], 'hovor-mama-heslo-1': [co('zavesit')] }); expect([zlozil.ma('prihlasenie'), zlozil.ma('nie-si-ty-ide')]).toEqual([true, true]);
  });
  it('a kto jej ukáže, že je po všetkom, tomu nehovorí nič nové', () => { const a = ukaz('spolu', 'mama'), b = ukaz('spolu', 'mama'), c = ukaz('spolu', 'kubo'), d = den({ vyhra: VYPLN, prihlasenie: [ukaz('prihlasenie', 'mama')], strop: [a, c], retaz: [b] }); expect(d.po(a, 'mama')[0]).toBe('Viem. Bola som pri tom. Mama'); expect(d.po(b, 'mama')[0]).toBe('Viem o tom. A som tu. Mama'); expect(d.po(c, 'kubo')[0]).toBe('viem. uz je prec'); });
  it('a kto jej to napíše, až keď už ide s jablkom, tomu nehovorí, že ide', () => { for (const [o, re] of [['ok', /To znie ako ty\. Otvor/], ['vzal', /Spravíme aj to/]] as const) { const e = odp('nie-si-ty', o), d = den({ vyhra: VYPLN, ziadost: [ukaz('ziadost', 'mama')], 'ukaz-ziadost-mama-2': [e] }); expect(d.po(e, 'mama')[0]).toMatch(re); expect(d.od('mama').filter(t => /Idem k tebe/.test(t))).toHaveLength(1); expect(d.ma('spolu')).toBe(true); } });
  it('a kto jej to povie nad čajom, tomu už večer nikto neradí, aby to niekomu povedal', () => { for (const po of [[odp('caj', 'povedat')], []]) for (const uz of [[], [co('ziadost:tomas:prijat')]]) { const d = den({ vyhra: VYPLN, ziadost: uz, caj: po }); expect(/povedz o (tom|ňom) niekomu/.test(d.zajtra()!)).toBe(!po.length); if (po.length) expect(d.zajtra()).toMatch(/Niekto o tom už vie/); } });
  it('s jablkom v ruke sa nepýta, čo je zariadenie', () => { const a = ukaz('prihlasenie', 'mama'), d = den({ vyhra: VYPLN, ziadost: [ukaz('ziadost', 'mama')], 'ukaz-ziadost-mama-2': [a] }); expect(d.po(a, 'mama')[0]).toMatch(/Jablko počká/); expect(d.ma('spolu')).toBe(true); });
});

describe('keď je účet späť', () => {
  it.each([['predtym', /uz je prec/], ['neklikajte', /Uz ani Riso/], ['coze', /uz nesedi/]])('trieda už neradí, čo je dávno hotové: %s', (o, re) => { const a = odp('nepisem', o), d = den({ vyhra: VYPLN, 'nie-si-ty-2': OPRAV, 'si-to-ty': [a] }), t = [...d.po(a, 'kubo', '8b'), ...d.po(a, 'ela', '8b')]; expect(t.join(' ')).toMatch(re); expect(t.join(' ')).not.toMatch(/nove heslo|vystahuj|vyhod/); });
  it('Kubo sa spýta až potom, keď sa o tom v triede vie, a Miňa má dnes pokoj', () => { const d = den({ vyhra: VYPLN, prihlasenie: OPRAV }), z = d.h.stav.zaznam.map(q => q.id); expect(z.indexOf('si-to-ty')).toBeGreaterThan(z.indexOf('aj-mne')); expect(z.filter(q => q === 'si-to-ty')).toHaveLength(1); expect([d.ma('mina-vyhra'), d.ma('nie-si-ty-1')]).toEqual([false, false]); });
  it('kto sa Kubovi ozval hlasom, nemusí mu už nič dokazovať', () => { expect(() => den({ vyhra: VYPLN, 'nie-si-ty-2': OPRAV, 'si-to-ty': [co('volaj:kubo')], 'volaj-kubo-1': [odp('hovor-kubo', 'ja')], 'hovor-kubo-ja': [odp('heslo-kubo', 'hlad')] })).toThrow(/nedá/); });
});

describe('Kubo, ktorému si to povedal prvému, to povie za teba', () => {
  const d = (...x: Udalost[]) => den({ vyhra: [...VYPLN, ukaz('vyhra', 'kubo')], 'aj-mne': x });
  it('v triede sa nepýta, čo píšeš', () => { expect([d().ma('preco-mi'), d().ma('preco-mi-vie'), d().ma('aj-mne')]).toEqual([false, true, true]); const a = odp('nepisem', 'nie-ja'); expect(d(a).po(a, 'kubo', '8b')).toEqual(['vies co s tym. cakame ta tu']); });
  it('a po telefóne to zopakuje, keď treba', () => { expect(den({ vyhra: [...VYPLN, ukaz('vyhra', 'kubo')], 'aj-mne': [co('volaj:kubo')], 'volaj-kubo-1': [odp('hovor-kubo', 'ako')] }).od('kubo', 'hovor-kubo').at(-1)).toMatch(/nové heslo/); });
});

describe('Kubo chce matiku', () => {
  const POSLI = posli('zosit', 'kubo'), d = (plan: Record<string, Udalost[]>) => den(plan).od('kubo').join(' | ');
  it('a kto mu ju poslal, od toho ju už nechce', () => { expect(d({ 'rezen-2': [POSLI, ukaz('zosit', 'kubo')] })).toMatch(/mas u mna rezen.*uz mam/); expect(() => den({ 'rezen-2': [POSLI, odp('rezen', 'co')] })).toThrow(/nedá/); expect(d({ 'zosit-4': [POSLI] })).toMatch(/ani nespytal/); expect(d({ 'zosit-4': [POSLI] })).not.toMatch(/posles mi/); expect(d({ 'rezen-nic': [POSLI, posli('zosit', 'kubo')] })).toMatch(/dvakrat\. a stale.*pocitat nebudem/); });
  it('a kým si ju nepýtal, nikoho za ňou neposiela', () => expect(d({ 'zosit-4': [ukaz('zosit', 'kubo')] })).not.toMatch(/teraz to iste/));
});

describe('mama v čase', () => {
  it('večera je o pol siedmej, a potom už nie je', () => { for (const [po, uz] of [['rozhovor', true], ['retaz', false]] as const) expect(den({ [po]: [odp('rozhovor', uz ? 'vidim' : 'vidim-po')] }).od('mama').some(t => /pol siedmej/.test(t))).toBe(uz); expect(() => den({ retaz: [odp('rozhovor', 'vidim')] })).toThrow(/nedá/); });
  it('že má dvere na škáru, povie raz', () => { for (const plan of [{ 'svetlo-2': [odp('svetlo', 'spim-po')] }, { 'svetlo-1': [odp('svetlo', 'spim')] }, { 'svetlo-1': [odp('svetlo', 'kubo'), ukaz('ziadost', 'mama')] }, { 'svetlo-1': [ukaz('ziadost', 'mama')] }, { 'svetlo-2': [odp('svetlo', 'kubo-po')] }] as Record<string, Udalost[]>[]) expect(den(plan).od('mama').filter(t => /na škáru/.test(t))).toHaveLength(1); });
  it('kto jej povedal o cudzom, toho sa nepýta, či sa niečo stalo', () => { const plan = (...x: Udalost[]) => den({ rozhovor: [odp('rozhovor', 'vidim')], ziadost: [ukaz('ziadost', 'mama')], 'ukaz-ziadost-mama-2': x }); expect(plan(odp('mama-1', 'lubim-vie'), odp('mama-3', 'mama')).od('mama').join(' ')).toMatch(/Aj dnes.*Tu som/); for (const o of ['raz', 'lubim']) { expect(() => plan(odp('mama-1', o))).toThrow(/nedá/); expect(den({ rozhovor: [odp('rozhovor', 'vidim')], retaz: [odp('mama-1', o)] }).od('mama').join(' ')).toMatch(/Počkám|Stalo sa niečo/); } });
  it('výhru, ktorú od teba dostala, nečíta odznova', () => { const d = den({ vyhra: [posli('vyhra', 'mama'), ukaz('vyhra', 'mama')] }), e = den({ vyhra: [ukaz('vyhra', 'mama')], 'mama-zadarmo': [posli('vyhra', 'mama')] }); for (const q of [d, e]) expect(q.od('mama').filter(t => /Aký telefón/.test(t))).toHaveLength(1); expect(d.ma('mama-zadarmo')).toBe(true); expect(e.od('mama').join(' ')).toMatch(/Nechcem ju ani ja/); });
});

describe('mama o 16:10 chce vedieť, že žiješ', () => {
  const volaj = (po: string, ...x: Udalost[]): ReturnType<typeof den> => den({ [po]: [co('volaj:mama')], 'volaj-mama-1': x }), co_pisala = (d: ReturnType<typeof den>): string[] => ['bodka', 'bez-bodky', 'bez-bodky-2', 'zelena', 'siesty', 'rozhovor'].filter(d.ma);
  it('kto jej medzitým niečo ukázal alebo poslal, bodku už posielať nemusí', () => { for (const e of [ukaz('nastenka', 'mama'), posli('zosit', 'mama'), odp('mejl-mama', 'dobre')]) { const potom = e.u === 'ukaz', d = den({ [potom ? 'nastenka' : 'rozky-2']: [e] }); expect(co_pisala(d)).toEqual([potom ? 'bodka' : 'bez-bodky-2', 'rozhovor']); expect(d.ma('zelena')).toBe(false); } });
  it('a keď sú rožky doma, sľúbiť ich už nejde', () => { expect(() => den({ 'rozky-2': [ukaz('exkurzia', 'mama')], rozhovor: [co('volaj:mama')], 'volaj-mama-1': [odp('hovor-mama', 'rozky')] })).toThrow(/nedá/); });
  it('kto jej zavolal, bodku už posielať nemusí', () => expect(co_pisala(volaj('rozky-2', odp('hovor-mama', 'nic')))).toEqual(['bez-bodky', 'rozhovor']));
  it('kto zavolal až potom, nedostane to isté druhý raz', () => expect(co_pisala(volaj('bodka', odp('hovor-mama', 'nic')))).toEqual(['bodka', 'rozhovor']));
  it('kto zložil bez slova, toho nepočula', () => expect(co_pisala(volaj('rozky-2', co('zavesit')))).toEqual(['bodka', 'zelena', 'rozhovor']));
  it('o rožkoch sa dá dohodnúť aj po telefóne, ale iba raz', () => { expect(co_pisala(volaj('rozky-2', odp('hovor-mama', 'rozky')))).toEqual(['siesty']); expect(() => den({ 'rozky-2': [odp('rozky', 'zijem'), co('volaj:mama')], 'volaj-mama-1': [odp('hovor-mama', 'rozky')] })).toThrow(/nedá/); });
});

describe('triedna nezdvihne a pýta sa, o čo ide', () => {
  const volaj = (po: string, v: number, ...x: Udalost[]): ReturnType<typeof den> => den({ [po]: [co('volaj:triedna')], [`hovor-triedna-pise-${v}`]: x });
  it('po tretej sa dá napísať, že na zozname niekto chýba', () => { const d = volaj('chybas', 1, odp('triedna-1', 'zoznam')); expect(d.od('triedna').join(' ')).toMatch(/Už ťa tam mám/); expect(d.h.stav.fakty['exkurzia-idem']).toBe(true); expect(() => volaj('taktika-1', 1, odp('triedna-1', 'zoznam'))).toThrow(/nedá/); });
  it('o výhre sa jej dá povedať, a keď ju potom uvidí, spozná ju', () => {
    const a = ukaz('vyhra', 'triedna'), d = volaj('pointa-2', 1, odp('triedna-1', 'vyhra'), a); expect(d.po(a, 'triedna').at(-1)).toBe('Áno, to je ona. Pán školník vyhral dvakrát.'); expect(d.ma('ukaz-vyhra-triedna-1')).toBe(false); expect(d.h.stav.fakty.dospely).toBe(true);
    expect(() => den({ vyhra: [ukaz('vyhra', 'triedna'), co('volaj:triedna')], 'hovor-triedna-pise-1': [odp('triedna-1', 'vyhra')] })).toThrow(/nedá/);
  });
});

describe('exkurzia', () => {
  it('koho už triedna zapísala, toho Kubo neposiela napísať jej', () => {
    expect(den({ chybas: [odp('dodatocne', 'uniklo'), odp('chybas', 'jakub')] }).od('kubo')).toContain('toho poznam. nosi dve desiaty'); expect(() => den({ chybas: [odp('dodatocne', 'overit'), odp('chybas', 'opravit')] })).toThrow(/nedá/); expect(() => den({ chybas: [odp('chybas', 'alergia')] })).toThrow(/nedá/);
  });
  it('kto ju už potvrdil, toho nikto neposiela potvrdiť ju', () => {
    const d = den({ exkurzia: [...IDEM, ukaz('exkurzia', 'triedna')], 'taktika-1': [ukaz('exkurzia', 'mama'), ukaz('exkurzia', 'trenerka')], 'taktika-2': [posli('exkurzia', 'mama')] }); for (const k of ['triedna', 'mama', 'trenerka']) expect(d.od(k).join(' ')).not.toMatch(/potvr|napíš jej/i);
  });
  it('po tretej ju už nikto neposiela potvrdiť, ale napísať', () => {
    const a = ukaz('exkurzia', 'mama'), b = ukaz('exkurzia', 'trenerka'), c = posli('exkurzia', 'mama'); for (const [d, e, k] of [[den({ 'zoznam-b': [a, b] }), a, 'mama'], [den({ 'zoznam-b': [a, b] }), b, 'trenerka'], [den({ 'dochadzka-2': [c] }), c, 'mama']] as const) { const t = d.po(e, k).join(' '); expect(t).toMatch(/napíš jej/i); expect(t).not.toMatch(/potvr/i); }
    const po = posli('exkurzia', 'mama'), t = den({ 'zoznam-b': [ukaz('exkurzia', 'mama')], 'dochadzka-2': [po] }).po(po, 'mama')[0]; expect(t).toBe('Veď viem. A bunda? Mama');
  });
  it('na to isté sa nedá spýtať dvakrát', () => {
    const d = den({ 'rezen-nic': [odp('rezen-neskoro', 'ruky')], exkurzia: [odp('kubo-exkurzia', 'fakt')], 'taktika-1': [ukaz('exkurzia', 'kubo')] }), t = d.od('kubo'); expect(t.filter(x => /na hodine/.test(x)).length).toBe(1); expect(() => den({ exkurzia: [odp('plati', 'plati'), co('volaj:triedna')], 'hovor-triedna-pise-1': [odp('triedna-1', 'exkurzia')] })).toThrow(/nedá/);
  });
});

/* A question that has answered itself can still be answered, but not as if nothing had been said in between. */
describe('neskorá odpoveď', () => {
  it.each([['rezen-nic', 'kubo', 'rezen', 'co', 'rezen-neskoro', 'ruky'], ['mina-kubo', '8b', 'mina-robit', 'postup', 'mina-neskoro', 'vieme'], ['v-nedelu', 'babka', 'retaz', 'dakujem', 'retaz-neskoro', 'zavolam']])('po správe %s', (po, vlakno, stary, stara, novy, nova) => {
    expect(() => den({ [po]: [odp(stary, stara)] })).toThrow(/nedá/); const e = odp(novy, nova), d = den({ [po]: [e] }), z = D.spravy.find(m => m.id === po)!; expect(d.po(e, z.od === 'kubo' && vlakno === '8b' ? 'mina' : z.od, vlakno).length).toBeGreaterThan(0);
  });
});

describe('čo z toho ostane na zajtra', () => {
  const POVEDZ = /povedz o (tom|ňom) niekomu/, NIELEN = /Niekto o tom už vie/;
  it('„povedz to niekomu“ počuje iba ten, kto to ešte nikomu nepovedal', () => {
    expect(den({ vyhra: VYPLN }).zajtra()).toMatch(POVEDZ); expect(den({ vyhra: [...VYPLN, ukaz('vyhra', 'kubo')] }).zajtra()).toMatch(NIELEN); expect(den({ vyhra: [...VYPLN, ukaz('vyhra', 'kubo')] }).zajtra()).not.toMatch(POVEDZ);
    expect(den({ ziadost: [co('ziadost:tomas:prijat')] }).zajtra()).toMatch(POVEDZ); expect(den({ ziadost: [co('ziadost:tomas:prijat'), ukaz('ziadost', 'ela')] }).zajtra()).toMatch(NIELEN);
    /* the password is known at home, the stranger is not: one of the two is still a secret */
    expect(den({ vyhra: [...VYPLN, ukaz('vyhra', 'kubo')], ziadost: [co('ziadost:tomas:prijat')] }).zajtra()).toMatch(POVEDZ);
  });
  it('že o tom nevieš len ty, sa povie iba vtedy, keď to niekto naozaj vie', () => {
    const SA_DA = /sa dá aj teraz/, skor = ukaz('vyhra', 'kubo'); expect(den({ vyhra: [skor, ...VYPLN] }).zajtra()).toMatch(POVEDZ); expect(den({ vyhra: [skor, ...VYPLN], prihlasenie: OPRAV }).zajtra()).toMatch(SA_DA); expect(den({ vyhra: [ukaz('vyhra', 'mama')] }).zajtra()).toBeNull();
    /* the password is known, and what the stranger was told is not */
    expect(den({ vyhra: [...VYPLN, skor], prihlasenie: OPRAV, ziadost: [co('ziadost:tomas:prijat'), odp('tomas-1', 'kto'), co('blokuj:tomas')] }).zajtra()).toMatch(SA_DA); expect(den({ vyhra: [...VYPLN, skor], prihlasenie: OPRAV }).zajtra()).toMatch(NIELEN);
  });
  it('Tomáša povedaného po telefóne si pamätá aj po druhom hovore', () => {
    const d = den({ ziadost: [co('ziadost:tomas:prijat'), co('volaj:kubo')], 'volaj-kubo-1': [odp('hovor-kubo', 'tomas')], 'dolezite-1': [co('volaj:kubo')], 'volaj-kubo-2': [odp('hovor-kubo', 'nic')] }); expect(d.zajtra()).toMatch(NIELEN); expect(d.vidno()).toContain('tomas-vedia'); expect(d.vidno()).not.toContain('tomas');
  });
  it('nové heslo zadané na tej istej stránke je zase vonku', () => { const d = den({ 'mina-robit': [co('nastavenie:heslo')], retaz: [co('odkaz:mina-vyhra'), co('stranka:vyhra:vyplnit')] }); expect(d.vidno()).toContain('heslo'); expect(d.zajtra()).toMatch(/sa to dá zastaviť/); });
  it('zablokovaný Tomáš už nenapíše, ani keď práve písal', () => { const d = (...x: Udalost[]) => den({ ziadost: [co('ziadost:tomas:prijat'), odp('tomas-1', 'kto'), ...x] }).ma('tomas-ig'); expect([d(), d(co('blokuj:tomas'))]).toEqual([true, false]); });
});

/* Somebody who had been told behaved as if they had not. All of these were found by playing, not by reading. */
describe('kto to už vie, ten s tým aj počíta', () => {
  const MININ = [co('odkaz:mina-vyhra'), co('stranka:vyhra:vyplnit')], NOVE = co('nastavenie:heslo'), KUBOVI = [...VYPLN, ukaz('vyhra', 'kubo')];
  it('Miňa dostane radu aj vtedy, keď sa dieťa chytí na jej odkaz', () => { expect(den({ 'mina-robit': MININ }).ma('mina-kubo')).toBe(true); expect(den({ 'mina-robit': [odp('mina-robit', 'postup'), ...MININ] }).ma('mina-kubo')).toBe(false); expect(den({ 'mina-kubo': MININ }).od('kubo', '8b').filter(t => /^mina daj/.test(t))).toHaveLength(1); });
  it('babka si pamätá, čo jej niekto povedal do telefónu', () => {
    const a = ukaz('prihlasenie', 'babka'), d = den({ vyhra: VYPLN, prihlasenie: [co('volaj:babka')], 'volaj-babka-1': [odp('hovor-babka', 'ucet')], 'v-nedelu': [a] }), nic = den({ vyhra: VYPLN });
    expect([d.ma('pohladila'), d.ma('pohladila-vie')]).toEqual([false, true]); expect([nic.ma('pohladila'), nic.ma('pohladila-vie')]).toEqual([true, false]); expect(d.po(a, 'babka')[0]).toMatch(/zámok/);
    expect(() => den({ vyhra: VYPLN, prihlasenie: [a, co('volaj:babka')], 'volaj-babka-1': [odp('hovor-babka', 'ucet')] })).toThrow(/nedá/);
  });
  it.each([['ela-1', 'cvicis', 'ela-2', 'teraz', 'ela-2b', 'struna'], ['ela-1', 'nervozna', 'ela-2b', 'struna', 'ela-2', 'teraz'], ['babka-1', 'robis', 'babka-2', 'serial', 'babka-2b', 'este'], ['babka-1', 'ako', 'babka-2b', 'este', 'babka-2', 'serial']])('druhá otázka nadväzuje na prvú: %s %s', (prvy, a, druhy, b, iny, c) => {
    const kto = prvy.split('-')[0], e = odp(druhy, b); expect(den({ 'rezen-2': [odp(prvy, a), e] }).po(e, kto).length).toBeGreaterThan(0); expect(() => den({ 'rezen-2': [odp(prvy, a), odp(iny, c)] })).toThrow(/nedá/);
  });
  it('Mine, ktorá už rady dostala, sa nik nepýta, či to píše ona', () => { const a = odp('mina-2', 'nie-ty'); expect(den({ 'mina-robit': [a] }).po(a, 'mina')).toHaveLength(1); expect(() => den({ 'mina-robit': [odp('mina-robit', 'postup'), a] })).toThrow(/nedá/); expect(() => den({ 'nabijacka-1': [a] })).toThrow(/nedá/); });
  it('triednej sa nepýta, čo sama potvrdila', () => { for (const e of [odp('plati', 'plati'), odp('dodatocne', 'overit')]) { const po = e.u === 'odpoved' && e.uzol === 'plati' ? 'taktika-1' : 'chybas'; expect(() => den({ [po]: [e] })).not.toThrow(); expect(() => den({ exkurzia: [ukaz('exkurzia', 'triedna')], [po]: [e] })).toThrow(/nedá/); } });
  it('keď je heslo nové, Kubo hovorí už len o druhom kroku', () => {
    const a = ukaz('prihlasenie', 'kubo'); expect(den({ vyhra: KUBOVI, prihlasenie: [NOVE, a] }).po(a, 'kubo')[0]).toMatch(/^uz len jedno/); expect(den({ vyhra: KUBOVI, prihlasenie: [a] }).po(a, 'kubo')[0]).not.toMatch(/^uz len jedno/);
    for (const o of ['nie-ja', 'neklikajte', 'coze']) { const e = odp('nepisem', o), t = den({ vyhra: VYPLN, prihlasenie: [NOVE], 'aj-mne': [e] }).po(e, 'kubo', '8b').join(' '); expect(t).toMatch(/odhlasit vsade/); expect(t).not.toMatch(/nove heslo/); }
  });
  it.each([['neklikajte', /vies co s tym/], ['coze', /precitaj si kuba/]])('a čo už raz poradil, v triede neopakuje: %s', (o, re) => { const e = odp('nepisem', o), t = den({ vyhra: KUBOVI, 'strazi-vie-2': [e] }).po(e, 'kubo', '8b').join(' '); expect(t).toMatch(re); expect(t).not.toMatch(/nove heslo|vyhod|vystahuj/); });
  it('mame, ktorá je na ceste k účtu, netreba hovoriť, že je to stlačené', () => { const e = odp('mama-zadarmo', 'stlacene-ide'), d = (...x: Udalost[]) => den({ vyhra: VYPLN, 'nie-si-ty-2': [...x, ukaz('vyhra', 'mama')], 'mama-zadarmo': [e] }); expect(d().ma('spolu')).toBe(true); expect(() => d(odp('nie-si-ty', 'ok'))).toThrow(/nedá/); });
  it('kto poprial dobrú noc, nemá už jablko v ruke', () => { const a = ukaz('prihlasenie', 'mama'), d = den({ vyhra: VYPLN, ziadost: [ukaz('ziadost', 'mama')], jablko: [a] }), t = d.po(a, 'mama').join(' '); expect(t).toMatch(/Idem k tebe/); expect(t).not.toMatch(/Jablko počká/); expect(d.od('mama').filter(q => /jablko je na zjedenie/.test(q))).toHaveLength(1); });
  it('mama príde aj vtedy, keď sa to dozvie na poslednú chvíľu', () => { const z = den({ vyhra: VYPLN, 'dolezite-2': [ukaz('prihlasenie', 'mama')] }).h.stav.zaznam.filter(q => ['spolu', 'strop'].includes(q.id)); expect(z).toHaveLength(2); for (const q of z) expect(q.o).toBeLessThan(21 * 60 + 40); });
  it('kto už Kubovi matiku poslal, toho sa na ňu nepýta', () => { expect(() => den({ 'rezen-1': [posli('zosit', 'kubo')], 'rezen-2': [odp('rezen', 'co')] })).toThrow(/rezen-2 sa nedá/); expect(den({ zosit: [posli('zosit', 'kubo')] }).ma('rezen-2')).toBe(false); });
  it('hodinu tréningu povie trénerka v jednej správe, inde ju nemá odkiaľ vedieť', () => { expect(D.spravy.filter(m => m.od === 'trenerka' && m.id !== 'trening' && /17:00/.test(m.text)).map(m => m.id)).toEqual([]); });
});

/* She had come with the tea, stayed for the apple and helped with the password; the good night waits for all of it. */
it('dobrú noc povie mama až potom, keď je s heslom hotová', () => { const z = den({ vyhra: VYPLN, caj: [ukaz('ziadost', 'mama'), ukaz('prihlasenie', 'mama')] }).h.stav.zaznam.map(q => q.id); expect(z.indexOf('strop')).toBeGreaterThan(z.indexOf('spolu')); expect(z.indexOf('jablko-po')).toBeGreaterThan(z.indexOf('strop')); expect(z).not.toContain('jablko'); });

/* The phone goes quiet at 21:40. The people do not. */
describe('po 21:40', () => {
  const PRIDE = /Idem k tebe/;
  it('mama príde za tým, kto jej ukáže Tomáša', () => { const a = ukaz('ziadost', 'mama'); expect(den({ koniec: [a] }).po(a, 'mama').join(' ')).toMatch(PRIDE); });
  it('aj za tým, kto jej zavolá, a linka neostane visieť', () => { const d = den({ koniec: [co('volaj:mama')], 'volaj-mama-1': [odp('hovor-mama', 'tomas')] }); expect(d.od('mama', 'hovor-mama').join(' ')).toMatch(PRIDE); expect(d.h.stav.fakty.hovor).toBeNull(); });
  it('a účet spravia spolu ešte v ten večer', () => { const d = den({ vyhra: VYPLN, koniec: [ukaz('prihlasenie', 'mama')] }); expect([d.ma('spolu'), d.ma('strop')]).toEqual([true, true]); expect(d.h.stav.fakty['ucet-spat']).toBe(true); expect(d.zajtra()).toMatch(/Niekto o tom už vie/); });
  /* What somebody did depends on what came before it. In another version of the day that may never come, and then nobody waits for it: this very day once froze the whole page */
  it.each<[string, Udalost[]]>([['zablokuje', [co('ziadost:tomas:zablokovat')]], ['vymaže', [co('ziadost:tomas:vymazat')]], ['ukáže Ele', [ukaz('ziadost', 'ela')]], ['nespraví nič', []]])('druhá verzia dňa, ktorý sa skončil hovorom, má koniec: %s', (_, inak) => {
    const h = vedeny({ 'dolezite-2': [ukaz('ziadost', 'kubo')], 'ukaz-ziadost-kubo-4': [co('volaj:mama')], 'volaj-mama-1': [odp('hovor-mama', 'tomas')] }), v = vetva(D, 'Miki', h.vstupy, D.vecer.uzliky.find(q => q.id === 'ziadost')!, inak);
    expect(v.stav.koniec).toBe(true); expect(v.stav.fakty.hovor ?? null).toBeNull(); expect(prehraj(D, 'Miki', v.vstupy)).toEqual(v.stav);
  });
  it.each(LUDIA)('odpovie každý, komu sa dá niečo ukázať: %s', kto => { const a = ukaz('ziadost', kto); expect(den({ koniec: [a] }).po(a, kto).length).toBeGreaterThan(0); });
});

/* the same people, but not at every hour in the same place */
describe('kde je kto v tú hodinu', () => {
  const VOLAM = co('volaj:trenerka'), VRAVIM = [odp('hovor-trenerka', 'vyhra')], PRIDE = (kedy: string, pred: Udalost[] = [], potom: Udalost[] = []): string[] => den({ [kedy]: [...pred, VOLAM], 'volaj-trenerka-1': VRAVIM, 'volaj-trenerka-vecer': VRAVIM, 'trenerka-vyhra-den': potom }).po(VOLAM, 'trenerka', 'hovor-trenerka');
  it('trénerka je cez deň na ihrisku a po ôsmej doma', () => { expect(PRIDE('vyhra').join(' ')).toMatch(/loptu nie.*bránka/); expect(PRIDE('ziadost').join(' ')).toMatch(/dresov.*sušiak/); });
  it('a kto jej volá presne o ôsmej, s tým sa rozlúči raz', () => { const CHVILA = (n: number): Udalost[] => Array.from({ length: n }, () => co('profil:kubo')); for (let n = 68; n < 84; n++) expect(PRIDE('v-nedelu', CHVILA(n), CHVILA(5)), `${n} ťuknutí po 19:52`).toHaveLength(2); });
  it('Miňa, ktorej sa niekto ozve až po večeri, to už má za sebou', () => { const e = odp('mina-neskoro', 'vieme'), povie = (plan: Plan) => den(plan).po(e, 'mina', '8b'); expect(povie({ 'mina-kubo': [e] })).toEqual(['dakujem 😭 uz to robim']); expect(povie({ koniec: [e] })).toEqual(['dakujem 😭 uz to som zase ja']); });
});

describe('koľkí o tom vedia', () => {
  const vety = (plan: Record<string, Udalost[]>) => osDna(D, den(plan).h.stav).filter(r => r.druh === 'spolu').map(r => /dvaja|traja|štyria|všetci/.exec(r.robi!)![0]);
  it('dve správy od toho istého cudzieho sú jedna vec, a povedané po telefóne sa ráta', () => {
    expect(vety({ ziadost: [ukaz('ziadost', 'mama'), co('ziadost:tomas:prijat'), odp('tomas-1', 'kto')], 'tomas-ig': [ukaz('tomas-ig', 'kubo')] })).toEqual(['dvaja', 'traja']); expect(vety({ ziadost: [co('volaj:kubo')], 'volaj-kubo-1': [odp('hovor-kubo', 'tomas')], 'hovor-kubo-tomas-2': [ukaz('ziadost', 'mama')] })).toEqual(['traja']);
    expect(vety({ vyhra: VYPLN, prihlasenie: [ukaz('prihlasenie', 'ela')], 'nie-si-ty-2': [co('nastavenie:odhlasit')], znova: [ukaz('znova', 'mama'), ukaz('znova', 'ela')] })).toEqual(['dvaja', 'traja', 'traja']);
  });
  it.each<[string, Plan, string[]]>([
    ['mame nad čajom', { vyhra: VYPLN, caj: [odp('caj', 'povedat')], 'caj-povedat': [ukaz('ziadost', 'kubo')] }, ['traja']],
    ['Kubovi, keď sa opýtal za kohosi', { vyhra: VYPLN, 'dochadzka-3': [odp('dochadzka', 'vyplnil')], prihlasenie: [ukaz('prihlasenie', 'ela')] }, ['traja']],
    ['mame slovom ok', { vyhra: VYPLN, 'nie-si-ty-2': [odp('nie-si-ty', 'ok'), ukaz('prihlasenie', 'kubo')] }, ['traja']],
    ['celej triede', { vyhra: VYPLN, 'aj-mne': [odp('nepisem', 'nie-ja'), ukaz('prihlasenie', 'mama')] }, ['všetci']],
    ['Ele tým, že videla výhru, keď už bolo neskoro', { vyhra: [...VYPLN, ukaz('vyhra', 'ela')], prihlasenie: [ukaz('prihlasenie', 'kubo')] }, ['dvaja', 'traja']],
    ['a kto videl výhru skôr, o hesle ešte nevie', { vyhra: [ukaz('vyhra', 'ela'), ...VYPLN], prihlasenie: [ukaz('prihlasenie', 'kubo')] }, ['dvaja', 'dvaja']],
  ])('povedané %s', (_, plan, ako) => { expect(vety(plan)).toEqual(ako); });
});

it.each(Object.entries(ZRIEDKA))('čo sa stáva zriedka, sa stať môže: %s', (id, plan) => { expect(bolo(vedeny(plan), id)).toBe(true); });

/* Days by chance, and what may not be said in them any more. The left side is what everybody in the story could already know. */
it('v náhodnom dni nikto nepovie, čo už neplatí', () => {
  const x = index(D), zle: string[] = [], UZ: [string, (f: Record<string, unknown>, cas: number) => boolean, RegExp, RegExp?][] = [
    ['účet je späť, a niekto radí', f => !!f['ucet-spat'], /nov[eé] heslo (?!som)|odhl[aá]s |vyhod|vystahuj|zmeň/i, /^(mina-|ukaz-mina|ukaz-vyhra)/], ['po večeri niekto pozýva na večeru', (_, cas) => cas >= 18 * 60 + 31, /pol siedmej|na večeru/i], ['Kubo má matiku, a chce ju', f => !!f['kubo-ma-zosit'], /teraz to iste|posles mi tu|fotku v 8|kazdy nieco mame/],
    ['Kubo vie o hesle, a háda', f => !!f['vie-kubo'], /^preco mi pises|niekto byva/], ['Kubo spoznal hlas, a skúša', f => !!f['hovor-kubo/ja'], /skus este|povedz nieco co/], ['mama vie, a pýta sa', f => !!(f['vie-mama'] || f['mama-ide']), /Stalo sa niečo\? Mama|Počkám|Aký telefón|Napíš mi niečo|nepýtam/]];
  for (let i = 1; i <= 300; i++) { let s = zaciatok(D, 'Miki'); for (const e of nahodnyDen(D, i).vstupy) { const r = krok(D, s, e); for (const d of r.deje) if (d.d === 'prislo' && d.zapis.druh === 'sprava') { const m = x.sprava.get(d.zapis.id)!; for (const [co_, kedy, re, okrem] of UZ) if (re.test(m.text) && !okrem?.test(m.id) && kedy(s.fakty, s.cas)) zle.push(`deň ${i}: ${co_} (${m.id}: ${m.text})`); } s = r.stav; } }
  expect(zle).toEqual([]);
}, 30000);

/* Days by chance. Only what is said about anything at all may come twice: „ok. vidim“, „Vidím.“, the network about a second login. */
it('v náhodnom dni nepovie nikto tú istú vetu dvakrát', () => {
  const x = index(D), HOCICO = /^(ukaz-x-|preposli-x-|ukaz-od-|znova$|hovor-(nina|triedna)-pise-3|triedna-3-omyl)/, zle: string[] = [];
  for (let i = 1; i <= 300; i++) { const bolo = new Map<string, string>(); for (const z of nahodnyDen(D, i).stav.zaznam) if (z.druh === 'sprava' && z.o >= 0 && !z.vlakno.startsWith('hovor-')) { const m = x.sprava.get(z.id)!, k = `${m.od}: ${m.text}`; if (m.text && bolo.has(k) && !HOCICO.test(m.id)) zle.push(`deň ${i}, ${k} (${bolo.get(k)}, potom ${m.id})`); bolo.set(k, m.id); } }
  expect(zle).toEqual([]);
}, 30000);
