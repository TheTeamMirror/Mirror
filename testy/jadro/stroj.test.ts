/* The engine from outside: what lands and when, who speaks first, what an act of the child changes, and what changes nothing.
   Every state here is frozen by the hand that plays (see malyDen.ts), so each of these tests also proves that a step mutates nothing. */
import { describe, expect, test } from 'vitest';
import type { Den, Stav, Udalost } from '../../jadro/typy.ts';
import { naHodiny } from '../../jadro/cas.ts';
import { dalsie, dovolene, index, krok, odpovedeUzla, pravidlo, prislo, uzolVlakna, zaciatok } from '../../jadro/stroj.ts';
import { DALEJ, MALY, NULA, odpoved, otvor, POLOZ, preposli, prisli, Ruka, ukaz, urob, ZDVIHNI, zmraz } from './malyDen.ts';

const inak = (zmen: (d: Den) => void): Den => { const d = structuredClone(MALY); zmen(d); return d; };
const caka = (s: Stav): string[] => s.front.map(p => p.id);
const ponuka = (s: Stav, vlakno: string): string[] => odpovedeUzla(uzolVlakna(MALY, s, vlakno), s).map(o => o.id);
/* what lands from here to the end of the day */
const zvysok = (r: Ruka): string[] => { const n = prisli(r.s).length; return prisli(r.doKonca().s).slice(n); };

describe('začiatok dňa', () => {
  test('včerajšok je v telefóne, prečítaný; dnes ešte nič neprišlo a nič sa nestalo', () => {
    const s = zaciatok(MALY, 'Miki');
    expect(s.zaznam.map(z => [z.id, z.od, z.o, z.videne])).toEqual([['vcera-1', 'ela', -5 * 60, true], ['vcera-2', 'ja', -5 * 60 + 5, true]]);          // 19:00 yesterday is five hours before midnight
    expect(s).toMatchObject({ ja: 'Miki', cas: 480, fakty: {}, vztahy: {}, stopy: [], napatie: 0, otvorene: null, polozeny: false, koniec: false }); expect(dalsie(MALY, s)?.id).toBe('kolac-1');
  });
  test('sama od seba je na ceste len správa, ktorá má hodinu a na nikoho nečaká', () => {
    expect(caka(zaciatok(MALY, 'Miki'))).toEqual(['kolac-1', 'mlieko', 'vona', 'zlava', 'foto', 'hlas', 'dazdnik', 'ziadost', 'koniec', 'po-konci']);
  });
  test('deň sa číta raz; jeho kópia je iný deň', () => { expect(index(MALY)).toBe(index(MALY)); expect(index(inak(() => {}))).not.toBe(index(MALY)); });
});

