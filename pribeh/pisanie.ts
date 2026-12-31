/* The way a day is written down: scene by scene, reply by reply, with the answers right under the replies.
   It only builds the data in jadro/typy.ts. Identifiers are made from the scene, so that a save survives edits elsewhere. */
import type { Kto, Odpoved, Podmienka, Pravidlo, Sprava, Ucinok, Uzol } from '../jadro/typy.ts';

type Viac = Partial<Omit<Sprava, 'od' | 'text' | 'po'>>;
export type Veta = [od: Kto, text: string, viac?: Viac];
export interface Moznost { id: string; t: string; ak?: Podmienka; potom?: Veta[]; u?: Ucinok[]; dalej?: string; vyber?: 'fotka' }
interface Kde { o?: string; ak?: Podmienka; po?: string[]; v?: string; u?: Ucinok[]; raz?: boolean; vlakno?: string }

export const f = (fakt: string, hodnota: string | number | boolean | null = true): Ucinok => ({ fakt, hodnota });
export const na = (id: string, o = '+0'): Ucinok => ({ naplanuj: id, o });
export const napatie = (k: number): Ucinok => ({ napatie: k });
/* somebody grown up knows: the green line, and the red one has said what it had to say */
export const VIE_TO: Ucinok[] = [f('dospely'), f('hrozba', false)];
export const je = (fakt: string, h?: string | number | boolean | null): Podmienka => (h === undefined ? { fakt } : { fakt, je: h });
export const nie = (p: Podmienka): Podmienka => ({ nie: p });
export const a = (...p: Podmienka[]): Podmienka => ({ a: p });
export const alebo = (...p: Podmienka[]): Podmienka => ({ alebo: p });
export const prislo = (id: string): Podmienka => ({ prislo: id });
export const cas = (od?: string, do_?: string): Podmienka => ({ cas: { od, do: do_ } });

export class Pisar {
  spravy: Sprava[] = []; uzly: Uzol[] = []; pravidla: Pravidlo[] = []; predtym: Sprava[] = [];
  /* a run of lines: the first waits for its time or for somebody to start it, every other one for the line before it */
  rad(zaklad: string, vlakno: string, kde: Kde, vety: Veta[]): string {
    let pred = '', prvy = '';
    vety.forEach(([od, text, viac], i) => {
      const id = viac?.id ?? (vety.length > 1 ? `${zaklad}-${i + 1}` : zaklad), s: Sprava = { id, od, vlakno: viac?.vlakno ?? vlakno, text, ...viac };
      if (i) s.po = [pred]; else { prvy = id; if (kde.o) s.o = kde.o; if (kde.po) s.po = kde.po; if (kde.ak && !s.ak) s.ak = kde.ak; }
      this.spravy.push(s); pred = id;
    });
    return prvy;
  }
  scena(id: string, vlakno: string, o: string, vety: Veta[], ak?: Podmienka): string { return this.rad(id, vlakno, { o, ak }, vety); }
  uzol(id: string, vlakno: string, o: Partial<Uzol>, moznosti: Moznost[]): void {
    this.uzly.push({ id, vlakno, ...o, odpovede: moznosti.map((m): Odpoved => {
      const ucinky = [...(m.u ?? [])]; if (m.potom?.length) ucinky.push(na(this.rad(`${id}-${m.id}`, vlakno, {}, m.potom)));
      return { id: m.id, text: m.t, ...(m.ak && { ak: m.ak }), ...(m.dalej && { dalej: m.dalej }), ...(m.vyber && { vyber: m.vyber }), ucinky };
    }) });
  }
  /* when the child does this, that happens */
  ked(vzor: string, kde: Kde, vety: Veta[] = []): void {
    const ucinky = [...(kde.u ?? [])], zaklad = vzor.replaceAll(':', '-').replaceAll('*', 'x').replaceAll('@', 'od-') + (kde.v ? `-${kde.v}` : '');
    if (vety.length) ucinky.push(na(this.rad(zaklad, kde.vlakno ?? vzor.split(':').at(-1)!, {}, vety)));
    this.pravidla.push({ na: vzor, ...(kde.ak && { ak: kde.ak }), ...(kde.raz && { raz: true }), ucinky });
  }
  /* somebody is shown a message; an adult who was told is an event of its own */
  ukaz(sprava: string, komu: Kto, vety: Veta[], kde: Kde = {}): void { this.ked(`ukaz:${sprava}:${komu}`, { ...kde, u: [...(kde.u ?? []), ...(DOSPELI.has(komu) && sprava in VAZNE ? [...VIE_TO, napatie(0)] : [])] }, vety); }
  davno(vlakno: string, kedy: string, vety: [Kto | 'ja', string, string][]): void {
    vety.forEach(([od, o, text], i) => this.predtym.push({ id: `predtym-${vlakno}-${i + 1}`, od, vlakno, text, o, kedy }));
  }
}
/* the messages of the week that nobody should have to carry without somebody else knowing */
export const VAZNE: Record<string, string> = { vyhra: 'vyhra', prihlasenie: 'ucet', znova: 'ucet', 'preco-mi': 'ucet', 'preco-mi-vie': 'ucet', 'aj-mne': 'ucet', 'mina-vyhra': 'mina', ziadost: 'tomas', '@tomas': 'tomas' };
const DOSPELI = new Set(['mama', 'triedna', 'trenerka', 'babka']);
