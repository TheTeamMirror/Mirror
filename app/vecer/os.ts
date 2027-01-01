/* The axis over a whole day. Above it what was written, below it what it was doing. The hand pulls it up, from the evening
   back to noon, and every message turns over. An ordinary one says that it wants nothing and becomes a still line on the
   water; only those that wanted something go on speaking down there. */
import { naHodiny } from '../../jadro/cas.ts';
import { osDna, type Riadok } from '../../jadro/vecer.ts';
import { JAVISKO as J, N, cl, mix } from '../../hladina/tvary.ts';
import { KLUD, VLNKA } from '../../hladina/povrch.ts';
import { el, sadzba, sAdresou } from '../dom.ts';
import { IK } from '../ikony.ts';
import type { Scena, Vecer } from './vecer.ts';

const NIC = 'Nič od teba nechce, len píše.', NIC_HLAS = 'Nič od teba nechce, len hovorí.', NEOTOCENE = 'Večer. Nič ešte nie je otočené.', TAH = 1.7;
const CIARY = Array.from({ length: N }, (_, i) => i).filter(i => i !== 24);       // which line of the surface an ordinary message becomes; 24 is the axis itself

export function scenaOsi(v: Vecer): Scena {
  const { h, p, zv } = v.o, data = osDna(h.den, h.stav), n = data.length;
  const kto = (r: Riadok): string => (r.druh === 'spolu' ? 'ty' : h.vlastne(r.od)), kde = (r: Riadok): string => { const w = h.vlakno(r.vlakno); return r.druh !== 'spolu' && (w.druh === 'skupina' || w.druh === 'oznamy') ? ` · ${w.nazov}` : w.druh === 'hovor' ? ' · hovor' : ''; };
  const napis = (r: Riadok): string => (r.druh === 'spolu' ? r.text : h.t(!r.text ? (h.sprava(r.id).typ === 'hlas' ? 'Hlasová správa' : 'Obrázok') : r.text)), robi = (r: Riadok): string => r.robi ?? (h.vlakno(r.vlakno).druh === 'hovor' ? NIC_HLAS : NIC);
  const nic = (i: number): boolean => data[i]?.druh === 'nic', povie = (r: Riadok): string => (r.druh === 'spolu' ? ` ${robi(r)}` : ` Čo to znamená: ${robi(r)}`);
  /* the first handful of still lines, counted from the evening, is told what it is; the rest of the water needs no words */
  const tieto = data.findLastIndex((_, i) => nic(i) && nic(i + 1) && nic(i + 2) && !nic(i - 1));
  const spojeny = (i: number): boolean => i > 0 && data[i].druh !== 'spolu' && data[i - 1].druh !== 'spolu' && data[i].od === data[i - 1].od && data[i].vlakno === data[i - 1].vlakno && data[i].o - data[i - 1].o < 4;
  /* Below the axis the message that has just turned keeps its own words beside its name until the next one turns: what is said there must not be taken for the one still standing above.
     It needs room for them, so the notice board and the greeting are left out. */
  const kdeDole = (r: Riadok): string => (h.vlakno(r.vlakno).druh === 'oznamy' ? '' : kde(r)), slovaDole = (r: Riadok): string => napis(r).replace(/^Dobrý deň, \S+ /, '');
  const stitok = (r: Riadok, dole = false, meno = true): HTMLElement => el('small', null, meno ? [el('span', { text: naHodiny(r.o) }), el('span', { text: kto(r) + (dole ? kdeDole(r) : kde(r)) })] : null, dole ? el('q.os-slova', { text: slovaDole(r) }) : null);
  const lice = data.map((r, i) => el(`div.os-lic.${r.druh}${spojeny(i) ? '.spojeny' : ''}`, null, spojeny(i) ? null : stitok(r), el('p', null, sAdresou(napis(r)), r.popis ? el('span.popis', null, sadzba(r.popis)) : null)));
  const ruby = data.map((r, i) => (nic(i) ? (i === tieto ? el('div.os-ticho.tieto', null, el('p', null, 'Tieto správy od teba nič nechceli.')) : el('div.os-ticho')) : el(`div.os-rub.${r.druh}${spojeny(i) && !nic(i - 1) ? '.spojeny' : ''}`, null, stitok(r, true, !spojeny(i) || nic(i - 1)), el('p', null, sAdresou(robi(r))))));
  /* the same day as a plain list, for whoever listens instead of looking: there too the ordinary ones say it only once */
  const zoznam = el('ol.len-citac', null, data.map((r, i) => el('li', { text: `${naHodiny(r.o)} ${kto(r)}: ${napis(r)}${nic(i) && data.slice(0, i).some(x => x.druh === 'nic') ? '' : povie(r)}`, value: i + 1 })));
  if (KLUD) return pokojna(v, lice, ruby, zoznam);

  const stlp = el('div.os-stlp', { 'aria-hidden': 'true' }, lice), dno = el('div.os-stlp.dno', { 'aria-hidden': 'true' }, ruby), odlesk = el('div.os-stlp.odlesk', { 'aria-hidden': 'true' }, lice.slice(-9).map(r => r.cloneNode(true)));
  const slovaNic = el('p', null, NIC), ktoNic = el('small', null, el('span'), el('span'), el('q.os-slova')), ticho = el('div.os-rub.os-nic', null, ktoNic, slovaNic), tichoMiesto = el('div.os-stlp', { 'aria-hidden': 'true' }, ticho);      // the one place where the ordinary ones speak
  const vstup = el('input.os-vstup', { type: 'range', min: 0, max: n, step: 1, value: 0, 'aria-label': 'Os zrkadla. Šípka hore prechádza deň od večera k obedu.', 'aria-orientation': 'vertical', 'aria-valuetext': NEOTOCENE }), navod = el('span.os-navod', { 'aria-hidden': 'true' }, 'ťahaj hore'), uvod = el('p.os-uvod', { 'aria-hidden': 'true' }, 'Nad čiarou je, čo ti dnes kto napísal. Pod čiarou uvidíš, čo tým od teba chcel.'), ciara = el('div.os-ciara', null, vstup, el('span.drzadlo', { 'aria-hidden': 'true', svg: IK.os }), navod, uvod);
  const e = el('div.os-dna', null, el('h2.len-citac', { tabindex: -1 }, 'Tvoj deň v zrkadle'), stlp, dno, tichoMiesto, odlesk, ciara, zoznam);

  let H = 1, Y = 1, y = 0, rych = 0, ciel: number | null = null, i3 = (): void => {}, naklon = 0, bezi = false, tah: { y: number; t: number; spolu: number } | null = null, prvy = n, kolecko = 0, posledny = 0, stopDema: (() => void) | null = null, dotknute = false, zrusene = false;
  let c: { h: number; hore: number }[] = [], d: { h: number; hore: number }[] = [], medzera = 8, D = 0, tDna = 0, tichoVidno = -2, tietoVidno = false; const stav = new Float64Array(n).fill(-1);
  const ciary = new Map(data.map((_, i) => i).filter(i => nic(i) && i !== tieto).reverse().map((i, m) => [i, CIARY[m % CIARY.length]]));
  const hranica = (i: number): number => (i >= n ? Y : i <= 0 ? c[0].hore - 14 : (c[i - 1].hore + c[i - 1].h + c[i].hore) / 2);        // the quiet place above row i

  function zmeraj(): void {
    const k = Y > 1 ? y / Y : 1, miera = (r: HTMLElement): { h: number; hore: number } => ({ h: r.offsetHeight, hore: r.offsetTop }); H = e.clientHeight; c = lice.map(miera); d = ruby.map(miera); medzera = parseFloat(getComputedStyle(e).fontSize) * .5; D = dno.offsetHeight;
    const z = c[n - 1]; Y = z.hore + z.h + 1; y = k >= 1 ? Y : hranica(prvy); J.polka = p.h.W / 2 / p.h.S; stav.fill(-1); tichoVidno = -2; kresli();
  }
  /* where the line rests in the window: low in the evening, higher as more and more of the day lies below it */
  const lezi = (): number => H * mix(.17, .6, Math.pow(cl(y / Y), .8)) - naklon;
  /* the lower column when row k is the last one turned: an ordinary one is still speaking above it, any other one is its first row */
  const podOsou = (k: number): number => (k >= n ? -D : (nic(k) ? ticho.offsetHeight : 0) - d[k].hore);
  const otoc = (r: HTMLElement, x: number, posun = 0): void => { r.style.transform = `translate3d(0,${posun.toFixed(1)}px,0) perspective(60rem) rotateX(${(Math.acos(1 - 2 * x) * 180 / Math.PI - (x < .5 ? 0 : 180)).toFixed(1)}deg)`; };
  function kresli(): void {
    const a = lezi(), T = a - medzera - y; stlp.style.transform = `translate3d(-50%,${T.toFixed(1)}px,0)`; ciara.style.transform = `translate3d(0,${a.toFixed(1)}px,0)`;
    const zivy = cl(1 - (Y - y) / (c[n - 1].h * .5 + 1)); odlesk.style.opacity = (.3 * zivy).toFixed(3); if (zivy) odlesk.style.transform = `translate3d(-50%,${(a - odlesk.offsetHeight + medzera).toFixed(1)}px,0) scaleY(-1)`;
    let hor = n, toci = -1, X = 0;
    for (let i = 0; i < n; i++) {
      const q = c[i], x = cl((q.hore + q.h - y) / q.h); if (x >= .5 && hor === n) hor = i; if (x > 0 && x < 1) { toci = i; X = x; } if (x === stav[i]) continue; const bolo = stav[i]; stav[i] = x;
      /* the lower edge of the turning row stays above the axis by the same quiet gap, so the line never touches a letter */
      if (x < .5) { if (x) otoc(lice[i], x); else lice[i].style.transform = ''; } if ((x >= .5) !== (bolo >= .5) || bolo < 0) { lice[i].style.visibility = x >= .5 ? 'hidden' : ''; if (!nic(i)) ruby[i].style.visibility = x >= .5 ? 'visible' : ''; if (bolo >= 0 && x >= .5) zaznej(i); } if (x === 1) ruby[i].style.transform = '';
    }
    tDna = a + medzera + (toci < 0 ? podOsou(hor) : mix(podOsou(toci + 1), podOsou(toci), X)); dno.style.transform = `translate3d(-50%,${tDna.toFixed(1)}px,0)`;
    if (toci >= 0 && X >= .5 && !nic(toci)) otoc(ruby[toci], X, a + medzera + d[toci].h * (X - 1) - (tDna + d[toci].hore));      // its upper edge comes out from under the line
    /* one ordinary message after another: the sentence stays where it is, only the names change */
    const pred = toci < 0 ? nic(hor) : nic(toci + 1), po = toci < 0 ? pred : nic(toci), k = (toci < 0 ? 1 : X < .5 ? (po && pred ? 1 : 1 - X) : pred && po ? 1 : X), vidno = X < .5 && toci >= 0 ? pred : po;
    if ((vidno ? hor : -1) !== tichoVidno) { tichoVidno = vidno ? hor : -1; ticho.style.visibility = vidno ? 'visible' : ''; if (vidno && data[hor]) { const r = data[hor]; ktoNic.children[0].textContent = naHodiny(r.o); ktoNic.children[1].textContent = kto(r) + kdeDole(r); ktoNic.children[2].textContent = slovaDole(r); slovaNic.textContent = sadzba(robi(r)); } }
    if (vidno) { tichoMiesto.style.transform = `translate3d(-50%,${(a + medzera).toFixed(1)}px,0)`; if (k === 1) ticho.style.transform = ''; else otoc(ticho, k, ticho.offsetHeight * (k - 1)); }
    if (tieto >= 0 && tietoVidno !== hor < tieto) { tietoVidno = !tietoVidno; ruby[tieto].style.visibility = tietoVidno ? 'visible' : ''; }
    J.os = (a - innerHeight / 2) / p.h.S; J.nepokoj = cl(y / Y); J.ciele.fill(J.os); for (const [i, l] of ciary) if (i >= hor) J.ciele[l] = (tDna + d[i].hore + d[i].h / 2 - innerHeight / 2) / p.h.S;
    uvod.classList.toggle('prec', hor < n - 1 || (toci >= 0 && toci < n - 1)); if (hor !== prvy) { ruby[prvy]?.classList.remove('prave'); ruby[hor]?.classList.add('prave'); prvy = hor; const r = data[hor]; p.ciara(r?.druh === 'hrozba' ? 'hrozba' : r?.druh === 'spolu' ? 'dospely' : hor === 0 ? 'poznanie' : 'klud', r && r.druh !== 'nic' ? 160 : 520); vstup.value = String(n - hor); if (hor === 0) v.tlacidlo('Ďalej', true); }
  }
  /* the day played backwards on its own strings */
  let vlnene = 0;
  function zaznej(i: number): void { const t = performance.now(), r = data[i]; if (t - posledny < (r.druh === 'hrozba' ? 0 : 58)) return; posledny = t; zv.brnkni(h.osoba(r.od).ton, r.druh === 'hrozba' ? .62 : .32, r.druh === 'hrozba' ? .5 : 1); if (r.druh === 'hrozba' && t - vlnene > 420) { vlnene = t; p.dopad(innerWidth / 2, lezi(), .02); } }      // the prize is four rows long: one low wave for all of them, so that it stays between the words
  function povedz(): void { const r = data[prvy], t = r ? `${naHodiny(r.o)}, ${kto(r)}: ${napis(r)}${nic(prvy) && nic(prvy + 1) ? '' : povie(r)}` : NEOTOCENE; vstup.setAttribute('aria-valuetext', t); }

  /* everything that moves the axis ends here */
  function posun(d: number, dt: number): void {
    const s = y; y = Math.max(hranica(0), Math.min(Y, y + d)); const ry = (s - y) / Math.max(4, dt); naklon += (Math.max(-.1, Math.min(.13, ry * .055)) * H - naklon) * (1 - Math.exp(-dt / 130));
    kresli(); if (Math.abs(d) > .01) p.ozivni(700);
  }
  function rozhyb(): void {
    if (bezi) return; bezi = true;
    p.animuj(dt => {
      if (zrusene) return false; if (tah) { posun(0, dt); return; }
      if (ciel != null) { const d = ciel - y, k = d * (1 - Math.exp(-dt / 105)); posun(Math.abs(d) < .5 ? d : k, dt); if (Math.abs(ciel - y) < .5) { ciel = null; rych = 0; } }
      else if (Math.abs(rych) > .06) { posun(rych * dt, dt); rych *= Math.exp(-dt / 380); if (y <= hranica(0) || y >= Y) rych = 0; if (Math.abs(rych) <= .06) uprav(); }
      else { posun(0, dt); if (Math.abs(naklon) < .4) { naklon = 0; kresli(); bezi = false; povedz(); return false; } }
    });
  }
  /* it always comes to rest between two messages */
  function uprav(): void { let naj = Y, d = 1e9; for (let i = 0; i <= n; i++) { const q = hranica(i), r = Math.abs(q - y); if (r < d) { d = r; naj = q; } } ciel = naj; }
  function kRiadku(i: number): void { zobud(); rych = 0; ciel = hranica(Math.max(0, Math.min(n, i))); rozhyb(); }
  function zobud(): void { stopDema?.(); stopDema = null; if (!dotknute) { dotknute = true; navod.classList.add('prec'); zostava(); } }
  /* The way on comes after the first pull: a bright button under a thing nobody has touched yet would be the only thing anybody touches.
     Whoever does not pull gets it anyway, a little later. */
  function zostava(): void { i3(); if (v.tl.hidden) v.tlacidlo('Ďalej', prvy === 0); }

  e.addEventListener('pointerdown', ev => { if (ev.button) return; zobud(); e.setPointerCapture(ev.pointerId); tah = { y: ev.clientY, t: performance.now(), spolu: 0 }; rych = 0; ciel = null; e.classList.add('rukou'); vstup.focus({ preventScroll: true }); rozhyb(); });
  e.addEventListener('pointermove', ev => { if (!tah) return; const t = performance.now(), d = ev.clientY - tah.y, dt = Math.max(1, t - tah.t); tah.spolu += Math.abs(d); tah.y = ev.clientY; tah.t = t; rych = mix(rych, d * TAH / dt, .45); posun(d * TAH, dt); });
  const pusti = (ev: PointerEvent): void => {
    if (!tah) return; const klik = tah.spolu < 7, pauza = performance.now() - tah.t; tah = null; e.classList.remove('rukou'); if (!klik) { if (pauza > 90) rych = 0; if (Math.abs(rych) <= .06) uprav(); rozhyb(); return; }
    const yy = ev.clientY - e.getBoundingClientRect().top, dole = yy > lezi(), i = dole ? d.findIndex((q, k) => k >= prvy && yy - tDna < q.hore + q.h) : c.findIndex(q => yy - lezi() + medzera + y < q.hore + q.h); if ((ev.target as Element).closest?.('.drzadlo') || Math.abs(ev.clientY - e.getBoundingClientRect().top - lezi()) < 18) kRiadku(prvy - 1); else if (i >= 0) kRiadku(i >= prvy ? i + 1 : i);
  };
  e.addEventListener('pointerup', pusti); e.addEventListener('pointercancel', () => { tah = null; uprav(); rozhyb(); });
  /* a wheel has two directions and nobody knows which one is „up the day“, so the first one used is */
  e.addEventListener('wheel', ev => { ev.preventDefault(); zobud(); const d = ev.deltaY * (ev.deltaMode === 1 ? 30 : 1); if (!kolecko || y >= Y) kolecko = d > 0 ? -1 : 1; ciel = null; rych = 0; const m = Math.max(-150, Math.min(150, d * kolecko)); posun(m, 16); rych = m * .012; rozhyb(); }, { passive: false });
  vstup.addEventListener('keydown', ev => { const o = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1, PageUp: -8, PageDown: 8, Home: -n, End: n }[ev.key]; if (o == null) return; ev.preventDefault(); const od = ciel == null ? prvy : data.findIndex((_, i) => Math.abs(hranica(i) - ciel!) < 1); kRiadku((od < 0 ? n : od) + o); });
  vstup.addEventListener('input', () => kRiadku(n - +vstup.value));

  /* the lines fold into one; the last message turns over by itself, and then it is the child's turn */
  p.odraz(null); p.napni(0, 900); p.tempo(1); p.svetlo(.95); p.utlm(1, 900); p.ciara('klud', 900); void document.fonts?.ready.then(() => { if (!zrusene) v.premeraj(); });
  if (p.h.to !== 'zaves') e.classList.add('az-potom'); J.zaves.fill(J.os); J.ciele.fill(J.os); p.tvar('dno', 1300);
  const i2 = p.potom(2600, () => { const od = y, ku = hranica(n - 1); let s = y; stopDema = p.prechod(1700, k => { const q = mix(od, ku, k); posun(q - s, 16); s = q; }, () => { stopDema = null; rozhyb(); navod.classList.add('svieti'); }, VLNKA); }); i3 = p.potom(9500, zostava);
  return { el: e, dalej: null, ohnisko: () => vstup, rozmer: zmeraj, zrus() { zrusene = true; i2(); i3(); stopDema?.(); } };
}

