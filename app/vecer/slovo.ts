/* One word, after it has been lived. And one question, answered with one touch or not at all. */
import { otazka, slovo } from '../../jadro/vecer.ts';
import { JAVISKO as J } from '../../hladina/tvary.ts';
import { KLUD } from '../../hladina/povrch.ts';
import { el } from '../dom.ts';
import type { Scena, Vecer } from './vecer.ts';

export function scenaSlova(v: Vecer): Scena {
  const { h, p, zv } = v.o, t = slovo(h.den, h.stav)!, w = el('span.slovo-velke', { text: `${t.text}.` }), odlesk = el('span.slovo-odlesk', { 'aria-hidden': 'true', text: `${t.text}.` });
  const e = el('div.slovo', null, el('div.slovo-hore', null, el('p.slovo-pred', null, t.pred), el('h2', { tabindex: -1 }, el('span.slovo-male', null, 'Volá sa to '), w)), odlesk);
  /* the word is as wide as the screen lets it be */
  const rozmer = (): void => { w.style.fontSize = ''; const f = parseFloat(getComputedStyle(w).fontSize), k = (e.clientWidth - 2.6 * 16) / w.getBoundingClientRect().width; w.style.fontSize = odlesk.style.fontSize = `${Math.min(f * k, 13 * 16, innerHeight * .215).toFixed(1)}px`; const r = w.getBoundingClientRect(); J.os = (r.bottom + r.height * .02 - p.h.H / 2) / p.h.S; J.zaves.fill(J.os); p.ozivni(300); };
  p.odraz(null); p.svetlo(.95); p.utlm(1, 500); p.ciara('poznanie', 700); p.tvar('zaves', 1200); setTimeout(() => zv.brnkni('nikto', .6, .5), KLUD ? 0 : 1900);
  return { el: e, dalej: 'Ďalej', rozmer };
}
/* the words hang on strings, the way the names did on the first evening of the phone */
export function scenaOtazky(v: Vecer): Scena {
  const { h, p, zv, pamat } = v.o, o = otazka(h.den, h.stav)!, uz = pamat.odpovede[o.id];
  const b = o.slova.map((s, i) => el('button.slovo-struna', { type: 'button', 'aria-pressed': String(s === uz), onclick: () => vyber(i) }, el('span', null, s))), e = el('div.otazka', null, el('h2', { tabindex: -1 }, o.otazka), el('p.otazka-navod', null, 'Ťukni na to, čo najviac sedí. Alebo choď ďalej.'), el('div.otazka-slova', { role: 'group', 'aria-label': o.otazka }, b)); if (uz) e.classList.add('vybrane');
  /* the chosen word hangs on Čiara 24 and the other strings step back */
  const rozsviet = (i: number, ms: number): void => { J.struna24 = i; p.svetlo(1, ms); p.utlm(.5, ms); };
  function vyber(i: number): void { pamat.odpovede[o.id] = o.slova[i]; v.o.uloz(); b.forEach((x, k) => x.setAttribute('aria-pressed', String(k === i))); e.classList.add('vybrane'); rozsviet(i, 400); p.brnkni(i, .45); zv.brnkni(['mama', 'kubo', 'riso', 'ela', 'sara', 'nina'][i], .9); v.tlacidlo('Ďalej', true); }
  function rozmer(): void {
    const { S, W, H } = p.h; Object.assign(J.telefon, { x: 0, y: 0, w: Math.min(W / 2, 760) / S, h: H / 2 / S, r: 0 }); J.neprecitane.fill(0); J.rady.fill(9);
    b.forEach((x, i) => { const r = x.firstElementChild!.getBoundingClientRect(); J.rady[i] = (r.bottom + r.height * .26 - H / 2) / S; }); p.ozivni(300);
  }
  p.odraz(null); p.ciara('klud', 700); if (uz) rozsviet(o.slova.indexOf(uz), 500); else { p.svetlo(.5); p.utlm(.9, 500); } p.tvar('struny', 1300);
  return { el: e, dalej: 'Ďalej', rozmer, zrus() { J.struna24 = 2; } };
}
