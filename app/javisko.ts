/* The stage. The phone and the lines share one plane: the same lean, the same eye, the same distance.
   So a ripple that starts under a message really runs out from under it. */
import { JAVISKO as J } from '../hladina/tvary.ts';
import { OKO } from '../hladina/hladina2.ts';
import type { Povrch } from '../hladina/povrch.ts';
import { KLUD } from '../hladina/povrch.ts';
import { el } from './dom.ts';

export const LEZI = .17;                                                        // the lean of a phone somebody is looking at
export class Javisko {
  el = el('div.javisko', null, el('div.pod-telefonom', { 'aria-hidden': 'true' })); p: Povrch; velke = false; tw = 0; th = 0; tm = 0; r = 0; zoom = 1; naklon = 0; posun = 0; private stop?: () => void;
  priZmene = new Set<() => void>();
  constructor(p: Povrch) { this.p = p; this.rozmer(); addEventListener('resize', () => { this.rozmer(); }); document.fonts?.ready.then(() => this.rozmer()); }
  rozmer(): void {
    const W = innerWidth, H = innerHeight, k = document.documentElement.style; this.velke = W > 760 && H > 480;
    document.documentElement.classList.toggle('velke', this.velke);
    if (this.velke) {
      /* a school laptop shows some 620 of its 768 lines, a zoomed page even fewer. First the water below gives way, then the phone
         grows wider than phones are; the letters never get smaller. */
      const hore = Math.max(50, H * .052), pod = Math.max(18, Math.min(H * .1, (H - 470) * .32)); this.th = Math.round(H - hore - pod); this.tm = hore - pod;
      const fs = Math.max(20, this.th * .0282); this.tw = Math.round(Math.min(Math.max(this.th * .66, fs * 18.6), W * .8)); this.r = fs * 1.9; k.setProperty('--fs', `${fs}px`); k.setProperty('--tw', `${this.tw}px`); k.setProperty('--th', `${this.th}px`); k.setProperty('--tm', `${this.tm}px`);
    } else { for (const v of ['--fs', '--tw', '--th', '--tm']) k.removeProperty(v); this.tw = W; this.r = 0; if (this.naklon) this.naklon = 0; }
    this.nastav(); for (const f of this.priZmene) f();
  }
  /* where the phone lies, in the units of the lines */
  nastav(): void {
    const { S, W, H } = this.p.h, z = this.zoom, t = this.el.querySelector<HTMLElement>('.telefon');
    this.p.h.naklon = this.naklon; this.el.style.transform = this.velke ? `perspective(${(OKO * S).toFixed(1)}px) rotateX(${this.naklon.toFixed(4)}rad) translateY(${(this.posun * S).toFixed(1)}px) scale(${z.toFixed(4)})` : 'none';
    if (!t) return; const w = t.offsetWidth, h = t.offsetHeight, x = t.offsetLeft + w / 2 - W / 2, y = t.offsetTop + h / 2 - H / 2;
    Object.assign(J.telefon, { x: x * z / S, y: y * z / S + this.posun, w: w * z / 2 / S, h: h * z / 2 / S, r: (this.velke ? this.r : 20) * z / S });
  }
  /* a height inside the phone → a height on the plane of the lines */
  vyska(e: HTMLElement, podiel = .5): number { let y = 0, u: HTMLElement | null = e; while (u && u !== this.el) { y += u.offsetTop; u = u.offsetParent as HTMLElement | null; } return ((y + e.offsetHeight * podiel) - this.p.h.H / 2) * this.zoom / this.p.h.S + this.posun; }
  kamera(naklon: number, zoom: number, posun = 0, ms = 1200): void {
    if (!this.velke) { naklon = 0; zoom = 1; posun = 0; } if (Math.abs(naklon - this.naklon) + Math.abs(zoom - this.zoom) + Math.abs(posun - this.posun) < 1e-4) return;
    this.stop?.(); const a = this.naklon, b = this.zoom, c = this.posun;
    this.stop = this.p.prechod(KLUD ? 0 : ms, k => { this.naklon = a + (naklon - a) * k; this.zoom = b + (zoom - b) * k; this.posun = c + (posun - c) * k; this.nastav(); for (const f of this.priZmene) f(); });
  }
  dopad(e: Element | null | undefined, sila = .045): void { const r = e?.getBoundingClientRect(); if (r && r.width) this.p.dopad(r.left + r.width / 2, r.top + r.height / 2, sila); }
}
