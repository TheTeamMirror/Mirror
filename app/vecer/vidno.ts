/* The same day from outside. Each thing the child gave away lights one comb of lines, and the lines slowly make somebody.
   What a stranger has comes last, and before it is said what that is, it is said that nobody is to blame and who can help. */
import { vidno, zajtra } from '../../jadro/vecer.ts';
import { JAVISKO as J, N } from '../../hladina/tvary.ts';
import { KLUD } from '../../hladina/povrch.ts';
import { el } from '../dom.ts';
import type { Scena, Vecer } from './vecer.ts';

const HREBEN = [0, 6, 3, 9, 1, 7, 4, 10, 2, 8, 5, 11];                           // which twelfth of the lines comes next
export function scenaVidno(v: Vecer): Scena {
  const { h, p, zv } = v.o, vsetko = vidno(h.den, h.stav), riadok = (c: { text: string }): HTMLElement => el('li', null, h.t(c.text)), svoje = vsetko.filter(c => !c.cudzi).map(riadok), cudzie = vsetko.filter(c => c.cudzi).map(riadok), este = zajtra(h.den, h.stav), veta = este ? /^[^.]+\./.exec(este)![0] : '';      // the first sentence stands alone
  const nadpis = el(KLUD ? 'h2' : 'h3', { tabindex: -1 }, 'Toto sa dostalo k cudzím ľuďom'), druhy = el('div.vidno-druhy', null, nadpis, este ? el('p', null, el('span.vcelku', null, veta), el('br'), este.slice(veta.length).trim()) : null, el('button.tl.druhe', { type: 'button', 'aria-haspopup': 'dialog', onclick: (u: Event) => { u.stopPropagation(); v.o.pomoc(); } }, 'Kto ti pomôže'));
  const hlava = el('div.vidno-hlava', null, el('h2', { tabindex: -1 }, 'Toto o tebe vidí ktokoľvek'), el('p', null, vsetko.some(c => c.id === 'rychlo') ? 'Platí to o telefóne, ktorý máš dnes požičaný. Naozaj tvoje je tu len to, ako rýchlo odpovedáš.' : 'Platí to o telefóne, ktorý máš dnes požičaný. Skutočný telefón však prezrádza podobné veci.'));
  const zoznam = el('ul.vidno-zoznam', null, svoje), druha = cudzie.length ? el('div.vidno-cudzie', { hidden: KLUD }, druhy, el('ul.vidno-zoznam', null, cudzie)) : null, text = el('div.vidno-text', null, zoznam, druha);
  const e = el('div.vidno', { onclick: () => dalsia() }, hlava, text, el('div.vidno-miesto', { 'aria-hidden': 'true' })), kroky: HTMLElement[] = druha && !KLUD ? [...svoje, druhy, ...cudzie] : svoje; let k = 0, i = (): void => {}, hreben = 0;
  /* on a small screen the list scrolls: it fades where there is more, and the keyboard can reach it */
  const okraje = (): void => { const z = text.scrollHeight - text.clientHeight; text.classList.toggle('viac-hore', text.scrollTop > 4); text.classList.toggle('viac-dolu', k >= kroky.length && z - text.scrollTop > 4); if (z > 4) text.tabIndex = 0; else text.removeAttribute('tabindex'); };
  text.addEventListener('scroll', okraje, { passive: true }); text.addEventListener('animationend', okraje);       // a row on its way in still hangs below its place
  function rozmer(): void { const r = (e.querySelector('.vidno-miesto') as HTMLElement).getBoundingClientRect(), { S, W, H } = p.h; J.siluetaX = (r.left + r.width / 2 - W / 2) / S; J.siluetaS = Math.min(r.height / .95, r.width / .8) / S; J.siluetaY = (r.top + r.height / 2 - H / 2) / S - .03 * J.siluetaS; p.ozivni(300); okraje(); }
  function ukaz(co: HTMLElement): void {
    co.classList.add('je'); if (co.tagName !== 'LI') return; const c = hreben++, od = HREBEN[c % 12];
    zv.brnkni(['kubo', 'ela', 'nina', 'mina', 'sara', 'mama', 'babka'][c % 7], .4, .5); p.prechod(KLUD ? 0 : 1300, q => { for (let l = 0; l < N; l++) if (l % 12 === od) J.silueta[l] = Math.max(J.silueta[l], q); });
  }
  function dalsia(): void {
    i(); const co = kroky[k++]; if (!co) { okraje(); v.tlacidlo('Ďalej', true); return; }
    ukaz(co); if (!KLUD) co.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    i = p.potom(KLUD ? 0 : k >= kroky.length ? 900 : 1000 + 22 * co.textContent!.length, dalsia);        // as long as it takes to read; a touch hurries it
  }
  /* Where nothing moves, what a stranger has is a page of its own: everything is there at once, from its first word, and nothing had to scroll by. */
  function este2(): boolean { if (!druha?.hidden) return false; druha.hidden = false; hlava.hidden = zoznam.hidden = true; [druhy, ...cudzie].forEach(ukaz); text.scrollTop = 0; okraje(); nadpis.focus({ preventScroll: true }); return true; }
  J.silueta.fill(0); p.odraz(null); p.svetlo(0); p.utlm(1, 600); p.ciara('klud', 500); p.tvar('silueta', 1500); i = p.potom(KLUD ? 0 : 1500, dalsia);
  return { el: e, dalej: 'Ďalej', este: este2, nazad() { if (!KLUD || !druha || druha.hidden) return false; v.chod('vidno'); return true; }, rozmer, zrus() { i(); } };
}
