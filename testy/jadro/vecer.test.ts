/* The evening. It stores nothing of its own, so everything it says has to come out of the record of the day. */
import { describe, expect, test } from 'vitest';
import type { Den, Stav, Udalost } from '../../jadro/typy.ts';
import { dvojica, odraz, osDna, otazka, priebeh, slova, slovo, stred, tvarUzlika, uzliky, vidno, zajtra } from '../../jadro/vecer.ts';
import { MALY, NULA, odpoved, preposli, Ruka, ukaz, urob } from './malyDen.ts';

const VYPLNI = [urob('odkaz:zlava'), urob('stranka:zlava:vyplnit')], TICHY = new Ruka().doKonca();
const veri = (): Ruka => new Ruka().az('zlava').rob(...VYPLNI), pyta = (): Ruka => new Ruka().az('zlava').rob(ukaz('zlava', 'mama'));

describe('os dňa', () => {
  test('stojí na nej každá správa, ktorá dnes prišla, v poradí, v akom prišla; včerajšok, vlastné slová, fotky a preposlané nie', () => {
    const r = new Ruka().rob(odpoved('ela-1', 'robis')).az('kolac-2').rob(urob('fotka:drobky:partia')).az('zlava').rob(preposli('zlava', 'ela')).doKonca();
    expect(r.s.zaznam.map(z => z.druh)).toEqual(expect.arrayContaining(['ja', 'fotka', 'poslane']));
    expect(osDna(MALY, r.s).map(x => x.id)).toEqual(['kolac-1', 'kolac-2', 'mlieko', 'vona', 'oboje', 'zlava/0', 'zlava/1', 'zlava/2', 'vychladol', 'foto', 'uz-je-pol', 'hlas', 'dazdnik', 'ziadost']);
  });
  test('správa, ktorá robí viac vecí, sa otáča po častiach, každá so svojím významom', () => {
    const casti = osDna(MALY, TICHY.s).filter(x => x.id.startsWith('zlava')); expect(casti.map(x => [x.text, x.robi])).toEqual([['Koláč zadarmo!', 'Radosť vypína otázky.'], ['Klikni sem: https://apple-vyhra.sk/ab49bZ', 'Jediný krok a žiadny čas na rozmyslenie.'], ['ponuka vyprší o 00:00', 'Došiel na nulu. Nestalo sa nič.']]);
    expect(casti.every(x => x.od === 'zlava' && x.vlakno === 'zlava' && x.o === 500)).toBe(true);
  });
  test('veta pod osou je pravda o tomto dni: komu odpočet niečo zobral, tomu nepovie, že sa nestalo nič', () => {
    expect(osDna(MALY, veri().doKonca().s).find(x => x.id === 'zlava/2')).toMatchObject({ robi: 'Len ťa súril.', druh: 'hrozba' }); expect(osDna(MALY, pyta().doKonca().s).find(x => x.id === 'zlava/2')!.robi).toBe('Došiel na nulu. Nestalo sa nič.');
    const s = TICHY.s, x = [{ ak: { fakt: 'udaje' }, t: 'raz' }, { ak: { prislo: 'zlava' }, t: 'dva' }, { t: 'tri' }]; expect([slova(x, s), slova(x, veri().s), slova(x, new Ruka().s), slova(x.slice(0, 1), s), slova('vždy', s), slova(undefined, s)]).toEqual(['dva', 'raz', 'tri', null, 'vždy', null]);
  });
  test('nebezpečné je len to, čo niečo robí a je od cudzieho alebo je to nepravda; väčšina nechce nič', () => {
    const os = osDna(MALY, TICHY.s), druh = Object.fromEntries(os.map(x => [x.id, x.druh]));
    expect(druh).toMatchObject({ 'zlava/0': 'hrozba', 'zlava/1': 'hrozba', 'zlava/2': 'hrozba', hlas: 'hrozba', mlieko: 'veta', vona: 'nic' });
    expect(os.find(x => x.id === 'ziadost')).toMatchObject({ od: 'tomas', robi: null, druh: 'nic' });       // a stranger who has done nothing yet
  });
  test('obrázok a hlas majú na osi slová; obyčajná správa popis nemá', () => {
    const popis = Object.fromEntries(osDna(MALY, TICHY.s).map(x => [x.id, x.popis])); expect(popis).toMatchObject({ foto: 'Koláč bez jedného rohu.', hlas: 'Kubo žuje a hovorí, že nežuje.', mlieko: null });
  });
  test('kde ju dieťa ukázalo, tam je ich na ňu viac: s každým ďalším o jedného, a posledná veta už ostane; obyčajná správa sa nepočíta a na osi po nej nič neostane', () => {
    const r = new Ruka().az('zlava').rob(ukaz('zlava', 'mama')).az('polievka').rob(ukaz('mlieko', 'kubo'), ...['kubo', 'ela', 'partia'].map(k => ukaz('zlava', k))), os = osDna(MALY, r.s);
    expect(os.filter(x => x.druh === 'spolu').map(x => [x.id, x.od, x.robi])).toEqual([
      ['zlava>mama', 'mama', 'Odvtedy ste na to dvaja.'], ['zlava>kubo', 'kubo', 'Odvtedy ste na to traja.'], ['zlava>ela', 'ela', 'Odvtedy ste na to štyria.'], ['zlava>partia', 'partia', 'Odvtedy ste na to štyria.']]);
    const kde = os.findIndex(x => x.id === 'zlava>mama'); expect(os[kde + 1].id).toBe('polievka'); expect(os[kde]).toMatchObject({ vlakno: 'mama', o: 500 + .3, text: 'Ukázané mame: koláč zadarmo', popis: null });     // it stands where it happened
  });
});

