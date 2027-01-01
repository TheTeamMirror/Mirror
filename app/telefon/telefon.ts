/* The phone: one line for the day, the apps standing on strings, and two things it can always do. */
import type { Dej, Udalost, Zapis } from '../../jadro/typy.ts';
import { hm, naHodiny } from '../../jadro/cas.ts';
import { dalsie } from '../../jadro/stroj.ts';
import { JAVISKO as J } from '../../hladina/tvary.ts';
import { KLUD, type Povrch } from '../../hladina/povrch.ts';
import type { Zvuk } from '../../hladina/zvuk.ts';
import { $, el, skryte, zivy } from '../dom.ts';
import { IK, NIKTO, podpis } from '../ikony.ts';
import { Dirigent } from '../dirigent.ts';
import type { Hra } from '../hra.ts';
import { LEZI, type Javisko } from '../javisko.ts';
import { rozhovor } from './rozhovor.ts';
import * as appky from './appky.ts';

export type Kam =
  | { a: 'plocha' } | { a: 'spravy' } | { a: 'trieda'; v?: string } | { a: 'vlakno'; id: string } | { a: 'prud' } | { a: 'fotky'; id?: string; kam?: string }
  | { a: 'posta'; id?: string } | { a: 'web'; id?: string } | { a: 'hovory' } | { a: 'hovor'; kto: string } | { a: 'nastavenia'; cast?: 'ucet' | 'blokovane' | 'profil' };
/* what a screen gives back: something to focus, something to do when the day moves, something to clean up */
const MEDZERA = .007;                                                            // from the letters to their string; J.strop and the trembling fit into it
export interface Obraz { el: HTMLElement; vlakno?: string; zmena?(deje: Dej[], e: Udalost): void; pise?(vlakno: string, kto: string | null): void; mysli?(): boolean; zrus?(): void; ohnisko?(): HTMLElement | null }

/* The home screen: everything somebody writes is in one place, and under it six icons. */
export const APPKY = [
  { id: 'spravy', nazov: 'Správy', ikona: IK.spravy, kam: { a: 'spravy' } }, { id: 'prud', nazov: 'Prúd', ikona: IK.prud, kam: { a: 'prud' } }, { id: 'fotky', nazov: 'Fotky', ikona: IK.fotka, kam: { a: 'fotky' } }, { id: 'posta', nazov: 'Pošta', ikona: IK.posta, kam: { a: 'posta' } },
  { id: 'web', nazov: 'Web', ikona: IK.web, kam: { a: 'web' } }, { id: 'hovory', nazov: 'Hovory', ikona: IK.zavolaj, kam: { a: 'hovory' } }, { id: 'nastavenia', nazov: 'Nastavenia', ikona: IK.nastavenia, kam: { a: 'nastavenia' } },
] as const satisfies readonly { id: string; nazov: string; ikona: string; kam: Kam }[];
type Appka = typeof APPKY[number]['id'];
/* Eight strings, three shelves: two strings under the messages, three under each row of icons. Every app has its own, so what happens in it is seen under it. */
const STRUNA: Record<Appka, number> = { spravy: 0, prud: 2, fotky: 3, posta: 4, web: 5, hovory: 6, nastavenia: 7 };
const POLICA = [0, 0, 1, 1, 1, 2, 2, 2], ROZOSTUP = .0042;
const TRIEDA = ['8b', 'oznamy'];
/* the letter on a face: teachers go by the name one calls them */
const PISMENA: Record<string, string> = { triedna: 'H', trenerka: 'Z', jedalen: 'J', kniznica: 'K', urad: 'Ú', pekaren: 'P', telefon: '·', '8b': '8.B' };
export const tvar = (id: string, nikto = false, znacka: 'span' | 'button' = 'span', pismeno?: string): HTMLElement =>
  nikto ? el(`${znacka}.tvar`, { svg: NIKTO, 'aria-hidden': znacka === 'span' ? 'true' : null }) : (() => { const e = el(`${znacka}.tvar`, { svg: podpis(id), 'aria-hidden': znacka === 'span' ? 'true' : null }); if (id === 'oznamy') e.append(el('i', { svg: IK.oznam })); else { const p = pismeno ?? PISMENA[id] ?? id[0].toUpperCase(); e.append(el('b', { text: p, class: p.length > 1 ? 'viac' : null })); } return e; })();

