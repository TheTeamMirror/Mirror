/* The shape of the story. Everything a day does is data in these shapes; the engine in stroj.ts only moves it. */

export type Kto =
  | 'nina' | 'kubo' | 'ela' | 'riso' | 'mina' | 'sara' | 'marek' | 'mama' | 'babka'
  | 'triedna' | 'trenerka' | 'tomas' | (string & {});
export type Hodnota = string | number | boolean | null;

export type Podmienka =
  | { fakt: string; je?: Hodnota; nieje?: Hodnota }          // neither je nor nieje → the fact is simply true-ish
  | { a: Podmienka[] }
  | { alebo: Podmienka[] }
  | { nie: Podmienka }
  | { vztah: Kto; aspon: number }
  | { prislo: string }                                       // this message has already landed
  | { cas: { od?: string; do?: string } };                   // od ≤ now < do, story time

export type Ucinok =
  | { fakt: string; hodnota: Hodnota }
  | { vztah: Kto; o: number }
  | { stopa: string }                                        // something about the child became visible to somebody
  | { napatie: number }                                      // how tight the lines are, 0…1
  | { naplanuj: string; o: string }                          // "+2" minutes from now, a time "18:40" (never in the past), or "+7|21:39": in seven minutes, at 21:39 at the latest
  | { uzol: string }                                         // opens a set of replies in its thread
  | { zavri: string; iba?: string };                         // closes whatever is open in this thread, or only this one question

/* Words that depend on how the day went: the first one whose condition holds. */
export type Slova = string | { ak?: Podmienka; t: string }[];
/* One message can do two things. In the evening every part turns over on its own. */
export interface Cast { t: string; robi?: Slova }

export type TypSpravy = 'text' | 'obrazok' | 'hlas' | 'odkaz' | 'ziadost' | 'system' | 'pise' | 'koniec';

export interface Sprava {
  id: string; od: Kto | 'ja'; vlakno: string; text: string;
  o?: string;                    // story time "14:33"; without it the message waits for `po` or for a `naplanuj`
  po?: string[];                 // lands right after all of these have landed
  ak?: Podmienka;                // judged at the moment of landing
  pauza?: number;                // real milliseconds before it lands; otherwise by its length
  cez?: boolean;                 // lands over whatever is going on, does not wait for an answer
  typ?: TypSpravy;
  robi?: Slova;                  // what it was doing to you; under the axis. Omitted → „Nič od teba nechce, len píše.“
  pravda?: boolean;              // for whatever asks for trust: is it honest?
  popis?: string;                // words for a picture or a sound; pictures are never shown
  casti?: Cast[];                // the same text cut into the parts that do different things
  stranka?: string;              // the page behind the link
  odpocet?: number;              // seconds on the counter under the link; only manipulators have one
  nula?: Ucinok[];               // what changes when it reaches zero. Never anything the counter threatened with.
  neposielat?: string;           // why this one cannot be passed on; it can always be shown
  kedy?: string;                 // for what was in the phone before today: „včera“, „piatok“
  zblizka?: string[];            // „Pozrieť bližšie“: facts, never a verdict
  ucinky?: Ucinok[];             // what landing alone changes
}

export interface Odpoved { id: string; text: string; ak?: Podmienka; ucinky: Ucinok[]; dalej?: string; vyber?: 'fotka' }   // vyber: the child first chooses a photo

export interface Uzol {
  id: string; vlakno: string; odpovede: Odpoved[];
  po?: string;                   // opens when this message lands
  ak?: Podmienka;
  volny?: boolean;               // the child may start this one whenever the thread is quiet
  opakuj?: boolean;              // a free one that never runs out
  ticho?: { po: number; ucinky: Ucinok[] };   // minutes without an answer, and what comes of it
}

/* What happens when the child does something. `na` is the key of the act, parts split by ':', '*' fits anything. */
export interface Pravidlo { na: string; ak?: Podmienka; ucinky: Ucinok[]; raz?: boolean }

export type DruhVlakna = 'osoba' | 'skupina' | 'oznamy' | 'ziadost' | 'cudzi' | 'hovor' | 'system' | 'mail';
export interface Vlakno { id: string; nazov: string; druh: DruhVlakna; kto?: Kto[] }

export interface Clovek {
  id: Kto; meno: string;
  kde: string;                   // one line under the name in the profile
  kontakt: string;               // since when
  spolocne: string;              // shared contacts
  fotky: string;                 // whose photos
  ton?: number;                  // Hz, the string this person plucks
  tvar?: 'pismeno' | 'nikto';    // known people have an initial, unknown accounts have no face
  prezyvka?: { ak: Podmienka; meno: string };   // a name is only what somebody typed in
}

export type Blok =
  | { b: 'nadpis'; t: string }
  | { b: 'text'; t: string; male?: boolean }
  | { b: 'riadok'; t: string; vpravo?: string }
  | { b: 'pole'; nazov: string; vyplni: string; po?: string }            // never an input: it is filled already, or it fills when fact `po` is set
  | { b: 'tlacidlo'; t: string; co: string; druh?: 'telefon' }           // `telefon` = offered by the phone, not by the page
  | { b: 'odkaz'; t: string; kam: string };
export interface Stranka {
  id: string; adresa: string; rozhoduje: string;                          // the part of the address that decides who owns it
  patri: string;                                                          // whose it is, as far as a phone can know. A fact, never a verdict
  nazov: string; zalozka?: boolean;
  vzhlad: 'papier' | 'lesk'; hlavicka?: string;                          // a page comes from elsewhere and does not look like the phone: a school's paper, or a frame in which everything leads to one button
  bloky: (Blok & { ak?: Podmienka })[];
}

