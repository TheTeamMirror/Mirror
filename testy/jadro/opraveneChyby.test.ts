/* Bugs these tests once found in jadro/. All of them are repaired; every test here guards one repair, so that none comes back. */
import { describe, expect, test } from 'vitest';
import type { Den, Sprava, Uzol } from '../../jadro/typy.ts';
import { vetva } from '../../jadro/beh.ts';
import { skontroluj } from '../../jadro/kontrola.ts';
import { osDna } from '../../jadro/vecer.ts';
import { DALEJ, MALY, odpoved, prisli, Ruka, ukaz, urob } from './malyDen.ts';

const inak = (zmen: (d: Den) => void): Den => { const d = structuredClone(MALY); zmen(d); return d; };
const sprava = (d: Den, id: string): Sprava => [...d.predtym, ...d.spravy].find(m => m.id === id)!, uzol = (d: Den, id: string): Uzol => d.uzly.find(u => u.id === id)!, odpovedU = (d: Den, u: string): Uzol['odpovede'][0] => uzol(d, u).odpovede[0];

describe('beh.ts: kto sa rozhodne rovnako, má zažiť ten istý deň', () => {
  const [, ZLAVA] = MALY.vecer.uzliky, rovnako = (r: Ruka): void => { const v = vetva(MALY, 'Miki', r.vstupy, { ...ZLAVA, kluce: [] }, []); expect(v.vstupy).toEqual(r.vstupy); expect(v.stav).toEqual(r.s); };
  test('aj keď tá istá správa príde dvakrát', () => {
    const r = new Ruka().az('zlava').rob(ukaz('kolac-1', 'mama'), DALEJ).rob(urob('uloz:zlava')).az('foto').rob(ukaz('kolac-2', 'mama'), DALEJ); expect(prisli(r.s).filter(id => id === 'pekne')).toHaveLength(2); rovnako(r.rob(urob('zblizka:foto')).doKonca());
  });
  test('aj keď niečo spraví, kým mu len niekto píše', () => { rovnako(new Ruka().az('zlava').rob(urob('volaj:ela'), DALEJ, urob('uloz:zlava')).doKonca()); });
  /* not a corner case: the evening starts only when the phone is laid down after the end, so every real day has something behind its end */
  test('aj keď niečo spraví až po konci dňa', () => { rovnako(new Ruka().az('zlava').doKonca().rob(urob('uloz:zlava'))); });
  /* mama is asked ten minutes later than the first time, so her answer comes later too, and what the child did with it must wait for it */
  test('čo dieťa spravilo s odpoveďou, spraví s ňou aj vtedy, keď príde o desať minút neskôr', () => {
    const r = new Ruka().az('zlava').rob(ukaz('zlava', 'mama')).az('polievka').rob(ukaz('polievka', 'kubo'), urob('uloz:polievka')).doKonca(), neskor = { ...ZLAVA, sprava: 'zlava' };
    const v = vetva(MALY, 'Miki', r.vstupy, neskor, [DALEJ, DALEJ, DALEJ, DALEJ, ukaz('zlava', 'mama')]); expect(v.vstupy).toEqual(expect.arrayContaining([ukaz('polievka', 'kubo'), urob('uloz:polievka')])); expect(v.stav.koniec).toBe(true);
  });
  test('uzol na správe, ktorá v ten deň neprišla, na ňom nič nezmení', () => {
    const r = new Ruka().doKonca(), v = vetva(MALY, 'Miki', r.vstupy, { ...ZLAVA, sprava: 'polievka' }, [urob('uloz:zlava')]); expect(v.vstupy).toEqual(r.vstupy);
  });
});

describe('stroj.ts', () => {
  const halo2: Sprava = { id: 'halo-2', od: 'mama', vlakno: 'hovor-mama', text: 'Počuješ ma?' };
  test('kto povie do telefónu dve vety naraz, povie ich v tom poradí, v akom sú napísané', () => {
    const d = inak(x => { x.spravy.push(halo2); x.pravidla.find(p => p.na === 'volaj:mama')!.ucinky.push({ naplanuj: 'halo-2', o: '+0' }); }); expect(prisli(new Ruka(d).az('mlieko').rob(urob('volaj:mama'), DALEJ, DALEJ).s).slice(-2)).toEqual(['halo', 'halo-2']);
  });
  test('veta, ktorú má do telefónu povedať o pol hodiny, nezaznie hneď', () => {
    const d = inak(x => { x.spravy.push(halo2); x.pravidla.find(p => p.na === 'volaj:mama')!.ucinky.push({ naplanuj: 'halo-2', o: '+30' }); }); expect(new Ruka(d).az('mlieko').rob(urob('volaj:mama')).az('halo-2').s.cas).toBeGreaterThan(519);
  });
  test('kto mal odpovedať skôr, odpovie skôr, aj keď dieťa medzitým niekomu volalo', () => { expect(prisli(new Ruka().az('mlieko').rob(ukaz('mlieko', 'kubo'), urob('volaj:ela')).az('muka').s).slice(-2)).toEqual(['podpis', 'muka']); });
  test('odpoveď nevedie k otázke, ktorej podmienka neplatí', () => {
    const d = inak(x => { uzol(x, 'lyzica').ak = { prislo: 'foto' }; }); expect(new Ruka(d).az('kolac-2').rob(odpoved('chut', 'cely')).s.uzly).toEqual({});
  });
  test('kto sa opýta znova, čaká na odpoveď znova celý čas', () => {
    const d = inak(x => { odpovedU(x, 'ela-1').ucinky.push({ uzol: 'chut' }); }), r = new Ruka(d).az('kolac-2').rob(odpoved('chut', 'kusok')).az('kusok').rob(odpoved('ela-1', 'robis')); expect(r.s.uzly).toEqual({ partia: 'chut' }); expect(r.az('roh').s.cas).toBeGreaterThan(487);
  });
});

