/* One place where everything that moves is advanced: the lines, Čiara 24, the tension and the lean of the surface. */
import { Hladina2, type Kreslic } from './hladina2.ts';
import { Hladina2D } from './hladina2d.ts';
import { JAVISKO, N, cl, mix, type MenoTvaru } from './tvary.ts';

export const KLUD = matchMedia('(prefers-reduced-motion: reduce)').matches;      // the person asked for calm

/* cubic-bezier(.2,.7,.1,1), the one easing of the whole product, for what is moved by script */
export const SPOMAL = (t: number): number => { if (t <= 0 || t >= 1) return cl(t); let a = 0, b = 1, s = t; for (let i = 0; i < 14; i++) { s = (a + b) / 2; const k = 1 - s; if (3 * k * k * s * .2 + 3 * k * s * s * .1 + s * s * s < t) a = s; else b = s; } const k = 1 - s; return 3 * k * k * s * .7 + 3 * k * s * s + s * s * s; };
export const VLNKA = (t: number): number => t * t * (3 - 2 * t);

export type Farba24 = 'klud' | 'citanie' | 'hrozba' | 'poznanie' | 'dospely';
export const FARBY: Record<Farba24, string> = { klud: '#E2E8F0', citanie: '#62748E', hrozba: '#B24949', poznanie: '#365481', dospely: '#4FB47E' };
const rgb = (h: string): number[] => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const hex = (a: number[]): string => '#' + a.map(x => Math.round(x).toString(16).padStart(2, '0')).join('');

type Slucka = (ms: number) => boolean | void;
/* what the two renderers have in common; with it one can take over from the other in the middle of a movement */
const STAV = ['to', 'k', 'ms', 't', 'tempo', 'dim', 'napatie', 'naklon', 'os', 'mx', 'my', 'ziara', 'ostrost', 'plna', 'P', 'Q', 'farba', 'vlny', 'w', 'qw', 'st', 'qs', 'dl', 'ql', 'ob', 'qo', 'cas'] as const satisfies readonly (keyof Hladina2D & keyof Hladina2)[];

export class Povrch {
  h: Kreslic; dvaD = false;
  private bezi = new Set<Slucka>(); private cas = 0; private n = 0; private suma = 0; private stupen = 0; private predtym = 0; private vlecie = 0; private zive = 0; private naposledy = 0;
  private farba = rgb(FARBY.klud); private stop24?: () => void; private stopy: Record<string, (() => void) | undefined> = {};
  stav24: Farba24 = 'klud'; private casovace = new Set<(stoj: boolean) => void>(); private stoji = false;