describe('čo príde a kedy', () => {
  test('deň, v ktorom dieťa nič nespraví, príde celý, v čase a po poriadku', () => {
    expect(new Ruka().doKonca().s.zaznam.filter(z => z.o >= 0).map(z => `${naHodiny(z.o)} ${z.id}`)).toEqual([
      '08:00 kolac-1', '08:00 kolac-2', '08:05 roh', '08:10 mlieko', '08:10 vona', '08:10 oboje', '08:20 zlava', '08:24 vychladol', '08:30 foto', '08:30 uz-je-pol', '08:40 hlas', '08:45 dazdnik', '08:50 ziadost']);
  });
  test('v tej istej minúte ide skôr to, čo je v príbehu napísané skôr', () => {
    expect(prisli(new Ruka().az('mlieko').s)).not.toContain('vona');
    expect(prisli(new Ruka(inak(d => { d.spravy.reverse(); })).az('vona').s)).not.toContain('mlieko');
  });
  test('kto čaká na dve správy, príde až po druhej', () => {
    const r = new Ruka().az('kolac-2'); expect(caka(r.s)).not.toContain('oboje');
    r.az('mlieko'); expect(caka(r.s)).toContain('oboje'); expect(r.az('oboje').s.cas).toBe(490);
  });
  test('kto čaká na správu a má aj hodinu, príde o tej hodine; ak už prešla, hneď', () => {
    expect(new Ruka().az('uz-je-pol').s.cas).toBe(510);
    const r = new Ruka(inak(d => { d.spravy.find(s => s.id === 'uz-je-pol')!.o = '08:15'; })).az('uz-je-pol'); expect(r.s.cas).toBe(500); expect(prisli(r.s).slice(-2)).toEqual(['zlava', 'uz-je-pol']);
  });
  test('podmienka správy sa posudzuje, až keď pristáva', () => {
    const r = new Ruka().az('zlava').rob(urob('volaj:mama')).az('halo').rob(urob('zavesit'));
    expect(caka(r.s)).toContain('dazdnik'); expect(zvysok(r)).not.toContain('dazdnik');                      // she has said it on the phone
  });
  test('správa, ktorá už neplatí, zmizne ticho: nič sa neudeje a hodiny sa nepohnú', () => {
    const r = new Ruka().az('zlava').rob(urob('volaj:mama')).az('halo').rob(urob('zavesit')), s = zmraz({ ...r.s, front: r.s.front.filter(p => p.id === 'dazdnik') });
    expect(s.front).toHaveLength(1); expect(krok(MALY, s, DALEJ)).toEqual({ stav: { ...s, front: [] }, deje: [] });
  });
  test('písanie sa len ukáže a spraví svoje, v zázname po ňom nič nie je', () => {
    const r = new Ruka().az('mlieko').rob(urob('volaj:ela')), n = r.s.zaznam.length; r.rob(DALEJ);
    expect(r.deje).toEqual([{ d: 'fakt', fakt: 'hovor', hodnota: null }, { d: 'pise', kto: 'ela', vlakno: 'hovor-ela' }]);
    expect(r.s.zaznam).toHaveLength(n); expect(prislo(r.s, 'nedviha')).toBe(false);
  });
  test('kto už nenapíše, na toho sa nečaká: ani na zbytočnú vetu, ani na ticho po zodpovedanej otázke', () => {
    const volal = new Ruka().az('zlava').rob(urob('volaj:mama')).az('halo').rob(urob('zavesit')).az('hlas'); expect(caka(volal.s)[0]).toBe('dazdnik'); expect(dalsie(MALY, volal.s)?.id).toBe('ziadost');
    const mlcal = new Ruka().az('hlas'); expect(dalsie(MALY, mlcal.s)?.id).toBe('dazdnik');
    const pred = new Ruka().az('kolac-2'); expect(dalsie(MALY, pred.s)).toMatchObject({ druh: 'ticho', id: 'chut' }); const po = pred.rob(odpoved('chut', 'cely')); expect(po.s.front.some(p => p.druh === 'ticho')).toBe(true); expect(dalsie(MALY, po.s)?.druh).toBe('sprava');
  });
  test('to, čo má prísť, naozaj príde ako ďalšie, celý deň', () => {
    const r = new Ruka(); for (let p = dalsie(MALY, r.s); p && !r.s.koniec; p = dalsie(MALY, r.s)) { r.rob(DALEJ); const d = r.deje.at(p.druh === 'sprava' ? 0 : -1)!; if (p.druh === 'sprava' && d.d === 'prislo') expect(d.zapis.id).toBe(p.id); if (p.druh === 'nula') expect(r.deje).toContainEqual({ d: 'nula', sprava: p.id }); }
    expect(r.s.koniec).toBe(true);
  });
  test('koniec zastaví deň, aj keby ešte niekto chcel písať', () => {
    const r = new Ruka().doKonca(); expect(r.deje).toEqual([{ d: 'koniec' }]); expect(r.s.cas).toBe(600);
    expect(caka(r.s)).toEqual([]); expect(krok(MALY, r.s, DALEJ).stav).toBe(r.s); expect(prisli(r.s)).not.toContain('po-konci');
  });
  test('ale na koho sa dieťa po konci obráti, ten odpovie, dopovie a zdvihne', () => {
    const r = new Ruka().doKonca().rob(ukaz('zlava', 'mama')).az('polievka-3'); expect(prisli(r.s).slice(-3)).toEqual(['polievka', 'polievka-2', 'polievka-3']); expect(r.s.cas).toBeGreaterThanOrEqual(600);
    r.rob(urob('volaj:mama')).az('halo').rob(odpoved('hovor-mama', 'nic')).az('ahoj'); expect(r.s.fakty.hovor).toBeNull(); expect(r.s.front).toEqual([]); expect(r.s.koniec).toBe(true);
  });
  test('hodiny sa nikdy nevrátia, ani keď dieťa medzitým stihlo viac než odpočet', () => {
    const r = new Ruka().az('zlava').rob(...Array<Udalost>(20).fill(ukaz('zlava', 'kubo'))), cas = r.s.cas;
    expect(cas).toBeGreaterThan(504); expect(dalsie(MALY, r.s)).toMatchObject({ druh: 'nula', o: 504 }); expect(r.az(NULA).s.cas).toBe(cas);
  });
});

describe('odpočet', () => {
  test('na nule sa stane len to, čo je pri nej napísané, a nič z toho, čím sa hrozilo', () => {
    const r = new Ruka().az('zlava'), pred = r.s; expect(pred.napatie).toBe(.8); expect(dalsie(MALY, pred)?.druh).toBe('nula'); r.rob(DALEJ);
    expect(r.s).toEqual({ ...pred, cas: 504, napatie: 0, fakty: { ...pred.fakty, 'nula:zlava': true }, por: pred.por + 1, front: [{ id: 'vychladol', o: 504, por: pred.por, druh: 'sprava' }, ...pred.front.slice(1)] });
    expect(r.deje).toEqual([{ d: 'fakt', fakt: 'nula:zlava', hodnota: true }, { d: 'nula', sprava: 'zlava' }, { d: 'napatie', k: 0 }]);
  });
  test('kto dá viac času, toho nula príde o toľko neskôr', () => {
    const nula = (sekund: number): number => new Ruka(inak(d => { d.spravy.find(m => m.id === 'zlava')!.odpocet = sekund; })).az(NULA).s.cas; expect(nula(10 * 60) - nula(60)).toBe(9); expect(nula(60 * 60) - nula(60)).toBe(59);
  });
  test('kým dobehne, stihne prísť všetko, čo sa medzitým povie', () => { expect(prisli(new Ruka().az('zlava').rob(ukaz('zlava', 'mama')).az(NULA).s).slice(-3)).toEqual(['zlava', 'polievka', 'polievka-2']); });
});

