/* A run is a name and a list of inputs. Here: a save opens exactly where it was closed, and the day can be lived once more
   with one thing done differently, by the same child. */
import { describe, expect, test } from 'vitest';
import type { Udalost } from '../../jadro/typy.ts';
import { dohraj, indexPo, kluc, pasuje, prehraj, vetva } from '../../jadro/beh.ts';
import { zaciatok } from '../../jadro/stroj.ts';
import { DALEJ, MALY, NULA, odpoved, otvor, POLOZ, preposli, prisli, Ruka, ukaz, urob, ZDVIHNI } from './malyDen.ts';

/* a child who believes the offer, and who also has other things to do that day */
const VERI = new Ruka()
  .az('kolac-2').rob(odpoved('chut', 'cely', 4))
  .az('mlieko').rob(odpoved('lyzica', 'velka', 5), odpoved('pohar', 'dva', 6))
  .az('zlava').rob(urob('uloz:zlava'), urob('odkaz:zlava'), urob('stranka:zlava:vyplnit'))
  .az('neskoro').rob(ukaz('neskoro', 'ela'))
  .az(NULA).rob(urob('nahlas:zlava'))
  .az('foto').rob(urob('zblizka:foto'), otvor('ela'))
  .az('hlas').rob(urob('blokuj:zlava'), urob('prehraj:hlas'))
  .az('ziadost').rob(urob('ziadost:tomas:zablokovat')).doKonca();
const [CHUT, ZLAVA] = MALY.vecer.uzliky, znova = (uzlik: typeof CHUT, inak: Udalost[]): ReturnType<typeof vetva> => vetva(MALY, 'Miki', VERI.vstupy, uzlik, inak);

/* every act of a run, and what it came after */
function ciny(vstupy: readonly Udalost[]): string[] {
  const r = new Ruka(); let po = 'začiatok';
  return vstupy.flatMap(e => {
    r.rob(e); if (e.u !== 'dalej') return [`${po} → ${kluc(e)}`];
    for (const d of r.deje) if (d.d === 'prislo') po = d.zapis.id; else if (d.d === 'nula') po = 'nula'; return [];
  });
}

describe('uložený deň', () => {
  test('z mena a zoznamu činov sa dá deň otvoriť presne tam, kde sa zavrel', () => {
    expect(prehraj(MALY, 'Miki', JSON.parse(JSON.stringify(VERI.vstupy)) as Udalost[])).toEqual(VERI.s);
    const pol = VERI.vstupy.slice(0, 17); expect(prehraj(MALY, 'Miki', pol)).toEqual(new Ruka().rob(...pol).s); expect(prehraj(MALY, 'Domi', [])).toEqual(zaciatok(MALY, 'Domi'));
  });
  test('čin, ktorý po zmene príbehu už nedáva zmysel, deň nepokazí', () => { expect(prehraj(MALY, 'Miki', [odpoved('davno-zmazany', 'nic'), ...VERI.vstupy, urob('uz-nie-je')])).toEqual(VERI.s); });
  test('dá sa nájsť chvíľa, keď správa práve pristála', () => {
    const n = indexPo(MALY, 'Miki', VERI.vstupy, 'zlava'); expect(prisli(prehraj(MALY, 'Miki', VERI.vstupy.slice(0, n))).at(-1)).toBe('zlava'); expect(prisli(prehraj(MALY, 'Miki', VERI.vstupy.slice(0, n - 1)))).not.toContain('zlava');
    expect(indexPo(MALY, 'Miki', VERI.vstupy, 'polievka')).toBe(-1);                                       // nobody was shown anything, so she never wrote it
  });
  test('keď dieťa už nič nespraví, deň sa dohrá sám; dohraný deň ostane, aký je', () => {
    const r = new Ruka().az('zlava'), s = dohraj(MALY, r.s); expect(s).toEqual(r.doKonca().s); expect(dohraj(MALY, s)).toBe(s);
    const bezKonca = structuredClone(MALY); bezKonca.spravy = bezKonca.spravy.filter(m => m.typ !== 'koniec'); expect(dohraj(bezKonca, zaciatok(bezKonca, 'Miki'))).toMatchObject({ koniec: false, front: [], cas: 605 });
  });
});