/* where the reading stood, as it will be when the line „Nové“ is gone: everything under it moves up by its height */
function bezCiary(r: HTMLElement): number {
  const cara = $('.nove-od', r), prvy = cara && [...r.querySelectorAll('li:not(.nove-od)')].find(e => e.getBoundingClientRect().bottom > r.getBoundingClientRect().top); if (!prvy) return r.scrollTop;
  const pred = prvy.getBoundingClientRect().top, bolo = r.scrollTop; cara.remove(); return Math.max(0, bolo + prvy.getBoundingClientRect().top - pred + (r.scrollTop - bolo));
}
export class Telefon {
  el: HTMLElement; plocha = el('div.plocha'); oznamenia = el('div.oznamenia'); h: Hra; p: Povrch; z: Zvuk; j: Javisko; d: Dirigent;
  obraz: Obraz | null = null; kam: Kam = { a: 'plocha' }; vrstva: { el: HTMLElement; zavri(): void } | null = null; hlas = el('div.len-citac', { role: 'status', 'aria-live': 'polite' });
  private ukazuje = -1e9; private nastupca: HTMLElement | null = null; private polozeny: HTMLElement | null = null; private stopHry: () => void; private stopJaviska: () => void; private hodiny: HTMLElement; private den: HTMLElement; private vie = el('span.vie', { role: 'status' }); private vieKto = ''; readonly dno = new Map<string, number>(); private pisaneVo = ''; private odkial: Kam | null = null; private miesta = new Map<string, number>(); priPolozeni?: () => boolean; priKonci?: () => void; priZvuku?: () => void; priChode?: (kam: Kam) => void; odchod = false; private dozvuk = 0;

  constructor(h: Hra, p: Povrch, z: Zvuk, j: Javisko) {
    this.h = h; this.p = p; this.z = z; this.j = j;
    this.hodiny = el('span.hodiny', { text: naHodiny(h.stav.cas) }); this.den = el('div.den', { role: 'group', 'aria-label': 'Čas' }, el('i.beh', { 'aria-hidden': 'true' }), this.vie, this.hodiny, ...['', '.vlavo'].map(k => el(`span.dnes${k}` as 'span.dnes', { 'aria-hidden': k ? 'true' : null }, h.den.datum.split(' ')[0], el('i', { text: ` ${h.den.datum.split(' ').slice(1).join(' ')}` }))));      // where the phone is narrow, the day alone is enough
    const domov = el('button', { type: 'button', onclick: () => { this.z.tuk(); this.chod({ a: 'plocha' }); } }); domov.innerHTML = IK.domov; domov.append('Plocha');
    const poloz = el('button.poloz', { type: 'button', onclick: () => this.poloz() }); poloz.innerHTML = IK.poloz; poloz.append('Položiť telefón');
    this.el = el('section.telefon', { id: 'telefon', 'aria-label': 'Telefón' }, this.den, this.plocha, el('div.dole', null, domov, poloz), this.oznamenia, this.hlas);
    this.d = new Dirigent(h, {
      mysli: () => !!this.vrstva || !!this.obraz?.mysli?.(), vRozhovore: () => this.obraz?.vlakno ?? null, inde: () => !['plocha', 'vlakno', 'trieda', 'spravy'].includes(this.kam.a),
      pise: (v, kto) => { this.pisaneVo = kto ? v : ''; this.obraz?.pise?.(v, kto); }, plynie: () => this.plynie(),
    });
    this.d.koniec = () => this.priKonci?.();
    this.stopHry = h.pocuvaj((deje, e) => this.zmena(deje, e)); const rady = (): void => { this.rady(); this.podklad(); }; j.priZmene.add(rady); this.stopJaviska = () => j.priZmene.delete(rady);
    for (const u of ['pointerdown', 'keydown', 'wheel'] as const) this.el.addEventListener(u, () => this.d.cinnost(), { passive: true, capture: true });
    for (const u of ['pointerdown', 'pointerup', 'pointercancel', 'keydown', 'keyup'] as const) this.el.addEventListener(u, e => { if (!(e instanceof KeyboardEvent) || (e.key === ' ' && !e.repeat)) this.d.prst(u.endsWith('down')); }, { passive: true, capture: true });
    this.el.addEventListener('keydown', e => this.klaves(e)); this.el.addEventListener('contextmenu', e => e.preventDefault());
    /* when somebody last pointed at a card. A card that comes under a mouse left lying there has not been pointed at, so only a change of place counts */
    let mx = NaN, my = NaN; this.oznamenia.addEventListener('pointermove', e => { if (e.pointerType !== 'touch' && !isNaN(mx) && (e.clientX !== mx || e.clientY !== my)) { this.ukazuje = performance.now(); this.nastupca = null; } mx = e.clientX; my = e.clientY; }, { passive: true });
    this.cas(true);
  }
  get lezi(): boolean { return !!this.polozeny; }
  zrus(): void { clearTimeout(this.dozvuk); J.struna24 = 2; this.d.zastav(); this.stopHry(); this.stopJaviska(); this.obraz?.zrus?.(); this.el.remove(); }

