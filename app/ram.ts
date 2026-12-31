/* The frame: what is real. The word Simulácia, one switch for the sound, and Pomoc. It is there on every screen and
   never looks like a part of the story. */
import { $, el } from './dom.ts';
import { IK } from './ikony.ts';
import { KTO } from './kto.ts';
import { KLUC, surove } from './ulozisko.ts';

export interface Obsluha { zvuk(): boolean; prepniZvuk(): void; skry(ano: boolean): void; odznova(): void; vymaz(): void; meno(): string | null }

export class Ram {
  el: HTMLElement; o: Obsluha; private strana: HTMLElement | null = null; private zv: HTMLElement; private spat: HTMLElement | null = null;
  constructor(kam: HTMLElement, o: Obsluha) {
    this.el = kam; this.o = o; kam.setAttribute('role', 'banner');
    const sim = el('button.simulacia', { type: 'button', 'aria-haspopup': 'dialog', onclick: () => this.simulacia() }, 'Simulácia'); this.zv = el('button.zvuk', { type: 'button', role: 'switch', onclick: () => { o.prepniZvuk(); this.obnov(); } });
    const pom = el('button.pomoc-tl', { type: 'button', 'aria-haspopup': 'dialog', onclick: () => this.pomoc() }, 'Pomoc');
    kam.replaceChildren(el('div.skupina', null, sim), el('div.skupina', null, this.zv, pom)); this.obnov();
  }
  obnov(): void { const z = this.o.zvuk(); this.zv.setAttribute('aria-checked', String(z)); this.zv.innerHTML = z ? IK.zvuk : IK.ticho; this.zv.append('Zvuk'); this.zv.title = z ? 'Zvuk je zapnutý' : 'Zvuk je vypnutý'; }