export interface Fotka { id: string; nazov: string; popis: string; zblizka: string[]; o: string; ak?: Podmienka }
export interface Komentar { od: Kto | 'ja'; t: string; ak?: Podmienka }
export interface Prispevok { id: string; od: Kto; o: string; obraz: string; t: string; komentare: Komentar[]; ak?: Podmienka }
export interface Mail { id: string; od: string; adresa: string; o: string; predmet: string; text: string[]; ak?: Podmienka; pravda?: boolean; stranka?: string; vlakno?: string; kedy?: string }   // vlakno: this one can be answered

/* ── The evening ── */
export interface Viditelne { id: string; ak: Podmienka; text: string; cudzi?: boolean }   // „toto vidí ktokoľvek“, or only one stranger; {n} = seconds of a typical reply
export interface Otazka { id: string; ak: Podmienka; otazka: string; slova: string[] }
export interface Uzlik {
  id: string; sprava: string;    // the message the day can be taken back to
  nazov: string;                 // two or three words beside the knot
  popis: string;                 // what was going on, for somebody who does not remember it by that name
  hotovo: Podmienka;             // played again, this is when it has been decided
  kluce: string[];               // acts that belong to this knot (patterns): they are not carried over into the other version
  ak?: Podmienka;
  odraz: { ak: Podmienka; tvar: -1 | 0 | 1 }[];                            // how the outcome bends the reflection
}
export interface Vecer {
  spolu: string[];               // under the axis where a message was shown to somebody: how many know by now
  vazne: Record<string, string>; // what nobody should have to carry alone, and which trouble it belongs to: a message („@tomas“ = whatever he writes). Only there it matters how many know
  povedane?: Record<string, [vec: string, ...kto: Kto[]][]>;           // the same told in words („uzol/odpoved“), or the line of somebody who has learned it: about which trouble, and who knows
  ukazane: Record<string, string>;   // „Ukázané mame“: whom it was shown or sent to, in the case that verb wants
  veci: Record<string, string>;  // the same troubles in words: „Ukázané mame: falošná výhra“
  ciny: Record<string, Slova>;   // acts that leave no message behind, in words, for the two wings
  pomenovanie?: { ak: Podmienka; pred: string; text: string };          // pred: what happened, in words the child already has
  otazky: Otazka[];
  vidno: Viditelne[];
  zajtra?: { ak: Podmienka; text: string }[];                           // the last line under what a stranger has: the first one that is true
  uzliky: Uzlik[];
}

export interface Den {
  id: string; nazov: string; datum: string; verzia: number;
  od: string; do: string;
  ludia: Clovek[]; vlakna: Vlakno[];
  predtym: Sprava[];             // it is somebody's phone: there was a yesterday in it
  spravy: Sprava[]; uzly: Uzol[]; pravidla: Pravidlo[];
  stranky: Stranka[]; fotky: Fotka[]; prispevky: Prispevok[]; posta: Mail[];
  vecer: Vecer;
  vynimky?: Record<string, string>;                                         // what the validator would stop, and why it is right here
}

/* ── What the child can do. A run is the list of these and nothing else. ── */
export type Udalost =
  | { u: 'dalej' }                                            // the next thing in the day lands
  | { u: 'otvor'; vlakno: string | null }                     // which conversation is in front of the eyes
  | { u: 'odpoved'; uzol: string; odpoved: string; za?: number }   // za = seconds it took
  | { u: 'ukaz'; sprava: string; komu: Kto }
  | { u: 'preposli'; sprava: string; kam: string }
  | { u: 'urob'; co: string }                                 // everything else: "uloz:vyhra", "stranka:vyhra:vyplnit", "volaj:mama"…
  | { u: 'poloz' }
  | { u: 'zdvihni' };

export interface Zapis {
  n: number; druh: 'sprava' | 'ja' | 'citat' | 'poslane' | 'fotka';
  id: string;                    // message id; for the child's own lines "uzol/odpoved"; for a quote or a photo what was sent
  vlakno: string; od: Kto | 'ja'; o: number; videne: boolean;
}
/* prv: 1 is an answer to something the child has just done, 2 is a voice on the line. Neither queues behind what was already on its way. */
export interface Planovane { id: string; o: number; por: number; druh: 'sprava' | 'nula' | 'ticho'; prv?: 1 | 2 }

export interface Stav {
  ja: string; cas: number; por: number;
  fakty: Record<string, Hodnota>;
  vztahy: Record<string, number>;
  stopy: string[];
  napatie: number;
  zaznam: Zapis[];               // everything that landed or was sent, in order
  front: Planovane[];            // what is still to come, sorted
  uzly: Record<string, string>;  // thread → open node
  otvorene: string | null;
  polozeny: boolean;
  pouzite: string[];             // rules that work only once
  koniec: boolean;
}

/* What a step did, for whoever draws it. */
export type Dej =
  | { d: 'prislo'; zapis: Zapis }
  | { d: 'poslane'; zapis: Zapis }
  | { d: 'pise'; kto: Kto; vlakno: string }
  | { d: 'nula'; sprava: string }
  | { d: 'uzol'; vlakno: string; uzol: string }
  | { d: 'fakt'; fakt: string; hodnota: Hodnota }
  | { d: 'napatie'; k: number }
  | { d: 'stopa'; stopa: string }
  | { d: 'koniec' };
