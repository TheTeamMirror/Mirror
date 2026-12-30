/* One playthrough: the engine's state, the list of inputs, and everybody who wants to know what happened.
   The evening makes a second one of these for *Späť*; that one is never saved. */
import type { Dej, Den, Odpoved, Sprava, Stav, Udalost, Zapis } from '../jadro/typy.ts';
import { index, krok, uzolVlakna, zaciatok } from '../jadro/stroj.ts';
import { plati } from '../jadro/podmienky.ts';
import { prehraj } from '../jadro/beh.ts';

export type Posluchac = (deje: Dej[], e: Udalost) => void;
export class Hra {
  den: Den; meno: string; stav: Stav; vstupy: Udalost[]; priZmene?: (h: Hra) => void;
  private posluchaci = new Set<Posluchac>();
  constructor(den: Den, meno: string, vstupy: readonly Udalost[] = []) {
    this.den = den; this.meno = meno; this.vstupy = [...vstupy]; this.stav = vstupy.length ? prehraj(den, meno, vstupy) : zaciatok(den, meno);
  }
  pocuvaj(p: Posluchac): () => void { this.posluchaci.add(p); return () => { this.posluchaci.delete(p); }; }
  urob(e: Udalost): Dej[] {
    const r = krok(this.den, this.stav, e); if (r.stav === this.stav) return [];
    this.stav = r.stav; this.vstupy.push(e); this.priZmene?.(this);
    for (const p of [...this.posluchaci]) p(r.deje, e);
    return r.deje;
  }
  sprava(id: string): Sprava { return index(this.den).sprava.get(id)!; }
  osoba(id: string): { meno: string; ton: string; nikto: boolean } {
    const c = this.den.ludia.find(l => l.id === id), prez = c?.prezyvka && plati(c.prezyvka.ak, this.stav) ? c.prezyvka.meno : null; return { meno: prez ?? c?.meno ?? id, ton: c?.tvar === 'nikto' ? 'nikto' : id, nikto: c?.tvar === 'nikto' };
  }
  /* the name a person goes by, whatever they call themselves this afternoon */
  vlastne(id: string): string { return this.den.ludia.find(l => l.id === id)?.meno ?? id; }
  vlakno(id: string) { return index(this.den).vlakno.get(id)!; }
  uzol(vlakno: string) { return uzolVlakna(this.den, this.stav, vlakno); }
  /* {JA} the name as adults write it, {ja} as classmates do */
  t(s: string): string { return s.replaceAll('{JA}', this.meno).replaceAll('{ja}', this.meno.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()); }
  /* what a line in the record says */
  text(z: Zapis): string {
    if (z.druh === 'ja') { const [u, o] = z.id.split('/'); return this.t(index(this.den).uzol.get(u)?.odpovede.find((q: Odpoved) => q.id === o)?.text ?? ''); }
    if (z.druh === 'fotka') return this.den.fotky.find(f => f.id === z.id)?.popis ?? '';
    return this.t(this.sprava(z.id).text);
  }
  /* one line about the last thing in a conversation. What was only shown to somebody must not look like something the child wrote. */
  kratko(z: Zapis): { od: string; text: string } {
    if (z.druh === 'citat' || z.druh === 'poslane') return { od: '', text: `${z.druh === 'citat' ? 'Ukázané' : 'Preposlané'} ${this.den.vecer.ukazane[z.vlakno] ?? ''}`.trim() };
    const m = z.druh === 'sprava' ? this.sprava(z.id) : null; return { od: z.od === 'ja' ? 'Ty' : this.osoba(z.od).meno, text: m?.typ === 'obrazok' || z.druh === 'fotka' ? '① Obrázok' : m?.typ === 'hlas' ? 'hlasová správa' : this.text(z).replaceAll('\n', ' ') };
  }
  vlakna(id: string): Zapis[] { return this.stav.zaznam.filter(z => z.vlakno === id); }
  neprecitane(...ids: string[]): number { return this.stav.zaznam.filter(z => !z.videne && ids.includes(z.vlakno)).length; }
}
