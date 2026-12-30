/* Conditions: small questions about a state. Every kind once with yes and once with no. */
import { expect, test } from 'vitest';
import type { Podmienka, Stav } from '../../jadro/typy.ts';
import { plati } from '../../jadro/podmienky.ts';
import { zaciatok } from '../../jadro/stroj.ts';
import { MALY, Ruka, ukaz } from './malyDen.ts';

const stav = (zmena: Partial<Stav> = {}): Stav => ({ ...zaciatok(MALY, 'Miki'), ...zmena });
const ANO: Podmienka = { a: [] }, NIE: Podmienka = { alebo: [] };

test('bez podmienky platí všetko', () => { expect(plati(undefined, stav())).toBe(true); });

test('holý fakt: stačí, že niečo je; nič, nie, nula a prázdno neplatia', () => {
  const s = stav({ fakty: { ano: true, slovo: 'kusok', nie: false, nula: 0, prazdno: '', zmazane: null } });
  expect(['ano', 'slovo', 'nie', 'nula', 'prazdno', 'zmazane', 'nikdy'].map(fakt => plati({ fakt }, s))).toEqual([true, true, false, false, false, false, false]);
});
test('fakt s hodnotou: musí to byť presne ona', () => {
  const s = stav({ fakty: { chut: 'cely', nie: false } });
  expect(plati({ fakt: 'chut', je: 'cely' }, s)).toBe(true); expect(plati({ fakt: 'chut', je: 'kusok' }, s)).toBe(false);
  expect(plati({ fakt: 'nie', je: false }, s)).toBe(true); expect(plati({ fakt: 'chut', je: true }, s)).toBe(false);
});
test('fakt, ktorý nesmie mať hodnotu: chýbajúci fakt ju nemá', () => {
  const s = stav({ fakty: { chut: 'cely' } });
  expect(plati({ fakt: 'chut', nieje: 'cely' }, s)).toBe(false); expect(plati({ fakt: 'chut', nieje: 'kusok' }, s)).toBe(true); expect(plati({ fakt: 'nikdy', nieje: 'cely' }, s)).toBe(true);
});
test('na to, čo sa nestalo, sa dá pýtať slovom null', () => {
  const s = stav({ fakty: { hovor: null, chut: 'cely' } });
  expect(plati({ fakt: 'hovor', je: null }, s)).toBe(true); expect(plati({ fakt: 'nikdy', je: null }, s)).toBe(true); expect(plati({ fakt: 'chut', nieje: null }, s)).toBe(true);
});

test('„a“ chce všetky, „alebo“ aspoň jednu, „nie“ otočí odpoveď', () => {
  const s = stav();
  expect(plati(ANO, s)).toBe(true); expect(plati(NIE, s)).toBe(false);
  expect(plati({ a: [ANO, ANO] }, s)).toBe(true); expect(plati({ a: [ANO, NIE] }, s)).toBe(false);
  expect(plati({ alebo: [NIE, ANO] }, s)).toBe(true); expect(plati({ alebo: [NIE, NIE] }, s)).toBe(false);
  expect(plati({ nie: NIE }, s)).toBe(true); expect(plati({ nie: { a: [ANO, { nie: NIE }] } }, s)).toBe(false);
});
test('vzťah: o kom ešte nič nevieme, ten má nulu', () => {
  const s = stav({ vztahy: { ela: 2, kubo: -1 } });
  expect(plati({ vztah: 'ela', aspon: 2 }, s)).toBe(true); expect(plati({ vztah: 'ela', aspon: 3 }, s)).toBe(false);
  expect(plati({ vztah: 'mama', aspon: 0 }, s)).toBe(true); expect(plati({ vztah: 'mama', aspon: 1 }, s)).toBe(false); expect(plati({ vztah: 'kubo', aspon: 0 }, s)).toBe(false);
});
test('prišlo: len to, čo naozaj pristálo. Včerajšok áno, sľúbené nie, ukázané raz ostáva', () => {
  const r = new Ruka().az('kolac-1');
  expect(['vcera-1', 'kolac-1', 'kolac-2', 'mlieko', 'take-nie-je'].map(prislo => plati({ prislo }, r.s))).toEqual([true, true, false, false, false]);
  expect(plati({ prislo: 'kolac-1' }, r.rob(ukaz('kolac-1', 'mama')).s)).toBe(true);
});
test('čas: od tej minúty áno, v poslednej už nie; nenapísaný kraj je otvorený', () => {
  const v = (cas: number, p: { od?: string; do?: string }): boolean => plati({ cas: p }, stav({ cas }));
  expect([539.9, 540, 599.9, 600].map(c => v(c, { od: '09:00', do: '10:00' }))).toEqual([false, true, true, false]);
  expect(v(0, { do: '00:01' })).toBe(true); expect(v(1439.9, { od: '10:00' })).toBe(true); expect(v(700, {})).toBe(true);
});