describe('čo sa dá povedať', () => {
  test('po správe sa otvorí otázka a ponúka len to, čo teraz dáva zmysel', () => {
    const r = new Ruka().az('kolac-2'); expect(r.deje).toContainEqual({ d: 'uzol', vlakno: 'partia', uzol: 'chut' });
    expect(ponuka(r.s, 'partia')).toEqual(['kusok', 'cely', 'dokaz']); expect(ponuka(r.az('mlieko').s, 'partia')).toEqual(['kusok', 'cely', 'zapit', 'dokaz']);
  });
  test('otázka, ktorej podmienka pri správe neplatí, sa neotvorí', () => {
    expect(new Ruka().az('mlieko').s.uzly).toEqual({ partia: 'chut' });                                      // she asks only somebody who has already talked about the cake
    expect(new Ruka().az('kolac-2').rob(odpoved('chut', 'kusok')).az('mlieko').s.uzly).toEqual({ mama: 'pohar' });
  });
  test('ani účinok neotvorí otázku, ktorej podmienka neplatí', () => {
    const d = inak(x => { x.uzly.find(u => u.id === 'hovor-mama')!.ak = { prislo: 'dazdnik' }; }), halo = (kedy: string): Stav => new Ruka(d).az(kedy).rob(urob('volaj:mama')).az('halo').s;
    expect(halo('mlieko').uzly).not.toHaveProperty('hovor-mama'); expect(halo('dazdnik').uzly).toHaveProperty('hovor-mama', 'hovor-mama');
  });
  test('odpoveď: zapíše sa, čo zaznelo, za koľko sekúnd a čo z toho je; otázka sa zavrie', () => {
    const r = new Ruka().az('kolac-2').rob(odpoved('chut', 'kusok', 3.4));
    expect(r.deje).toEqual([
      { d: 'fakt', fakt: 'chut', hodnota: 'kusok' }, { d: 'fakt', fakt: 'odpovede', hodnota: '3' },
      { d: 'poslane', zapis: { n: 4, druh: 'ja', id: 'chut/kusok', vlakno: 'partia', od: 'ja', o: 480 + .3, videne: true } }, { d: 'stopa', stopa: 'hlad' }]);
    expect(r.s.vztahy).toEqual({ ela: 1 }); expect(r.s.uzly).toEqual({}); expect(ponuka(r.s, 'partia')).toEqual([]);
  });
  test('sekundy odpovedí sa zbierajú za sebou; čo nikto nemeral, sa neráta', () => {
    const teraz = (za?: number): Udalost => odpoved('ela-stale', 'teraz', za);
    expect(new Ruka().rob(odpoved('ela-1', 'robis', 4), teraz(6), teraz(), teraz(10.7)).s.fakty.odpovede).toBe('4 6 11');
  });
  test('odpoveď môže viesť k ďalšej otázke v tom istom vlákne', () => {
    const r = new Ruka().az('kolac-2').rob(odpoved('chut', 'cely')); expect(r.deje.at(-1)).toEqual({ d: 'uzol', vlakno: 'partia', uzol: 'lyzica' });
    expect(ponuka(r.s, 'partia')).toEqual(['velka']); expect(ponuka(r.rob(odpoved('lyzica', 'velka')).s, 'partia')).toEqual([]);
  });
  test('odpoveď s fotkou pošle až fotka, a pravidlo za ňou vlákno zavrie', () => {
    const r = new Ruka().az('kolac-2'); expect(krok(MALY, r.s, odpoved('chut', 'dokaz')).stav).toBe(r.s);
    r.rob(urob('fotka:drobky:partia')); expect(r.s.zaznam.at(-1)).toMatchObject({ druh: 'fotka', id: 'drobky', vlakno: 'partia', od: 'ja' });
    expect(r.s.stopy).toEqual(['fotka']); expect(r.s.uzly).toEqual({}); expect(dovolene(MALY, r.s, 'fotka:drobky:partia')).toBe(false);
  });
  test('zavrieť sa dá aj len jedna otázka; ak vo vlákne visí iná, ostane', () => {
    for (const [iba, ostane] of [['chut', {}], ['lyzica', { partia: 'chut' }]] as const) { const d = inak(q => { q.pravidla.push({ na: 'ukaz:kolac-2:ela', ucinky: [{ zavri: 'partia', iba }] }); }), s = new Ruka(d).az('kolac-2').s; expect(s.uzly).toEqual({ partia: 'chut' }); expect(krok(d, s, ukaz('kolac-2', 'ela')).stav.uzly).toEqual(ostane); }
  });
  test('začať môže aj dieťa: každú vetu raz, poslednú dookola; čo je nové, má prednosť', () => {
    const r = new Ruka(), je = (): string | undefined => uzolVlakna(MALY, r.s, 'ela')?.id;
    expect(je()).toBe('ela-1'); r.rob(odpoved('ela-1', 'robis')); expect(je()).toBe('ela-stale');
    r.rob(odpoved('ela-stale', 'teraz'), odpoved('ela-stale', 'teraz')); expect(je()).toBe('ela-stale'); expect(r.s.vztahy.ela).toBe(2); expect(r.s.stopy).toEqual(['hlad']);      // liking adds up, a trace is left once
    r.az('foto'); expect(je()).toBe('ela-foto'); r.rob(odpoved('ela-foto', 'kto')); expect(je()).toBe('ela-stale');
  });
  test('kým niekto čaká na odpoveď, iná reč sa v tom vlákne nezačne', () => {
    const r = new Ruka().az('kolac-2').rob(odpoved('chut', 'kusok')).az('mlieko'); expect(ponuka(r.s, 'mama')).toEqual(['dva']); expect(krok(MALY, r.s, odpoved('mama-1', 'obed')).stav).toBe(r.s);
    r.rob(odpoved('pohar', 'dva')); expect(ponuka(r.s, 'mama')).toEqual(['obed']);
  });
  test('na mail sa odpovedá raz; kde nie je čo povedať, neponúka sa nič', () => {
    const r = new Ruka().rob(odpoved('mejl', 'dakujem')); expect(r.s.zaznam.at(-1)).toMatchObject({ druh: 'ja', id: 'mejl/dakujem', vlakno: 'mail-mama' });
    expect(ponuka(r.s, 'mail-mama')).toEqual([]); expect(ponuka(r.s, 'telefon')).toEqual([]);
  });
});