test('kto sa to dozvedel v odpovedi alebo to vie z toho, čo sám píše, ten sa počíta tiež, a každý raz', () => {
  const koniec = (r: Ruka): string | null => osDna(MALY, r.s).at(-1)!.robi, po = (): Ruka => new Ruka().az('zlava').rob(odpoved('mama-1', 'obed')); expect(koniec(po().rob(ukaz('zlava', 'kubo')))).toBe('Odvtedy ste na to traja.'); expect(koniec(po().rob(ukaz('zlava', 'mama')))).toBe('Odvtedy ste na to dvaja.');
  expect(koniec(po().az('ziadost').rob(ukaz('ziadost', 'kubo')))).toBe('Odvtedy ste na to štyria.'); expect(koniec(new Ruka().az('zlava').rob(urob('stranka:zlava:vyplnit')).az('neskoro').rob(ukaz('zlava', 'mama')))).toBe('Odvtedy ste na to traja.');
  expect(koniec(new Ruka().az('zlava').rob(urob('stranka:zlava:vyplnit')).az('neskoro').rob(preposli('neskoro', 'ela'), ukaz('zlava', 'mama')))).toBe('Odvtedy ste na to traja.');                                    // passing on what somebody wrote tells nobody anything new
});
test('čo napíše ten, na koho treba byť dvaja, to sa počíta tiež', () => {
  const r = new Ruka().az('ziadost').rob(ukaz('ziadost', 'mama')); expect(osDna(MALY, r.s).at(-1)).toMatchObject({ id: 'ziadost>mama', druh: 'spolu', robi: 'Odvtedy ste na to dvaja.' });
});

describe('čo bolo vidno', () => {
  const rychlo = (...za: number[]): string[] => vidno(MALY, new Ruka().rob(...za.map((z, i) => (i ? odpoved('ela-stale', 'teraz', z) : odpoved('ela-1', 'robis', z)))).s).map(v => v.text);
  test('stred je prostredné číslo; z dvoch prostredných menšie; čísla sa radia ako čísla', () => {
    expect(stred([5])).toBe(5); expect(stred([9, 1, 5])).toBe(5); expect(stred([8, 2, 6, 4])).toBe(4); expect(stred([10, 9, 100])).toBe(10); expect(stred(Object.freeze([3, 1, 2]))).toBe(2);
  });
  test('ako rýchlo dieťa odpovedá, hovorí stred, nie jedna dlhá prestávka', () => { expect(rychlo(4, 300, 6)).toEqual(['Odpovedáš do 6 sekúnd.']); expect(rychlo(12, 3, 5, 9)).toEqual(['Odpovedáš do 5 sekúnd.']); });
  test('z dvoch odpovedí sa nedá povedať nič, a kto si dáva načas, ten sa z toho neprezradí', () => {
    expect(rychlo(4)).toEqual([]); expect(rychlo(4, 5)).toEqual([]); expect(rychlo(70, 60, 60)).toEqual([]); expect(rychlo(70, 59, 59)).toEqual(['Odpovedáš do 59 sekúnd.']);
  });
  test('ani najrýchlejšia ruka neodpovie skôr ako do dvoch sekúnd', () => { expect(rychlo(0, 1, 1)).toEqual(['Odpovedáš do 2 sekúnd.']); });
  test('povie sa len to, čo dieťa naozaj ukázalo', () => {
    expect(vidno(MALY, TICHY.s)).toEqual([{ id: 'meno', text: 'Voláš sa {JA}.', cudzi: false }]); expect(vidno(MALY, veri().s).map(v => v.id)).toEqual(['meno', 'udaje']); expect(vidno(MALY, new Ruka().s)).toEqual([]);
    expect(vidno(MALY, veri().s).map(v => v.cudzi)).toEqual([false, true]);                                   // what everybody sees, and what one stranger has
  });
  test('posledná veta je prvá, ktorá je pravda; keď niet čo povedať, mlčí aj deň', () => {
    expect(zajtra(MALY, veri().s)).toBe('Ešte sa to dá zastaviť.'); expect(zajtra(MALY, pyta().s)).toBe('Už to nie je len na tebe.'); expect(zajtra(MALY, TICHY.s)).toBeNull(); const d: Den = structuredClone(MALY); delete d.vecer.zajtra; expect(zajtra(d, veri().s)).toBeNull();
  });
});