  /* ── Time ── */
  private cas(hned = false): void {
    const { stav, den } = this.h, k = Math.min(1, Math.max(0, (stav.cas - hm(den.od)) / (hm(den.do) - hm(den.od)))); this.hodiny.textContent = naHodiny(stav.cas);
    this.el.style.setProperty('--kde', k.toFixed(4)); this.den.classList.toggle('poobede', k > .5); if (this.polozeny) for (const c of this.polozeny.querySelectorAll('.cislice,.odlesk')) c.textContent = naHodiny(stav.cas); if (hned) void this.el.offsetWidth;
  }
  /* between two scenes the hours run and the water runs with them */
  private plynie(): void {
    const od = this.h.stav.cas, p = dalsie(this.h.den, this.h.stav); if (!p || p.o - od < 3 || KLUD) return;
    this.p.tempo(7, 200); setTimeout(() => this.p.tempo(1, 900), 420); let n = 0; const ku = p.o; const i = setInterval(() => { n++; const c = od + (ku - od) * Math.min(1, n / 9); if (this.h.stav.cas > c || n > 9) { clearInterval(i); return; } this.hodiny.textContent = naHodiny(c); }, 40);
  }

  /* ── Where we are ── */
  private je(k: Kam): boolean {
    const d = this.h.den, ma = (v: readonly { id: string }[], id?: string): boolean => !id || v.some(x => x.id === id);
    switch (k.a) { case 'vlakno': return ma(d.vlakna, k.id ?? '?'); case 'hovor': return ma(d.vlakna, `hovor-${k.kto}`); case 'fotky': return ma(d.fotky, k.id); case 'posta': return ma(d.posta, k.id); case 'web': return ma(d.stranky, k.id); default: return ['plocha', 'spravy', 'trieda', 'prud', 'hovory', 'nastavenia'].includes(k.a); }
  }
  chod(kam: Kam, { ticho = false, spat = false, na = '', vrat = false } = {}): void {
    if (!this.je(kam)) kam = { a: 'plocha' };                                       // an old save may remember a place that the story no longer has
    this.zavriVrstvu(); this.odkial = spat && (this.kam.a !== 'plocha' || kam.a === 'vlakno' || kam.a === 'trieda') ? this.kam : null; if (this.kam.a === 'hovor' && kam.a !== 'hovor' && this.h.stav.fakty.hovor) this.h.urob({ u: 'urob', co: 'zavesit' });
    const stary = this.obraz, citane = $('.rozhovor,.telo', stary?.el); if (citane) { const k = JSON.stringify(this.kam); if (citane.matches('.rozhovor') && citane.scrollHeight - citane.scrollTop - citane.clientHeight < 60) this.miesta.delete(k); else this.miesta.set(k, bezCiary(citane)); } stary?.zrus?.(); if (kam.a === 'trieda' && !kam.v) kam = { a: 'trieda', v: this.h.neprecitane('8b') || !this.h.neprecitane('oznamy') ? '8b' : 'oznamy' };
    /* one step back leads to where somebody was reading. Whoever was at the end of a conversation comes back to its end */
    const kde = vrat ? this.miesta.get(JSON.stringify(kam)) : undefined; this.kam = kam; this.obraz = null; const novy = this.postav(kam, kde);
    /* A card belongs under the head where the head says who is talking or whose page it is. Every other screen is a list, and there it takes the place of the title: nobody comes for the title, and the row they do come for stays free */
    this.el.dataset.karty = ['plocha', 'vlakno', 'trieda', 'hovor'].includes(kam.a) || (kam.a === 'web' && kam.id) ? 'pod' : 'titul';
    this.obraz = novy; if (stary) { stary.el.classList.add('odchod'); stary.el.inert = true; setTimeout(() => stary.el.remove(), KLUD ? 0 : 170); }
    this.plocha.append(novy.el); const telo = kde ? $('.telo', novy.el) : null; if (telo) telo.scrollTop = kde!; this.podklad(); this.h.urob({ u: 'otvor', vlakno: novy.vlakno ?? null }); if (kam.a !== 'hovor') this.priChode?.(kam);
    /* at home every row says for itself what is new, and nothing may lie over it. In the place of a title there is room for the newest card only */
    const karty = [...this.oznamenia.children] as HTMLElement[], posledna = Math.max(...karty.map(q => Number(q.dataset.n ?? -1)));
    for (const o of karty) if (kam.a === 'plocha' || o.matches('.medzera') || (novy.vlakno && o.dataset.vlakno === novy.vlakno) || (this.el.dataset.karty === 'titul' && Number(o.dataset.n) !== posledna)) o.remove();
    this.hladina(); if (!ticho) ((na && $(na, novy.el)) || novy.ohnisko?.() || $('h2,button', novy.el))?.focus({ preventScroll: true });
  }
  private postav(kam: Kam, kde?: number): Obraz {
    switch (kam.a) {
      case 'plocha': return this.domov();
      case 'spravy': return appky.spravy(this);
      case 'trieda': return rozhovor(this, kam.v!, true, kde);
      case 'vlakno': return rozhovor(this, kam.id, kam.id === '8b' || kam.id === 'oznamy', kde);
      case 'prud': return appky.prud(this);
      case 'fotky': return appky.fotky(this, kam.id, kam.kam);
      case 'posta': return appky.posta(this, kam.id);
      case 'web': return appky.web(this, kam.id);
      case 'hovory': return appky.hovory(this);
      case 'hovor': return appky.hovor(this, kam.kto);
      case 'nastavenia': return appky.nastavenia(this, kam.cast);
    }
  }
  /* the arrow in the head of every screen: back to where they came from, otherwise one step closer to home */
  vyssie(): void {
    const k = this.kam, o = this.odkial; if (this.vrstva) { this.vrstva.zavri(); return; } const zas = (kam: Kam): void => this.chod(kam, { vrat: true }); if (o) { zas(o); return; }
    if (k.a === 'vlakno' || k.a === 'trieda') zas({ a: 'spravy' }); else if (k.a === 'fotky' && (k.id || k.kam)) zas(k.id ? { a: 'fotky', kam: k.kam } : { a: 'trieda', v: k.kam }); else if ((k.a === 'posta' || k.a === 'web') && k.id) zas({ a: k.a }); else if (k.a === 'nastavenia' && k.cast) zas({ a: 'nastavenia' }); else if (k.a === 'hovor') zas({ a: 'hovory' }); else zas({ a: 'plocha' });
  }
  /* the back button of the real phone: whatever lies on top goes first, and at home there is nowhere further back */
  nazad(): boolean {
    const pise = $('.napis[aria-expanded=true]', this.obraz?.el); if (this.odchod) return true; if (this.polozeny) { this.zdvihni(); return true; } if (!pise && !this.vrstva && this.kam.a === 'plocha') return false;
    this.z.tuk(.7); if (pise && !this.vrstva) pise.click(); else this.vyssie(); return true;
  }
  hlava(nazov: string, ...vpravo: (HTMLElement | null)[]): HTMLElement { const a = APPKY.find(q => q.id === this.kam.a); return el('header.hlava', null, this.krokSpat(), a ? el('span.znak', { 'aria-hidden': 'true', svg: a.ikona }) : null, el('h2', { tabindex: -1 }, nazov), vpravo); }
  krokSpat(): HTMLElement { return el('button.krok', { type: 'button', 'aria-label': 'Zavrieť', svg: IK.zavri, onclick: () => { this.z.tuk(.7); this.vyssie(); } }); }

