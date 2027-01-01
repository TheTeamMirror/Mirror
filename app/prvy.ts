/* The first open. One still line; it wakes when it is touched and becomes the outline of a phone. The phone asks whose it is. */
import { JAVISKO as J } from '../hladina/tvary.ts';
import { KLUD, type Povrch } from '../hladina/povrch.ts';
import type { Zvuk } from '../hladina/zvuk.ts';
import { MENA } from '../pribeh/ludia.ts';
import { $, el } from './dom.ts';
import type { Javisko } from './javisko.ts';

/* until the whole week is built, the sentence says how long the phone really lasts */
export function prvy(kam: HTMLElement, p: Povrch, zv: Zvuk, j: Javisko, dni: number, hotovo: (meno: string) => void): void {
  J.os = 0; p.tvar('still', 0); p.utlm(1, 0); p.odraz(null);
  const b = el('button.prvy', { type: 'button', onclick: () => zobud() }, el('h1', { text: 'MIRROR' }), el('p', null, dni < 7 ? 'Na deň dostaneš cudzí telefón.' : 'Na týždeň dostaneš cudzí telefón.'), el('span.prvy-rada', null, 'Dotkni sa čiary.'), el('small', null, 'Telefón aj ľudia v ňom sú vymyslení.')); kam.append(b);
  /* the line is the only thing on the screen that answers, so it answers to a hand coming near */
  let blizko = 0; const pohyb = (e: PointerEvent): void => { const d = Math.abs(e.clientY - innerHeight / 2) / innerHeight; if (d < .06 && performance.now() - blizko > 900) { blizko = performance.now(); p.dopad(e.clientX, e.clientY, .02); } }; b.addEventListener('pointermove', pohyb);
  let raz = false;
  function zobud(): void {
    if (raz) return; raz = true; zv.prebud(); zv.spustLinku(); zv.brnkni('kubo', 1, .5); b.classList.add('odchod'); b.inert = true;
    p.dopad(innerWidth / 2, innerHeight / 2, .085); p.dopad(innerWidth * .28, innerHeight / 2, .05); setTimeout(() => p.dopad(innerWidth * .72, innerHeight / 2, .05), 90);
    setTimeout(cije, KLUD ? 0 : 620); setTimeout(() => b.remove(), KLUD ? 0 : 1000);
  }
  function cije(): void {
    const t = el('section.telefon.rodi', { 'aria-label': 'Telefón' }), obal = el('div.cije', null, el('h1', { tabindex: -1 }, 'Čí je tento telefón?'), MENA.map((m, i) => el('button', { type: 'button', onclick: () => vyber(m, i) }, el('span', null, m)))); t.append(obal); j.el.append(t); j.rozmer(); j.kamera(.17, 1, 0, 1500);
    t.style.setProperty('--kryje', j.velke ? '.34' : '0');
    const rady = (): void => { const r = obal.querySelectorAll<HTMLElement>('button'); if (r.length !== 4) return; obal.style.setProperty('--rad4', `${r[0].offsetHeight}px`); r.forEach((e, g) => { const y = j.vyska(e, .5) + .02; J.rady[2 * g] = y - .0025; J.rady[2 * g + 1] = y + .0025; }); p.ozivni(300); };
    rady(); j.priZmene.add(rady); p.tvar('telefon', KLUD ? 0 : 1500); const napni = setTimeout(() => { p.tvar('struny', 1300); rady(); zv.brnkni('nina', .5, .5); }, KLUD ? 0 : 900); setTimeout(() => $('h1', obal)?.focus({ preventScroll: true }), 60);
    function vyber(m: string, i: number): void { clearTimeout(napni); zv.brnkni(['kubo', 'ela', 'mama', 'babka'][i]); p.brnkni(2 * i, 1.1); p.brnkni(2 * i + 1, 1.1); j.priZmene.delete(rady); obal.inert = true; obal.classList.add('odchod'); setTimeout(() => { t.remove(); hotovo(m); }, KLUD ? 0 : 420); }
  }
}