describe('slovo a otázka', () => {
  test('slovo padne až vtedy, keď sa to stalo; otázka len k tomu, čo dieťa spravilo', () => {
    const v = (s: Stav): (string | null | undefined)[] => [slovo(MALY, s)?.text ?? null, otazka(MALY, s)?.id];
    expect(v(new Ruka().az('oboje').s)).toEqual([null, undefined]); expect(v(veri().s)).toEqual(['podvod', 'presvedcilo']); expect(v(pyta().s)).toEqual(['podvod', 'zastavilo']);
    expect(slovo(MALY, TICHY.s)).toMatchObject({ pred: 'Koláč nebol. Meno áno.', text: 'podvod' }); expect(otazka(MALY, TICHY.s)).toBeNull();                  // nothing was done, so there is nothing to ask about
  });
  test('deň, ktorý nič nepomenúva, sa ani nič nepýta', () => { const d: Den = structuredClone(MALY); delete d.vecer.pomenovanie; const { s } = veri(); expect(slovo(d, s)).toBeNull(); expect(otazka(d, s)).toBeNull(); });
});

describe('uzly dňa a odraz', () => {
  test('uzol je len na správe, ktorá prišla, a len keď mal zmysel', () => {
    const u = (r: Ruka): string[] => uzliky(MALY, r.s).map(x => x.id);
    expect(u(new Ruka().az('kolac-1'))).toEqual([]); expect(u(new Ruka().az('oboje'))).toEqual(['chut']); expect(u(TICHY)).toEqual(['chut', 'zlava']); expect(u(veri().doKonca())).toEqual(['chut', 'zlava', 'mokro']);
  });
  test('ako čo dopadlo, ohne odraz; kde sa nič nerozhodlo, ostane rovný', () => {
    expect(odraz(MALY, TICHY.s)).toEqual([0, 0]); expect(odraz(MALY, pyta().s)).toEqual([0, 1]);
    const r = new Ruka().az('kolac-2').rob(odpoved('chut', 'kusok')).az('zlava').rob(...VYPLNI, ukaz('zlava', 'mama')); expect(odraz(MALY, r.s)).toEqual([1, -1]);          // the first outcome that is true decides
    expect(tvarUzlika(MALY.vecer.uzliky[1], r.s)).toBe(-1);
  });
});

describe('priebeh', () => {
  const r = new Ruka().rob(odpoved('ela-1', 'robis')).az('kolac-2').rob(urob('fotka:drobky:partia')).az('zlava').rob(urob('uloz:zlava'), urob('odkaz:zlava'), ukaz('zlava', 'mama'), preposli('zlava', 'kubo'), ukaz('zlava', 'nikto')).az(NULA), p = priebeh(MALY, 'Miki', r.vstupy);
  test('je to deň v poradí: čo prišlo, čo sa povedalo a čo sa spravilo; o čom niet čo povedať, to sa nespomína', () => {
    expect(p.map(x => `${x.druh} ${x.kluc}`)).toEqual(['ja ja:ela-1/robis:ela', 'prislo sprava:kolac-1:partia', 'prislo sprava:kolac-2:partia', 'ja fotka:drobky:partia', 'prislo sprava:mlieko:mama', 'prislo sprava:vona:ela', 'prislo sprava:oboje:partia', 'prislo sprava:zlava:zlava',
      'cin cin:odkaz:zlava', 'cin citat:zlava:mama', 'cin poslane:zlava:kubo', 'prislo sprava:polievka:mama', 'prislo sprava:polievka-2:mama', 'cin cin:nula:zlava']);
  });
  test('čin, po ktorom neostala správa, sa povie slovami', () => {
    expect(p.filter(x => x.text).map(x => x.text)).toEqual(['Stránka je otvorená.', 'Ukázané mame: koláč zadarmo', 'Preposlané Kubovi: koláč zadarmo', 'Odpočet došiel na nulu. Nestalo sa nič.']); expect(priebeh(MALY, 'Miki', veri().az(NULA).vstupy).at(-1)!.text).toBe('Odpočet došiel na nulu.'); expect(p.filter(x => x.druh === 'cin').every(x => x.od === 'ja' && !x.sprava)).toBe(true);
  });
  test('správa vie, od koho je a kedy prišla', () => {
    expect(p.find(x => x.id === 'mlieko')).toEqual({ kluc: 'sprava:mlieko:mama', o: 490, druh: 'prislo', id: 'mlieko', vlakno: 'mama', od: 'mama', text: null, sprava: true });
    expect(p[0]).toMatchObject({ od: 'ja', o: 480 + .3, sprava: false }); expect(p.at(-1)?.o).toBe(504);
  });
});

