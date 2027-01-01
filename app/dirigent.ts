/* The conductor. The engine knows what comes next; this decides when. Whoever is talking in one conversation goes on at the pace of somebody typing,
   but never faster than it can be read. A new scene, or somebody else's conversation, waits until what has come is read and the child has stopped doing things,
   though not for ever. Thinking costs nothing: while something is open that the child is choosing in, nobody new comes, not even in the middle of a conversation. */
import type { Planovane } from '../jadro/typy.ts';
import { dalsie } from '../jadro/stroj.ts';
import type { Hra } from './hra.ts';

export interface Oci { mysli(): boolean; vRozhovore(): string | null; inde(): boolean; pise(vlakno: string, kto: string | null): void; plynie(): void }
const PISE = (n: number): number => Math.min(2500, Math.max(950, 520 + 31 * n));
const BURST = 1.3;                                                              // minutes: closer than this and it is one conversation
const CITA = (n: number): number => Math.min(6000, 450 + 46 * Math.max(10, n));                     // ms: how long a ten-year-old reads a message of n characters and looks who wrote it
const NEPOKOJ = { nic: 20000, nove: 35000 };                                    // ms: hands that never rest keep a new scene waiting this long and no longer; longer while there is something they have not read or while they look around
const DAVKA = 3;                                                                // so many messages come into a conversation nobody is looking at, and then it waits to be opened

export class Dirigent {
  h: Hra; o: Oci; stoji = false; koniec?: () => void; odpocty = new Map<string, number>();            // counters under a manipulator's link, real milliseconds left
  private timer = 0; private posledne = 0; private cakane = 0; private naposledy = performance.now(); private ciel = ''; private lezi = 0; private dlho = 0; private navrat = false; private pisane = ''; private dovtedy = 0; private drzi: { vlakno: string; kto: string } | null = null;
  private tu: string | null = null; private docita = 0; private videne: number; private kopa = new Map<string, number>(); private nevidene = 0; private davka = DAVKA; private nechane = 0;
  constructor(h: Hra, o: Oci) { this.h = h; this.o = o; this.videne = h.stav.zaznam.length; }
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

