import type { Podmienka, Stav } from './typy.ts';
import { hm } from './cas.ts';

export function plati(p: Podmienka | undefined, s: Stav): boolean {
  if (!p) return true;
  if ('fakt' in p) {
    const h = s.fakty[p.fakt] ?? null;
    if (p.je !== undefined) return h === p.je;
    if (p.nieje !== undefined) return h !== p.nieje;
    return !!h;
  }
  if ('a' in p) return p.a.every(x => plati(x, s));
  if ('alebo' in p) return p.alebo.some(x => plati(x, s));
  if ('nie' in p) return !plati(p.nie, s);
  if ('vztah' in p) return (s.vztahy[p.vztah] ?? 0) >= p.aspon;
  if ('prislo' in p) return s.zaznam.some(z => z.druh === 'sprava' && z.id === p.prislo);
  return s.cas >= hm(p.cas.od ?? '00:00') && s.cas < hm(p.cas.do ?? '24:00');
}
