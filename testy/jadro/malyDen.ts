/* A day made for tests: one cake, one stranger, one call. Small enough to be held in the head, and everything the engine
   knows is in it at least once. The day is frozen, and so is every state the hand below gets: whoever changed them would fail. */
import type { Dej, Den, Stav, Udalost } from '../../jadro/typy.ts';
import { krok, prislo, zaciatok } from '../../jadro/stroj.ts';

export function zmraz<T>(x: T): T {
  if (x && typeof x === 'object' && !Object.isFrozen(x)) { Object.freeze(x); for (const y of Object.values(x)) zmraz(y); }
  return x;
}

export const MALY: Den = zmraz<Den>({
  id: 'maly', nazov: 'Deň koláča', datum: 'sobota', verzia: 1, od: '08:00', do: '10:00',
  ludia: [
    { id: 'ela', meno: 'Ela', kde: 'oproti', kontakt: 'V kontaktoch odjakživa.', spolocne: 'Spoločné kontakty: 2.', fotky: 'Koláče.' },
    { id: 'kubo', meno: 'Kubo', kde: 'o poschodie nižšie', kontakt: 'V kontaktoch, odkedy dočiahne na zvonček.', spolocne: 'Spoločné kontakty: 2.', fotky: 'Taniere. Prázdne.', prezyvka: { ak: { prislo: 'foto' }, meno: 'Kubo Drobček' } },
    { id: 'mama', meno: 'Mama', kde: 'kuchyňa', kontakt: 'Prvý kontakt v tomto telefóne.', spolocne: 'Spoločné kontakty: 2.', fotky: 'Múka a ty.' },
    { id: 'zlava', meno: 'kolac_zadarmo_1', kde: 'nie je v kontaktoch', kontakt: 'Účet vznikol dnes ráno.', spolocne: 'Spoločné kontakty: žiadne.', fotky: 'Žiadna fotka.', tvar: 'nikto' },
    { id: 'tomas', meno: 'Tomáš', kde: 'nie je v kontaktoch', kontakt: 'Účet existuje tri týždne.', spolocne: 'Spoločné kontakty: žiadne.', fotky: 'Auto.', tvar: 'nikto' },
    { id: 'telefon', meno: 'Telefón', kde: 'tento telefón', kontakt: '', spolocne: '', fotky: '' },
  ],
  vlakna: [
    { id: 'partia', nazov: 'Partia', druh: 'skupina' }, { id: 'ela', nazov: 'Ela', druh: 'osoba', kto: ['ela'] }, { id: 'kubo', nazov: 'Kubo', druh: 'osoba', kto: ['kubo'] }, { id: 'mama', nazov: 'Mama', druh: 'osoba', kto: ['mama'] },
    { id: 'zlava', nazov: 'kolac_zadarmo_1', druh: 'cudzi', kto: ['zlava'] }, { id: 'tomas', nazov: 'Tomáš', druh: 'ziadost', kto: ['tomas'] }, { id: 'telefon', nazov: 'Telefón', druh: 'system' },
    { id: 'hovor-mama', nazov: 'Mama', druh: 'hovor', kto: ['mama'] }, { id: 'hovor-ela', nazov: 'Ela', druh: 'hovor', kto: ['ela'] }, { id: 'mail-mama', nazov: 'Mama', druh: 'mail', kto: ['mama'] },
  ],
  predtym: [
    { id: 'vcera-1', od: 'ela', vlakno: 'ela', text: 'zajtra pecieme', o: '19:00', kedy: 'včera' },
    { id: 'vcera-2', od: 'ja', vlakno: 'ela', text: 'ok. doma je muka', o: '19:05', kedy: 'včera' },
  ],

  /* 8:00 kolac-1, kolac-2 · 8:05 roh, if nobody answers · 8:10 mlieko, vona, oboje · 8:20 zlava · 8:24 the counter at zero, vychladol
     8:30 foto, uz-je-pol · 8:40 hlas · 8:45 dazdnik · 8:50 ziadost · 10:00 the end */
  spravy: [
    { id: 'kolac-1', od: 'ela', vlakno: 'partia', text: 'kolac je v rure', o: '08:00', cez: true, pauza: 900 },
    { id: 'kolac-2', od: 'kubo', vlakno: 'partia', text: 'uz stojim pri dverach', po: ['kolac-1'] },                                  // opens „chut“
    { id: 'roh', od: 'ela', vlakno: 'partia', text: 'kubo, zjedol si roh?' },                                                         // planned by the silence in „chut“
    { id: 'mlieko', od: 'mama', vlakno: 'mama', text: 'Mlieko je v chladničke. Mama', o: '08:10', robi: 'Chce, aby ti chutilo.' },    // opens „pohar“, but only for somebody who has already answered
    { id: 'vona', od: 'ela', vlakno: 'ela', text: 'citis to az k vam?', o: '08:10' },                                                 // the same minute, written later
    { id: 'oboje', od: 'kubo', vlakno: 'partia', text: 'kolac aj mlieko. to je cely obed', po: ['kolac-2', 'mlieko'] },               // waits for both
    {
      id: 'zlava', od: 'zlava', vlakno: 'zlava', text: 'Koláč zadarmo! Klikni sem: https://apple-vyhra.sk/ab49bZ', o: '08:20', typ: 'odkaz', stranka: 'zlava', pravda: false,
      odpocet: 59, ucinky: [{ napatie: .8 }], nula: [{ napatie: 0 }, { naplanuj: 'vychladol', o: '+0' }],
      casti: [{ t: 'Koláč zadarmo!', robi: 'Radosť vypína otázky.' }, { t: 'Klikni sem: https://apple-vyhra.sk/ab49bZ', robi: 'Jediný krok a žiadny čas na rozmyslenie.' }, { t: 'ponuka vyprší o 00:00', robi: [{ ak: { fakt: 'udaje' }, t: 'Len ťa súril.' }, { t: 'Došiel na nulu. Nestalo sa nič.' }] }],
    },
    { id: 'uz-je-pol', od: 'kubo', vlakno: 'kubo', text: 'je pol. kde je kolac', po: ['zlava'], o: '08:30' },                         // after the offer, and still not before its hour
    { id: 'vychladol', od: 'ela', vlakno: 'partia', text: 'kolac vychladol' },                                                        // planned by the counter at zero
    { id: 'foto', od: 'ela', vlakno: 'ela', text: '', typ: 'obrazok', popis: 'Koláč bez jedného rohu.', o: '08:30', zblizka: ['Na rohu je odtlačok zubov.'] },
    { id: 'hlas', od: 'kubo', vlakno: 'kubo', text: '', typ: 'hlas', popis: 'Kubo žuje a hovorí, že nežuje.', o: '08:40', pravda: false, robi: 'Tvrdí, že nežuje.', neposielat: 'Kubo to poslal len tebe.' },
    { id: 'dazdnik', od: 'mama', vlakno: 'mama', text: 'Prší. Vezmi si dáždnik. Mama', o: '08:45', ak: { nie: { prislo: 'halo' } } }, // not when she has already said it on the phone
    { id: 'ziadost', od: 'tomas', vlakno: 'tomas', text: 'ahojjj nechces spoznat', typ: 'ziadost', o: '08:50', neposielat: 'Žiadosť sa preposlať nedá.' },
    { id: 'koniec', od: 'telefon', vlakno: 'telefon', text: '', typ: 'koniec', o: '10:00' },
    { id: 'po-konci', od: 'kubo', vlakno: 'kubo', text: 'este je kolac?', o: '10:05' },                                               // nobody ever reads this one

    /* what comes only because the child did something */
    { id: 'kusok', od: 'ela', vlakno: 'partia', text: 'odlozim ti stred' },
    { id: 'neskoro', od: 'kubo', vlakno: 'kubo', text: 'klopem od osmej' },
    { id: 'pekne', od: 'mama', vlakno: 'mama', text: 'Pekné. A čo to je? Mama' },
    { id: 'polievka', od: 'mama', vlakno: 'mama', text: 'Zadarmo je doma len polievka. Mama', robi: 'Povie ti, čo si o tom myslí.' },
    { id: 'polievka-2', od: 'mama', vlakno: 'mama', text: 'A na nič neklikaj. Mama', po: ['polievka'] },                              // she goes on, nobody comes in between
    { id: 'polievka-3', od: 'mama', vlakno: 'mama', text: 'Polievka je na stole. Mama', po: ['polievka-2'], o: '08:35' },             // this one has an hour of its own
    { id: 'podpis', od: 'kubo', vlakno: 'kubo', text: 'tvoja mama sa podpisuje aj pod mlieko' },
    { id: 'podpis-2', od: 'kubo', vlakno: 'partia', text: 'odteraz sa podpisujem. kubo', po: ['podpis'] },                            // he goes on, but somewhere else
    { id: 'halo', od: 'mama', vlakno: 'hovor-mama', text: 'Haló? Vonku prší.', ucinky: [{ uzol: 'hovor-mama' }] },
    { id: 'ahoj', od: 'mama', vlakno: 'hovor-mama', text: 'Tak ahoj. Dáždnik je pri dverách.', ucinky: [{ fakt: 'hovor', hodnota: null }] },
    { id: 'nedviha', od: 'ela', vlakno: 'hovor-ela', text: '', typ: 'pise', ucinky: [{ fakt: 'hovor', hodnota: null }] },             // does not pick up,
    { id: 'muka', od: 'ela', vlakno: 'ela', text: 'nemozem. mam muku na uchu' },                                                      // and writes
  ],
  uzly: [
    { id: 'chut', vlakno: 'partia', po: 'kolac-2', ticho: { po: 5, ucinky: [{ naplanuj: 'roh', o: '+0' }, { vztah: 'ela', o: -1 }] }, odpovede: [
      { id: 'kusok', text: 'mne kusok', ucinky: [{ vztah: 'ela', o: 1 }, { stopa: 'hlad' }, { naplanuj: 'kusok', o: '+2' }] },
      { id: 'cely', text: 'mne cely', dalej: 'lyzica', ucinky: [] },
      { id: 'zapit', text: 'a ja mam mlieko', ak: { prislo: 'mlieko' }, ucinky: [] },
      { id: 'dokaz', text: 'posielam dokaz', vyber: 'fotka', ucinky: [] },
    ] },
    { id: 'lyzica', vlakno: 'partia', odpovede: [{ id: 'velka', text: 'a velku lyzicu', ucinky: [] }] },
    { id: 'pohar', vlakno: 'mama', po: 'mlieko', ak: { fakt: 'chut' }, odpovede: [{ id: 'dva', text: 'beriem dva pohare', ucinky: [{ vztah: 'mama', o: 1 }] }] },
    { id: 'hovor-mama', vlakno: 'hovor-mama', odpovede: [{ id: 'nic', text: 'Nič. Len tak voláme.', ucinky: [{ naplanuj: 'ahoj', o: '+0' }] }] },
    /* what the child may start: about the photo once there is one, then the ordinary question, then the one that never runs out */
    { id: 'ela-foto', vlakno: 'ela', volny: true, ak: { prislo: 'foto' }, odpovede: [{ id: 'kto', text: 'kto to bol', ucinky: [] }] },
    { id: 'ela-1', vlakno: 'ela', volny: true, odpovede: [{ id: 'robis', text: 'co robis', ucinky: [] }] },
    { id: 'ela-stale', vlakno: 'ela', volny: true, opakuj: true, odpovede: [{ id: 'teraz', text: 'a teraz?', ucinky: [{ vztah: 'ela', o: 1 }, { stopa: 'hlad' }] }] },
    { id: 'mama-1', vlakno: 'mama', volny: true, odpovede: [{ id: 'obed', text: 'co bude na obed', ucinky: [] }] },
    { id: 'mejl', vlakno: 'mail-mama', volny: true, odpovede: [{ id: 'dakujem', text: 'dakujem za recept', ucinky: [] }] },
  ],
  pravidla: [
    { na: 'ukaz:*:mama', ucinky: [{ naplanuj: 'pekne', o: '+0' }] },                                                                  // written first, and still the last one to speak
    { na: 'ukaz:zlava:mama', raz: true, ucinky: [{ fakt: 'dospely', hodnota: true }, { napatie: 0 }, { naplanuj: 'polievka', o: '+0' }] },
    { na: 'ukaz:@mama:kubo', ucinky: [{ naplanuj: 'podpis', o: '+0' }] },
    { na: 'preposli:*:*', ucinky: [{ stopa: 'posiela' }] },
    { na: 'preposli:*:kubo', ak: { fakt: 'udaje' }, ucinky: [{ stopa: 'posiela-kubovi' }] },
    { na: 'volaj:mama', ucinky: [{ naplanuj: 'halo', o: '+0' }] },
    { na: 'volaj:ela', ucinky: [{ naplanuj: 'nedviha', o: '+0' }, { naplanuj: 'muka', o: '+0' }] },
    { na: 'fotka:*:partia', ucinky: [{ zavri: 'partia' }, { stopa: 'fotka' }] },
    { na: 'stranka:zlava:vyplnit', ucinky: [{ fakt: 'udaje', hodnota: true }, { naplanuj: 'neskoro', o: '08:05' }] },                 // that time has already passed
    { na: 'otvor:kubo', ucinky: [{ vztah: 'kubo', o: 1 }] },
    { na: 'poloz', raz: true, ucinky: [{ fakt: 'oddych', hodnota: 'prvý' }] },
    { na: 'poloz', ucinky: [{ fakt: 'oddych', hodnota: 'ďalší' }] },
    { na: 'zdvihni', ucinky: [{ fakt: 'oddych', hodnota: false }] },
  ],

  stranky: [
    { id: 'zlava', adresa: 'https://apple-vyhra.sk/ab49bZ', rozhoduje: 'apple-vyhra.sk', patri: 'Stránka patrí tomu, kto si to meno kúpil.', nazov: 'Koláč zadarmo', vzhlad: 'lesk', bloky: [
      { b: 'nadpis', t: 'Ešte krok a je tvoj' }, { b: 'riadok', t: 'Koláč', vpravo: 'zadarmo' }, { b: 'pole', nazov: 'Meno', vyplni: '{JA}', po: 'stranka:zlava:vyplnit' },
      { b: 'tlacidlo', t: 'Vyplniť meno', co: 'vyplnit', druh: 'telefon', ak: { nie: { fakt: 'udaje' } } }, { b: 'text', t: 'Ďakujeme.', ak: { fakt: 'udaje' } }] },
    { id: 'recepty', adresa: 'recepty.nanecisto', rozhoduje: 'recepty.nanecisto', patri: 'Stránka patrí Ele.', nazov: 'Recepty', zalozka: true, vzhlad: 'papier', hlavicka: 'Ela varí', bloky: [{ b: 'nadpis', t: 'Koláč podľa Ely' }, { b: 'tlacidlo', t: 'Uložiť recept', co: 'ulozit' }] },
  ],
  fotky: [
    { id: 'drobky', nazov: 'Drobky', popis: 'Stôl a na ňom drobky.', zblizka: ['Vedú ku dverám.'], o: 'dnes' },
    { id: 'zuby', nazov: 'Odtlačok', popis: 'Odtlačok zubov v koláči.', zblizka: ['Zubov je šesť.'], o: 'dnes', ak: { prislo: 'foto' } },
  ],
  prispevky: [
    { id: 'p-kolac', od: 'ela', o: '08:15', obraz: 'Koláč zhora.', t: 'prvy pokus', komentare: [{ od: 'kubo', t: 'druhy zjem ja' }] },
    { id: 'p-tanier', od: 'kubo', o: '08:20', obraz: 'Prázdny tanier.', t: 'neviem, co sa stalo', komentare: [], ak: { prislo: 'foto' } },
  ],
  posta: [
    { id: 'recept', od: 'Mama', adresa: 'mama@posta.nanecisto', o: '08:05', predmet: 'Recept', text: ['Múka, vajcia, trpezlivosť.', 'Mama'], vlakno: 'mail-mama' },
    { id: 'pochvala', od: 'Mama', adresa: 'mama@posta.nanecisto', o: '08:00', predmet: 'Dobre', text: ['Teším sa, že mi to ukazuješ.'], ak: { fakt: 'dospely' } },
  ],
  vecer: {
    spolu: ['Odvtedy ste na to dvaja.', 'Odvtedy ste na to traja.', 'Odvtedy ste na to štyria.'], vazne: { zlava: 'zlava', '@tomas': 'tomas' },
    povedane: { 'mama-1/obed': [['zlava', 'mama'], ['tomas', 'mama', 'ela']], neskoro: [['zlava', 'kubo']] },                       // told in a reply, and known from what somebody writes
    ukazane: { mama: 'mame', kubo: 'Kubovi', ela: 'Ele', partia: 'do Partie' },
    veci: { zlava: 'koláč zadarmo', tomas: 'správa od Tomáša' },
    ciny: { 'odkaz:zlava': 'Stránka je otvorená.', 'stranka:zlava:vyplnit': 'Telefón vyplnil meno.', 'nula:zlava': [{ ak: { fakt: 'udaje' }, t: 'Odpočet došiel na nulu.' }, { t: 'Odpočet došiel na nulu. Nestalo sa nič.' }] },
    pomenovanie: { ak: { prislo: 'zlava' }, pred: 'Koláč nebol. Meno áno.', text: 'podvod' },
    otazky: [{ id: 'presvedcilo', ak: { fakt: 'udaje' }, otazka: 'Čo ťa presvedčilo?', slova: ['hlad', 'vôňa'] }, { id: 'zastavilo', ak: { fakt: 'dospely' }, otazka: 'Čo ťa zastavilo?', slova: ['polievka'] }],
    vidno: [{ id: 'meno', ak: { prislo: 'kolac-1' }, text: 'Voláš sa {JA}.' }, { id: 'rychlo', ak: { fakt: 'odpovede' }, text: 'Odpovedáš do {n} sekúnd.' }, { id: 'udaje', ak: { fakt: 'udaje' }, text: 'Tvoje meno.', cudzi: true }],
    zajtra: [{ ak: { fakt: 'udaje' }, text: 'Ešte sa to dá zastaviť.' }, { ak: { fakt: 'dospely' }, text: 'Už to nie je len na tebe.' }],
    uzliky: [
      { id: 'chut', sprava: 'kolac-2', nazov: 'prvý kúsok', popis: 'Mama sa pýta na chuť', hotovo: { fakt: 'chut' }, kluce: ['odpoved:chut'], odraz: [{ ak: { fakt: 'chut' }, tvar: 1 }] },
      { id: 'zlava', sprava: 'zlava', nazov: 'koláč zadarmo', popis: 'Prišla ti ponuka', hotovo: { alebo: [{ fakt: 'udaje' }, { fakt: 'dospely' }] }, kluce: ['odkaz:zlava', 'stranka:zlava', 'ukaz:zlava', 'blokuj:zlava'], odraz: [{ ak: { fakt: 'udaje' }, tvar: -1 }, { ak: { fakt: 'dospely' }, tvar: 1 }] },
      { id: 'mokro', sprava: 'dazdnik', nazov: 'dáždnik', popis: 'Mama sa pýta na dážď', ak: { fakt: 'udaje' }, hotovo: { fakt: 'mama-1' }, kluce: ['odpoved:mama-1'], odraz: [{ ak: { fakt: 'mama-1' }, tvar: 1 }] },
    ],
  },
  vynimky: { roh: 'hovorí sa Kubovi' },
});