describe('ticho', () => {
  test('kto mlčí, tomu sa po svojich minútach ozve, raz; odpovedať sa dá aj potom', () => {
    const r = new Ruka().az('roh'); expect(r.s.cas).toBe(485); expect(r.s.vztahy.ela).toBe(-1); expect(ponuka(r.s, 'partia')).toContain('kusok');
    expect(zvysok(r)).not.toContain('roh');
  });
  test.each<[string, Udalost]>([
    ['dieťa odpovedalo', odpoved('chut', 'kusok')], ['vlákno sa zavrelo', urob('fotka:drobky:partia')], ['v tom vlákne je už otvorená iná otázka', odpoved('chut', 'cely')],
  ])('neozve sa, keď %s', (_, co) => {
    const r = new Ruka().az('kolac-2').rob(co), ela = r.s.vztahy.ela; expect(r.s.front.some(p => p.druh === 'ticho')).toBe(true);
    expect(zvysok(r)).not.toContain('roh'); expect(r.s.vztahy.ela).toBe(ela);
  });
});

describe('kto odpovedá dieťaťu, nestojí v rade', () => {
  test('odpoveď príde pred tým, čo už malo prísť, a hodiny sa pri nej nevrátia', () => {
    const r = new Ruka().az('mlieko'); expect(caka(r.s).slice(0, 2)).toEqual(['vona', 'oboje']); expect(r.s.front[1].o).toBe(r.s.cas);               // both are due already
    r.rob(ukaz('mlieko', 'kubo')); const cas = r.s.cas; r.rob(DALEJ); expect(r.deje[0]).toMatchObject({ d: 'prislo', zapis: { id: 'podpis', o: cas } });
    expect(zvysok(r).slice(0, 2)).toEqual(['vona', 'oboje']);
  });
  test('tak odpovie každý čin: slovo, ukázanie, preposlanie aj ťuknutie', () => {
    const d = inak(x => { for (const na of ['preposli:kolac-1:ela', 'uloz:kolac-1']) x.pravidla.push({ na, ucinky: [{ naplanuj: 'pekne', o: '+0' }] }); x.uzly.find(u => u.id === 'ela-1')!.odpovede[0].ucinky.push({ naplanuj: 'pekne', o: '+0' }); });
    for (const e of [odpoved('ela-1', 'robis'), ukaz('kolac-1', 'mama'), preposli('kolac-1', 'ela'), urob('uloz:kolac-1')]) expect(prisli(new Ruka(d).az('mlieko').rob(e, DALEJ).s).at(-1)).toBe('pekne');
  });
  test('viac odpovedí príde v poradí, v akom sa dieťa pýtalo', () => {
    const kubo = ukaz('mlieko', 'kubo'), mama = ukaz('kolac-1', 'mama');
    expect(zvysok(new Ruka().az('mlieko').rob(kubo, mama)).slice(0, 3)).toEqual(['podpis', 'pekne', 'vona']); expect(zvysok(new Ruka().az('mlieko').rob(mama, kubo)).slice(0, 3)).toEqual(['pekne', 'podpis', 'vona']);
  });
  test('kto začal odpovedať, dohovorí skôr, než sa ozve ďalší', () => {
    expect(zvysok(new Ruka().az('zlava').rob(ukaz('zlava', 'mama'), ukaz('mlieko', 'kubo'))).slice(0, 3)).toEqual(['polievka', 'polievka-2', 'podpis']);
    const r = new Ruka().az('zlava').rob(...Array<Udalost>(35).fill(ukaz('zlava', 'kubo'))); expect(r.s.front[2]).toMatchObject({ id: 'uz-je-pol', o: 510 }); expect(r.s.cas).toBeGreaterThan(510);
    expect(zvysok(r.rob(ukaz('zlava', 'mama'))).slice(0, 5)).toEqual(['polievka', 'polievka-2', 'foto', 'uz-je-pol', 'vychladol']);
  });
  test('kto pokračuje inde alebo má svoju hodinu, čaká ako ostatní', () => {
    expect(zvysok(new Ruka().az('mlieko').rob(ukaz('mlieko', 'kubo'))).slice(0, 4)).toEqual(['podpis', 'vona', 'oboje', 'podpis-2']);
    const r = new Ruka().az('zlava').rob(ukaz('zlava', 'mama')).az('polievka-3'); expect(r.s.cas).toBe(515); expect(prisli(r.s).slice(-3)).toEqual(['foto', 'uz-je-pol', 'polievka-3']);
  });
  test('čo má prísť neskôr, príde neskôr', () => {
    const r = new Ruka().az('kolac-2').rob(odpoved('chut', 'kusok')); expect(caka(r.s)).toContain('kusok'); expect(r.az('kusok').s.cas).toBeCloseTo(482.3);
  });
  test('príbeh sám sa nepredbieha, ani keď dieťa telefón položí a zdvihne', () => {
    const d = inak(x => { x.pravidla.find(p => p.na === 'zdvihni')!.ucinky.push({ naplanuj: 'pekne', o: '+0' }); });
    expect(prisli(new Ruka(d).az('mlieko').rob(POLOZ, ZDVIHNI).az('pekne').s).slice(-3)).toEqual(['vona', 'oboje', 'pekne']);
  });
  test('čo je naplánované na hodinu, ktorá už prešla, je odpoveď hneď, nie v minulosti', () => {
    const r = new Ruka().az('zlava').rob(urob('stranka:zlava:vyplnit')), cas = r.s.cas; r.rob(DALEJ); expect(r.s.zaznam.at(-1)).toMatchObject({ id: 'neskoro', o: cas });
  });
});

