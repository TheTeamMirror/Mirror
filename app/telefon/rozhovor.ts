/* A conversation: what came, what was said, and the field where something can be answered. */
import type { Dej, Udalost, Zapis } from '../../jadro/typy.ts';
import { naHodiny } from '../../jadro/cas.ts';
import { KLUD } from '../../hladina/povrch.ts';
import { KLOPANIE, NININ_SPEV } from '../../hladina/zvuk.ts';
import { ADRESA, $, el, prepis, sadzba, skryte } from '../dom.ts';
import { IK } from '../ikony.ts';
import { relief } from '../relief.ts';
import { tvar, type Obraz, type Telefon } from './telefon.ts';
import { menuSpravy, adresa, profil, ukazat } from './menu.ts';
import { pole } from './pole.ts';
import { nastavZostatok } from './odpocet.ts';

const DRZANIE = 460, PISMO = ['400 1em Lexend', '600 1em Lexend'], ZNAKY = 'aľščťžô';
/* A bubble whose text has wrapped is as wide as its longest line and no wider. All are measured first and changed afterwards; the
   stage leans a little, so what is seen is brought back to what was laid out. The breaks were chosen once: in the narrower bubble
   plain wrapping finds the same number of lines, while WebKit would look for prettier ones and need more. */
function zuz(bubliny: HTMLElement[]): void {
  const m = bubliny.filter(b => !b.style.width && !b.querySelector('.obrazok,.hlasovka')).map(b => {
    const r = [...b.children].filter(e => !e.matches('.drz,.len-citac')).flatMap(e => [...e.getClientRects()]).filter(q => q.width > 0); if (new Set(r.map(q => Math.round(q.top))).size < 2) return null;
    const cs = getComputedStyle(b), k = b.offsetWidth / b.getBoundingClientRect().width, w = (Math.max(...r.map(q => q.right)) - Math.min(...r.map(q => q.left))) * k + parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight) + 1; return w < b.offsetWidth - 2 ? { b, w: w / parseFloat(cs.fontSize), h: b.offsetHeight } : null;
  }).filter(q => q !== null);
  for (const q of m) { q.b.style.width = `${q.w.toFixed(3)}em`; q.b.style.setProperty('text-wrap', 'wrap'); } for (const q of m.filter(q => q.b.offsetHeight > q.h)) q.b.removeAttribute('style');
}

