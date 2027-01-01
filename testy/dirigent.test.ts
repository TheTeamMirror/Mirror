/* The conductor decides when things land. Whoever has been asked answers at once; only a new scene waits for the child. */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { PONDELOK } from '../pribeh/pondelok.ts';
import { Hra } from '../app/hra.ts';
import { Dirigent } from '../app/dirigent.ts';
import { LUDIA } from './bot.ts';
import type { Udalost } from '../jadro/typy.ts';

beforeEach(() => { vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval', 'performance'] }); vi.stubGlobal('window', globalThis); vi.stubGlobal('document', { hidden: false }); });
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

/* whoever has been asked starts at once; what they add waits until the first line has been read */
const hned = (o: number[]): void => { expect(o[0]).toBeLessThan(3000); if (o.length > 1) expect(o[1]).toBeLessThan(7600); };
/* The day up to a message (`cestou`: what the child does right after some of them), then a conductor over a phone without a screen */
function telefon(po: string, cestou: Record<string, Udalost[]> = {}) {
  const h = new Hra(PONDELOK, 'Miki'); let je = false;
  while (!je) for (const d of h.urob({ u: 'dalej' })) if (d.d === 'prislo') { for (const e of cestou[d.zapis.id] ?? []) h.urob(e); je ||= d.zapis.id === po; } else je ||= d.d === po;
  const oci = { otvorene: null as string | null, mysli: false, pise: null as string | null }, pisali = new Set<string>(), prislo: { id: string; vlakno: string; ms: number }[] = []; let od = 0;
  h.pocuvaj(deje => { for (const d of deje) if (d.d === 'prislo') prislo.push({ id: d.zapis.id, vlakno: d.zapis.vlakno, ms: performance.now() - od }); });
  const d = new Dirigent(h, { mysli: () => oci.mysli, vRozhovore: () => oci.otvorene, inde: () => false, pise: (_, kto) => { oci.pise = kto; if (kto) pisali.add(kto); }, plynie: () => {} }); d.spusti();
  return { h, d, oci, pisali, prislo, urob(e: Udalost) { d.cinnost(); prislo.length = 0; od = performance.now(); return h.urob(e); }, cas(ms: number) { vi.advanceTimersByTime(ms); } };
}
const ODPOVEDE = (vlakno: string, prislo: { vlakno: string; ms: number }[]): number[] => prislo.filter(p => p.vlakno === vlakno).map((p, i, a) => p.ms - (a[i - 1]?.ms ?? 0));
const VYPLN: Udalost[] = [{ u: 'urob', co: 'odkaz:vyhra' }, { u: 'urob', co: 'stranka:vyhra:vyplnit' }];

describe('kto dostane otázku, odpovie hneď', () => {
  /* in every one of these threads something old is still waiting for an answer */
  for (const komu of LUDIA) for (const [kedy, po, cestou] of [['po obyčajnom dni', 'svetlo-1', {}], ['po čaji', 'caj', { vyhra: VYPLN }]] as const) it(`Tomáš ukázaný: ${komu}, ${kedy}`, () => {
    const t = telefon(po, cestou); t.oci.otvorene = komu; t.urob({ u: 'otvor', vlakno: komu }); t.urob({ u: 'ukaz', sprava: 'ziadost', komu }); t.cas(12000);
    const o = ODPOVEDE(komu, t.prislo); expect(o.length).toBeGreaterThan(komu === 'mama' ? 1 : 0); hned(o);
  });
  it('aj keď je otvorená ďalšia otázka, ktorá príde po odpovedi', () => {
    const t = telefon('si-to-ty', { vyhra: VYPLN, 'aj-mne': [{ u: 'urob', co: 'nastavenie:heslo' }, { u: 'urob', co: 'nastavenie:odhlasit' }] }); t.oci.otvorene = 'kubo'; t.urob({ u: 'otvor', vlakno: 'kubo' });
    t.urob({ u: 'odpoved', uzol: 'heslo-kubo', odpoved: 'nacasovanie', za: 4 }); t.cas(8000); const o = ODPOVEDE('kubo', t.prislo); expect(o.length).toBe(2); hned(o);
  });
});

describe('nová scéna čaká na dieťa', () => {
  const PRED = { 'rezen-2': [] as Udalost[] };
  it('najdlhšie, keď je pred ním otvorená otázka', () => { const t = telefon('rezen-2', PRED); t.oci.otvorene = 'kubo'; t.urob({ u: 'otvor', vlakno: 'kubo' }); t.cas(15500); expect(t.prislo).toEqual([]); t.cas(3000); expect(t.prislo.length).toBeGreaterThan(0); });
  /* Mama has two ways of saying it and one of them is never sent. Nobody waits for that one, and nobody sees her typing it */
  it('aj vtedy, keď pred ňou v rade stojí veta, ktorú už nikto nepošle', () => {
    const t = telefon('bodka'); expect(t.h.stav.front[0].id).toBe('bez-bodky'); t.cas(10500); expect(t.prislo).toEqual([]); expect([...t.pisali]).toEqual([]); t.cas(2500); expect(t.prislo[0].id).toBe('nastenka');
  });
  it('kratšie, keď otázku prešlo a ukázalo tam niečo iné', () => {
    const t = telefon('rezen-2', PRED); t.oci.otvorene = 'kubo'; t.urob({ u: 'otvor', vlakno: 'kubo' }); t.urob({ u: 'ukaz', sprava: 'zosit', komu: 'kubo' }); t.cas(22000);
    const i = t.prislo.findIndex(p => p.id === 'rezen-nic'); expect(i).toBeGreaterThan(0); expect(t.prislo[i].ms - t.prislo[i - 1].ms).toBeLessThan(15500);
  });
  it('a kým dieťa niečo vyberá, deň stojí', () => { const t = telefon('rezen-2', PRED); t.oci.mysli = true; t.urob({ u: 'otvor', vlakno: 'kubo' }); t.cas(60000); expect(t.prislo).toEqual([]); });
  /* the prize falls into the middle of a joke. With a choice open even the joke waits, and goes on where it was; only the seconds of the prize run, and at zero nothing happens */
  it('aj uprostred rozhovoru, a potom sa pokračuje tam, kde sa prestalo', () => {
    const t = telefon('vyhra'); t.oci.mysli = true; t.urob({ u: 'otvor', vlakno: 'vyhra' }); t.cas(200000); expect(t.prislo).toEqual([]); t.oci.mysli = false; t.cas(12000); expect(t.prislo.map(p => p.id).slice(0, 2)).toEqual(['pointa', 'pointa-2']);
  });
  it('ale kto práve odpovedá, ten odpovie', () => { const t = telefon('vyhra'); t.oci.mysli = true; t.urob({ u: 'ukaz', sprava: 'vyhra', komu: 'ela' }); t.cas(12000); expect(t.prislo.length).toBeGreaterThan(0); expect(t.prislo.every(p => p.vlakno === 'ela')).toBe(true); });
  /* a list that changes under a finger swallows the tap */
  it('kým je prst dole, nepristane nič, ani odpoveď, a potom hneď', () => {
    const t = telefon('vyhra'); t.urob({ u: 'ukaz', sprava: 'vyhra', komu: 'ela' }); t.d.prst(true); t.cas(3900); expect(t.prislo).toEqual([]); t.d.prst(false); t.cas(120); expect(t.prislo).toEqual([]); t.cas(3000); expect(t.prislo.length).toBeGreaterThan(0);
  });
  it('prst, ktorý nikto nevidel zdvihnúť, deň nezastaví', () => { const t = telefon('vyhra'); t.d.prst(true); t.cas(12000); expect(t.prislo.length).toBeGreaterThan(0); });
  /* nobody breaks into a hand that is busy, and a hand that never rests does not wait for ever */
  it('dieťa, ktoré stále niečo robí, nikto neruší, ale svet sa preň nezastaví', () => {
    const t = telefon('rezen-2', PRED), tuka = (n: number): void => { for (let i = 0; i < n; i++) { t.d.prst(true); t.cas(80); t.d.prst(false); t.d.cinnost(); t.h.urob({ u: 'otvor', vlakno: i % 2 ? 'kubo' : '8b' }); t.cas(1420); } }; tuka(12); expect(t.prislo).toEqual([]); tuka(4); expect(t.prislo.length).toBeGreaterThan(0);
  });
});

/* Children who tried Monday said it: too much came too fast. What lands in front of somebody waits until the line before it can have been read */
describe('deň ide tempom toho, kto ho číta', () => {
  const dlzka = (t: ReturnType<typeof telefon>, id: string): number => [...t.h.sprava(id).text].length;
  const odpovedal = (...za: number[]): Record<string, Udalost[]> => { const u = PONDELOK.uzly.filter(x => x.po && !x.vlakno.startsWith('hovor')).slice(0, za.length); return Object.fromEntries(u.map((x, i) => [x.po!, [{ u: 'odpoved', uzol: x.id, odpoved: x.odpovede.find(o => !o.ak && !o.vyber)!.id, za: za[i] }] as Udalost[]])); };
  const trieda = (cestou = {}): ReturnType<typeof telefon> => { const t = telefon('matika-1', cestou); t.oci.otvorene = '8b'; t.urob({ u: 'otvor', vlakno: '8b' }); return t; };
  it('ďalšia správa v otvorenom rozhovore príde, až keď sa predošlá dala prečítať', () => {
    const t = trieda(); t.cas(60000); const r = t.prislo.filter(p => p.vlakno === '8b'); expect(r.length).toBeGreaterThan(4);
    for (let i = 1; i < r.length; i++) expect(r[i].ms - r[i - 1].ms, r[i].id).toBeGreaterThan(Math.min(5000, 45 * dlzka(t, r[i - 1].id)));
  });
  it('kto odpovedá pomaly, tomu ide deň pomalšie', () => {
    const kolko = (za: number): number => { const t = telefon('exkurzia', odpovedal(za, za, za)); expect(String(t.h.stav.fakty.odpovede).split(' ').length).toBeGreaterThan(1); t.oci.otvorene = 'kubo'; t.urob({ u: 'otvor', vlakno: 'kubo' }); t.cas(40000); return t.prislo.length; };
    expect(kolko(20)).toBeLessThan(kolko(2));
  });
  it('do rozhovoru, na ktorý sa nikto nepozerá, prídu tri správy a ďalšie počkajú', () => {
    const t = telefon('matika-1'); t.cas(13500); expect(t.prislo.length).toBeGreaterThan(0); expect(t.prislo.length).toBeLessThanOrEqual(3); t.cas(30000); expect(t.prislo.length).toBeGreaterThan(3);
  });
  it('kto otvorí rozhovor, v ktorom naňho niečo čakalo, dostane čas prečítať všetko', () => {
    const t = telefon('matika-1'); t.cas(13000); const spolu = t.prislo.reduce((n, p) => n + dlzka(t, p.id), 0), pred = t.prislo.length; t.oci.otvorene = '8b'; t.d.cinnost(); t.h.urob({ u: 'otvor', vlakno: '8b' }); t.cas(40 * spolu); expect(t.prislo.length).toBe(pred); t.cas(20000); expect(t.prislo.length).toBeGreaterThan(pred);
  });
  it('čo si chcel prečítať, neprečíta za Pomocou: čas na čítanie tam stojí', () => {
    const t = telefon('matika-1'); t.cas(13000); const spolu = t.prislo.reduce((n, p) => n + dlzka(t, p.id), 0), pred = t.prislo.length; t.oci.otvorene = '8b'; t.d.cinnost(); t.h.urob({ u: 'otvor', vlakno: '8b' }); t.cas(400); t.d.stoji = true; t.cas(20000); t.d.stoji = false; t.cas(36 * spolu); expect(t.prislo.length).toBe(pred); t.cas(20000); expect(t.prislo.length).toBeGreaterThan(pred);
  });
  it('iný rozhovor nepreruší ten, ktorý sa práve číta', () => {
    const t = telefon('pointa-2', { vyhra: [{ u: 'otvor', vlakno: 'kubo' }] }); t.oci.otvorene = 'kubo'; t.urob({ u: 'otvor', vlakno: 'kubo' }); t.cas(4500); expect(t.prislo).toEqual([]);
  });
});

describe('telefón, ktorý leží', () => {
  const lezi = (): ReturnType<typeof telefon> => { const t = telefon('absencia'); t.urob({ u: 'poloz' }); return t; };
  it('sám od seba neprinesie nič', () => { const t = lezi(); t.cas(60000); expect(t.prislo).toEqual([]); });
  it('keď ho niekto nechá ležať, o chvíľu sa niečo stane, a potom zase čaká', () => { const t = lezi(); t.d.nechajLezat(); t.cas(2000); expect(t.prislo.length).toBeGreaterThan(0); t.cas(20000); const n = t.prislo.length; t.cas(60000); expect(t.prislo.length).toBe(n); });
  it('a kto na to ťuká netrpezlivo, nečaká dlhšie', () => { const t = lezi(); for (let i = 0; i < 9; i++) { t.d.prst(true); t.cas(60); t.d.prst(false); t.d.nechajLezat(); t.cas(190); } expect(t.prislo.length).toBeGreaterThan(0); });
  it('čas, ktorý preležal, nečaká na dieťa v rukách', () => { const t = lezi(); t.cas(60000); t.h.urob({ u: 'zdvihni' }); t.d.cinnost(); t.cas(4500); expect(t.prislo).toEqual([]); t.cas(12000); expect(t.prislo.length).toBeGreaterThan(0); });
});

describe('po konci dňa', () => {
  it('sa už nič nezačne samo', () => { const t = telefon('koniec'); t.cas(120000); expect(t.prislo).toEqual([]); expect(t.oci.pise).toBeNull(); });
  it.each(LUDIA)('ale komu dieťa ukáže Tomáša, ten odpovie hneď: %s', komu => {
    const t = telefon('koniec'); t.oci.otvorene = komu; t.urob({ u: 'otvor', vlakno: komu }); t.urob({ u: 'ukaz', sprava: 'ziadost', komu }); t.cas(15000); const o = ODPOVEDE(komu, t.prislo); expect(o.length).toBeGreaterThan(komu === 'mama' ? 1 : 0); hned(o); expect(t.oci.pise).toBeNull();
  });
  it('mama zdvihne, a potom sa telefón dá položiť', () => {
    const t = telefon('koniec'); let vecer = false; t.d.koniec = () => { vecer = true; }; t.oci.otvorene = 'hovor-mama'; t.urob({ u: 'urob', co: 'volaj:mama' }); t.cas(4000); expect(t.prislo.map(p => p.id)).toEqual(['volaj-mama-1']);
    t.urob({ u: 'odpoved', uzol: 'hovor-mama', odpoved: 'tomas', za: 3 }); t.cas(9000); expect(t.prislo.length).toBeGreaterThan(0); expect(t.h.stav.fakty.hovor).toBeNull(); expect(vecer).toBe(false); t.h.urob({ u: 'poloz' }); t.cas(200); expect(vecer).toBe(true);
  });
});