  /* a short list ends and the water goes on under it */
  private podklad(): void { const t = $('.telo', this.obraz?.el), u = t?.lastElementChild as HTMLElement | null | undefined; if (t && u) t.style.setProperty('--obsah', `${u.offsetTop - t.offsetTop + u.offsetHeight}px`); }

  /* ── The surface follows. A phone somebody is reading lies flatter than one they are only looking at. ── */
  private naklon(): number { return this.kam.a === 'plocha' ? LEZI : .06; }
  hladina(ms = 1100): void {
    if (this.polozeny || this.odchod) return; const doma = this.kam.a === 'plocha';
    this.el.style.setProperty('--kryje', doma ? (this.j.velke ? '.34' : '0') : this.j.velke ? '.93' : '.74'); this.rady();
    const hl = $('.hlava', this.obraz?.el); J.hlavicka = hl && !this.j.velke ? this.j.vyska(hl, 1) : null; this.p.odraz(null); J.hustota = 1; this.p.tvar(doma ? 'struny' : this.j.velke ? 'telefon' : 'voda', ms); this.svetla(ms); this.j.kamera(this.naklon(), 1 + .035 * this.h.stav.napatie); this.farba();
  }
  /* A colour is an event and passes. Red stays in one place only: at home, on the string behind which it can be put right, and only until
     somebody who can help knows about it. */
  private farba(ms = 900): void { if (!this.dozvuk) this.p.ciara(this.h.stav.fakty.hrozba && this.kam.a === 'plocha' && !this.polozeny ? 'hrozba' : 'klud', ms); }
  /* While it sounds, it is everywhere the child may be looking: in the water, which lights up behind the words, and on the line of the day above them. */
  private zazni(farba: 'hrozba' | 'dospely', ms: number): void {
    clearTimeout(this.dozvuk); this.dozvuk = window.setTimeout(() => this.dozneje(2400), farba === 'dospely' ? 7600 : 5200); if (farba === 'hrozba') this.vie.replaceChildren(); this.p.ciara(farba, ms); this.el.dataset.udalost = farba; if (!this.polozeny) this.svetla(ms);
  }
  /* green is one thing only: somebody else knows about it now. Whoever sees it is told who */
  private povieKto(deje: Dej[], e: Udalost): void {
    const v = e.u === 'ukaz' ? e.komu : e.u === 'odpoved' ? this.h.den.uzly.find(u => u.id === e.uzol)?.vlakno.replace('hovor-', '') : deje.find(d => d.d === 'prislo')?.zapis.od, clovek = v !== 'telefon' && this.h.den.ludia.some(l => l.id === v && l.tvar !== 'nikto'), kto = this.vieKto = clovek ? this.h.vlastne(v!) : this.vieKto;      // the account itself is nobody: that it is theirs again is the work of whoever was told before
    this.vie.replaceChildren(el('span', { 'aria-hidden': 'true', svg: IK.ukazat }), kto ? `Vie o tom aj ${kto}.` : 'Už o tom niekto vie.');
  }
  private dozneje(ms: number): void { clearTimeout(this.dozvuk); this.dozvuk = 0; this.vie.replaceChildren(); delete this.el.dataset.udalost; if (this.odchod) return; this.farba(ms); if (!this.polozeny) this.svetla(ms); }
  private svetla(ms: number): void { const doma = this.kam.a === 'plocha'; this.p.utlm(doma || this.j.velke ? 1 : this.dozvuk ? .8 : .4, ms); this.p.svetlo(this.dozvuk ? 1 : doma ? .9 : this.j.velke ? .46 : .3, ms); }
  private rady(): void {
    if (this.kam.a !== 'plocha') return; J.struna24 = this.h.stav.fakty.hrozba ? STRUNA.nastavenia : 2; const police = [...this.plocha.querySelectorAll<HTMLElement>('.obraz:not(.odchod) .polica')]; if (police.length !== 3) return;
    /* each shelf is as high as the free space under it: a string may sink there and nowhere else */
    const S = this.p.h.S, y = police.map(e => this.j.vyska(e, 0) + MEDZERA); for (let g = 0; g < 8; g++) J.rady[g] = y[POLICA[g]] + (g - POLICA.indexOf(POLICA[g])) * ROZOSTUP;
    const volno = Math.min(...police.map(e => e.offsetHeight)) * this.j.zoom / S; J.radV = volno * 2.6; J.dolu = Math.max(.003, volno - MEDZERA - 2 * ROZOSTUP - .002);
    this.p.ozivni(300);
  }

