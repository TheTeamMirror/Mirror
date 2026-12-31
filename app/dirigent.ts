/* The conductor. The engine knows what comes next; this decides when. Messages of one burst follow each other at the
   pace of people typing. A new scene waits until the child has stopped doing things, though not for ever. Thinking costs nothing: while something
   is open that the child is choosing in, nobody new comes, not even in the middle of a conversation. */
import type { Planovane } from '../jadro/typy.ts';
import { dalsie } from '../jadro/stroj.ts';
import type { Hra } from './hra.ts';

export interface Oci { mysli(): boolean; vRozhovore(): string | null; inde(): boolean; pise(vlakno: string, kto: string | null): void; plynie(): void }
const PISE = (n: number): number => Math.min(2500, Math.max(950, 520 + 31 * n));
const BURST = 1.3;                                                              // minutes: closer than this and it is one conversation
const NEPOKOJ = 20000;                                                          // ms: hands that never rest keep a new scene waiting this long and no longer

export class Dirigent {
  h: Hra; o: Oci; stoji = false; koniec?: () => void; odpocty = new Map<string, number>();            // counters under a manipulator's link, real milliseconds left
  private timer = 0; private posledne = 0; private cakane = 0; private naposledy = performance.now(); private ciel = ''; private lezi = 0; private dlho = 0; private navrat = false; private pisane = ''; private dovtedy = 0; private drzi: { vlakno: string; kto: string } | null = null;
  constructor(h: Hra, o: Oci) { this.h = h; this.o = o; }
  spusti(): void { if (this.timer) return; this.posledne = performance.now(); this.timer = window.setInterval(() => this.tik(), 80); }
  zastav(): void { clearInterval(this.timer); this.timer = 0; this.drzi = null; this.ukazPisanie(null); }
  /* the child did something: a new scene keeps its distance, a burst in progress does not */
  cinnost(): void { this.naposledy = performance.now(); }
  /* a finger is down: what it lies on must still be there when it lifts, or the browser finds nobody to give the tap to. A finger that nobody saw lifting is forgotten after a while */
  prst(dole: boolean): void { this.dovtedy = performance.now() + (dole ? 4000 : 150); }
  /* laid down: time passes until something happens. Saying so again while it passes neither stops it nor starts it over */
  nechajLezat(): void { this.dovtedy = 0; if (this.lezi !== 1) { this.lezi = 1; this.cakane = 0; } }
  /* back after a while: something has been going on without them */
  medzitym(): void { this.navrat = true; }
  /* somebody started typing and it is a part of the story, not of the waiting */
  drziPero(vlakno: string, kto: string): void { this.drzi = { vlakno, kto }; this.pisane = '?'; this.ukazPisanie(null); }

  private skonci(): boolean { const { stav } = this.h; if (!stav.koniec || !stav.polozeny) return false; this.zastav(); this.koniec?.(); return true; }
  private tik(): void {
    if (!this.timer) return; const t = performance.now(), dt = Math.min(250, t - this.posledne); this.posledne = t; if (this.stoji || document.hidden) { this.naposledy += dt; return; }
    for (const [id, z] of this.odpocty) if (z > 0) this.odpocty.set(id, Math.max(0, z - dt));
    const prst = t < this.dovtedy, leze = this.h.stav.polozeny; if (!leze) this.lezi = 0; if (!prst && this.skonci()) return;
    const p = dalsie(this.h.den, this.h.stav); if (!p) { if (!prst) this.ukazPisanie(null); return; }
    /* only whoever is answering them goes on, and the seconds of a manipulator */
    if (!p.prv && p.druh !== 'nula' && !leze && this.o.mysli()) { this.cakane = 0; this.naposledy = t; if (!prst) this.ukazPisanie(null); return; }
    const kluc = `${p.druh}:${p.id}`; if (kluc !== this.ciel) { this.ciel = kluc; this.cakane = 0; }
    this.cakane += dt; this.dlho = leze ? 0 : this.dlho + dt; if (prst) return;          // nothing moves under a finger, but taps do not hold the time back
    /* a new scene waits for quiet. Whoever never stops doing things would wait for ever, so to them it comes in the middle */
    const [treba, davka] = this.treba(p), cas = davka ? this.cakane : this.dlho > NEPOKOJ && this.cakane > 2500 ? 1e6 : Math.min(this.cakane, t - this.naposledy);
    this.ukazPisanie(davka && treba < 1e6 && cas > 260 && p.druh === 'sprava' ? p.id : null); if (cas < treba) return;
    if (!davka) this.o.plynie(); this.navrat = false; this.dlho = 0; this.ciel = ''; this.pisane = '?';      /* '?': whoever was typing has sent it, so the next look clears the dots everywhere */
    if (this.lezi === 1) this.lezi = 2;
    for (const d of this.h.urob({ u: 'dalej' })) {
      if (d.d === 'prislo') { const m = this.h.sprava(d.zapis.id); if (m.odpocet) this.odpocty.set(m.id, m.odpocet * 1000); if (this.drzi?.kto === m.od) this.drzi = null; } else if (d.d === 'nula') this.odpocty.set(d.sprava, 0);
    }
  }
  /* how many milliseconds until the next thing, and whether it belongs to what is already going on */
  private treba(p: Planovane): [number, boolean] {
    const { stav } = this.h, blizko = p.o - stav.cas < BURST;
    if (stav.polozeny) return this.lezi === 1 ? [1500, true] : blizko && p.druh === 'sprava' ? [1100, true] : [Infinity, false];
    if (p.druh === 'nula') return [this.odpocty.get(p.id) ? 1e9 : 0, true];     // real seconds, and only a manipulator has them
    if (this.navrat) return [1300, true];
    if (p.druh === 'ticho') return blizko ? [600, true] : [this.pokoj(), false];
    const m = this.h.sprava(p.id);
    if (m.cez || (blizko && (p.prv || this.o.vRozhovore() !== m.vlakno || !this.otazka()))) return [m.pauza ?? PISE([...m.text].length), true];
    return [this.pokoj(), false];
  }
  /* a question in front of the child: asked in the conversation that is open, and nothing said or shown there since. An answer on its way never waits for it */
  private otazka(): boolean {
    const { stav, den } = this.h, v = this.o.vRozhovore(), u = v ? den.uzly.find(x => x.id === stav.uzly[v]) : undefined; if (!u || u.volny) return false;
    const r = stav.zaznam.filter(z => z.vlakno === v), ja = r.map(z => z.od).lastIndexOf('ja'); return ja < (u.po ? r.findIndex(z => z.id === u.po) : r.length - 1);
  }
  /* the quiet a new scene waits for: longest while a question is open in front of the child */
  private pokoj(): number {
    if (this.otazka()) return 13000; if (this.o.inde()) return 11000; return this.h.neprecitane(...this.h.den.vlakna.map(x => x.id)) ? 9000 : 5200;
  }
  private ukazPisanie(id: string | null): void {
    if ((id ?? '') === this.pisane) return; this.pisane = id ?? ''; const m = id ? this.h.sprava(id) : null;
    if (m && m.od !== 'ja' && !['system', 'koniec', 'pise'].includes(m.typ ?? '') && !this.h.osoba(m.od).nikto && m.od !== 'telefon') this.o.pise(m.vlakno, m.od); else this.o.pise(this.drzi?.vlakno ?? '', this.drzi?.kto ?? null);
  }
}
