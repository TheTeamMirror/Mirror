/* The real day in a hand that plays by chance. The story is still being written, so nothing here names anything in it:
   only what has to be true of every day. The name of a failed test holds the seed: `nahodnyDen(PONDELOK, semeno)` plays the same day again. */
import { describe, expect, test } from 'vitest';
import type { Stav, Udalost } from '../../jadro/typy.ts';
import { dohraj, indexPo, kluc, pasuje, prehraj, vetva } from '../../jadro/beh.ts';
import { hm } from '../../jadro/cas.ts';
import { krok, zaciatok } from '../../jadro/stroj.ts';
import { dvojica, osDna, priebeh, stred, uzliky } from '../../jadro/vecer.ts';
import { PONDELOK } from '../../pribeh/pondelok.ts';
import { nahodnyDen } from '../bot.ts';
import { zmraz } from './malyDen.ts';

const DEN = zmraz(structuredClone(PONDELOK)), DNI = Array.from({ length: 30 }, (_, i) => ({ semeno: i + 1, ...nahodnyDen(DEN, i + 1) }));

/* the second law of the phone. A message told in parts is still one message; answers to what was shown count as well. */
const ticha = (stav: Stav): number => { const chce = new Map<string, boolean>(); for (const r of osDna(DEN, stav)) if (r.druh !== 'spolu') { const id = r.id.replace(/\/\d+$/, ''); chce.set(id, !!chce.get(id) || r.druh !== 'nic'); } return [...chce.values()].filter(x => !x).length / chce.size; };
test('aspoň polovica správ nechce nič: v dni, ktorý ide sám, aj v bežnom dni náhodnej ruky', () => {
  expect(ticha(dohraj(DEN, zaciatok(DEN, 'Miki')))).toBeGreaterThanOrEqual(.5); expect(stred(DNI.map(d => Math.round(ticha(d.stav) * 1000)))).toBeGreaterThanOrEqual(500);
});

/* the list of conversations is a real list only if the newest is on top, also among the messages from before today */
test('správy z minulých dní stoja v poradí, v akom prišli', () => {
  const kedy = DEN.predtym.map(s => ['pondelok', 'utorok', 'streda', 'štvrtok', 'piatok', 'sobota', 'nedeľa'].indexOf(s.kedy!) * 1440 + hm(s.o!));
  expect(Math.min(...kedy)).toBeGreaterThanOrEqual(0); expect(kedy).toEqual([...kedy].sort((a, b) => a - b));
});

test('náhodná ruka hrá naozaj rôzne dni', () => { expect(new Set(DNI.map(d => JSON.stringify(d.stav.fakty))).size).toBe(DNI.length); });

describe.each(DNI)('deň zo semena $semeno', ({ stav, vstupy }) => {
  test('z uložených činov sa otvorí presne tam, kde sa zavrel', () => { expect(prehraj(DEN, 'Miki', JSON.parse(JSON.stringify(vstupy)) as Udalost[])).toEqual(stav); });

  test('čas nejde nikdy späť, záznam len rastie a krok nič neprepíše', () => {
    let s = zmraz(zaciatok(DEN, 'Miki'));
    for (const e of vstupy) { const n = zmraz(krok(DEN, s, e).stav); expect(n.cas).toBeGreaterThanOrEqual(s.cas); expect(n.zaznam.length).toBeGreaterThanOrEqual(s.zaznam.length); s = n; }
    expect(s).toEqual(stav); expect(s.zaznam.map(z => z.n)).toEqual(s.zaznam.map((_, i) => i));
    const dnes = s.zaznam.filter(z => z.o >= 0).map(z => z.o); expect(dnes).toEqual([...dnes].sort((a, b) => a - b));
  });

  /* walking through the day is the replay of every prefix of it; every ninth is also played from nothing, as after a reload */
  test('deň sa dá zavrieť a otvoriť v ktorejkoľvek chvíli, a odtiaľ vždy dôjde až do konca', () => {
    let s = zaciatok(DEN, 'Miki');
    for (const [i, e] of vstupy.entries()) { s = krok(DEN, s, e).stav; if (i % 9 && i < vstupy.length - 1) continue; const z = prehraj(DEN, 'Miki', vstupy.slice(0, i + 1)); expect(z).toEqual(s); expect(dohraj(DEN, z).koniec).toBe(true); }
  });

  test('na osi stojí každá správa, ktorá prišla, a nič, čo neprišlo', () => {
    const os = osDna(DEN, stav), prislo = stav.zaznam.filter(z => z.o >= 0 && z.druh === 'sprava').map(z => z.id); expect([...new Set(os.filter(r => r.druh !== 'spolu').map(r => r.id.replace(/\/\d+$/, '')))]).toEqual([...new Set(prislo)]);
  });

  test('bez jedného rozhodnutia je to stále celý deň, a vedľa pôvodného sa z ani jedného nič nestratí', () => {
    for (const u of uzliky(DEN, stav)) {
      const v = vetva(DEN, 'Miki', vstupy, u, []), od = indexPo(DEN, 'Miki', vstupy, u.sprava); expect(v.stav.koniec).toBe(true); expect(prehraj(DEN, 'Miki', v.vstupy)).toEqual(v.stav);
      expect(v.vstupy.slice(0, od)).toEqual(vstupy.slice(0, od)); expect(v.vstupy.slice(od).filter(e => u.kluce.some(k => pasuje(k, kluc(e))))).toEqual([]);
      const { chvile } = dvojica(DEN, 'Miki', vstupy, v.vstupy, u.sprava), cely = (x: readonly Udalost[]): string[] => { const p = priebeh(DEN, 'Miki', x).map(q => q.kluc); return p.slice(p.findIndex(k => k.startsWith(`sprava:${u.sprava}:`))); };
      expect(chvile.flatMap(c => (c.a ? [c.a.kluc] : []))).toEqual(cely(vstupy)); expect(chvile.flatMap(c => (c.b ? [c.b.kluc] : []))).toEqual(cely(v.vstupy)); expect(chvile.every(c => !c.a || !c.b || c.a.kluc === c.b.kluc)).toBe(true);
    }
  });
});