describe('hovor', () => {
  test('kto je na linke, hovorí skôr, než hocikto napíše, aj než príde sľúbená odpoveď', () => {
    const r = new Ruka().az('mlieko').rob(ukaz('mlieko', 'kubo'), urob('volaj:mama'), DALEJ); expect(prisli(r.s).at(-1)).toBe('halo');
    expect(zvysok(r.rob(odpoved('hovor-mama', 'nic'))).slice(0, 4)).toEqual(['ahoj', 'podpis', 'vona', 'oboje']);
  });
  test('počas hovoru sa počúva; druhý sa vytočiť nedá, kým prvý neskončí', () => {
    const r = new Ruka().az('mlieko').rob(urob('volaj:mama')); expect(r.s).toMatchObject({ otvorene: 'hovor-mama', fakty: { hovor: 'mama' } }); expect(dovolene(MALY, r.s, 'volaj:ela')).toBe(false);
    r.rob(DALEJ); expect(r.s.zaznam.at(-1)).toMatchObject({ id: 'halo', videne: true });
    r.rob(odpoved('hovor-mama', 'nic'), DALEJ); expect(r.s.fakty.hovor).toBeNull(); expect(dovolene(MALY, r.s, 'volaj:ela')).toBe(true);           // the last words hang up by themselves
  });
  test('zavesenie zahodí len to, čo chcel povedať ten na linke', () => {
    const r = new Ruka().az('kolac-2'), pred = r.s.front; expect(pred.some(p => p.druh === 'ticho')).toBe(true); r.rob(urob('volaj:mama')); expect(caka(r.s)[0]).toBe('halo');
    r.rob(urob('zavesit')); expect(r.s.front).toEqual(pred); expect(r.s.fakty.hovor).toBeNull(); expect(r.s.otvorene).toBeNull(); expect(zvysok(r)).not.toContain('halo');
  });
  test('zavesiť uprostred reči zavrie aj to, na čo sa pýtali', () => {
    const r = new Ruka().az('mlieko').rob(urob('volaj:mama')).az('halo'); expect(ponuka(r.s, 'hovor-mama')).toEqual(['nic']); expect(ponuka(r.rob(urob('zavesit')).s, 'hovor-mama')).toEqual([]);
  });
  test('kto nedvíha, napíše hneď potom', () => {
    const r = new Ruka().az('mlieko').rob(urob('volaj:ela')); expect(caka(r.s).slice(0, 4)).toEqual(['nedviha', 'muka', 'vona', 'oboje']); expect(zvysok(r)[0]).toBe('muka');
  });
  test('ozve sa aj vtedy, keď už nikto iný nič nechystá', () => {
    const s = zmraz({ ...new Ruka().az('mlieko').s, front: [] }), vola = zmraz(krok(MALY, s, urob('volaj:mama')).stav); expect(krok(MALY, vola, DALEJ).stav.zaznam.at(-1)).toMatchObject({ id: 'halo', o: vola.cas });
  });
});