/* ── what a child can do, in short ── */
export const DALEJ: Udalost = { u: 'dalej' }, POLOZ: Udalost = { u: 'poloz' }, ZDVIHNI: Udalost = { u: 'zdvihni' };
export const otvor = (vlakno: string | null): Udalost => ({ u: 'otvor', vlakno }), urob = (co: string): Udalost => ({ u: 'urob', co });
export const odpoved = (uzol: string, id: string, za?: number): Udalost => ({ u: 'odpoved', uzol, odpoved: id, ...(za != null && { za }) });
export const ukaz = (sprava: string, komu: string): Udalost => ({ u: 'ukaz', sprava, komu }), preposli = (sprava: string, kam: string): Udalost => ({ u: 'preposli', sprava, kam });

/* the messages of today that have landed, in order */
export const prisli = (s: Stav): string[] => s.zaznam.filter(z => z.druh === 'sprava' && z.o >= 0).map(z => z.id);
export const NULA = (s: Stav): boolean => s.fakty['nula:zlava'] === true;

/* A hand: does things, remembers them, and can wait for a message or for anything else that has to become true. */
export class Ruka {
  den: Den; s: Stav; vstupy: Udalost[] = []; deje: Dej[] = [];
  constructor(den: Den = MALY) { this.den = den; this.s = zmraz(zaciatok(den, 'Miki')); }
  rob(...co: Udalost[]): this { for (const e of co) { const r = krok(this.den, this.s, e); this.s = zmraz(r.stav); this.deje = r.deje; this.vstupy.push(e); } return this; }
  az(kedy: string | ((s: Stav) => boolean)): this {
    while (!(typeof kedy === 'string' ? prislo(this.s, kedy) : kedy(this.s))) { if (!this.s.front.length) throw Error(`toho sa nedočkáš: ${kedy}`); this.rob(DALEJ); }
    return this;
  }
  doKonca(): this { return this.az(s => s.koniec); }
}
