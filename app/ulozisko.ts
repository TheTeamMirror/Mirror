/* Memory: one key in this browser and nothing anywhere else. A save is the name on the phone and the list of what
   was done with it, so a page of text can show everything Mirror knows. */
import type { Udalost } from '../jadro/typy.ts';
import type { Kam } from './telefon/telefon.ts';

export const KLUC = 'mirror2', VERZIA = 1;
export type KrokVecera = 'os' | 'vidno' | 'slovo' | 'otazka' | 'spat' | 'odraz';
export interface Ulozene {
  verzia: number;
  meno: string | null;                                    // one of the four on the sticker, never the child's own
  den: string; pribeh: number;                            // which day, and which edition of its text
  vstupy: Udalost[];
  vecer: { krok: KrokVecera; odpovede: Record<string, string>; naostro: boolean } | null;   // naostro: „V skutočnosti sa čas vrátiť nedá.“ has been said
  zvuk: boolean;
  kde: Kam | null;                                        // which screen was in front of the eyes
}
export const prazdne = (): Ulozene => ({ verzia: VERZIA, meno: null, den: 'po', pribeh: 0, vstupy: [], vecer: null, zvuk: true, kde: null });
export function surove(): string | null { try { return localStorage.getItem(KLUC); } catch { return null; } }
export function nacitaj(): Ulozene {
  try { const o = JSON.parse(surove() ?? 'null') as Partial<Ulozene> | null; return o && typeof o === 'object' ? migruj(o) : prazdne(); } catch { return prazdne(); }
}
/* An older save keeps whatever still makes sense. Inputs that a newer story no longer knows are skipped by the engine itself. */
export function migruj(o: Partial<Ulozene>): Ulozene {
  const p = prazdne(), pole = Array.isArray(o.vstupy) ? o.vstupy.filter(e => !!e && typeof e === 'object' && typeof e.u === 'string') : [];
  return { ...p, meno: typeof o.meno === 'string' ? o.meno : null, den: typeof o.den === 'string' ? o.den : p.den, pribeh: Number(o.pribeh) || 0, vstupy: pole, vecer: o.vecer && typeof o.vecer === 'object' ? { krok: o.vecer.krok ?? 'os', odpovede: o.vecer.odpovede ?? {}, naostro: !!o.vecer.naostro } : null, zvuk: o.zvuk !== false, kde: o.kde && typeof o.kde === 'object' && typeof o.kde.a === 'string' ? o.kde : null };
}
export function uloz(z: Ulozene): void { try { localStorage.setItem(KLUC, JSON.stringify(z)); } catch { /* private window: the day still plays, it just is not remembered */ } }
export function zabudni(): void { try { localStorage.removeItem(KLUC); } catch { /* nothing to forget */ } }
