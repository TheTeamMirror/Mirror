/* Späť. The day lies here as a braid and every knot is a place where it could have gone differently. A touched knot takes the
   day back, message by message, and hands the phone over once more. Then both versions fly side by side until they part. */
import type { Udalost, Uzlik, Zapis } from '../../jadro/typy.ts';
import { naHodiny } from '../../jadro/cas.ts';
import { plati } from '../../jadro/podmienky.ts';
import { dalsie } from '../../jadro/stroj.ts';
import { indexPo, vetva } from '../../jadro/beh.ts';
import { dvojica, uzliky, type Polozka } from '../../jadro/vecer.ts';
import { JAVISKO as J, N, mix, pripravOko, rozpatie } from '../../hladina/tvary.ts';
import { KLUD, VLNKA } from '../../hladina/povrch.ts';
import { $, el, sAdresou } from '../dom.ts';
import { Hra } from '../hra.ts';
import { Telefon, type Kam } from '../telefon/telefon.ts';
import type { Scena, Vecer } from './vecer.ts';

const NADYCH = 4200;                                                            // how long the one sentence stays alone before there is a button under it
export function scenaSpat(v: Vecer): Scena {
  const { den, h, p, zv, j } = v.o, meno = h.meno, uz = uzliky(den, h.stav), o = uz.map(u => h.stav.zaznam.find(z => z.druh === 'sprava' && z.id === u.sprava)!.o);
  const e = el('div.spat'); let ziva = true, upraceme: (() => void)[] = [], meraj: () => void = () => {}; const skusene = new Set<string>();
  const casovac = (f: () => void, ms: number): void => { const i = setTimeout(() => { if (ziva) f(); }, ms); upraceme.push(() => clearTimeout(i)); };
  function ukaz(novy: HTMLElement, m: () => void = () => {}): void {
    upraceme.forEach(f => f()); upraceme = []; for (const s of [...e.children] as HTMLElement[]) { s.classList.add('odchod'); s.inert = true; setTimeout(() => s.remove(), KLUD ? 0 : 420); }
    novy.classList.add('scena'); novy.classList.toggle('po', !!e.children.length); e.append(novy); meraj = m; if (e.isConnected) m();
  }

  /* ── the braid ── */
  function vrkoc(): void {
    const b = uz.map((u, i) => el(`button.uzol${skusene.has(u.id) ? '.skusene' : ''}`, { type: 'button', onclick: () => chyt(u, i), onpointerenter: () => zachvej(i), onfocus: () => zachvej(i) }, el('span.bod', { 'aria-hidden': 'true' }), el('span.meno', null, el('b', null, u.nazov), el('small', { text: naHodiny(o[i]) }))));
    const s = el('div.vrkoc-obal', null, el('h2', { tabindex: -1 }, 'Späť'), el('p', null, 'Vyber si chvíľu a skús ju inak.'), el('div.vrkoc', { role: 'group', 'aria-label': 'Uzly dňa' }, b));
    p.odraz(null); p.tempo(1); p.napni(0); p.svetlo(.95); p.utlm(1, 600); p.ciara('klud', 600); J.vrkoc.sila.fill(0);
    ukaz(s, () => {
      const { S, W, H } = p.h, V = J.vrkoc, r = b.map(x => $('.bod', x)!.getBoundingClientRect()), zvislo = r.length > 1 && Math.abs(r[1].top - r[0].top) > Math.abs(r[1].left - r[0].left);
      const c = r.map(q => (zvislo ? q.top + q.height / 2 : q.left + q.width / 2)), krok = r.length > 1 ? c[1] - c[0] : 200, zac = zvislo ? c[0] - krok * .5 : -.03 * W, kon = zvislo ? c.at(-1)! + krok * .62 : 1.03 * W;
      Object.assign(V, { zvislo, dl: (kon - zac) / S, x: zvislo ? (r[0].left + r[0].width / 2 - W / 2) / S : (zac - W / 2) / S, y: zvislo ? (zac - H / 2) / S : (r[0].top + r[0].height / 2 - H / 2) / S, sirka: Math.min(zvislo ? .058 : .13, krok / S * .56), uzly: c.map(q => (q - zac) / (kon - zac)) }); p.ozivni(300);
    });
    p.tvar('vrkoc', 1700); v.tlacidlo('Ďalej', skusene.size > 0); v.druhe(null);
  }
  function zachvej(i: number): void { const s = J.vrkoc.sila[i]; if (s > .5 || KLUD) return; zv.brnkni(h.osoba(h.sprava(uz[i].sprava).od).ton, .3); p.prechod(900, k => { J.vrkoc.sila[i] = Math.sin(k * Math.PI) * 1.1; }, undefined, VLNKA); }
  function chyt(u: Uzlik, i: number): void {
    zv.brnkni(h.osoba(h.sprava(u.sprava).od).ton, .9, .5); p.prechod(700, k => { J.vrkoc.sila[i] = 1.8 * (1 - k); }); v.tlacidlo(null, false); v.druhe(null);
    if (v.o.pamat.naostro) odpadni(u); else { v.o.pamat.naostro = true; v.o.uloz(); naostro(o[i], () => odpadni(u)); }
  }
  /* once a day, and with room around it. Below the line, just as large, what does exist: whoever is reading this may need it.
     It stays for as long as they want; a touch goes on, and after a while a button says where to. */
  function naostro(kam: number, potom: () => void): void {
    let raz = false; const dalej = (): void => { if (raz || !ziva) return; raz = true; v.druhe(null); potom(); };
    const veta = el('p', null, 'Naostro toto tlačidlo neexistuje.'), druha = el('p.druha', null, 'Povedať to niekomu sa dá vždy. Aj po roku.'), b = el('button.naostro', { type: 'button', onclick: dalej }, veta, druha);
    ukaz(b, () => { J.os = ((veta.getBoundingClientRect().bottom + druha.getBoundingClientRect().top) / 2 - p.h.H / 2) / p.h.S; J.zaves.fill(J.os); p.ozivni(300); });
    p.tvar('zaves', 1300); b.focus({ preventScroll: true }); casovac(() => { if (!raz) v.druhe(`Späť na ${naHodiny(kam)}`, dalej); }, NADYCH);
  }

  /* ── the messages un-arrive: the line they came from takes them back ── */
  const meno1 = (z: { od: string }): string => (z.od === 'ja' ? '' : h.vlastne(z.od));
  const obsah = (z: Zapis): string => { const t = h.text(z); if (z.druh !== 'sprava' && z.druh !== 'citat' && z.druh !== 'poslane') return z.druh === 'fotka' ? `① ${den.fotky.find(f => f.id === z.id)?.nazov ?? 'Obrázok'}` : t; const m = h.sprava(z.id); return m.typ === 'obrazok' ? '① Obrázok' : m.typ === 'hlas' ? 'Hlasová správa' : t; };
  function odpadni(u: Uzlik): void {
    const od = h.stav.zaznam.findIndex(z => z.druh === 'sprava' && z.id === u.sprava), zost = h.stav.zaznam.slice(od); if (KLUD || zost.length < 2) return hraj(u);
    const r = zost.map((z, i) => el(`div.spadne.${z.od === 'ja' ? 'ja' : 'oni'}`, null, i && zost[i - 1].od === z.od && zost[i - 1].vlakno === z.vlakno ? '' : el('small', { text: meno1(z) }), el('span', null, sAdresou(obsah(z))))), stlp = el('div.spadne-stlp', null, r), cas = el('div.spadne-cas', { text: naHodiny(h.stav.cas) }), okno = el('div.spadne-okno', null, stlp);
    ukaz(el('div.odpadava', { 'aria-hidden': 'true' }, okno, cas), () => { const b = okno.getBoundingClientRect(); J.os = (b.bottom - p.h.H / 2) / p.h.S; }); v.hlas.textContent = `Späť na ${naHodiny(zost[0].o)}.`;
    p.tvar('zaves', 700); p.tempo(-9, 900);
    casovac(() => {
      const dno = stlp.offsetHeight, hrany = r.map(x => x.offsetTop + x.offsetHeight), draha = dno - hrany[0]; let i = r.length - 1, zvuk = 0, t = 0; const DLZKA = Math.min(5200, 1500 + 52 * r.length);
      upraceme.push(p.prechod(DLZKA, k => {
        const y = draha * k; t = performance.now(); stlp.style.transform = `translate3d(0,${y.toFixed(1)}px,0)`;
        while (i > 0 && hrany[i] - (dno - y) > (hrany[i] - hrany[i - 1]) * .5) {
          const z = zost[i--]; cas.textContent = naHodiny(zost[i].o); if (t - zvuk > 62) { zvuk = t; zv.brnkni(z.od === 'ja' ? 'kubo' : h.osoba(z.od).ton, .3, z.od === 'ja' ? 1.5 : .5); const b = okno.getBoundingClientRect(); p.dopad(b.left + b.width * (z.od === 'ja' ? .8 : .25), b.bottom, .03); }
          for (let l = 0; l < N; l++) J.zaves[l] += .0016 * (l % 7) + .00012 * l;
        }
      }, () => { cas.classList.add('tu'); p.tempo(1, 500); casovac(() => hraj(u), 950); }, VLNKA));
    }, 620);
  }

  /* ── the phone once more; nothing of this is ever stored ── */
  function hraj(u: Uzlik): void {
    const od = indexPo(den, meno, h.vstupy, u.sprava), h2 = new Hra(den, meno, h.vstupy.slice(0, od)); if (h2.stav.polozeny) h2.urob({ u: 'zdvihni' });
    const t = new Telefon(h2, p, zv, j), vl = h.sprava(u.sprava).vlakno, kam: Kam = vl === 'telefon' ? { a: 'nastavenia', cast: 'ucet' } : vl === '8b' || vl === 'oznamy' ? { a: 'trieda', v: vl } : h.vlakno(vl).druh === 'mail' ? { a: 'posta', id: vl } : { a: 'vlakno', id: vl };
    ukaz(el('div')); v.el.classList.add('hra'); v.o.telefon(t); t.el.classList.add('vstava'); for (const d of t.el.querySelectorAll('.dnes')) d.textContent = 'ešte raz'; j.el.append(t.el); j.kamera(.44, .84, .03, 0); j.rozmer(); t.chod(kam); p.napni(h2.stav.napatie, 700); t.d.spusti();
    const m = h2.sprava(u.sprava); if (m.odpocet) t.d.odpocty.set(m.id, m.odpocet * 1000);
    let kon = 0, uzs = false; const dost = (): void => {
      if (uzs) return; uzs = true; clearTimeout(kon); stop(); t.odchod = true; t.d.zastav(); if (!t.lezi) t.zatmi(); const vstupy = h2.vstupy.slice(od);
      setTimeout(() => t.el.classList.add('odlozene'), KLUD ? 0 : 650); setTimeout(() => { t.zrus(); v.o.telefon(null); v.el.classList.remove('hra'); if (ziva) kridla(u, vetva(den, meno, h.vstupy, u, vstupy).vstupy); }, KLUD ? 0 : 1250);
    };
    /* what was decided is allowed to be answered; then the phone lies down by itself */
    const ticho = (n: number): void => { const d = dalsie(h2.stav); if (n > 6 || !d || d.o - h2.stav.cas > 1.3) dost(); else kon = window.setTimeout(() => ticho(n + 1), 1300); };
    const stop = h2.pocuvaj(() => { if (!kon && plati(u.hotovo, h2.stav)) kon = window.setTimeout(() => ticho(0), 2600); }); t.priPolozeni = () => { dost(); return true; }; t.priKonci = dost;
    upraceme.push(() => { if (!uzs) { uzs = true; stop(); t.zrus(); v.o.telefon(null); v.el.classList.remove('hra'); } });
  }

  /* ── two versions in two wings ──
     While the days are the same, both wings beat together and carry the same message, and the lines of a wing part around it.
     Where the days part, each wing carries once what was done in it; then the butterfly folds into one line, and what followed is read on both sides of it: on a phone above and below, on a larger screen left and right. */
  function kridla(u: Uzlik, druhe: readonly Udalost[]): void {
    skusene.add(u.id); const { chvile, rozchod } = dvojica(den, meno, h.vstupy, druhe, u.sprava), K = J.kridla, rovnake = rozchod < 0; K.l = K.p = K.oko = 0; K.uzke = 1;
    p.odraz(null); p.tempo(1); p.napni(0); p.svetlo(.9); p.utlm(1, 600); p.ciara('klud', 500); v.tlacidlo('Ďalej', false); v.druhe('Iná chvíľa', vrkoc);
    const stlp = { l: el('div.k-stlp', { tabindex: 0, role: 'region', 'aria-label': 'Prvý raz' }), p: el('div.k-stlp', { tabindex: 0, role: 'region', 'aria-label': 'Ešte raz' }) }, nes = { l: el('div.k-nes', { 'aria-hidden': 'true' }), p: el('div.k-nes', { 'aria-hidden': 'true' }) };
    const s = el('div.kridla-obal', { onclick: () => naraz() }, el('h2.len-citac', { tabindex: -1 }, `${u.nazov}: prvý raz a ešte raz`));
    let von = 1; const rozloz = (): void => {
      const { S, W, H } = p.h, b = s.getBoundingClientRect(), x = b.width / 2, y = b.height * (rovnake ? .42 : .5); K.lezi = !rovnake && W < 760 && H > W; s.classList.toggle('lezi', K.lezi);
      const L = K.lezi ? .465 * W : (rovnake ? .4 : .5) * b.height, bok = K.lezi ? .44 * b.height : Math.min(rovnake ? 1.4 * L : Math.max(1.66 * L, 470), .47 * W), taz = .155 * L;       // a butterfly is longer above its middle than below it
      von = (K.lezi ? .56 : .54) * bok; const dlz = K.lezi ? -taz : -.5 * L;                                                                                     // where the words stand: this far from its body and this far along it
      Object.assign(K, { s: L / .49 / S, sirka: bok / 1.12 / L, x: (b.left + x - W / 2 + (K.lezi ? taz : 0)) / S, y: (b.top + y - H / 2 + (K.lezi ? 0 : taz)) / S }); pripravOko(von / S, dlz / S); p.ozivni(300);
      for (const [k, z] of [['l', -1], ['p', 1]] as const) Object.assign(nes[k].style, { left: `${(K.lezi ? x : x + z * von).toFixed(1)}px`, top: `${(K.lezi ? y + z * von : y + taz + dlz).toFixed(1)}px`, maxWidth: `${(K.lezi ? (W < 350 ? .74 : .8) * W : .7 * bok).toFixed(1)}px` });
      if (nes.l.firstChild) otvorOko(0);
    };
    const otvor = (ms: number): void => { p.tvar('wings', 1100); casovac(() => { p.prechod(ms, k => { K.l = K.p = k; }, undefined, VLNKA); }, 420); };
    if (rovnake) { s.classList.add('nic'); s.append(el('p.k-rovnake', null, 'Rovnaké. Až\u00a0do\u00a0večera.')); ukaz(s, rozloz); if (KLUD) { K.l = K.p = 1; p.tvar('wings', 0); } else otvor(1700); $('h2', s)!.focus({ preventScroll: true }); v.tlacidlo('Ďalej', true); return; }
    s.append(el('div.k-strana.l', null, el('h3', { 'aria-hidden': 'true' }, 'prvý raz'), stlp.l), el('div.k-strana.p', null, el('h3', { 'aria-hidden': 'true' }, 'ešte raz'), stlp.p), nes.l, nes.p);

    const riadok = (q: Polozka, pred: Polozka | null): HTMLElement => {
      const m = q.sprava ? h.sprava(q.id) : null, w = q.vlakno ? h.vlakno(q.vlakno) : null, skupina = w && (w.druh === 'skupina' || w.druh === 'oznamy') && q.druh !== 'cin', spojeny = pred && pred.od === q.od && pred.vlakno === q.vlakno && q.o - pred.o < 2;
      const slova = q.text ?? obsah({ druh: m ? 'sprava' : q.kluc.split(':')[0], id: q.id, vlakno: q.vlakno, od: q.od, o: q.o, videne: true } as Zapis);
      return el(`div.k-kus${q.kluc.startsWith('citat:') ? '.spolu' : ''}`, null, spojeny ? null : el('small', null, el('span', { text: naHodiny(q.o) }), el('span', { text: (q.od === 'ja' ? 'ty' : h.vlastne(q.od)) + (skupina ? ` · ${w.nazov}` : '') })), el('p', null, sAdresou(slova)));
    };
    const zahraj = (q: Polozka): void => { zv.brnkni(q.od === 'ja' ? 'kubo' : h.osoba(q.od).ton, .42, q.od === 'ja' ? 1.5 : 1); };
    /* the lines give way first, exactly as much as the words need, and only then do the words appear */
    function otvorOko(ms: number): void {
      const siroke = (k: 'l' | 'p'): number => { const r = document.createRange(); r.selectNodeContents(nes[k]); const q = [...r.getClientRects()].filter(x => x.width > 1); return q.length ? Math.max(...q.map(x => x.right)) - Math.min(...q.map(x => x.left)) : 0; }; if (!nes.l.firstChild) return;
      const { S, W } = p.h, a0 = K.okoA, b0 = K.okoB, o0 = K.oko, u0 = K.uzke;
      const sirka = Math.max(siroke('l'), siroke('p')) / 2 + (K.lezi ? 5 : 7), vyska = Math.max(nes.l.offsetHeight, nes.p.offsetHeight) / 2 + 6, volno = (W / 2 - 4 - .036 * W) / 1.12;       // half of the width that is left for an eye: the lines that go round it need some too
      const cela = volno > sirka ? vyska / Math.sqrt(1 - (sirka / volno) ** 2) : Infinity, bk = K.lezi ? Math.max(1.18 * vyska, Math.min(cela, .78 * von)) : 1.7 * vyska, dl = sirka / Math.sqrt(1 - (vyska / bk) ** 2), [a, b] = K.lezi ? [bk / S, dl / S] : [dl / S, bk / S];       // an ellipse through the corners of the words. On a phone it is as tall as it must be for the words to fit between the edges, and the butterfly around it is as narrow as the phone
      const uzke = K.lezi ? Math.min(1, (W / 2 - 7) / S / rozpatie(a, b)) : 1;
      p.prechod(ms, k => { K.okoA = o0 ? mix(a0, a, k) : a; K.okoB = o0 ? mix(b0, b, k) : b; K.uzke = o0 ? mix(u0, uzke, k) : uzke; K.oko = mix(o0, 1, k); });
    }
    /* every message is one beat of its wing; a folded wing only lifts the line a little */
    const mavni = (k: 'l' | 'p', otvorene: boolean): void => { p.prechod(620, x => { K[k] = otvorene ? 1 - .1 * Math.sin(x * Math.PI) : .032 * Math.sin(x * Math.PI); }, undefined, VLNKA); };
    const spolu = chvile.slice(0, rozchod).slice(-3), ine = chvile.slice(rozchod).filter(c => !c.a || !c.b), na = Math.max(420, Math.min(1500, 17000 / ine.length)), posledne: Record<'l' | 'p', Polozka | null> = { l: null, p: null }; if (rozchod > 3) spolu[0] = chvile[0];
    let n = 0, hotovo = false, rozisli = false; const dole = (hned = false): void => { for (const k of ['l', 'p'] as const) stlp[k].scrollTo({ top: stlp[k].scrollHeight, behavior: hned || KLUD ? 'auto' : 'smooth' }); };
    function nesie(i: number): void {
      if (hotovo) return; const q = spolu[i]?.a, r = q ? { l: riadok(q, null), p: riadok(q, null) } : { l: spravene('a'), p: spravene('b') }, d = Math.max(r.l.textContent!.length, r.p.textContent!.length);
      for (const k of ['l', 'p'] as const) { nes[k].replaceChildren(el('b.k-ktory', null, k === 'l' ? 'prvý raz' : 'ešte raz'), r[k]); nes[k].classList.remove('je'); void nes[k].offsetWidth; nes[k].classList.add('je'); mavni(k, true); } otvorOko(i ? 260 : 520); if (q) zahraj(q); else zv.brnkni('kubo', .42, 1.5);
      casovac(() => { if (q) nesie(i + 1); else { rozid(); casovac(dalsi, 1350); } }, q ? Math.max(1500, Math.min(3000, 1000 + 26 * d)) : 2600);
    }
    /* what was done in this version when the days parted. Silence is an answer too, and it is said as plainly as the others. */
    function spravene(k: 'a' | 'b'): HTMLElement {
      const o = ine[0].o, moje = ine.map(c => c[k]).filter((x): x is Polozka => !!x && x.od === 'ja' && x.o - o < 4), q = moje.find(x => x.kluc.startsWith('citat:')) ?? moje.at(-1);
      return q ? riadok(q, null) : el('div.k-kus', null, el('small', null, el('span', { text: naHodiny(o) }), el('span', { text: 'ty' })), el('p', null, 'Bez odpovede.'));
    }
    function rozid(): void { if (rozisli) return; rozisli = true; s.classList.add('cita'); casovac(() => { const od = K.l, o0 = K.oko; p.prechod(1000, k => { K.l = K.p = od * (1 - k); K.oko = o0 * Math.max(0, 1 - 1.6 * k); }); p.svetlo(1, 1000); }, KLUD ? 0 : 230); }      // first the words go, then the eyes close and the wings fold
    function daj(ticho = false): void { const c = ine[n++], k = c.a ? 'l' : 'p', q = (c.a ?? c.b)!, r = riadok(q, posledne[k]); posledne[k] = q; stlp[k].append(r); if (!ticho) { r.classList.add('je'); zahraj(q); mavni(k, false); } }
    function dalsi(): void { if (hotovo) return; if (n >= ine.length) { hotovo = true; v.tlacidlo('Ďalej', true); return; } daj(); dole(); casovac(dalsi, na); }
    function naraz(): void { if (hotovo) return; hotovo = true; rozid(); while (n < ine.length) daj(true); dole(true); v.tlacidlo('Ďalej', true); }
    for (const x of [stlp.l, stlp.p]) x.addEventListener('scroll', () => { x.classList.toggle('vyssie', x.scrollTop > 3); }, { passive: true });
    ukaz(s, rozloz); $('h2', s)!.focus({ preventScroll: true }); if (KLUD) { p.tvar('wings', 0); naraz(); } else { otvor(1300); casovac(() => nesie(0), 1250); }
  }

  vrkoc();
  return { el: e, dalej: 'Ďalej', rozmer: () => meraj(), zrus() { ziva = false; upraceme.forEach(f => f()); upraceme = []; J.vrkoc.sila.fill(0); p.tempo(1); } };
}
