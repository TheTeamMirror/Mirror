/* A run is a name and a list of inputs. From it everything can be computed again: where the child stopped,
   how it looked at 14:33, and what the evening would have been like if one thing had gone differently. */
import type { Dej, Den, Stav, Udalost, Uzlik } from './typy.ts';
import { krok, zaciatok } from './stroj.ts';

export const prehraj = (den: Den, ja: string, vstupy: readonly Udalost[]): Stav => vstupy.reduce((s, e) => krok(den, s, e).stav, zaciatok(den, ja));

/* how many inputs it takes until this message has just landed; −1 when it never did */
export function indexPo(den: Den, ja: string, vstupy: readonly Udalost[], sprava: string): number {
  let s = zaciatok(den, ja);
  for (let i = 0; i < vstupy.length; i++) {
    const r = krok(den, s, vstupy[i]); s = r.stav;
    if (r.deje.some(d => d.d === 'prislo' && d.zapis.id === sprava)) return i + 1;
  }
  return -1;
}

/* the key of an input, in the same words the rules use */
export const kluc = (e: Udalost): string =>
  e.u === 'odpoved' ? `odpoved:${e.uzol}:${e.odpoved}` : e.u === 'ukaz' ? `ukaz:${e.sprava}:${e.komu}` : e.u === 'preposli' ? `preposli:${e.sprava}:${e.kam}` : e.u === 'urob' ? e.co : e.u;
export const pasuje = (vzor: string, k: string): boolean => {
  const a = vzor.split(':'), b = k.split(':');
  return a.length <= b.length && a.every((c, i) => c === '*' || c === b[i]);
};

/* What the day brought in one step. The same thing can come twice, so each is counted: the second „Pekné.“ is not the first one. */
const pocitadlo = (): ((deje: Dej[]) => string[]) => {
  const n = new Map<string, number>();
  return deje => deje.flatMap(d => (d.d === 'prislo' ? [d.zapis.id] : d.d === 'nula' ? [`nula:${d.sprava}`] : d.d === 'pise' ? [`pise:${d.vlakno}`] : d.d === 'koniec' ? ['koniec'] : [])).map(k => { const i = (n.get(k) ?? 0) + 1; n.set(k, i); return `${k} ${i}`; });
};
/* What the child did, and after what, so that a different version of the day can meet the same child. */
interface Cin { e: Udalost; po: string; o: number }
function kotvy(den: Den, ja: string, vstupy: readonly Udalost[], od: number): Cin[] {
  const v: Cin[] = [], co = pocitadlo(); let s = prehraj(den, ja, vstupy.slice(0, od)), po = '';
  for (const e of vstupy.slice(od)) { const r = krok(den, s, e); s = r.stav; if (e.u === 'dalej') { for (const k of co(r.deje)) po = k; } else v.push({ e, po, o: s.cas }); }
  return v;
}

export interface Vetva { vstupy: Udalost[]; stav: Stav }
const NEPRISLO = 5;                                                             // minutes: what an act was waiting for has not come in this version, so the clock decides
/* The day once more: the same up to the knot, then `inak`, then everything the child did later that still makes sense. */
export function vetva(den: Den, ja: string, vstupy: readonly Udalost[], uzlik: Uzlik, inak: readonly Udalost[]): Vetva {
  const od = indexPo(den, ja, vstupy, uzlik.sprava); if (od < 0) return { vstupy: [...vstupy], stav: prehraj(den, ja, vstupy) };
  const v: Udalost[] = vstupy.slice(0, od), co = pocitadlo(), bolo = new Set(['']); let s = prehraj(den, ja, v), zvysok = kotvy(den, ja, vstupy, od).filter(c => !uzlik.kluce.some(k => pasuje(k, kluc(c.e))));
  const urob = (e: Udalost): boolean => { const r = krok(den, s, e); if (r.stav === s) return false; s = r.stav; v.push(e); for (const k of co(r.deje)) bolo.add(k); return true; };
  /* an act leaves the list when it was done, or when what it waited for has come and it still makes no sense */
  const dobehni = (): void => { zvysok = zvysok.filter(c => { const prislo = bolo.has(c.po); return !((prislo || s.cas >= c.o + NEPRISLO) && (urob(c.e) || prislo)); }); };
  for (const e of inak) urob(e);
  for (dobehni(); s.front.length && !s.koniec; dobehni()) urob({ u: 'dalej' });
  return { vstupy: v, stav: s };
}

/* The rest of the day when the child does nothing more. */
export function dohraj(den: Den, s: Stav): Stav { while (s.front.length && !s.koniec) s = krok(den, s, { u: 'dalej' }).stav; return s; }