  /* A page of the frame covers everything; the phone behind it goes quiet at once. The button somebody has pressed becomes Zavrieť and the
     other one stays where it was, so Pomoc never moves. Both stay in reach while the page scrolls: sometimes a page has to be closed fast. */
  private otvor(nazov: string, sPomocou: boolean, ...deti: (HTMLElement | null)[]): void {
    const spat = this.strana ? this.spat : document.activeElement as HTMLElement | null; this.zavri(false); this.spat = spat; this.o.skry(true); const od = performance.now();
    const zavri = el(`button.v-rame${sPomocou ? '.vlavo' : ''}`, { type: 'button', onclick: () => { if (performance.now() - od > 350) this.zavri(); } }, 'Zavrieť');      // whoever is still tapping must not close what has just opened
    this.strana = el(`div.strana${sPomocou ? '.s-pomocou' : ''}`, { role: 'dialog', 'aria-modal': 'true', 'aria-label': nazov }, zavri, sPomocou ? el('button.v-rame', { type: 'button', onclick: () => this.pomoc() }, 'Pomoc') : null, el('div', null, el('h1', { tabindex: -1 }, nazov), deti)); document.body.append(this.strana); this.strana.scrollTop = 0; $('h1', this.strana)!.focus();
    this.strana.addEventListener('keydown', e => { if (e.key === 'Escape') { this.zavri(); return; } if (e.key !== 'Tab') return; const f = [...this.strana!.querySelectorAll<HTMLElement>('a,button:not([disabled]),[tabindex="0"]')], a = document.activeElement as HTMLElement, i = f.indexOf(a); if (e.shiftKey ? i <= 0 : i === f.length - 1) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } });
  }
  /* the back button of the real phone; false when no page of the frame is open */
  nazad(): boolean { const je = !!this.strana; this.zavri(); return je; }
  zavri(ukaz = true): void { if (!this.strana) return; this.strana.remove(); this.strana = null; if (ukaz) { this.o.skry(false); if (this.spat?.isConnected) this.spat.focus({ preventScroll: true }); } }

  /* checked on 27 December 2026: 116 111 and its chat and e-mail at ldi.sk, 158 and 112 at minv.sk, ochranma.sk through INHOPE */
  pomoc(): void {
    const cislo = (nazov: string, veta: string, c: string, ...este: HTMLElement[]): HTMLElement => el('li', null, el('div', null, el('b', null, nazov), el('span', null, veta)), el('a.cislo', { href: `tel:${c.replace(/\s/g, '')}` }, el('span.len-citac', { text: 'Zavolať ' }), el('span', { text: c.replace(' ', '\u00a0') })), este);
    const odkaz = (adresa: string): HTMLElement => (adresa.includes('@') ? el('a.web', { href: `mailto:${adresa}`, text: adresa }) : el('a.web', { href: `https://${adresa}`, target: '_blank', rel: 'noopener noreferrer', text: adresa })), web = (adresa: string, veta: string): HTMLElement => el('li', null, el('div', null, el('span', null, veta)), odkaz(adresa));
    /* whoever cannot speak right now can write, and must not have to look for it */
    const spolu = (...x: (string | HTMLElement)[]): HTMLElement => el('span', { style: 'white-space:nowrap' }, ...x);       // a comma never stands alone on the next line
    const pisat = el('div.pisat', null, el('p', null, 'Radšej písať? Čet: ', spolu(odkaz('www.ldi.sk'), ','), ' každý deň ', spolu('18:00 – 22:00')), el('p', null, 'E-mail: ', odkaz('116111@ldi.sk')));
    /* on a small screen the advice lies below the numbers, so the two reasons why somebody comes here are named right under them */
    const cudzi = el('h2', { tabindex: -1 }, 'Keď ti píše niekto cudzí'), ucet = el('h2', { tabindex: -1 }, 'Keď ti niekto ukradol účet'), kam = (h: HTMLElement, t: string): HTMLElement => el('button.tl.tiche', { type: 'button', onclick: () => { h.scrollIntoView({ block: 'start' }); h.focus({ preventScroll: true }); } }, t);
    this.otvor('Pomoc', false, el('p.vrch', null, 'Deje sa ti niečo také naozaj? Tu ti pomôžu skutoční ľudia. ', spolu('Nie je to tvoja vina.')),
      el('ul.linky.tri', null, cislo('Linka detskej istoty', 'nonstop, bezplatne, anonymne', '116 111', pisat), cislo('Polícia', 'keď ti niekto ubližuje, vyhráža sa ti alebo ťa okradol, aj cez internet', '158'), cislo('Tiesňová linka', 'keď je niekto v nebezpečenstve práve teraz', '112')),
      el('div.skoky', null, kam(cudzi, 'Píše mi niekto cudzí'), kam(ucet, 'Niekto mi ukradol účet')),
      el('div.stlpce', null, el('div', null, el('p', null, 'Volať sa dá aj vtedy, keď ti niekto ukradol účet. Aj vtedy, keď ti píše niekto cudzí a je milý. Aj keď nevieš, či je to dosť vážne.'),
      el('p', null, 'Ak sa ti nechce volať, ukáž to niekomu, komu veríš. Stačí podať telefón a nemusíš hovoriť nič. Alebo len: „Potrebujem ti niečo ukázať.“'),
      cudzi, el('p', null, 'Nemusíš mu odpovedať. Ani vtedy, keď si už píšete dlho. Nič si tým nepokazíš. Nič mu neposielaj a nikam za ním nechoď. Správy nemaž, ukáž ich niekomu dospelému. Potom ho zablokuj.'),
      el('p', null, 'Ak už od teba niečo má, fotku alebo tajomstvo, nie je to tvoja vina a nie je neskoro. Nič ďalšie mu neposielaj. Keď sa vyhráža, nič mu neplať. Zavolaj ', spolu(el('a.web', { href: 'tel:116111', text: '116\u00a0111' }), '.'))),
      el('div', null, ucet, el('p', null, 'Účet sa často dá získať späť. Na prihlasovacej stránke hľadaj „Zabudnuté heslo“ alebo „Napadnutý účet“. Keď si dnu, daj si nové heslo a potom odhlás ostatné zariadenia. Ak máš to isté heslo aj inde, zmeň ho aj tam. Vo dvojici to ide ľahšie.'),
      el('h2', null, 'Na internete'), el('ul.linky.male', null, web('ochranma.sk', 'nahlásiť nezákonný obsah'), web('stopline.sk', 'to isté, staršia adresa'), web('zodpovedne.sk', 'rady k internetu pre deti aj rodičov')))));
  }

  simulacia(): void {
    const s = surove(), meno = this.o.meno(); let udaje: { vstupy?: unknown[]; zvuk?: boolean } = {}; try { udaje = JSON.parse(s ?? '{}') as typeof udaje; } catch { /* shown below exactly as it is */ }
    const kroky = udaje.vstupy?.length ?? 0, slovo = kroky === 1 ? 'krok' : kroky > 1 && kroky < 5 ? 'kroky' : 'krokov';
    const vymaz = el('button.tl.tiche', { type: 'button', disabled: !s, onclick: () => { this.zavri(false); this.o.vymaz(); } }, 'Vymazať všetko');
    this.otvor('Simulácia', true, el('div.stlpce', null, el('div', null, el('p.vrch', null, 'Tento telefón nie je skutočný. Ľudia v ňom sú vymyslení, aj škola, správy a stránky.'),
      el('p', null, 'Ak sa niekto alebo niečo volá rovnako, je to náhoda. Firma Apple nemá s Mirrorom nič spoločné.'),
      el('p', null, 'Adresy z príbehu nepíš do skutočného prehliadača. Môžu patriť hocikomu.'),
      el('p', null, 'Nič, čo spravíš v príbehu, sa nikomu nepošle. Mirror nechce tvoje meno, vek ani účet a nič neposiela na internet.'),
      el('p', null, 'Je to prvá verzia. S deťmi v škole ju zatiaľ nikto nevyskúšal.'), KTO.meno ? el('p', null, `Kto za tým stojí: ${KTO.meno}`, KTO.kontakt ? `, ${KTO.kontakt}` : '') : null),
      el('div', null, el('h2', null, 'Čo o tebe Mirror vie'),
      s ? el('p', null, `Meno na telefóne: ${meno ?? 'žiadne'}. Dnešný deň má zatiaľ ${kroky} ${slovo}. Pri odpovediach je aj to, koľko sekúnd trvali.`) : el('p', null, 'Nič. V tomto prehliadači nie je uložené vôbec nič.'),
      el('div.znova', null, meno ? el('button.tl.druhe', { type: 'button', onclick: () => { this.zavri(false); this.o.odznova(); } }, 'Začať pondelok znova') : null, vymaz),
      s ? el('p', null, 'Presne toto je uložené v tomto prehliadači, nikde inde:') : null, s ? el('pre.zaznam', { tabindex: 0, 'aria-label': `Uložené pod názvom ${KLUC}`, text: s }) : null)));
  }
}