  /* ── Home ── */
  private domov(): Obraz {
    const appka = (a: typeof APPKY[number]): HTMLElement => el('button.struna', { type: 'button', 'data-a': a.id, onclick: () => { this.z.tuk(); this.p.brnkni(STRUNA[a.id], .7); this.chod(a.kam); } },
      el('span.dlazd', { 'aria-hidden': 'true', svg: podpis(a.id) }, el('i', { svg: a.ikona })), el('span.nazov', null, a.nazov));
    const [spravy, ...ine] = APPKY.map(appka), zoznam = el('div.nahlady'), kresli = zivy(zoznam), polica = (): HTMLElement => el('i.polica', { 'aria-hidden': 'true' });
    spravy.append(el('span.dalej', { 'aria-hidden': 'true', svg: IK.vpravo }));
    const o = el('div.obraz.domov', null, el('div.dom', null, el('div.karta-sprav', null, spravy, zoznam), polica(), el('div.appky', null, ine.slice(0, 3)), polica(), el('div.appky', null, ine.slice(3)), polica()));
    /* the class has one place, the first one, and never leaves it: that is where the day begins and where everybody is. The others stand below it, unread first */
    const vaha = (id: string): number => (id === '8b' ? 2 : this.h.neprecitane(id) > 0 ? 1 : 0);
    const obnov = (): void => {
      for (const b of [spravy, ...ine]) {
        const id = b.dataset.a as Appka, n = this.nove(id); b.classList.toggle('nove', n > 0); b.classList.toggle('cudzie', id === 'nastavenia' && n > 0); J.neprecitane[STRUNA[id]] = Math.min(1, n * .34);
        const kolko = id === 'nastavenia' ? '!' : String(n), slova = id === 'nastavenia' ? ', nové prihlásenie' : ` ${n} ${n === 1 ? 'nová' : n < 5 ? 'nové' : 'nových'}`, stary = $('.odznak', b);
        if (!n) stary?.remove(); else if (stary?.dataset.n !== kolko) { stary?.remove(); ($('.dlazd', b)!).after(el('span.odznak', { 'data-n': kolko }, el('i', { 'aria-hidden': 'true', text: kolko }), skryte(slova))); }
      }
      J.neprecitane[1] = J.neprecitane[0]; kresli(appky.rozhovory(this).sort((a, b) => vaha(b) - vaha(a)).slice(0, 4).map(id => this.nahlad(id)));
    };
    obnov(); return { el: o, zmena: obnov, pise: obnov, ohnisko: () => spravy };
  }
  /* one conversation in the card at home: who, and the last thing they said */
  private nahlad(id: string): HTMLElement {
    const r = appky.oRozhovore(this, id, this.pisaneVo === id), n = this.h.neprecitane(id);
    return el(`button.nahlad${n ? '.nove' : ''}`, { type: 'button', 'data-k': id, onclick: () => { this.z.tuk(.7); this.p.brnkni(0, .5); this.kVlaknu(id); } }, r.tvar, el('span.text', null, el('b', { text: r.meno }), el('span', { text: r.text })), n ? el('span.odznak', null, el('i', { 'aria-hidden': 'true', text: String(n) }), skryte(` ${n} ${n === 1 ? 'nová' : n < 5 ? 'nové' : 'nových'}`)) : null);
  }
  private nove(id: Appka): number {
    const { stav, den } = this.h;
    if (id === 'spravy') return this.h.neprecitane(...this.vlaknaSprav()); if (id === 'nastavenia') return stav.fakty['cudzie-zariadenie'] ? Math.max(1, this.h.neprecitane('telefon')) : 0;
    return id === 'posta' ? den.posta.filter(x => hm(x.o) <= stav.cas && hm(x.o) >= hm(den.od) && !stav.fakty[`mail:${x.id}`]).length : 0;
  }
  vlaknaSprav(): string[] { return this.h.den.vlakna.filter(v => !['hovor', 'mail', 'system'].includes(v.druh)).map(v => v.id); }

