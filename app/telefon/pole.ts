/* The field where something can be answered. Three to five things a child could really send, in no order of merit. */
import { odpovedeUzla } from '../../jadro/stroj.ts';
import { $, el } from '../dom.ts';
import { IK } from '../ikony.ts';
import type { Telefon } from './telefon.ts';

export interface Pole { el: HTMLElement; otvorene(): boolean; zavri(): void; nakresli(): void; obnov(): void; ohnisko(): HTMLElement | null }
const NIC_NENAPADA = 4200;
export function pole(t: Telefon, vlakno: string, napisane: string, x: { od(): number; dole?(): void; po?(): void } = { od: () => performance.now() }): Pole {
  const h = t.h, e = el('div.pole'); let moznosti: HTMLElement | null = null, ponuka = '', prejde = 0;
  const napis = (): HTMLElement | null => $('.napis', e);
  function nakresli(): void {
    const b = el('button.napis', { type: 'button', 'aria-expanded': 'false', onclick: () => (moznosti ? zavri() : otvor()) }, napisane); b.insertAdjacentHTML('beforeend', IK.pero); moznosti = null; e.replaceChildren(b);
  }
  const teraz = (): string => { const u = h.uzol(vlakno); return `${u?.id ?? ''}:${odpovedeUzla(u, h.stav).map(q => q.id)}`; };
  function otvor(): void { t.z.tuk(.6); ponukni(); ($('button', moznosti!) ?? napis())!.focus({ preventScroll: true }); }
  function ponukni(): void {
    const u = h.uzol(vlakno), od = odpovedeUzla(u, h.stav), bolo = moznosti; ponuka = teraz(); clearTimeout(prejde);
    moznosti = el('div.moznosti', { role: 'group', 'aria-label': 'Čo by sa dalo napísať' }, od.length ? od.map(q => el('button.moznost', { type: 'button', text: h.t(q.text), onclick: () => {
      if (q.vyber) { t.chod({ a: 'fotky', kam: vlakno }); return; } const za = Math.min(600, (performance.now() - x.od()) / 1000); zavri(); h.urob({ u: 'odpoved', uzol: u!.id, odpoved: q.id, za }); x.po?.(); napis()?.focus({ preventScroll: true });
    } })) : el('p.jemne.nic', { role: 'status' }, 'Teraz ti nič nenapadá.'));
    if (bolo) bolo.replaceWith(moznosti); else e.prepend(moznosti); napis()!.setAttribute('aria-expanded', 'true'); x.dole?.(); requestAnimationFrame(() => x.dole?.()); if (!od.length) prejde = window.setTimeout(zavri, NIC_NENAPADA);
  }
  /* somebody has just written something that can be answered: „nothing comes to mind“ turns into replies by itself */
  function obnov(): void { if (!moznosti || ponuka === teraz()) return; const v = moznosti.contains(document.activeElement); ponukni(); if (v) ($('button', moznosti) ?? napis())!.focus({ preventScroll: true }); }
  function zavri(): void { clearTimeout(prejde); moznosti?.remove(); moznosti = null; napis()?.setAttribute('aria-expanded', 'false'); }
  e.addEventListener('keydown', ev => {
    if (!moznosti) return; const m = [...moznosti.querySelectorAll<HTMLElement>('button')], i = m.indexOf(document.activeElement as HTMLElement);
    if (ev.key === 'Escape') { ev.stopPropagation(); zavri(); napis()!.focus(); } else if ((ev.key === 'ArrowDown' || ev.key === 'ArrowUp') && m.length) { ev.preventDefault(); m[ev.key === 'ArrowDown' ? (i + 1) % m.length : (i < 1 ? m.length : i) - 1].focus(); }
  });
  /* open means that there is something to choose from. A passing thought does not stop the day. */
  nakresli(); return { el: e, otvorene: () => !!$('button', moznosti ?? undefined) && !!moznosti, zavri, nakresli, obnov, ohnisko: napis };
}
