/* The evening. The phone is laid down, its glass is dark, and dark glass is a mirror.
   Six quiet scenes follow each other; every one of them can be left at any moment. */
import type { Den } from '../../jadro/typy.ts';
import { otazka, slovo } from '../../jadro/vecer.ts';
import { KLUD, type Povrch } from '../../hladina/povrch.ts';
import type { Zvuk } from '../../hladina/zvuk.ts';
import { $, el } from '../dom.ts';
import type { Hra } from '../hra.ts';
import type { Javisko } from '../javisko.ts';
import type { Telefon } from '../telefon/telefon.ts';
import type { KrokVecera } from '../ulozisko.ts';
import { scenaOsi } from './os.ts';
import { scenaVidno } from './vidno.ts';
import { scenaOtazky, scenaSlova } from './slovo.ts';
import { scenaSpat } from './spat.ts';
import { scenaOdrazu } from './odraz.ts';

export interface Okolie {
  den: Den; h: Hra; p: Povrch; zv: Zvuk; j: Javisko;
  pamat: { krok: KrokVecera; odpovede: Record<string, string>; naostro: boolean };
  uloz(): void; odznova(): void; vymaz(): void; pomoc(): void; telefon(t: Telefon | null): void;            // Späť borrows a phone for a while; the frame must know about it
}
/* dalej: what the button at the bottom says; null when the scene has none. este: the scene has one more page of its own and has just turned to it */
/* nazad: one step back inside the scene; false when it stands at its own beginning */
export interface Scena { el: HTMLElement; dalej: string | null; este?(): boolean; nazad?(): boolean; ohnisko?(): HTMLElement | null; rozmer?(): void; zrus?(): void }

const SCENY: Record<KrokVecera, (v: Vecer) => Scena> = { os: scenaOsi, vidno: scenaVidno, slovo: scenaSlova, otazka: scenaOtazky, spat: scenaSpat, odraz: scenaOdrazu };

export class Vecer {
  el = el('section.vecer', { 'aria-label': 'Večer' }); o: Okolie; scena: Scena | null = null; tl: HTMLButtonElement; tl2: HTMLButtonElement; dole: HTMLElement; private f2: () => void = () => {}; private od = 0; hlas = el('div.len-citac', { role: 'status', 'aria-live': 'polite' });
  constructor(o: Okolie, kam: HTMLElement) {
    /* a button that has just come, or has just changed what it says, was not what the finger was sent for */
    const raz = (f: () => void) => (): void => { if (performance.now() - this.od < 350) return; o.zv.tuk(); f(); };
    this.o = o; this.tl = el('button.tl.druhe', { type: 'button', onclick: raz(() => { if (this.scena?.este?.()) this.od = performance.now(); else this.dalsi(); }) }, 'Ďalej'); this.tl2 = el('button.tl.tiche', { type: 'button', hidden: true, onclick: raz(() => this.f2()) }); this.dole = el('div.vecer-dole', null, this.tl2, this.tl); this.el.append(this.dole, this.hlas); kam.append(this.el);
    let i = 0; addEventListener('resize', () => { clearTimeout(i); i = window.setTimeout(() => this.premeraj(), 90); }); document.fonts?.addEventListener?.('loadingdone', () => this.premeraj());      // opened again in the middle of the evening, the letters arrive after the scene
  }
  /* what lies hidden under Pomoc has no size; it is measured when it comes back */
  premeraj(): void { if (this.el.getClientRects().length) this.scena?.rozmer?.(); }
  kroky(): KrokVecera[] { const { den, h } = this.o; return ['os', 'vidno', ...(slovo(den, h.stav) ? ['slovo' as const] : []), ...(otazka(den, h.stav) ? ['otazka' as const] : []), 'spat', 'odraz']; }
  dalsi(): void { const k = this.kroky(), i = k.indexOf(this.o.pamat.krok); if (i < k.length - 1) this.chod(k[i + 1]); }
  /* the back button of the real phone. Before the axis there is nothing */
  nazad(): boolean { if (this.scena?.nazad?.()) return true; const k = this.kroky(), i = k.indexOf(this.o.pamat.krok); if (i < 1) return false; this.chod(k[i - 1]); return true; }
  chod(krok: KrokVecera): void {
    const k = this.kroky().includes(krok) ? krok : 'os', stara = this.scena; stara?.zrus?.(); this.o.pamat.krok = k; this.o.uloz(); this.od = performance.now();
    if (stara) { stara.el.classList.add('odchod'); stara.el.inert = true; setTimeout(() => stara.el.remove(), KLUD ? 0 : 420); }
    this.tlacidlo('Ďalej', false); this.druhe(null); const s = this.scena = SCENY[k](this); if (s.dalej == null) this.tlacidlo(null, false); s.el.classList.add('scena'); s.el.classList.toggle('po', !!stara); this.el.insertBefore(s.el, this.dole); this.el.dataset.krok = k; s.rozmer?.();
    (s.ohnisko?.() ?? $('h2,button', s.el))?.focus({ preventScroll: true });
  }
  /* the button brightens when there is nothing left to see; it never waits for that */
  tlacidlo(text: string | null, hotovo: boolean): void { if (this.tl.hidden !== (text == null)) this.od = performance.now(); this.tl.hidden = text == null; this.tl.textContent = text ?? ''; this.tl.classList.toggle('hlavne', hotovo); this.tl.classList.toggle('druhe', !hotovo); }
  druhe(text: string | null, f: () => void = () => {}): void { if (this.tl2.hidden !== (text == null)) this.od = performance.now(); this.tl2.hidden = text == null; this.tl2.textContent = text ?? ''; this.f2 = f; }
  zrus(): void { this.scena?.zrus?.(); this.el.remove(); }
}
