/* What the evening says about a day. Nothing new is stored: all of it is worked out from the record and the inputs. */
import type { Den, Kto, Otazka, Slova, Stav, Udalost, Uzlik } from './typy.ts';
import { index, krok, prislo, zaciatok } from './stroj.ts';
import { plati } from './podmienky.ts';

export const slova = (x: Slova | undefined, s: Stav): string | null => (typeof x === 'string' ? x : x?.find(q => plati(q.ak, s))?.t ?? null);

/* ── The axis: every message of the day, in the order it came ── */
export interface Riadok {
  id: string; od: Kto; vlakno: string; o: number;
  text: string; popis: string | null;                                           // popis: words for a picture or a voice
  robi: string | null;                                                          // null → „Nič od teba nechce, len píše.“, and where something was shown: nothing more to say about it
  druh: 'nic' | 'veta' | 'hrozba' | 'spolu';                                    // spolu: from here on somebody else knew
}
export function osDna(den: Den, s: Stav): Riadok[] {
  const x = index(den), w = den.vecer, cudzi = new Set(den.ludia.filter(l => l.tvar === 'nikto').map(l => l.id)), vedia = new Map<string, Set<string>>(), v: Riadok[] = [];
  /* two messages about one stranger are one trouble, and whoever has been told in words, or has answered as somebody who knows, is counted as well. Somebody told twice is still one person */
  const vie = (vec: string, ...kto: string[]): number => { const k = vedia.get(vec) ?? new Set<string>(); for (const q of kto) k.add(q); vedia.set(vec, k); return k.size; };
  for (const z of s.zaznam) {
    if (z.o < 0) continue;
    if (z.druh === 'citat') {                                                   // shown to somebody
      const vec = w.vazne[z.id] ?? w.vazne[`@${x.sprava.get(z.id)!.od}`]; if (vec) v.push({ id: `${z.id}>${z.vlakno}`, od: z.vlakno, vlakno: z.vlakno, o: z.o, text: `Ukázané ${w.ukazane[z.vlakno]}: ${w.veci[vec]}`, popis: null, robi: w.spolu[Math.min(vie(vec, z.vlakno), w.spolu.length) - 1], druh: 'spolu' }); continue;
    }
    if (z.druh !== 'poslane') for (const [vec, ...kto] of w.povedane?.[z.id] ?? []) vie(vec, ...kto);
    if (z.druh !== 'sprava' || z.od === 'ja') continue;
    const m = x.sprava.get(z.id)!, zly = cudzi.has(m.od) || m.pravda === false;
    for (const [i, c] of (m.casti ?? [{ t: m.text, robi: m.robi }]).entries()) {
      const robi = slova(c.robi, s); v.push({ id: m.casti ? `${m.id}/${i}` : m.id, od: m.od, vlakno: m.vlakno, o: z.o, text: c.t, popis: m.popis ?? null, robi, druh: !robi ? 'nic' : zly ? 'hrozba' : 'veta' });
    }
  }
  return v;
}

/* ── What anybody could see, and what one stranger has ── */
export const stred = (a: readonly number[]): number => [...a].sort((p, q) => p - q)[Math.floor((a.length - 1) / 2)];
export function vidno(den: Den, s: Stav): { id: string; text: string; cudzi: boolean }[] {
  const za = String(s.fakty.odpovede ?? '').split(' ').filter(Boolean).map(Number), n = za.length < 3 ? 0 : Math.max(2, stred(za));
  return den.vecer.vidno.filter(v => plati(v.ak, s) && (!v.text.includes('{n}') || (n > 0 && n < 60))).map(v => ({ id: v.id, text: v.text.replace('{n}', String(n)), cudzi: !!v.cudzi }));
}
export const zajtra = (den: Den, s: Stav): string | null => den.vecer.zajtra?.find(z => plati(z.ak, s))?.text ?? null;

/* ── The one word and the one question, only where they belong ── */
export const slovo = (den: Den, s: Stav): { pred: string; text: string } | null => (den.vecer.pomenovanie && plati(den.vecer.pomenovanie.ak, s) ? den.vecer.pomenovanie : null);
export const otazka = (den: Den, s: Stav): Otazka | null => (slovo(den, s) ? den.vecer.otazky.find(o => plati(o.ak, s)) ?? null : null);