describe('ukázať a preposlať', () => {
  test('ukázané ostane v zázname ako citát, preposlané ako poslané, a obe ako fakt', () => {
    const r = new Ruka().az('zlava').rob(ukaz('zlava', 'kubo'), preposli('zlava', 'partia'));
    expect(r.s.zaznam.slice(-2)).toMatchObject([{ druh: 'citat', id: 'zlava', vlakno: 'kubo', od: 'ja' }, { druh: 'poslane', id: 'zlava', vlakno: 'partia', od: 'ja' }]);
    expect(r.s.fakty).toMatchObject({ 'ukaz:zlava:kubo': true, 'preposli:zlava:partia': true });
  });
  test('čo sa nedá poslať ďalej, to sa vždy dá ukázať', () => {
    const r = new Ruka().az('ziadost'); for (const id of ['hlas', 'ziadost']) { expect(krok(MALY, r.s, preposli(id, 'ela')).stav).toBe(r.s); expect(krok(MALY, r.s, ukaz(id, 'ela')).stav).not.toBe(r.s); }
  });
  test('každý čin sa pamätá a trvá chvíľu, nikdy nie celú minútu', () => {
    const r = new Ruka().az('zlava'); for (const [e, fakt, h] of [[odpoved('ela-1', 'robis'), 'ela-1', 'robis'], [ukaz('zlava', 'kubo'), 'ukaz:zlava:kubo', true], [preposli('zlava', 'kubo'), 'preposli:zlava:kubo', true], [urob('uloz:zlava'), 'uloz:zlava', true]] as const) {
      const { cas } = r.s; r.rob(e); expect(r.s.fakty[fakt]).toBe(h); expect(r.s.cas).toBeGreaterThan(cas); expect(r.s.cas).toBeLessThan(cas + 1);
    }
  });
  test('ukázať sa dá aj včerajšok a vlastné slová', () => { expect(prisli(new Ruka().rob(ukaz('vcera-2', 'mama'), DALEJ).s)).toEqual(['pekne']); });
});

describe('pravidlá', () => {
  test('najpresnejšie hovorí prvé, aj keď je napísané neskôr; čo platí raz, potom prenechá slovo', () => {
    const r = new Ruka().az('zlava').rob(ukaz('zlava', 'mama'), DALEJ); expect(prisli(r.s).at(-1)).toBe('polievka'); expect(r.s.fakty.dospely).toBe(true); expect(r.s.napatie).toBe(0);
    r.az('polievka-2').rob(ukaz('zlava', 'mama'), DALEJ); expect(prisli(r.s).at(-1)).toBe('pekne');
  });
  test('z rovnako presných hovorí to, ktoré je napísané prvé', () => {
    const r = new Ruka().rob(POLOZ); expect(r.s.fakty.oddych).toBe('prvý'); expect(r.rob(ZDVIHNI).s.fakty.oddych).toBe(false); expect(r.rob(POLOZ).s.fakty.oddych).toBe('ďalší'); expect(r.rob(ZDVIHNI, POLOZ).s.fakty.oddych).toBe('ďalší');
  });
  test('správu pozná aj podľa toho, kto ju písal', () => { expect(prisli(new Ruka().az('mlieko').rob(ukaz('mlieko', 'kubo'), DALEJ).s).at(-1)).toBe('podpis'); expect(caka(new Ruka().az('vona').rob(ukaz('vona', 'kubo')).s)[0]).toBe('oboje'); });
  test('presnejšie pravidlo, ktoré práve neplatí, nezavadzia všeobecnejšiemu', () => {
    const r = new Ruka().az('zlava').rob(preposli('zlava', 'kubo')); expect(r.s.stopy).toEqual(['posiela']);
    expect(r.rob(urob('stranka:zlava:vyplnit'), preposli('zlava', 'kubo')).s.stopy).toEqual(['posiela', 'posiela-kubovi']);
  });
  test('hviezdička zastúpi práve jednu časť', () => {
    const s = zaciatok(MALY, 'Miki'), na = (...k: string[]): string | undefined => pravidlo(MALY, s, ...k)?.na;
    expect(na('ukaz:zlava:mama')).toBe('ukaz:zlava:mama'); expect(na('ukaz:hocico:mama')).toBe('ukaz:*:mama'); expect(na('ukaz:mama')).toBeUndefined(); expect(na('ukaz:hocico:mama:este')).toBeUndefined();
    expect(na('ukaz:mlieko:kubo', 'ukaz:@mama:kubo')).toBe('ukaz:@mama:kubo');
  });
});

describe('telefón v ruke a na stole', () => {
  test('čo príde do otvoreného rozhovoru, je prečítané; ostatné až po otvorení', () => {
    const r = new Ruka().rob(otvor('partia')).az('vona'), neprecitane = (): string[] => r.s.zaznam.filter(z => !z.videne).map(z => z.id);
    expect(neprecitane()).toEqual(['mlieko', 'vona']); r.rob(otvor('mama')); expect(neprecitane()).toEqual(['vona']); r.rob(otvor(null)); expect(r.s.otvorene).toBeNull(); expect(neprecitane()).toEqual(['vona']);
  });
  test('aj na otvorenie rozhovoru sa dá odpovedať pravidlom', () => { expect(new Ruka().rob(otvor('kubo'), otvor(null), otvor('kubo')).s.vztahy.kubo).toBe(2); });
  test('kým telefón leží, nikto nič nečíta', () => {
    const r = new Ruka().az('hlas').rob(otvor('tomas'), POLOZ); expect(r.s.otvorene).toBeNull(); r.az('ziadost');
    expect(r.s.zaznam.at(-1)).toMatchObject({ id: 'ziadost', videne: false }); expect(new Ruka().az('hlas').rob(otvor('tomas')).az('ziadost').s.zaznam.at(-1)).toMatchObject({ id: 'ziadost', videne: true });
  });
});