  /* ── Something happened ── */
  private zmena(deje: Dej[], e: Udalost): void {
    this.cas(); this.obraz?.zmena?.(deje, e); this.podklad();
    for (const d of deje) {
      if (d.d === 'prislo') this.pristalo(d.zapis);
      else if (d.d === 'pise') this.d.drziPero(d.vlakno, d.kto);
      else if (d.d === 'napatie') { this.p.napni(d.k); this.z.napni(d.k); this.j.kamera(this.naklon(), 1 + .035 * d.k); }
      else if (d.d === 'poslane') { this.z.poslane(); }
      else if (d.d === 'fakt' && d.fakt === 'dospely' && d.hodnota) { this.povieKto(deje, e); this.zazni('dospely', 700); this.p.napni(0, 1500); this.z.uvolni(); }
      else if (d.d === 'fakt' && d.fakt === 'hrozba') { this.rady(); if (d.hodnota) this.zazni('hrozba', 180); else if (this.p.stav24 === 'hrozba') this.dozneje(1600); }
      else if (d.d === 'koniec') this.stisilo();
    }
  }
  private pristalo(z: Zapis): void {
    const m = this.h.sprava(z.id), o = this.h.osoba(z.od), v = this.h.vlakno(z.vlakno), tu = this.obraz?.vlakno === z.vlakno && !this.polozeny; if (v.druh === 'hovor') return;
    this.z.brnkni(o.ton, tu ? .8 : 1); if (navigator.userActivation?.hasBeenActive) try { navigator.vibrate?.(tu ? 8 : 18); } catch { /* not everywhere */ }
    const trieda = TRIEDA.includes(z.vlakno); if (this.kam.a === 'plocha') this.p.brnkni(v.id === 'telefon' ? STRUNA.nastavenia : 0);
    if (tu || v.druh === 'mail') return; const text = m.typ === 'obrazok' ? 'obrázok' : m.typ === 'hlas' ? 'hlasová správa' : this.h.t(m.text), kto = v.druh === 'ziadost' ? 'Žiadosť o správu' : trieda ? `${o.meno} · ${v.nazov}` : o.meno;
    /* The card under somebody's hand stays. Where there is room for one only, whoever writes meanwhile is heard and marked but gets none; the prize alone never waits */
    const naraz = m.cez || this.el.dataset.karty === 'titul' ? 1 : 2, pod = this.podRukou(); if (pod && !m.cez && (pod.matches(':active') || (naraz === 1 && pod.dataset.vlakno !== z.vlakno))) { this.hlas.textContent = `${kto}: ${text}`; return; }
    /* one conversation is one card; the same person's second line joins the first */
    const kde = this.polozeny ? $('.prislo', this.polozeny)! : this.oznamenia, karty = [...kde.children] as HTMLElement[], boli = karty.map(q => q.dataset.vlakno ?? ''), stara = karty.find(q => q.dataset.vlakno === z.vlakno && !q.classList.contains('prec')), pred = stara?.dataset.od === z.od ? [...stara.querySelectorAll('.t')].at(-1)!.textContent! : null;
    const mala = !!stara && stara === document.activeElement, podrzana = !!stara && stara === pod;
    const b = el(`button.oznamenie${pred ? '.dalsia' : ''}`, { type: 'button', 'data-vlakno': z.vlakno, 'data-od': z.od, 'data-n': z.n, onclick: () => { const kam = b.dataset.pre || z.vlakno; b.dataset.pre = ''; if (kam === z.vlakno) b.remove(); if (this.polozeny) this.zdvihni(false); this.kVlaknu(kam); } }, tvar(z.od, o.nikto), el('span', null, el('b', { text: kto }), pred ? el('span.t', null, pred) : null, el('span.t', null, text)));
    /* A finger is on its way for a third of a second. If the cards change places meanwhile, the tap is for the one that was there when it set off */
    const vymena = performance.now(), ustal = (): void => ([...kde.children] as HTMLElement[]).forEach((q, i) => { q.dataset.bol = boli[i] ?? ''; q.dataset.kedy = String(vymena); }); b.addEventListener('pointerdown', () => { b.dataset.pre = performance.now() - Number(b.dataset.kedy) < 300 ? b.dataset.bol : ''; });
    if (this.polozeny) { const p = kde; stara?.remove(); p.prepend(b); this.skrat(b); while (p.children.length > 5) p.lastElementChild!.remove(); ustal(); if (mala) b.focus({ preventScroll: true }); this.j.dopad(b, .06); return; }
    this.hlas.textContent = `${kto}: ${text}`; if (this.kam.a === 'plocha') { const r = $(`.obraz:not(.odchod) ${v.id === 'telefon' ? '[data-a=nastavenia]' : `[data-k="${z.vlakno}"]`}`, this.plocha); r?.classList.remove('pride'); void r?.offsetWidth; r?.classList.add('pride'); this.j.dopad(r, .045); return; }
    /* A card stays in the place it got, and nothing that happens above it moves it. The same conversation goes on where it was, a new one takes a place that is empty, and when there is none, that of the older card no hand is on.
       Over another card it has just as much room as whoever stood there: what was said before goes first, then the end of a long message */
    const starsia = karty.filter(q => q !== pod).sort((x, y) => Number(x.dataset.n) - Number(y.dataset.n))[0] ?? karty[0], miesto = stara ?? karty.find(q => q.matches('.medzera,.prec')) ?? (karty.length < naraz ? null : starsia), vyska = naraz > 1 && miesto?.nextElementSibling ? miesto.offsetHeight : 0;
    if (miesto) miesto.replaceWith(b); else kde.append(b); if (naraz === 1) for (const q of karty) q.remove(); if (podrzana) this.nastupca = b;
    if (vyska) { b.style.minHeight = `${vyska}px`; if (pred && b.offsetHeight > vyska) $('.t', b)!.remove(); b.classList.toggle('kratka', b.offsetHeight > vyska); } this.skrat(b); ustal(); if (mala) b.focus({ preventScroll: true }); this.j.dopad(b, .05);
    let y = 0; b.addEventListener('pointerdown', ev => { y = ev.clientY; if (b.classList.contains('prec')) { b.classList.remove('prec'); setTimeout(() => this.zmizni(b), 1200); } }); b.addEventListener('pointermove', ev => { if (y && ev.clientY - y < -14) this.schovaj(b); }); setTimeout(() => this.zmizni(b), 5200);
  }
  /* the browser would cut a long message anywhere; here it ends after a whole word */
  private skrat(b: HTMLElement): void { for (const e of b.querySelectorAll<HTMLElement>('.t')) { const w = e.textContent!.split(' '); while (w.length > 1 && e.scrollHeight > e.clientHeight + 2) { w.pop(); e.textContent = `${w.join(' ').replace(/[\s.,:;!?„“–-]+$/, '')}…`; } } }
  /* The card a finger lies on, the keyboard stands on, or a mouse has just come for. When the same conversation goes on, a new card takes that place; Firefox learns what lies under a mouse only when it moves again, so the new one is remembered */
  private podRukou(): HTMLElement | null { const mys = performance.now() - this.ukazuje < 3000; return $(`.oznamenie:is(:active,:focus-visible${mys ? ',:hover' : ''})`, this.oznamenia) ?? (mys && this.nastupca?.isConnected ? this.nastupca : null); }
  /* a card goes away by itself, but not from under a hand */
  private zmizni(b: HTMLElement): void { if (b.isConnected && this.podRukou() === b) setTimeout(() => this.zmizni(b), 400); else this.schovaj(b); }
  private schovaj(b: HTMLElement): void { if (!b.isConnected || b.classList.contains('prec') || b.matches(':focus-visible')) return; b.classList.add('prec'); setTimeout(() => { if (b.isConnected && b.classList.contains('prec')) this.uvolni(b); }, KLUD ? 0 : 230); }
  /* whoever stands under it stays there, so it leaves an empty place behind */
  private uvolni(b: HTMLElement): void { if (b.nextElementSibling) { const v = `${b.offsetHeight}px`; this.oznamenia.style.setProperty('--volne', v); b.replaceWith(el('div.medzera', { style: `height:${v}` })); return; } b.remove(); $('.medzera:last-child', this.oznamenia)?.remove(); }
  kVlaknu(id: string): void { this.chod(TRIEDA.includes(id) ? { a: 'trieda', v: id } : id === 'telefon' ? { a: 'nastavenia', cast: 'ucet' } : { a: 'vlakno', id }, { spat: this.kam.a === 'plocha' }); }