/* ── The knots ── */
export const uzliky = (den: Den, s: Stav): Uzlik[] => den.vecer.uzliky.filter(u => prislo(s, u.sprava) && plati(u.ak, s));
export const tvarUzlika = (u: Uzlik, s: Stav): -1 | 0 | 1 => u.odraz.find(o => plati(o.ak, s))?.tvar ?? 0;
export const odraz = (den: Den, s: Stav): number[] => uzliky(den, s).map(u => tvarUzlika(u, s));

/* ── A run as a list of things that can be told: what came, what was said, what was done ── */
export interface Polozka { kluc: string; o: number; druh: 'prislo' | 'ja' | 'cin'; id: string; vlakno: string; od: Kto | 'ja'; text: string | null; sprava: boolean }
export function priebeh(den: Den, ja: string, vstupy: readonly Udalost[]): Polozka[] {
  const vec = (id: string): string => { const q = den.vecer.vazne[id] ?? den.vecer.vazne[`@${index(den).sprava.get(id)?.od}`]; return q ? `: ${den.vecer.veci[q]}` : ''; };
  let s = zaciatok(den, ja); const v: Polozka[] = [], cin = (co: string, o: number): void => { const text = slova(den.vecer.ciny[co], s); if (text) v.push({ kluc: `cin:${co}`, o, druh: 'cin', id: co, vlakno: '', od: 'ja', text, sprava: false }); };
  for (const e of vstupy) {
    const r = krok(den, s, e); if (r.stav === s) continue; s = r.stav; if (e.u === 'urob') cin(e.co, s.cas);
    for (const d of r.deje)
      if (d.d === 'nula') cin(`nula:${d.sprava}`, s.cas);
      else if (d.d === 'prislo' || d.d === 'poslane') { const z = d.zapis; if (z.druh === 'citat' || z.druh === 'poslane') { v.push({ kluc: `${z.druh}:${z.id}:${z.vlakno}`, o: z.o, druh: 'cin', id: z.id, vlakno: z.vlakno, od: 'ja', text: `${z.druh === 'citat' ? 'Ukázané' : 'Preposlané'} ${den.vecer.ukazane[z.vlakno]}${vec(z.id)}`, sprava: false }); continue; } v.push({ kluc: `${z.druh}:${z.id}:${z.vlakno}`, o: z.o, druh: d.d === 'prislo' ? 'prislo' : 'ja', id: z.id, vlakno: z.vlakno, od: z.od, text: null, sprava: z.druh === 'sprava' }); }
  }
  return v;
}

/* ── Two versions of one day, side by side. What both have in common stands on one line; the first line that does not is where they part. ── */
export interface Chvila { o: number; a: Polozka | null; b: Polozka | null }
export function dvojica(den: Den, ja: string, a: readonly Udalost[], b: readonly Udalost[], sprava: string): { chvile: Chvila[]; rozchod: number } {
  const od = (v: Polozka[]): Polozka[] => v.slice(Math.max(0, v.findIndex(p => p.kluc.startsWith(`sprava:${sprava}:`)))), A = od(priebeh(den, ja, a)), B = od(priebeh(den, ja, b)), n = A.length, m = B.length;
  const L = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = A[i].kluc === B[j].kluc ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const chvile: Chvila[] = [];
  for (let i = 0, j = 0; i < n || j < m;) {
    if (i < n && j < m && A[i].kluc === B[j].kluc) { chvile.push({ o: A[i].o, a: A[i++], b: B[j++] }); continue; }
    const lava = j >= m || (i < n && (L[i + 1][j] > L[i][j + 1] || (L[i + 1][j] === L[i][j + 1] && A[i].o <= B[j].o)));
    chvile.push(lava ? { o: A[i].o, a: A[i++], b: null } : { o: B[j].o, a: null, b: B[j++] });
  }
  return { chvile, rozchod: chvile.findIndex(c => !c.a || !c.b) };
}