describe('meno činu', () => {
  test.each<[Udalost, string]>([
    [odpoved('chut', 'kusok', 3), 'odpoved:chut:kusok'], [ukaz('zlava', 'mama'), 'ukaz:zlava:mama'], [preposli('zlava', 'kubo'), 'preposli:zlava:kubo'], [urob('stranka:zlava:vyplnit'), 'stranka:zlava:vyplnit'],
    [DALEJ, 'dalej'], [otvor('ela'), 'otvor'], [POLOZ, 'poloz'], [ZDVIHNI, 'zdvihni'],
  ])('%j je „%s“', (e, k) => { expect(kluc(e)).toBe(k); });
  test('vzor je začiatok mena po celých častiach; hviezdička je hocijaká časť', () => {
    const v = (vzor: string): boolean => pasuje(vzor, 'ukaz:zlava:mama');
    expect(['ukaz', 'ukaz:zlava', 'ukaz:zlava:mama', 'ukaz:*:mama', '*'].map(v)).toEqual([true, true, true, true, true]);
    expect(['uka', 'ukaz:zlav', 'ukaz:mama', 'ukaz:*:kubo', 'ukaz:zlava:mama:este', 'preposli'].map(v)).toEqual([false, false, false, false, false, false]);
  });
});

describe('ten istý deň ešte raz a inak', () => {
  test('čo s uzlom nesúvisí, dieťa spraví znova a pri tej istej správe; čo k uzlu patrí, nie', () => {
    const v = znova(ZLAVA, [ukaz('zlava', 'mama')]);
    expect(ciny(VERI.vstupy)).toEqual(['kolac-2 → odpoved:chut:cely', 'mlieko → odpoved:lyzica:velka', 'mlieko → odpoved:pohar:dva', 'zlava → uloz:zlava', 'zlava → odkaz:zlava', 'zlava → stranka:zlava:vyplnit', 'neskoro → ukaz:neskoro:ela',
      'nula → nahlas:zlava', 'foto → zblizka:foto', 'foto → otvor', 'hlas → blokuj:zlava', 'hlas → prehraj:hlas', 'ziadost → ziadost:tomas:zablokovat']);
    expect(ciny(v.vstupy)).toEqual(['kolac-2 → odpoved:chut:cely', 'mlieko → odpoved:lyzica:velka', 'mlieko → odpoved:pohar:dva', 'zlava → ukaz:zlava:mama', 'zlava → uloz:zlava',
      'nula → nahlas:zlava', 'foto → zblizka:foto', 'foto → otvor', 'hlas → prehraj:hlas', 'ziadost → ziadost:tomas:zablokovat']);
    expect(v.stav.koniec).toBe(true); expect(v.stav.fakty.dospely).toBe(true); expect(v.stav.fakty).not.toHaveProperty('udaje');
  });
  test('správa, ktorá v druhej verzii nepríde, nezanechá ani to, čo dieťa spravilo po nej', () => {
    const v = znova(ZLAVA, [ukaz('zlava', 'mama')]); expect(prisli(VERI.s)).toContain('neskoro'); expect(prisli(v.stav)).not.toContain('neskoro'); expect(v.stav.fakty).not.toHaveProperty('ukaz:neskoro:ela');
  });
  test('čo v druhej verzii nedáva zmysel, sa vynechá', () => {
    const v = znova(CHUT, [odpoved('chut', 'kusok')]); expect(v.vstupy.map(kluc)).not.toContain('odpoved:lyzica:velka');     // nobody asked about a spoon this time
    expect(ciny(v.vstupy).slice(0, 3)).toEqual(['kolac-2 → odpoved:chut:kusok', 'mlieko → odpoved:pohar:dva', 'zlava → uloz:zlava']); expect(v.stav.fakty).toMatchObject({ chut: 'kusok', udaje: true, 'ukaz:neskoro:ela': true });
  });
  test('kým dieťa hrá inak, deň beží ďalej; čo patrilo k správam, ktoré medzitým prišli, spraví hneď potom', () => {
    const od = indexPo(MALY, 'Miki', VERI.vstupy, 'zlava'), inak = new Ruka().rob(...VERI.vstupy.slice(0, od), ukaz('zlava', 'mama')).az('foto').vstupy.slice(od), v = znova(ZLAVA, inak);
    expect(v.vstupy.slice(0, od + inak.length)).toEqual([...VERI.vstupy.slice(0, od), ...inak]);
    expect(ciny(v.vstupy).slice(3)).toEqual(['zlava → ukaz:zlava:mama', 'foto → uloz:zlava', 'foto → nahlas:zlava', 'foto → zblizka:foto', 'foto → otvor', 'hlas → prehraj:hlas', 'ziadost → ziadost:tomas:zablokovat']);
  });
  /* the same small day with one more thing to say to Mama, and with other words when she picks up again */
  const VOLA = structuredClone(MALY); VOLA.uzly.find(u => u.id === 'hovor-mama')!.odpovede.push({ id: 'heslo', text: 'Mám to vyplnené.', ak: { fakt: 'udaje' }, ucinky: [{ naplanuj: 'ahoj', o: '+0' }] });
  VOLA.spravy.push({ id: 'zas', od: 'mama', vlakno: 'hovor-mama', text: 'Zase ty? Dobre.', ucinky: [{ uzol: 'hovor-mama' }] }); VOLA.pravidla.find(p => p.na === 'volaj:mama')!.raz = true; VOLA.pravidla.push({ na: 'volaj:mama', ucinky: [{ naplanuj: 'zas', o: '+0' }] });
  const volaj = (r: Ruka, zdvihla: string, ...e: Udalost[]): Ruka => r.rob(urob('volaj:mama')).az(zdvihla).rob(...e), HESLO = odpoved('hovor-mama', 'heslo'), NIC = odpoved('hovor-mama', 'nic');
  const inakVola = (r: Ruka, kluce = ZLAVA.kluce): string[] => { const v = vetva(VOLA, 'Miki', r.vstupy, { ...ZLAVA, kluce }, [ukaz('zlava', 'mama')]); expect(v.stav.fakty.hovor ?? null).toBeNull(); expect(prehraj(VOLA, 'Miki', v.vstupy)).toEqual(v.stav); const q = new Ruka(VOLA); let po = ''; return v.vstupy.flatMap(e => { q.rob(e); if (e.u !== 'dalej') return [`${po} → ${kluc(e)}`]; for (const d of q.deje) if (d.d === 'prislo') po = d.zapis.id; return []; }).filter(t => /volaj|hovor-|zavesit/.test(t)); };
  test('kto v druhej verzii nemá čo povedať, nevolá, a linka ostane voľná', () => {
    const r = volaj(volaj(new Ruka(VOLA).az('zlava').rob(urob('stranka:zlava:vyplnit')), 'halo', HESLO).az('foto'), 'zas', NIC).doKonca(); expect(r.s.fakty.udaje).toBe(true);
    expect(inakVola(r)).toEqual(['foto → volaj:mama', 'halo → odpoved:hovor-mama:nic']);                              // the second call is the first one now, so she picks up with other words
  });
  test('kto má čo povedať, volá a povie to; kto zložil bez slova, zloží aj teraz', () => {
    expect(inakVola(volaj(volaj(new Ruka(VOLA).az('zlava'), 'halo', NIC).az('foto'), 'zas', urob('zavesit')).doKonca())).toEqual(['zlava → volaj:mama', 'halo → odpoved:hovor-mama:nic', 'foto → volaj:mama', 'zas → zavesit']);
  });
  test('kto na už otvorenej linke nemá v druhej verzii čo povedať, zloží, a neskôr sa dovolá', () => {
    const zdvihla = (): Ruka => new Ruka(VOLA).az('mlieko').rob(urob('volaj:mama')).az('zlava').rob(urob('stranka:zlava:vyplnit'));
    expect(inakVola(zdvihla().rob(HESLO).az('foto').rob(urob('volaj:ela')).doKonca())).toEqual(['mlieko → volaj:mama', 'zlava → zavesit', 'foto → volaj:ela']);
    expect(inakVola(volaj(zdvihla().rob(urob('zavesit')).az('foto'), 'zas', urob('zavesit')).doKonca())).toEqual(['mlieko → volaj:mama', 'zlava → zavesit', 'foto → volaj:mama', 'zas → zavesit']);
  });
  test('kto nechal linku otvorenú, ten ju v druhej verzii na konci dňa zavesí', () => { const r = new Ruka(VOLA).az('zlava').rob(urob('volaj:mama')).doKonca(); expect(r.s.fakty.hovor).toBe('mama'); expect(inakVola(r).at(-1)).toMatch(/→ zavesit$/); });
  test('ak k uzlu patrí to, čo sa povedalo po telefóne, patrí k nemu aj ten hovor', () => { expect(inakVola(volaj(new Ruka(VOLA).az('zlava'), 'halo', NIC).doKonca(), [...ZLAVA.kluce, 'odpoved:hovor-mama'])).toEqual([]); });
  test('kto sa rozhodne rovnako, zažije ten istý deň', () => { const v = znova(CHUT, [odpoved('chut', 'cely', 4)]); expect(v.vstupy).toEqual(VERI.vstupy); expect(v.stav).toEqual(VERI.s); });
  test('druhá verzia je tiež deň: zo svojich činov sa prehrá do toho istého stavu', () => {
    for (const [uzlik, inak] of [[ZLAVA, []], [ZLAVA, [ukaz('zlava', 'mama'), DALEJ, DALEJ]], [ZLAVA, [urob('blokuj:zlava'), POLOZ]], [CHUT, []], [CHUT, [urob('fotka:drobky:partia')]]] as [typeof CHUT, Udalost[]][]) {
      const v = znova(uzlik, inak); expect(prehraj(MALY, 'Miki', v.vstupy)).toEqual(v.stav); expect(v.stav.koniec).toBe(true);
    }
  });
});