  /* Children read and answer at very different speeds, and the day goes at theirs. How fast they have been answering says it; until they have answered twice, it is taken slowly */
  private tempo(): number {
    const za = String(this.h.stav.fakty.odpovede ?? '').split(' ').filter(Boolean).map(Number).slice(-4).sort((a, b) => a - b); return za.length < 2 ? 1.2 : Math.min(1.7, Math.max(.8, .65 + .07 * za[za.length >> 1]));
  }
  /* until when the child is reading: what lands in front of them, and the whole pile when they open a conversation where something was waiting. Whoever has answered has read it */
  private citanie(t: number): void {
    const { zaznam } = this.h.stav, tu = this.h.stav.polozeny ? null : this.o.vRozhovore();
    if (tu !== this.tu) { this.tu = tu; const kopa = tu ? this.kopa.get(tu) ?? 0 : 0; this.docita = t + Math.min(20000, kopa); if (tu) this.kopa.delete(tu); if (kopa) { this.nevidene = 0; this.davka = DAVKA; } }
    for (; this.videne < zaznam.length; this.videne++) {
      const z = zaznam[this.videne]; if (z.od === 'ja') { this.docita = t; this.nechane = 0; continue; } const m = z.druh === 'sprava' ? this.h.sprava(z.id) : null, ms = CITA([...(m?.text ?? ''), ...(m?.popis ?? '')].length) * this.tempo();
      if (z.vlakno === tu) this.docita = Math.max(this.docita, t) + ms; else { this.kopa.set(z.vlakno, (this.kopa.get(z.vlakno) ?? 0) + ms); this.nevidene++; }
    }
  }
  private skonci(): boolean { const { stav } = this.h; if (!stav.koniec || !stav.polozeny) return false; this.zastav(); this.koniec?.(); return true; }
  private tik(): void {
    if (!this.timer) return; const t = performance.now(), preslo = t - this.posledne, dt = Math.min(250, preslo); this.posledne = t; if (this.stoji || document.hidden) { this.naposledy += dt; this.docita += preslo; return; }          // nobody reads behind a closed door
    for (const [id, z] of this.odpocty) if (z > 0) this.odpocty.set(id, Math.max(0, z - dt));
    this.citanie(t); const prst = t < this.dovtedy, leze = this.h.stav.polozeny; if (!leze) this.lezi = 0; if (!prst && this.skonci()) return;
    const p = dalsie(this.h.den, this.h.stav); if (!p) { if (!prst) this.ukazPisanie(null); return; }
    /* only whoever is answering them goes on, and the seconds of a manipulator */
    if (!p.prv && p.druh !== 'nula' && !leze && this.o.mysli()) { this.cakane = 0; this.naposledy = t; if (!prst) this.ukazPisanie(null); return; }
    const kluc = `${p.druh}:${p.id}`; if (kluc !== this.ciel) { this.ciel = kluc; this.cakane = 0; }
    this.cakane += dt; this.dlho = leze ? 0 : this.dlho + dt; if (prst) return;          // nothing moves under a finger, but taps do not hold the time back
    /* a new scene waits for quiet. Whoever never stops doing things would wait for ever, so to them it comes in the middle */
    const [treba, davka] = this.treba(p, t), cas = davka ? this.cakane : this.dlho > this.nepokoj() && this.cakane > 2500 ? 1e6 : Math.min(this.cakane, t - this.naposledy, t - this.docita);
    this.ukazPisanie(davka && treba < 1e6 && cas > Math.max(260, treba - 2500) && p.druh === 'sprava' ? p.id : null); if (cas < treba) return;
    if (!davka) { if (this.otazka()) this.nechane++; this.o.plynie(); this.davka = this.pokracuje(p) ? this.davka * 2 : DAVKA; this.nevidene = 0; } this.navrat = false; this.dlho = 0; this.ciel = ''; this.pisane = '?';      /* '?': whoever was typing has sent it, so the next look clears the dots everywhere */
    if (this.lezi === 1) this.lezi = 2;
    for (const d of this.h.urob({ u: 'dalej' })) {
      if (d.d === 'prislo') { const m = this.h.sprava(d.zapis.id); if (m.odpocet) this.odpocty.set(m.id, m.odpocet * 1000); if (this.drzi?.kto === m.od) this.drzi = null; } else if (d.d === 'nula') this.odpocty.set(d.sprava, 0);
    }
  }
  /* how many milliseconds until the next thing, and whether it belongs to what is already going on */
  private treba(p: Planovane, t: number): [number, boolean] {
    const { stav } = this.h, blizko = p.o - stav.cas < BURST;
    if (stav.polozeny) return this.lezi === 1 ? [1500, true] : blizko && p.druh === 'sprava' ? [1100, true] : [Infinity, false];
    if (p.druh === 'nula') return [this.odpocty.get(p.id) ? 1e9 : 0, true];     // real seconds, and only a manipulator has them
    if (this.navrat) return [1300, true];
    if (p.druh === 'ticho') return blizko ? [600, true] : [this.pokoj(), false];
    const m = this.h.sprava(p.id), pise = m.pauza ?? PISE([...m.text].length); if (m.cez) return [pise, true];
    if (p.prv || (this.pokracuje(p) && !(this.o.vRozhovore() === m.vlakno ? this.otazka() : this.nevidene >= this.davka))) return [Math.max(pise, this.cakane + this.docita - t), true];
    return [this.pokoj(), false];
  }
  /* the same people go on with what they were saying. Somebody else, or the same ones an hour later, is something new */
  private pokracuje(p: Planovane): boolean {
    const { stav } = this.h; if (p.druh !== 'sprava' || p.o - stav.cas >= BURST) return false; const v = this.h.sprava(p.id).vlakno, z = stav.zaznam.findLast(q => q.od !== 'ja');
    return !z || z.o < 0 || z.vlakno === v || this.h.vlakno(v).druh === 'hovor';
  }
  /* a question in front of the child: asked in the conversation that is open, and nothing said or shown there since. An answer on its way never waits for it */
  private otazka(): boolean {
    const { stav, den } = this.h, v = this.o.vRozhovore(), u = v ? den.uzly.find(x => x.id === stav.uzly[v]) : undefined; if (!u || u.volny) return false;
    const r = stav.zaznam.filter(z => z.vlakno === v), ja = r.map(z => z.od).lastIndexOf('ja'); return ja < (u.po ? r.findIndex(z => z.id === u.po) : r.length - 1);
  }
  /* the quiet a new scene waits for, counted from the moment everything in front of the child is read: longest while a question is open there, though somebody who keeps leaving questions open is not kept waiting over each of them */
  private pokoj(): number { return this.tempo() * (this.otazka() ? [14000, 12000, 9000][Math.min(2, this.nechane)] : this.o.inde() ? 12000 : this.nieco() ? 9000 : 3800); }
  private nepokoj(): number { return this.otazka() || this.o.inde() || this.nieco() ? NEPOKOJ.nove : NEPOKOJ.nic; }
  private nieco(): boolean { return this.h.neprecitane(...this.h.den.vlakna.map(x => x.id)) > 0; }
  private ukazPisanie(id: string | null): void {
    if ((id ?? '') === this.pisane) return; this.pisane = id ?? ''; const m = id ? this.h.sprava(id) : null;
    if (m && m.od !== 'ja' && !['system', 'koniec', 'pise'].includes(m.typ ?? '') && !this.h.osoba(m.od).nikto && m.od !== 'telefon') this.o.pise(m.vlakno, m.od); else this.o.pise(this.drzi?.vlakno ?? '', this.drzi?.kto ?? null);
  }
}