/* Reduced motion: the same day as two pages and one switch between them. Designed for stillness, not a leftover. */
function pokojna(v: Vecer, lice: HTMLElement[], ruby: HTMLElement[], zoznam: HTMLElement): Scena {
  let ticha = 0; ruby.forEach(r => { if (r.className === 'os-ticho' && ticha++ % 12 === 0) { r.className = 'os-ticho povie'; r.append(el('p', null, 'Tieto správy od teba nič nechceli.')); } });
  const strany = [el('div.os-stlp', { 'aria-hidden': 'true' }, lice), el('div.os-stlp.dno', { 'aria-hidden': 'true', hidden: true }, ruby)], obal = el('div.os-pokoj', { tabindex: 0, role: 'region', 'aria-label': 'Správy dňa' }, strany, zoznam);
  const b = [['Čo ti kto napísal', 0], ['Čo to znamená', 1]].map(([t, z]) => el('button.tl.druhe', { type: 'button', 'aria-pressed': String(!z), onclick: () => prepni(z as number) }, t as string));
  /* the same message stays at the top when the page turns over and when the phone does; -1 is the end of the day, where it begins */
  let vrch = -1, sir = 0, vys = 0; const riadky = (): HTMLElement[] => (strany[0].hidden ? ruby : lice), posad = (): void => { sir = obal.clientWidth; vys = obal.clientHeight; obal.scrollTop = vrch < 0 ? obal.scrollHeight : riadky()[vrch].offsetTop; };
  const zapamataj = (): void => { if (obal.clientWidth === sir && obal.clientHeight === vys) vrch = obal.scrollTop + vys >= obal.scrollHeight - 4 ? -1 : Math.max(0, riadky().findIndex(r => r.offsetTop + r.offsetHeight > obal.scrollTop + 1)); }; obal.addEventListener('scroll', zapamataj, { passive: true });
  const prepni = (z: number): void => {
    if (!strany[z].hidden) return; zapamataj(); strany.forEach((s, k) => { s.hidden = k !== z; }); posad(); b.forEach((x, k) => x.setAttribute('aria-pressed', String(k === z))); v.o.zv.tuk(); if (z) v.tlacidlo('Ďalej', true);
  };
  J.os = -9; J.zaves.fill(-9); J.ciele.fill(-9); v.o.p.tvar('dno', 0); v.o.p.ciara('klud', 0);
  return { el: el('div.os-dna.bez-pohybu', null, el('h2.len-citac', { tabindex: -1 }, 'Tvoj deň v zrkadle'), obal, el('div.os-prepinac', { role: 'group', 'aria-label': 'Os zrkadla' }, b)), dalej: 'Ďalej', ohnisko: () => b[0], rozmer: posad };
}