export function rozhovor(t: Telefon, vlakno: string, trieda = false, kde?: number): Obraz {
  const h = t.h, v = h.vlakno(vlakno), skupina = v.druh === 'skupina' || v.druh === 'oznamy', o = el('div.obraz');
  const zoznam = el('ol.spravy'), posuv = el('div.rozhovor', { role: 'log', 'aria-live': 'polite', 'aria-relevant': 'additions', 'aria-label': `Rozhovor: ${v.nazov}` }, zoznam), dolu = el('div.dolu');
  const novsie = el('button.novsie', { type: 'button', hidden: true, onclick: () => { t.z.tuk(.7); dole(); } }); let nizsie = 0;
  let pise: HTMLElement | null = null, pristalo = performance.now(), hra: (() => void) | null = null, casovac = 0;

  if (trieda) {
    const zal = (id: string, nazov: string): HTMLElement => el('button', { type: 'button', role: 'tab', 'aria-selected': String(id === vlakno), tabindex: id === vlakno ? 0 : -1, class: h.neprecitane(id) && id !== vlakno ? 'bod' : null, 'data-v': id, onclick: () => { if (id !== vlakno) { t.z.tuk(.7); t.chod({ a: 'trieda', v: id }); } } }, nazov);
    const zalozky = el('div.zalozky', { role: 'tablist', 'aria-label': '8.B' }, zal('8b', 'Trieda'), zal('oznamy', 'Oznamy')); zalozky.addEventListener('keydown', e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') t.chod({ a: 'trieda', v: vlakno === '8b' ? 'oznamy' : '8b' }, { na: '[aria-selected=true]' }); });
    o.append(el('header.hlava', null, t.krokSpat(), el('h2', { tabindex: -1 }, '8.B'), zalozky));
  } else {
    const kto = v.kto?.[0] ?? vlakno, os = h.osoba(kto), cudzi = v.druh === 'ziadost' || v.druh === 'cudzi', c = h.den.ludia.find(l => l.id === kto);
    const vola = h.den.vlakna.some(x => x.id === `hovor-${kto}`) ? el('button.krok', { type: 'button', 'aria-label': `Zavolať: ${os.meno}`, svg: IK.zavolaj, onclick: () => t.chod({ a: 'hovor', kto }) }) : null;
    o.append(el('header.hlava', null, t.krokSpat(), el('button.kto', { type: 'button', onclick: () => profil(t, kto) }, tvar(kto, os.nikto), el('span', null, el('b', { text: os.meno }), el('small', null, v.druh === 'ziadost' && h.stav.fakty[`ziadost:${vlakno}`] == null ? 'Žiadosť o správu' : cudzi ? 'nie je v kontaktoch' : (c?.kde ?? ''))), skryte(', profil')), vola));
  }
  o.append(posuv, el('div.novsie-miesto', null, novsie), dolu);

  /* ── one message ── */
  function pridaj(z: Zapis, prisla = false): HTMLElement {
    const pred = zoznam.lastElementChild as (HTMLElement & { z?: Zapis }) | null, p = pred?.z, ja = z.od === 'ja', novyCas = !p || z.o - p.o > 9 || (p.o < 0) !== (z.o < 0); const spojena = !novyCas && p!.od === z.od && !pred!.classList.contains('stitok');
    const m = z.druh === 'sprava' ? h.sprava(z.id) : null; if (novyCas) zoznam.append(el('li.cas', { text: z.o < 0 ? `${m?.kedy ?? ''} ${naHodiny(z.o + 1440)}`.trim() : naHodiny(z.o) }));
    if (m?.typ === 'system') { const li = el('li.stitok', null, h.text(z)) as HTMLLIElement; zoznam.append(li); return li; }
    const os = ja ? null : h.osoba(z.od), li = el('li.sprava', null) as HTMLLIElement & { z?: Zapis }; li.z = z; if (ja) li.classList.add('ja'); if (!skupina && !ja) li.classList.add('sama'); if (spojena) li.classList.add('spojena'); if (prisla) li.classList.add('prisla');
    if (skupina && !ja) {
      if (!spojena) li.append(el('span.meno', { text: os!.meno })); else pred!.querySelector('.tvar')?.remove();
      const f = tvar(z.od, os!.nikto, 'button'); f.setAttribute('type', 'button'); f.setAttribute('aria-label', `${os!.meno}, profil`); f.tabIndex = -1; f.addEventListener('click', () => profil(t, z.od)); li.append(f);
    }
    li.append(bublina(z, m?.typ)); zoznam.append(li); obchadzka(); return li;
  }
  function bublina(z: Zapis, typ?: string): HTMLElement {
    const ja = z.od === 'ja', b = el('div.bub'); if (!ja) b.append(skryte(`${h.osoba(z.od).meno}: `)); else b.append(skryte('Ty: '));
    if (z.druh === 'citat' || z.druh === 'poslane') { const s = h.sprava(z.id); b.append(el('span.citat', null, el('small', { text: `${h.osoba(s.od).meno} · ${s.o ?? ''}`.replace(/ · $/, '') }), s.typ === 'obrazok' ? `Obrázok: ${s.popis ?? ''}` : s.typ === 'hlas' ? 'hlasová správa' : h.t(s.text))); return b; }
    if (z.druh === 'fotka') { b.append(obrazok(z.id, h.text(z))); return b; }
    if (typ === 'obrazok') { const s = h.sprava(z.id); b.append(obrazok(z.id, s.popis ?? '')); if (s.text) b.append(el('span', { text: s.text })); }
    else if (typ === 'hlas') b.append(hlasovka(z));
    else {
      const text = sadzba(h.text(z)), a = ja ? null : ADRESA.exec(text);
      if (!a) b.append(el('span', { text })); else {
        b.append(el('span', { text: text.slice(0, a.index) }), el('button.odkaz', { type: 'button', role: 'link', text: a[0], onclick: (e: Event) => { e.stopPropagation(); t.h.urob({ u: 'urob', co: `odkaz:${z.id}` }); t.z.tuk(); t.chod({ a: 'web', id: h.sprava(z.id).stranka }, { spat: true }); } }), el('span', { text: text.slice(a.index + a[0].length) }));
        if (h.sprava(z.id).odpocet) { b.append(el('span.odpocet', { 'data-odpocet': z.id, 'aria-live': 'off' }, 'ponuka vyprší o ', el('b', { text: '00:59' }), ' min')); if (!casovac) casovac = window.setInterval(tik, 100); }
      }
    }
    if (!ja) { const slova = [...b.children].filter(e => !e.classList.contains('len-citac'))[0]; slova.id = `s${z.n}`; b.prepend(el('button.drz', { type: 'button', 'aria-label': 'Čo s touto správou', 'aria-describedby': slova.id, 'aria-haspopup': 'dialog', tabindex: -1 })); drzanie(b, z); }
    return b;
  }
  const obrazok = (id: string, slova: string): HTMLElement => el('span.obrazok', null, el('span', { svg: relief(id), style: 'padding:0' }), el('span', null, slova));

  /* seven seconds of humming; the place where one note did not come out can be seen as well as heard */
  function hlasovka(z: Zapis): HTMLElement {
    const bodov = 56; let d = '', d2 = ''; const kus = (i: number): string => { const s = i / bodov * 6.7, n = NININ_SPEV.findLast(q => q.o <= s) ?? NININ_SPEV[0], f = (s - n.o) / n.d, a = f > 1.05 ? .12 : Math.min(1, f * 5) * (1 - .45 * f), klop = KLOPANIE.some(o => Math.abs(s - o - .06) < .07), y = klop ? 11 : s > 5.9 ? 1.6 : (n.mimo ? .42 : 1) * (2 + a * 14 * (.75 + .25 * Math.sin(i * 2.4))), x = (2 + i * (156 / bodov)).toFixed(1); return `M${x} ${(20 - y).toFixed(1)}V${(20 + y).toFixed(1)}`; };
    for (let i = 0; i <= bodov; i++) d += kus(i); const vlna = el('span', { style: 'flex:1;min-width:0;display:block', svg: `<svg class="vlna" viewBox="0 0 160 40" preserveAspectRatio="none" aria-hidden="true" style="width:100%"><path d="${d}"/><path class="hotovo" d=""/></svg>` }), hotovo = vlna.querySelector('.hotovo')!, cas = el('small', { text: '0:07' }), slova = el('span.popis-hlasu', { hidden: !h.stav.fakty[`prehraj:${z.id}`], text: h.sprava(z.id).popis ?? '' });
    const hrat = el('button.hrat', { type: 'button', 'aria-label': 'Prehrať hlasovú správu, 7 sekúnd', svg: IK.hraj });
    hrat.addEventListener('click', e => {
      e.stopPropagation(); if (hra) { hra(); return; } const zac = performance.now(); hrat.innerHTML = IK.stop; hrat.setAttribute('aria-label', 'Zastaviť'); d2 = '';
      const stop = t.z.zaspievaj(() => hra?.()); let kr = 0; const i = setInterval(() => { const s = (performance.now() - zac) / 1000; while (kr <= bodov && kr / bodov * 6.7 <= s) d2 += kus(kr++); hotovo.setAttribute('d', d2); cas.textContent = `0:0${Math.max(0, 7 - Math.floor(s))}`; if (s > 6.9) hra?.(); }, 50);
      hra = (): void => { clearInterval(i); stop(); hra = null; hrat.innerHTML = IK.hraj; hrat.setAttribute('aria-label', 'Prehrať hlasovú správu, 7 sekúnd'); cas.textContent = '0:07'; if (performance.now() - zac > 4000) { slova.hidden = false; t.h.urob({ u: 'urob', co: `prehraj:${z.id}` }); dole(); } };
    });
    return el('span', null, el('span.hlasovka', null, hrat, vlna, cas), slova);
  }

  /* hold it, or just touch it: the same five verbs */
  function drzanie(b: HTMLElement, z: Zapis): void {
    let i = 0, x = 0, y = 0, otvorene = false; const pusti = (): void => { clearTimeout(i); b.classList.remove('drzim'); };
    const odkaz = (e: Event): boolean => !!(e.target as Element).closest('.odkaz'), hrat = (e: Event): boolean => !!(e.target as Element).closest('.hrat');
    b.addEventListener('pointerdown', e => { if (e.button || hrat(e)) return; otvorene = false; x = e.clientX; y = e.clientY; b.classList.add('drzim'); i = window.setTimeout(() => { otvorene = true; pusti(); if (odkaz(e)) adresa(t, z.id); else menuSpravy(t, z, b); }, DRZANIE); });
    b.addEventListener('pointermove', e => { if (Math.hypot(e.clientX - x, e.clientY - y) > 9) pusti(); }); for (const u of ['pointerup', 'pointercancel', 'pointerleave'] as const) b.addEventListener(u, pusti);
    b.addEventListener('click', e => { if (otvorene) { e.preventDefault(); e.stopPropagation(); otvorene = false; return; } if (odkaz(e) || hrat(e)) return; menuSpravy(t, z, b); }, true);
    b.addEventListener('contextmenu', e => { e.preventDefault(); if (odkaz(e)) adresa(t, z.id); else if (!otvorene) menuSpravy(t, z, b); });
  }
  /* sixty messages are one stop for the keyboard; arrows walk through them */
  const drzadla = (): HTMLElement[] => [...zoznam.querySelectorAll<HTMLElement>('.drz')];
  function obchadzka(): void { const d = drzadla(); d.forEach((e, i) => { e.tabIndex = i === d.length - 1 ? 0 : -1; }); }
  posuv.addEventListener('keydown', e => { const d = drzadla(), i = d.indexOf(document.activeElement as HTMLElement); if (i < 0 || !['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) return; e.preventDefault(); const n = e.key === 'Home' ? 0 : e.key === 'End' ? d.length - 1 : Math.min(d.length - 1, Math.max(0, i + (e.key === 'ArrowUp' ? -1 : 1))); d.forEach(q => { q.tabIndex = -1; }); d[n].tabIndex = 0; d[n].focus(); d[n].scrollIntoView({ block: 'nearest' }); });

  const dole = (hned = false): void => { posuv.scrollTo({ top: posuv.scrollHeight, behavior: hned || KLUD ? 'auto' : 'smooth' }); };
  const tik = (): void => nastavZostatok(t, zoznam);

  /* ── the field ── */
  const odp = pole(t, vlakno, 'Napíš…', { od: () => pristalo, dole });
  function nakresliPole(): void {
    if (v.druh !== 'ziadost' || h.stav.fakty[`ziadost:${vlakno}`] != null) { dolu.replaceChildren(odp.el); odp.nakresli(); return; }
    /* four equal ways, and leaving it as it is is the fifth */
    const a = (co: string, text: string): HTMLElement => el('button.tl.druhe', { type: 'button', onclick: () => { t.z.tuk(); h.urob({ u: 'urob', co: `ziadost:${vlakno}:${co}` }); if (co === 'prijat') $('.napis', dolu)?.focus({ preventScroll: true }); else t.chod({ a: 'spravy' }); } }, text);
    dolu.replaceChildren(el('div.pole', null, el('div.ziadost-volby', { role: 'group', 'aria-label': 'Žiadosť o správu' }, a('prijat', 'Prijať'), a('vymazat', 'Vymazať'), a('zablokovat', 'Zablokovať'), el('button.tl.druhe', { type: 'button', onclick: () => { const z = h.vlakna(vlakno).findLast(q => q.druh === 'sprava'); if (z) ukazat(t, z.id); } }, 'Ukázať niekomu'))));
  }
  posuv.addEventListener('pointerdown', e => { if (odp.otvorene() && (e.pointerType !== 'touch' || (e.clientX > 28 && e.clientX < innerWidth - 28))) odp.zavri(); });      // a finger at the very edge is going back, and that closes them by itself

  /* where somebody has not read yet, a line says so, and that is where the conversation opens */
  /* „seen“ means that it was in the window, not that the conversation was open: what came in under the edge is still new after a detour */
  let hranica: HTMLElement | null = null; const riadky: [HTMLElement, number][] = [], zapisy = h.vlakna(vlakno), prve = zapisy.findIndex(z => (t.dno.has(vlakno) ? z.n > t.dno.get(vlakno)! : !z.videne) && z.od !== 'ja'); if (prve < 0) t.dno.set(vlakno, zapisy.at(-1)?.n ?? -1); else t.dno.set(vlakno, prve ? zapisy[prve - 1].n : zapisy[0].n - 1);
  zapisy.forEach((z, i) => { if (i && i === prve) zoznam.append(hranica = el('li.nove-od', null, el('span', null, 'Nové'))); const li = pridaj(z); if (z.od !== 'ja') riadky.push([li, z.n]); });
  if (!h.vlakna(vlakno).length) zoznam.append(el('li.stitok.prazdne', null, v.druh === 'oznamy' ? 'Zatiaľ bez oznamov.' : 'Dnes ešte nič.'));
  const zuzVsetky = (): void => zuz([...zoznam.querySelectorAll<HTMLElement>('.bub')]);
  /* something lower down that they have not seen: a button leads there, nothing moves by itself */
  const ukazNovsie = (): void => { const nie = naKonci(), dolnyOkraj = posuv.getBoundingClientRect().bottom - 24; let dno = t.dno.get(vlakno)!; if (nie) dno = Math.max(dno, h.vlakna(vlakno).at(-1)?.n ?? -1); else for (let i = riadky.length - 1; i >= 0 && riadky[i][1] > dno; i--) if (riadky[i][0].getBoundingClientRect().top < dolnyOkraj) dno = riadky[i][1]; t.dno.set(vlakno, dno); nizsie = riadky.filter(r => r[1] > dno).length; novsie.hidden = nie || (!nizsie && !hranica); const s = nizsie ? `${nizsie} ${nizsie === 1 ? 'nová' : nizsie < 5 ? 'nové' : 'nových'}` : 'Na najnovšie správy'; if (novsie.textContent !== s) prepis(novsie, [el('span', { 'aria-hidden': 'true', svg: IK.sipka }), nizsie ? new Text(s) : skryte(s)]); novsie.classList.toggle('len-sipka', !nizsie); };
  /* opens where the reading stopped; whoever has just shown something here wants to see that and what comes back */
  let pri = true; const naKonci = (): boolean => posuv.scrollHeight - posuv.scrollTop - posuv.clientHeight < 60, otvor = (): void => { zuzVsetky(); if (kde != null) posuv.scrollTop = kde; else if (hranica && h.vlakna(vlakno).at(-1)?.od !== 'ja') posuv.scrollTop = hranica.offsetTop - posuv.offsetTop - 2.6 * parseFloat(getComputedStyle(posuv).fontSize); else dole(true); pri = naKonci(); ukazNovsie(); };
  nakresliPole(); requestAnimationFrame(otvor); posuv.addEventListener('scroll', () => { pri = naKonci(); ukazNovsie(); }, { passive: true }); const ro = new ResizeObserver(() => { if (pri) dole(true); }); ro.observe(posuv); ro.observe(zoznam); tik();
  /* what was measured before the typeface came was measured in another one: everything once more */
  if (!PISMO.every(q => document.fonts.check(q, ZNAKY))) void Promise.allSettled(PISMO.map(q => document.fonts.load(q, ZNAKY))).then(() => { zoznam.querySelectorAll('.bub').forEach(b => b.removeAttribute('style')); zuzVsetky(); if (pri) dole(true); });

  return {
    el: o, vlakno,
    zmena(deje: Dej[], e: Udalost) {
      for (const d of deje) {
        if ((d.d === 'prislo' || d.d === 'poslane') && d.zapis.vlakno === vlakno) {
          $('.stitok.prazdne', zoznam)?.remove(); if (d.zapis.od !== 'ja') { pise?.remove(); pise = null; } const vidno = posuv.scrollHeight - posuv.scrollTop - posuv.clientHeight < 140, li = pridaj(d.zapis, true); zuz([$('.bub', li)].filter(q => q !== null)); if (d.zapis.od !== 'ja') riadky.push([li, d.zapis.n]); if (vidno || d.d === 'poslane') dole(); ukazNovsie(); pristalo = performance.now();
          requestAnimationFrame(() => t.j.dopad($('.bub', li), d.d === 'poslane' ? .03 : .05));
        }
        if (d.d === 'prislo' && trieda && d.zapis.vlakno !== vlakno) $(`[data-v="${d.zapis.vlakno}"]`, o)?.classList.add('bod');
      }
      if (e.u === 'urob' && e.co.startsWith(`ziadost:${vlakno}`)) nakresliPole(); odp.obnov();
    },
    pise(kde, kto) {
      if (kde !== vlakno || !kto) { pise?.remove(); pise = null; return; } if (pise) return; const os = h.osoba(kto);
      pise = el('li.sprava.pise', { 'aria-hidden': 'true' }, skupina ? [el('span.meno', { text: os.meno }), tvar(kto, os.nikto)] : null, el('div.bub', null, el('i'), el('i'), el('i'))); if (!skupina) pise.classList.add('sama'); zoznam.append(pise); if (posuv.scrollHeight - posuv.scrollTop - posuv.clientHeight < 200) dole();
    },
    mysli: () => odp.otvorene() || !!hra,
    zrus() { hra?.(); ro.disconnect(); clearInterval(casovac); },
    ohnisko: () => $('button', dolu) ?? $('.krok', o),
  };
}