  /* ── Layers: menus and sheets ── */
  otvorVrstvu(e: HTMLElement, zavrene?: () => void): void {
    this.zavriVrstvu(); const spat = document.activeElement as HTMLElement | null;
    const zavri = (): void => { if (this.vrstva?.el !== e) return; this.vrstva = null; this.plocha.inert = false; e.classList.add('odchod'); setTimeout(() => e.remove(), KLUD ? 0 : 150); zavrene?.(); if (spat?.isConnected) spat.focus({ preventScroll: true }); };
    this.vrstva = { el: e, zavri }; this.plocha.inert = true; this.el.append(e); ($('[data-prvy]', e) ?? $('button:not(.hrot),a', e))?.focus({ preventScroll: true });
  }
  zavriVrstvu(): void { this.vrstva?.zavri(); }
  private klaves(e: KeyboardEvent): void { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); if (this.polozeny) this.zdvihni(); else this.vyssie(); } }

  /* ── Laying it down ── */
  poloz(): void {
    if (this.polozeny) return; this.z.tuk(1.4); if (this.priPolozeni?.()) return; this.zavriVrstvu(); this.oznamenia.replaceChildren();
    if (this.kam.a === 'hovor') this.chod({ a: 'hovory' }, { ticho: true });
    const koniec = this.h.stav.koniec; this.h.urob({ u: 'poloz' }); if (koniec) return;                        // the conductor hears that the day is over and hands it to the evening
    this.zatmi(); this.d.nechajLezat();
  }
  zatmi(): void {
    const c = naHodiny(this.h.stav.cas), zdvih = el('button.zrkadlo', { type: 'button', onclick: () => this.zdvihni() }, el('span.datum', { text: this.h.den.datum }), el('span.cislice', { text: c }), el('span.odlesk', { text: c, 'aria-hidden': 'true' }), skryte(' Telefón leží. Vziať ho do ruky.'));
    const b1 = el('button', { type: 'button', onclick: () => this.zdvihni() }), b2 = el('button', { type: 'button', onclick: () => { this.z.tuk(); this.d.nechajLezat(); } }); b1.innerHTML = IK.zdvihni; b1.append('Vziať do ruky'); b2.innerHTML = IK.poloz; b2.append('Nechať ležať');
    this.polozeny = el('div.polozeny', { role: 'dialog', 'aria-label': 'Telefón leží na stole' }, el('div', { style: 'position:relative;min-height:0;display:grid' }, zdvih, el('div.prislo')), el('div.dole', null, b1, b2)); this.el.append(this.polozeny); b2.focus({ preventScroll: true });
    this.p.tvar(this.j.velke ? 'telefon' : 'still', 1300); J.os = this.j.velke ? 0 : this.j.vyska(zdvih, .38); this.p.utlm(this.j.velke ? .55 : 1, 900); this.p.svetlo(this.j.velke ? .3 : .9); this.p.napni(0, 500); this.p.tempo(this.j.velke ? .35 : 1); this.farba(); this.j.kamera(LEZI + .26, .9, .012, 1500);
  }
  zdvihni(domov = true): void {
    const p = this.polozeny; if (!p) return; this.polozeny = null; this.z.tuk(1.1); p.classList.add('odchod'); setTimeout(() => p.remove(), KLUD ? 0 : 270); this.h.urob({ u: 'zdvihni' }); this.p.tempo(1); this.p.napni(this.h.stav.napatie);
    if (domov) this.chod({ a: 'plocha' }); else this.hladina();
  }
  /* 21:40 */
  stisilo(): void { this.p.tempo(.4, 3000); this.p.utlm(.6, 3000); if (this.polozeny) return; this.el.classList.add('stisene'); $('.dole .poloz', this.el)?.classList.add('uz'); this.hlas.textContent = 'Telefón stíchol.'; }
}