describe('čo sa dá spraviť', () => {
  const da = (r: Ruka, ...co: string[]): boolean[] => co.map(c => dovolene(MALY, r.s, c)), ano = (n: number): boolean[] => Array<boolean>(n).fill(true), nie = (n: number): boolean[] => Array<boolean>(n).fill(false);
  test('so správou až vtedy, keď prišla', () => {
    const co = ['uloz:zlava', 'zblizka:zlava', 'nahlas:zlava', 'odkaz:zlava', 'adresa:zlava'], r = new Ruka().az('oboje'); expect(da(r, ...co)).toEqual(nie(5)); expect(da(r.az('zlava'), ...co)).toEqual(ano(5));
  });
  test('otvoriť odkaz len tam, kde nejaký je, a prehrať len hlas', () => {
    const r = new Ruka().az('foto'); expect(da(r, 'odkaz:foto', 'adresa:foto', 'prehraj:foto', 'prehraj:hlas')).toEqual(nie(4)); expect(da(r.az('hlas'), 'prehraj:hlas')).toEqual(ano(1));
  });
  test('stlačiť len tlačidlo, ktoré je na stránke práve vidno', () => {
    const r = new Ruka().az('zlava'); expect(da(r, 'stranka:zlava:vyplnit')).toEqual(ano(1)); expect(da(r, 'stranka:zlava:ine', 'stranka:nikde:vyplnit', 'stranka:recepty:vyplnit')).toEqual(nie(3)); expect(da(r, 'stranka:recepty:ulozit')).toEqual(ano(1)); expect(da(r.rob(urob('stranka:zlava:vyplnit')), 'stranka:zlava:vyplnit')).toEqual(nie(1));
  });
  test('na žiadosť odpovedať raz, jedným z troch spôsobov, a až keď príde', () => {
    const co = ['prijat', 'vymazat', 'zablokovat'].map(c => `ziadost:tomas:${c}`), r = new Ruka().az('hlas'); expect(da(r, ...co)).toEqual(nie(3)); expect(da(r.az('ziadost'), ...co)).toEqual(ano(3));
    expect(da(r, 'ziadost:tomas:pozdravit', 'ziadost:ela:prijat', 'ziadost:nikto:prijat')).toEqual(nie(3)); r.rob(urob('ziadost:tomas:vymazat')); expect(r.s.fakty['ziadost:tomas']).toBe('vymazat'); expect(da(r, ...co)).toEqual(nie(3));
  });
  test('zavolať tomu, kto má číslo; zavesiť, len keď sa volá', () => { const r = new Ruka(); expect(da(r, 'volaj:mama', 'volaj:kubo', 'zavesit')).toEqual([true, false, false]); expect(da(r.rob(urob('volaj:mama')), 'volaj:mama', 'zavesit')).toEqual([false, true]); });
  test('pozrieť profil alebo zablokovať len niekoho, koho telefón pozná', () => { expect(da(new Ruka(), 'profil:ela', 'blokuj:zlava', 'profil:nikto', 'blokuj:nikto')).toEqual([true, true, false, false]); });
  test('príspevok aj mail sú tu od svojej minúty, nie až po nej', () => {
    const o = (cas: number, co: string): boolean => dovolene(MALY, { ...zaciatok(MALY, 'Miki'), cas }, co); expect([494.9, 495].map(c => o(c, 'paci:p-kolac'))).toEqual([false, true]); expect([484.9, 485].map(c => o(c, 'mail:recept'))).toEqual([false, true]);
  });
  test('príspevok sa môže páčiť, až keď visí; a môže sa prestať páčiť', () => {
    const r = new Ruka().az('mlieko'); expect(da(r, 'paci:p-kolac', 'paci:p-tanier')).toEqual(nie(2)); expect(da(r.az('zlava'), 'paci:p-kolac', 'paci:p-tanier')).toEqual([true, false]); expect(da(r.az('foto'), 'paci:p-tanier')).toEqual(ano(1));
    const paci = (): unknown => r.rob(urob('paci:p-kolac')).s.fakty['paci:p-kolac']; expect([paci(), paci(), paci()]).toEqual([true, false, true]);
  });
  test('mail otvoriť, až keď príde a keď je pre koho', () => {
    const r = new Ruka().az('kolac-2'); expect(da(r, 'mail:recept', 'mail:pochvala')).toEqual(nie(2)); expect(da(r.az('zlava'), 'mail:recept', 'mail:pochvala')).toEqual([true, false]); expect(da(r.rob(ukaz('zlava', 'mama')), 'mail:pochvala')).toEqual(ano(1));
  });
  test('fotku poslať len tam, kde si ju pýtajú, a len takú, ktorá už je', () => {
    const r = new Ruka().az('kolac-2'); expect(da(r, 'fotka:drobky:partia', 'fotka:drobky:ela', 'fotka:zuby:partia', 'fotka:nic:partia')).toEqual([true, false, false, false]); expect(da(r.az('foto'), 'fotka:zuby:partia')).toEqual(ano(1));
  });
  test('v nastaveniach odhlásiť a zmeniť heslo; čo telefón nepozná, to nejde', () => { expect(da(new Ruka(), 'nastavenie:odhlasit', 'nastavenie:heslo', 'nastavenie:jas', 'tancuj', '')).toEqual([true, true, false, false, false]); });
});

