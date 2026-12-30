/* The same day from outside. Each thing the child gave away lights one comb of lines, and the lines slowly make somebody.
   What a stranger has comes last, and before it is said what that is, it is said that nobody is to blame. */
import { vidno, zajtra } from '../../jadro/vecer.ts';
import { JAVISKO as J, N } from '../../hladina/tvary.ts';
import { KLUD } from '../../hladina/povrch.ts';
import { el } from '../dom.ts';
import type { Scena, Vecer } from './vecer.ts';

const HREBEN = [0, 6, 3, 9, 1, 7, 4, 10, 2, 8, 5, 11];                           // which twelfth of the lines comes next
export function scenaVidno(v: Vecer): Scena {
  const { h, p, zv } = v.o, vsetko = vidno(h.den, h.stav), riadok = (c: { text: string }): HTMLElement => el('li', null, h.t(c.text)), svoje = vsetko.filter(c => !c.cudzi).map(riadok), cudzie = vsetko.filter(c => c.cudzi).map(riadok), este = zajtra(h.den, h.stav);
  const druhy = el('div.vidno-druhy', null, el('h3', null, 'A toto má niekto cudzí'), este ? el('p', null, este) : null), pomoc = el('button.tl.druhe', { type: 'button', 'aria-haspopup': 'dialog', onclick: (u: Event) => { u.stopPropagation(); v.o.pomoc(); } }, 'Kto ti pomôže');
  const text = el('div.vidno-text', null, el('ul.vidno-zoznam', null, svoje), cudzie.length ? el('div.vidno-cudzie', null, druhy, el('ul.vidno-zoznam', null, cudzie), pomoc) : null);
  const e = el('div.vidno', { onclick: () => dalsia() }, el('div.vidno-hlava', null, el('h2', { tabindex: -1 }, 'Toto vidí ktokoľvek'), el('p', null, 'Vidí požičaný telefón. Teba nie.')), text, el('div.vidno-miesto', { 'aria-hidden': 'true' })), kroky = cudzie.length ? [...svoje, druhy, ...cudzie, pomoc] : svoje; let k = 0, i = 0, hreben = 0;
  /* on a small screen the list scrolls: it fades where there is more, and the keyboard can reach it */
  const okraje = (): void => { const z = text.scrollHeight - text.clientHeight; text.classList.toggle('viac-hore', text.scrollTop > 4); text.classList.toggle('viac-dolu', k >= kroky.length && z - text.scrollTop > 4); if (z > 4) text.tabIndex = 0; else text.removeAttribute('tabindex'); };
  text.addEventListener('scroll', okraje, { passive: true });
  function rozmer(): void { const r = (e.querySelector('.vidno-miesto') as HTMLElement).getBoundingClientRect(), { S, W, H } = p.h; J.siluetaX = (r.left + r.width / 2 - W / 2) / S; J.siluetaS = Math.min(r.height / .95, r.width / .8) / S; J.siluetaY = (r.top + r.height / 2 - H / 2) / S - .03 * J.siluetaS; p.ozivni(300); okraje(); }
  function dalsia(): void {
    clearTimeout(i); const co = kroky[k++]; if (!co) { okraje(); v.tlacidlo('Ďalej', true); return; }
    co.classList.add('je'); co.scrollIntoView({ block: 'nearest', behavior: KLUD ? 'auto' : 'smooth' });
    if (co.tagName === 'LI') { const c = hreben++, od = HREBEN[c % 12]; zv.brnkni(['kubo', 'ela', 'nina', 'mina', 'sara', 'mama', 'babka'][c % 7], .4, .5); p.prechod(KLUD ? 0 : 1300, q => { for (let l = 0; l < N; l++) if (l % 12 === od) J.silueta[l] = Math.max(J.silueta[l], q); }); }
    i = window.setTimeout(dalsia, KLUD ? 0 : k >= kroky.length ? 900 : 1000 + 22 * co.textContent!.length);        // as long as it takes to read; a touch hurries it
  }
  J.silueta.fill(0); p.odraz(null); p.svetlo(0); p.utlm(1, 600); p.ciara('klud', 500); p.tvar('silueta', 1500); i = window.setTimeout(dalsia, KLUD ? 0 : 1500);
  return { el: e, dalej: 'Ďalej', rozmer, zrus() { clearTimeout(i); } };
}