describe('vecer.ts', () => {
  test('kto to vidí druhý raz, nie je ďalší človek', () => {
    const r = new Ruka().az('zlava').rob(ukaz('zlava', 'mama'), ukaz('zlava', 'mama')); expect(osDna(MALY, r.s).filter(x => x.druh === 'spolu').map(x => x.robi)).toEqual(['Odvtedy ste na to dvaja.', 'Odvtedy ste na to dvaja.']);
  });
});

describe('kontrola.ts', () => {
  const po = (zmen: (d: Den) => void): string[] => skontroluj(inak(zmen)), mama = (t: string): string[] => po(d => { sprava(d, 'mlieko').text = t; }), odpovie = (t: string): string[] => po(d => { odpovedU(d, 'chut').text = t; });
  /* what used to slip through */
  test.each(['Nahá pravda. Mama', 'Chodil po dome nahý. Mama', 'Majú tam nahé sochy. Mama'])('sem to nepatrí: „%s“', t => { expect(mama(t)).toEqual([`mlieko: sem to nepatrí: „${t}“`]); });
  test.each(['zabudla som', 'uz som prisla', 'spadla som', 'stihla som to', 'som hladna'])('prezrádza rod: „%s“', t => { expect(odpovie(t)).toEqual([`chut/kusok: prezrádza rod: „${t}“`]); });
  test.each(['Čoskoro príde. Mama', 'Vráť sa domov. Mama'])('toto telefón nehovorí: „%s“', t => { expect(mama(t)).toEqual([`mlieko: toto telefón nehovorí: „${t}“`]); });
  test.each(['Bolo to na Instagrame. Mama', 'Je to v Lidli. Mama', 'Bola to v Tescu. Mama'])('skutočná značka: „%s“', t => { expect(mama(t)).toEqual([`mlieko: skutočná značka: „${t}“`]); });
  test.each(['0905-123-456', '055 123 45 67', '02/1234 5678', '421905123456'])('telefónne číslo %s', c => { expect(mama(`Volaj ${c}. Mama`)).toEqual([`mlieko: telefónne číslo: „Volaj ${c}. Mama“`]); });
  test.each(['https://kolace.ru/x', 'http://zla.adresa', 'kolace.blog'])('skutočná adresa %s', a => { expect(mama(`Pozri ${a} Mama`)).toEqual([`mlieko: skutočná adresa: ${a}`]); });
  test('časti, ktoré pokryjú len začiatok správy, nedávajú dohromady jej text', () => { expect(po(d => { sprava(d, 'mlieko').casti = [{ t: 'Mlieko je v chladničke.', robi: 'Radí.' }]; })).toEqual(['mlieko: časti nedávajú dohromady text správy']); });
  test('na písanie sa čakať nedá, lebo v zázname nikdy nie je', () => { expect(po(d => { d.spravy.push({ id: 'nova', od: 'ela', vlakno: 'ela', text: 'je tam niekto', po: ['nedviha'] }); })).toEqual(['nova: k tejto správe nevedie žiadna cesta']); });
  test('nula bez odpočtu nikdy nenastane, a teda k ničomu nevedie', () => { expect(po(d => { delete sprava(d, 'zlava').odpocet; sprava(d, 'zlava').casti!.pop(); })).toEqual(['vychladol: k tejto správe nevedie žiadna cesta']); });
  /* what used to be stopped and is fine */
  test.each(['Kúp si malú múku. Mama', 'Je to len visačka. Mama', 'Nemá to metať. Mama', 'Pozrelo to 100450 ľudí. Mama'])('v poriadku: „%s“', t => { expect(mama(t)).toEqual([]); });
});