  constructor(cv: HTMLCanvasElement) {
    let h: Kreslic;
    try { if (new URLSearchParams(location.search).has('2d')) throw Error('2d'); h = new Hladina2(cv); }
    catch { const c = cv.cloneNode() as HTMLCanvasElement; cv.replaceWith(c); h = new Hladina2D(c); this.dvaD = true; }
    this.h = h; h.paint(FARBY.klud); JAVISKO.zaves.fill(0);
    addEventListener('resize', () => { this.rozmer(); this.ozivni(); }); document.addEventListener('visibilitychange', () => this.prestav());
    if (!this.dvaD) h.cv.addEventListener('webglcontextlost', () => setTimeout(() => { if (this.h.strata) this.naDvaD(); }, 2500));
    addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { [this.h.mx, this.h.my] = this.h.zPixelov(e.clientX, e.clientY); this.ozivni(400); } }, { passive: true });
    if (!KLUD) requestAnimationFrame(t => this.snimka(t)); else h.kresli();
  }

  /* full speed while something happens, half speed while the water only breathes */
  ozivni(ms = 1200): void { this.zive = Math.max(this.zive, performance.now() + ms); if (KLUD) requestAnimationFrame(() => this.h.kresli()); }
  private snimka(t: number): void {
    requestAnimationFrame(u => this.snimka(u));
    if (document.hidden || this.zastavene) { this.cas = 0; return; }
    const ziva = t < this.zive || this.bezi.size > 0 || this.h.k < 1 || this.h.napatie > .02 || this.stupen < 0;
    if (!ziva && t - this.naposledy < 30) return;
    this.naposledy = t; const naozaj = this.cas ? t - this.cas : 16, dt = Math.min(100, naozaj); this.cas = t;
    for (const f of [...this.bezi]) if (f(dt) === false) this.bezi.delete(f);
    this.struny(dt); this.h.krok(dt); if (ziva) this.straz(naozaj);
  }
  /* plucked strings fade; every hanging line follows the axis at its own pace */
  private struny(dt: number): void {
    const J = JAVISKO; let zije = false;
    for (let g = 0; g < 8; g++) if (J.kmit[g] > .002) { J.kmit[g] *= Math.exp(-dt / 330); zije = true; } else J.kmit[g] = 0;
    if (this.h.to === 'zaves') for (let i = 0; i < N; i++) { if (i === 24) J.zaves[i] = J.os; const d = J.os - J.zaves[i]; if (Math.abs(d) > 1e-5) { J.zaves[i] += d * (1 - Math.exp(-dt / (40 + 9 * i))); if (Math.abs(d) > .0006) zije = true; } }
    /* a line that has been laid down goes straight to its place, the ones still on the axis trail behind it */
    if (this.h.to === 'dno') for (let i = 0; i < N; i++) { if (i === 24) J.zaves[i] = J.os; const d = J.ciele[i] - J.zaves[i]; if (Math.abs(d) > 1e-5) { J.zaves[i] += d * (1 - Math.exp(-dt / (J.ciele[i] === J.os ? 24 + .5 * i : 34))); if (Math.abs(d) > .0004) zije = true; } }
    if (zije) this.ozivni(200);
  }
  /* On a slow machine give up blur first, then sharpness, never smoothness. Where a frame takes as long as three should, the plain canvas
     is quicker than the graphics card; two such looks in a row, so that one hiccup decides nothing. */
  private straz(dt: number): void {
    this.n++; this.suma += dt; if (this.n < 120 && (this.suma < 1200 || this.suma < 55 * this.n)) return;
    const p = this.suma / this.n; this.n = this.suma = 0; if (p >= 55 && !this.dvaD) { if (++this.vlecie > 1) this.naDvaD(); return; } this.vlecie = 0; if (p < 22 || this.stupen > 2) return;
    /* a phone that saves its battery shows thirty frames a second whatever we do: what did not help is given back */
    if (this.stupen > 1 && p > .9 * this.predtym) { this.stupen = 9; this.rozmer(1); return; }
    this.predtym = p; this.stupen++; if (this.stupen === 1) document.documentElement.classList.add('bez-rozmazania'); else this.rozmer(this.stupen === 2 ? .75 : .5);
  }
  /* a canvas given a new size is empty, so it is drawn again before anybody can see it */
  private rozmer(ostrost = this.h.ostrost): void { this.h.ostrost = ostrost; this.h.size(); this.h.kresli(); }

  /* The graphics card is missing, gone or only pretended: the plain canvas goes on from the same place, so nothing jumps. */
  private naDvaD(): void {
    const a = this.h as Hladina2, c = a.cv.cloneNode() as HTMLCanvasElement, b = new Hladina2D(c); for (const k of STAV) (b as unknown as Record<string, unknown>)[k] = a[k];
    c.style.cssText = a.cv.style.cssText; c.style.visibility = ''; a.cv.replaceWith(c); b.size(); this.h = b; this.dvaD = true; this.stupen = Math.min(this.stupen, 1); a.g.getExtension('WEBGL_lose_context')?.loseContext(); b.kresli();
  }

  /* The surface stands under Pomoc and in a tab nobody is looking at. Its timers stand with it, so nothing in the story goes by without the child. */
  get zastavene(): boolean { return this.stoji; }
  set zastavene(ano: boolean) { this.stoji = ano; this.prestav(); }
  private prestav(): void { for (const f of [...this.casovace]) f(this.stoji || document.hidden); }
  potom(ms: number, f: () => void): () => void {
    let i = 0, od = 0; const cas = (stoj: boolean): void => {
      if (stoj) { if (i) { clearTimeout(i); i = 0; ms -= performance.now() - od; } } else if (!i) { od = performance.now(); i = window.setTimeout(() => { this.casovace.delete(cas); f(); }, Math.max(0, ms)); }
    };
    this.casovace.add(cas); cas(this.stoji || document.hidden); return () => { clearTimeout(i); this.casovace.delete(cas); };
  }

  /* a function called once per frame with the elapsed milliseconds, until it returns false */
  animuj(f: Slucka): () => void {
    if (KLUD) { for (let i = 0; i < 4000 && f(16) !== false; i++); this.h.kresli(); return () => {}; }
    this.bezi.add(f); return () => { this.bezi.delete(f); };
  }
  prechod(ms: number, krok: (k: number) => void, koniec?: () => void, tvar: (t: number) => number = SPOMAL): () => void {
    let t = 0; return this.animuj(dt => { t += dt; const k = Math.min(1, t / ms); krok(tvar(k)); if (k === 1) { koniec?.(); return false; } });
  }
  private plynulo(co: string, od: number, ku: number, ms: number, nastav: (x: number) => void, tvar?: (t: number) => number): void {
    this.stopy[co]?.(); if (Math.abs(od - ku) < 1e-4) return nastav(ku); this.stopy[co] = this.prechod(ms, k => nastav(mix(od, ku, k)), undefined, tvar);
  }

  tvar(n: MenoTvaru, ms = 1400): void { this.h.go(n, KLUD ? 0 : ms); if (KLUD) this.h.kresli(); }
  utlm(k: number, ms = 700): void { this.plynulo('dim', this.h.dim, k, ms, x => { this.h.dim = x; }); }
  /* how bright Čiara 24 is while nothing is going on */
  svetlo(k: number, ms = 900): void { this.plynulo('plna', this.h.plna, k, ms, x => { this.h.plna = x; }); }
  nakloni(k: number, ms = 1200): void { this.plynulo('naklon', this.h.naklon, k, ms, x => { this.h.naklon = x; }); }
  napni(k: number, ms = 600): void { this.plynulo('napatie', this.h.napatie, KLUD ? 0 : k, ms, x => { this.h.napatie = x; }); }
  tempo(k: number, ms = 600): void { this.plynulo('tempo', this.h.tempo, k, ms, x => { this.h.tempo = x; }); }
  odraz(y: number | null): void { this.h.os = y; }

  /* Čiara 24: the child's own line. Nobody explains it. The colour is an event, the glow says that something is going on. */
  ciara(stav: Farba24, ms = 480): void {
    if (stav === this.stav24) return; this.stav24 = stav; this.stop24?.();
    const od = this.farba, ku = rgb(FARBY[stav]), z0 = this.h.ziara, z1 = stav === 'klud' || stav === 'citanie' ? 0 : 1;
    this.stop24 = this.prechod(ms, k => { this.h.ziara = mix(z0, z1, k); this.farba = od.map((a, i) => mix(a, ku[i], k)); this.h.paint(hex(this.farba)); });
  }
  /* a message lands at this place on the screen */
  dopad(x: number, y: number, sila = .045): void { if (KLUD) return; this.h.vlna(...this.h.zPixelov(x, y), sila); this.ozivni(3000); }
  brnkni(g: number, sila = 1): void { if (KLUD || g < 0) return; JAVISKO.kmit[g] = Math.min(1.4, JAVISKO.kmit[g] + sila); this.ozivni(1800); }
}