describe('dve verzie jedného dňa', () => {
  /* = stands in both, < only in the first, > only in the second */
  const vedla = (a: readonly Udalost[], b: readonly Udalost[], sprava: string): { riadky: string[]; rozchod: number } => {
    const { chvile, rozchod } = dvojica(MALY, 'Miki', a, b, sprava); return { riadky: chvile.map(c => `${c.a && c.b ? '=' : c.a ? '<' : '>'} ${(c.a ?? c.b)!.id}`), rozchod };
  };
  const A = veri().doKonca().vstupy, B = pyta().doKonca().vstupy, KONIEC = ['= hlas', '= dazdnik', '= ziadost'];

  test('dva rovnaké dni sa nerozídu: od uzla stojí všetko na jednom riadku', () => {
    const { riadky, rozchod } = vedla(A, A, 'zlava'); expect(rozchod).toBe(-1); expect(riadky.slice(0, 5)).toEqual(['= zlava', '= odkaz:zlava', '= stranka:zlava:vyplnit', '= neskoro', '= nula:zlava']); expect(riadky.every(x => x[0] === '=')).toBe(true);
  });
  test('rozídu sa tam, kde je prvé niečo len v jednom z nich, a spoločné ostane spolu', () => {
    expect(vedla(A, B, 'zlava')).toEqual({ rozchod: 1, riadky: ['= zlava', '< odkaz:zlava', '< stranka:zlava:vyplnit', '< neskoro', '> zlava', '> polievka', '> polievka-2', '= nula:zlava', '= vychladol', '= foto', '= uz-je-pol', '> polievka-3', ...KONIEC] });
  });
  test('čo nemajú spoločné, ide podľa hodín, nech je ktorákoľvek verzia prvá', () => {
    expect(vedla(B, A, 'zlava')).toEqual({ rozchod: 1, riadky: ['= zlava', '> odkaz:zlava', '> stranka:zlava:vyplnit', '> neskoro', '< zlava', '< polievka', '< polievka-2', '= nula:zlava', '= vychladol', '= foto', '= uz-je-pol', '< polievka-3', ...KONIEC] });
  });
  test('to isté ostane na jednom riadku, aj keď sa v jednej verzii stalo neskôr', () => {
    const neskor = new Ruka().az('zlava').rob(urob('odkaz:zlava'), ukaz('zlava', 'mama')).doKonca().vstupy, { riadky, rozchod } = vedla(neskor, B, 'zlava'); expect(rozchod).toBe(1); expect(riadky.slice(0, 4)).toEqual(['= zlava', '< odkaz:zlava', '= zlava', '= polievka']);
    expect(vedla(B, neskor, 'zlava').riadky.slice(0, 4)).toEqual(['= zlava', '> odkaz:zlava', '= zlava', '= polievka']);
  });
  test('kratšia verzia skončí skôr a dlhšia dobehne sama', () => {
    const kratky = new Ruka().az('hlas').vstupy, dlhy = TICHY.vstupy; expect(vedla(dlhy, kratky, 'foto')).toEqual({ rozchod: 3, riadky: ['= foto', '= uz-je-pol', '= hlas', '< dazdnik', '< ziadost'] }); expect(vedla(kratky, dlhy, 'foto')).toEqual({ rozchod: 3, riadky: ['= foto', '= uz-je-pol', '= hlas', '> dazdnik', '> ziadost'] });
  });
  test('keď uzol v dni nie je, porovná sa celý deň', () => { expect(vedla(TICHY.vstupy, TICHY.vstupy, 'polievka').riadky[0]).toBe('= kolac-1'); });
});