describe('nič sa nedá pokaziť', () => {
  const ZLAVA = new Ruka().az('zlava'), LEZI = new Ruka().rob(POLOZ), KONIEC = new Ruka().doKonca();
  test.each<[string, Ruka, Udalost]>([
    ['zdvihnúť telefón, ktorý neleží', ZLAVA, ZDVIHNI], ['položiť telefón, ktorý leží', LEZI, POLOZ], ['čakať po konci', KONIEC, DALEJ], ['zavrieť, čo nie je otvorené', ZLAVA, otvor(null)], ['otvoriť vlákno, ktoré nie je', ZLAVA, otvor('nikde')],
    ['odpovedať na otázku, ktorá nie je', ZLAVA, odpoved('nic', 'nic')], ['odpovedať na otázku, ktorá sa neotvorila', ZLAVA, odpoved('lyzica', 'velka')], ['povedať, čo sa neponúka', ZLAVA, odpoved('chut', 'nic')], ['povedať, čo by dávalo zmysel inokedy', new Ruka().az('kolac-2'), odpoved('chut', 'zapit')],
    ['ukázať, čo neexistuje', ZLAVA, ukaz('nic', 'mama')], ['ukázať, čo ešte neprišlo', ZLAVA, ukaz('foto', 'mama')], ['ukázať niekomu, kto nie je', ZLAVA, ukaz('zlava', 'nikto')], ['ukázať správu v jej vlastnom vlákne', ZLAVA, ukaz('mlieko', 'mama')], ['preposlať ju tam, kde už je', ZLAVA, preposli('mlieko', 'mama')],
    ['spraviť, čo sa nedá', ZLAVA, urob('zavesit')],
  ])('nedá sa %s: ostane presne ten istý stav', (_, r, e) => { const k = krok(MALY, r.s, e); expect(k.stav).toBe(r.s); expect(k.deje).toEqual([]); });

  test('v každej chvíli troch rôznych dní znesie telefón čokoľvek, a záznam len rastie', () => {
    const komu = ['mama', 'kubo', 'ela', 'partia', 'hovor-mama', 'nikto'], spravy = [...MALY.predtym, ...MALY.spravy].map(m => m.id), veci = ['ukaz', 'uloz', 'zblizka', 'nahlas', 'odkaz', 'adresa', 'prehraj'];
    const vsetko: Udalost[] = [DALEJ, POLOZ, ZDVIHNI, ...[null, ...MALY.vlakna.map(v => v.id)].map(otvor), ...MALY.uzly.flatMap(u => u.odpovede.map(o => odpoved(u.id, o.id, 5))), ...spravy.flatMap(m => [...komu.flatMap(k => [ukaz(m, k), preposli(m, k)]), ...veci.map(c => urob(`${c}:${m}`))]),
      ...['stranka:zlava:vyplnit', 'ziadost:tomas:prijat', 'volaj:mama', 'volaj:ela', 'zavesit', 'profil:ela', 'blokuj:tomas', 'paci:p-kolac', 'mail:recept', 'fotka:drobky:partia', 'nastavenie:heslo'].map(urob)];
    const dni: Udalost[][] = [[], [odpoved('chut', 'cely'), ukaz('zlava', 'mama'), urob('volaj:mama'), POLOZ], [odpoved('chut', 'kusok'), urob('stranka:zlava:vyplnit'), urob('volaj:ela'), otvor('ela'), urob('ziadost:tomas:prijat')]];
    let stavov = 0, zmien = 0;
    for (const plan of dni) for (const r = new Ruka(); ; r.rob(DALEJ)) {
      for (const e of plan) if (krok(MALY, r.s, e).stav !== r.s && !r.vstupy.includes(e)) r.rob(e);
      stavov++;
      for (const e of vsetko) {
        const k = krok(MALY, r.s, e); if (k.stav === r.s) { if (k.deje.length) throw Error(`nič sa nezmenilo, a predsa sa niečo stalo: ${JSON.stringify(e)}`); continue; }
        zmien++; const z = k.stav.zaznam; if (k.stav.cas < r.s.cas || z.length < r.s.zaznam.length || r.s.zaznam.some((q, i) => z[i].id !== q.id || z[i].o !== q.o) || z.some((q, i) => q.n !== i)) throw Error(`pokazilo to ${JSON.stringify(e)} o ${naHodiny(r.s.cas)}`);
      }
      if (r.s.koniec) break;
    }
    expect(stavov).toBeGreaterThan(40); expect(zmien).toBeGreaterThan(1000);
  });
});
