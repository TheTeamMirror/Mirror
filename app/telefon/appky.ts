/* What is behind the icons. Each does what the week needs from it and nothing pretends to be coming soon. */
import type { Zapis } from '../../jadro/typy.ts';
import { hm, naHodiny } from '../../jadro/cas.ts';
import { plati } from '../../jadro/podmienky.ts';
import { dovolene, odpovedeUzla } from '../../jadro/stroj.ts';
import { nastavZostatok } from './odpocet.ts';
import { KLUD } from '../../hladina/povrch.ts';
import { $, el, zivy } from '../dom.ts';
import { IK, LIPA, strunka } from '../ikony.ts';
import { relief } from '../relief.ts';
import { tvar, type Obraz, type Telefon } from './telefon.ts';
import { menuSpravy, profil, ukazAdresu } from './menu.ts';
import { pole } from './pole.ts';

const obraz = (...deti: (HTMLElement | null)[]): HTMLElement => el('div.obraz', null, deti);
const naStrune = (id: string, nove = false): HTMLElement => el('span.strunka', { 'aria-hidden': 'true', svg: strunka(id, nove) });
const riadok = (vlavo: HTMLElement | null, nazov: string, pod: string, onclick: (() => void) | null, vpravo?: string | HTMLElement, nove = false, k?: string): HTMLElement => {
  const d = [vlavo ?? el('span'), el('span.text', null, el('b', { text: nazov }), el('span', { text: pod })), typeof vpravo === 'string' ? el('span.kedy', { text: vpravo }) : (vpravo ?? el('span')), naStrune(nazov, nove)];
  return onclick ? el(`button.riadok${nove ? '.nove' : ''}`, { type: 'button', 'data-k': k, onclick }, d) : el('div.riadok', null, d);
};
const ikona = (s: string): HTMLElement => el('span', { svg: s, style: 'display:grid;place-items:center;width:2.5em' });
const predtym = (t: Telefon, o: string): boolean => hm(o) <= t.h.stav.cas;

/* ── Správy: everybody who writes, the class among them ── */
const naposledy = (t: Telefon): Map<string, Zapis> => { const posl = new Map<string, Zapis>(); for (const z of t.h.stav.zaznam) posl.set(z.vlakno, z); return posl; };
/* the conversations that have begun, the newest first */
export function rozhovory(t: Telefon): string[] {
  const h = t.h, posl = naposledy(t); return t.vlaknaSprav().filter(id => posl.has(id) && !(h.vlakno(id).druh === 'ziadost' && ['vymazat', 'zablokovat'].includes(String(h.stav.fakty[`ziadost:${id}`])))).sort((a, b) => posl.get(b)!.n - posl.get(a)!.n);
}
export function oRozhovore(t: Telefon, id: string, pise = false): { tvar: HTMLElement; meno: string; text: string; posledna: Zapis } {
  const h = t.h, w = h.vlakno(id), z = h.stav.zaznam.findLast(q => q.vlakno === id)!, spolu = w.druh === 'skupina' || w.druh === 'oznamy', kto = spolu ? id : w.kto?.[0] ?? id, os = spolu ? null : h.osoba(kto), ziad = w.druh === 'ziadost' && h.stav.fakty[`ziadost:${id}`] == null, k = h.kratko(z);
  return { tvar: tvar(kto, os?.nikto), meno: ziad ? 'Žiadosť o správu' : os?.meno ?? w.nazov, text: ziad ? `${os!.meno}: ${h.text(z)}` : pise ? 'píše…' : (k.od && (spolu || k.od === 'Ty') ? `${k.od}: ` : '') + k.text, posledna: z };
}
export function spravy(t: Telefon): Obraz {
  const h = t.h, zoznam = el('div.riadky'), kresli = zivy(zoznam); let pise = '';
  const obnov = (): void => {
    const v = rozhovory(t), ine = h.den.vlakna.filter(x => x.druh === 'osoba' && !v.includes(x.id) && !h.vlakna(x.id).length);
    kresli([...v.map(id => {
      const { tvar: kto, meno, text, posledna: z } = oRozhovore(t, id, pise === id), m = z.druh === 'sprava' ? h.sprava(z.id) : null;
      const kedy = m?.odpocet && (t.d.odpocty.get(z.id) ?? 0) > 0 ? el('span.kedy', { 'data-odpocet': z.id }, el('b', { text: '' })) : z.o < 0 ? (h.sprava(z.id).kedy ?? 'včera') : naHodiny(z.o);
      return riadok(kto, meno, text, () => { t.z.tuk(.7); t.kVlaknu(id); }, kedy, h.neprecitane(id) > 0, id);
    }), ...(ine.length ? [el('div.podnadpis', null, 'Kontakty')] : []), ...ine.map(w => riadok(tvar(w.id), h.osoba(w.id).meno, h.den.ludia.find(l => l.id === w.id)?.kde ?? '', () => { t.z.tuk(.7); t.kVlaknu(w.id); }, undefined, false, w.id))]); nastavZostatok(t, zoznam);
  };
  obnov(); const tik = setInterval(() => nastavZostatok(t, zoznam), 100);
  return { el: obraz(t.hlava('Správy'), el('div.telo', null, zoznam)), zmena: obnov, pise: (v, k) => { if (pise === (k ? v : '')) return; pise = k ? v : ''; obnov(); }, ohnisko: () => $('.riadok', zoznam), zrus: () => clearInterval(tik) };
}

/* ── Prúd ── */
export function prud(t: Telefon): Obraz {
  const h = t.h, koniec = el('p.jemne.stred', null, 'To je všetko. Ďalej je už len včerajšok.'), telo = el('div.telo.prud', { tabindex: 0, role: 'region', 'aria-label': 'Príspevky' }, koniec), su = new Map<string, HTMLElement>();
  const obnov = (): void => {
    /* A new post comes on top. Whoever has read further down goes on reading: what they see does not move */
    const p = h.den.prispevky.filter(x => predtym(t, x.o) && plati(x.ak, h.stav)), bolo = telo.scrollHeight, kde = telo.scrollTop;
    for (const x of p.filter(x => !su.has(x.id))) {
      const paci = el('button.paci', { type: 'button', 'aria-pressed': String(!!h.stav.fakty[`paci:${x.id}`]), svg: IK.srdce, onclick: () => { t.z.tuk(.6); h.urob({ u: 'urob', co: `paci:${x.id}` }); paci.setAttribute('aria-pressed', String(!!h.stav.fakty[`paci:${x.id}`])); } }); paci.append('Páči sa mi');
      const e = el('article.prispevok', null, el('button.kto', { type: 'button', onclick: () => profil(t, x.od) }, tvar(x.od, h.osoba(x.od).nikto), el('span', null, el('b', { text: h.osoba(x.od).meno, style: 'font-weight:600;display:block;line-height:1.25' }), el('small', { text: hm(x.o) < hm(h.den.od) ? 'dnes ráno' : x.o }))),
        el('div.dlazdica', null, el('span', { svg: relief(x.id), style: 'padding:0' }), el('span', null, x.obraz)), x.t ? el('p.popis', null, h.t(x.t)) : null, paci, x.komentare.filter(k => plati(k.ak, h.stav)).map(k => el('p.koment', null, el('b', { text: (k.od === 'ja' ? h.meno : h.osoba(k.od).meno) + ' ' }), el('span', null, h.t(k.t)))), naStrune(x.id));
      telo.insertBefore(e, su.get(p[p.indexOf(x) - 1]?.id) ?? koniec); su.set(x.id, e);
    }
    if (kde > 8) telo.scrollTop = kde + telo.scrollHeight - bolo;
  };
  obnov(); return { el: obraz(t.hlava('Prúd'), telo), zmena: obnov };
}

/* ── Fotky ── */
export function fotky(t: Telefon, id?: string, kam?: string): Obraz {
  const h = t.h, telo = el('div.telo');
  if (id) {
    const f = h.den.fotky.find(x => x.id === id)!; telo.classList.add('jedna');
    telo.append(el('div.dlazdica', null, el('span', { svg: relief(f.id) }), el('span', null, f.popis)), el('div.podnadpis', null, 'Zblízka'), el('ul.fakty', { style: 'padding:0 .1em' }, f.zblizka.map(x => el('li', null, x))));
    const volba = kam ? el('div.tlacidla.pri-dne', null, el('button.tl.hlavne', { type: 'button', onclick: () => { t.chod(kam === '8b' ? { a: 'trieda', v: '8b' } : { a: 'vlakno', id: kam }); h.urob({ u: 'urob', co: `fotka:${f.id}:${kam}` }); } }, 'Poslať túto'), el('button.tl.druhe', { type: 'button', onclick: () => t.chod({ a: 'fotky', kam }) }, 'Vybrať inú')) : null;
    return { el: obraz(t.hlava(f.nazov), telo, volba), mysli: () => !!kam };
  }
  const ulozene = Object.keys(h.stav.fakty).filter(k => k.startsWith('uloz:')).map(k => h.sprava(k.slice(5))).filter(Boolean);
  telo.append(el('div.fotky', null, h.den.fotky.filter(f => plati(f.ak, h.stav)).map(f => el('button.dlazdica', { type: 'button', onclick: () => { t.z.tuk(.7); t.chod({ a: 'fotky', id: f.id, kam }); } }, el('span', { svg: relief(f.id), style: 'padding:0' }), el('span', null, f.nazov)))));
  if (!kam) telo.append(el('div.podnadpis', null, 'Uložené zo správ'), ulozene.length ? el('div.riadky', null, ulozene.map(m => riadok(ikona(IK.ulozit), h.osoba(m.od).meno, m.typ === 'obrazok' ? (m.popis ?? '') : h.t(m.text), () => t.kVlaknu(m.vlakno)))) : el('p.jemne', { style: 'padding:.1em .1em 1em' }, 'Keď správu podržíš, dá sa uložiť. Ostane tu, aj keď v rozhovore zmizne.'));
  return { el: obraz(t.hlava(kam ? 'Ktorú fotku?' : 'Fotky'), telo), mysli: () => !!kam, ohnisko: () => $('.dlazdica', telo) };
}

/* ── Pošta ── */
export function posta(t: Telefon, id?: string): Obraz {
  const h = t.h, telo = el('div.telo', { tabindex: id ? 0 : null });
  if (id) {
    const m = h.den.posta.find(x => x.id === id)!; h.urob({ u: 'urob', co: `mail:${id}` });
    const otvorene = performance.now(), o = m.vlakno ? pole(t, m.vlakno, 'Odpovedať…', { od: () => otvorene, po: () => odpisane() }) : null, moje = el('div'), odpisane = (): void => { const z = h.vlakna(m.vlakno!).filter(q => q.od === 'ja'); moje.replaceChildren(...z.map(q => el('div.list-moja', null, el('small', null, 'Tvoja odpoveď'), el('p', { text: h.text(q) })))); if (z.length) o?.el.remove(); };
    telo.append(el('div.list-hlava', null, el('b', { text: h.t(m.predmet) }), el('span', { text: `${m.od} · ${m.kedy ?? m.o}` }), el('span', { text: m.adresa }), naStrune(m.id)), el('div.list', null, m.text.map(p => el('p', null, h.t(p)))), m.stranka ? el('div.tlacidla', { style: 'padding:.9em 0' }, el('button.tl.druhe', { type: 'button', onclick: () => t.chod({ a: 'web', id: m.stranka }, { spat: true }) }, 'Otvoriť stránku')) : el('span'));
    telo.append(moje); const x = obraz(t.hlava('Pošta'), telo, o?.el ?? null); if (o) odpisane(); return { el: x, mysli: () => !!o?.otvorene() };
  }
  const zoznam = el('div.riadky'), kresli = zivy(zoznam); telo.append(zoznam);
  const obnov = (): void => kresli(h.den.posta.filter(m => predtym(t, m.o) && plati(m.ak, h.stav)).reverse().map(m => riadok(null, m.od, h.t(m.predmet), () => { t.z.tuk(.7); t.chod({ a: 'posta', id: m.id }); }, m.kedy ?? m.o, !h.stav.fakty[`mail:${m.id}`] && hm(m.o) >= hm(h.den.od), m.id)));
  obnov(); return { el: obraz(t.hlava('Pošta'), telo), zmena: obnov, ohnisko: () => $('.riadok', zoznam) };
}

/* ── Web ── */
export function web(t: Telefon, id?: string): Obraz {
  const h = t.h, telo = el('div.telo', { tabindex: 0, role: 'region', 'aria-label': 'Stránka' });
  if (!id) {
    const bolo = h.den.stranky.filter(p => !p.zalozka && Object.keys(h.stav.fakty).some(k => k.startsWith('odkaz:') && h.sprava(k.slice(6))?.stranka === p.id));
    telo.append(el('div.podnadpis', null, 'Záložky'), el('div.riadky', null, h.den.stranky.filter(p => p.zalozka).map(p => riadok(ikona(IK.ulozit), p.nazov, p.adresa, () => t.chod({ a: 'web', id: p.id })))));
    if (bolo.length) telo.append(el('div.podnadpis', null, 'Dnes otvorené'), el('div.riadky', null, bolo.map(p => riadok(ikona(IK.vpravo), p.nazov, p.adresa, () => t.chod({ a: 'web', id: p.id })))));
    return { el: obraz(t.hlava('Web'), telo), ohnisko: () => $('.riadok', telo) };
  }
  const p = h.den.stranky.find(x => x.id === id)!, strana = el('div.web-obsah'); telo.append(el(`div.web-strana.web-${p.vzhlad}`, null, p.hlavicka ? el('div.web-hlavicka', null, el('span', { 'aria-hidden': 'true', svg: LIPA }), el('span', null, p.hlavicka)) : null, strana)); telo.classList.add('web');
  const blok = (b: typeof p.bloky[number]): HTMLElement => {
    switch (b.b) {
      case 'nadpis': return el('h3', null, h.t(b.t));
      case 'text': { const veta = el(b.male ? 'p.male' : 'p', null, h.t(b.t)); return b.ak ? el('div.web-tl', { tabindex: -1 }, veta) : veta; }      // what a page answers stands where its button stood, in sight
      case 'riadok': return el('div.web-riadok', null, el('span', null, h.t(b.t)), el('span', { text: h.t(b.vpravo ?? '') }));
      case 'pole': return el('div.web-pole', null, el('small', null, b.nazov), el('b', { text: !b.po || h.stav.fakty[b.po] ? h.t(b.vyplni) : '' }));
      case 'odkaz': return el('button.tl.tiche', { type: 'button', onclick: () => t.chod({ a: 'web', id: b.kam }) }, b.t);
      case 'tlacidlo': {
        const co = `stranka:${p.id}:${b.co}`, robi = (): void => { t.z.tuk(1.2); h.urob({ u: 'urob', co }); };
        if (b.druh !== 'telefon') return el('div.web-tl', null, el('button.tl.hlavne', { type: 'button', onclick: robi }, b.t));
        const x = el('button.ponuka', { type: 'button', onclick: robi }); x.innerHTML = IK.telefon; x.append(el('span', null, el('small', null, 'Tvoj telefón'), b.t)); return x;
      }
    }
  };
  const kresli = zivy(strana, () => $('button', strana) ?? $('.web-tl', strana)), obnov = (): void => kresli(p.bloky.map((b, i) => { if (!plati(b.ak, h.stav)) return null; const e = blok(b); e.dataset.k = String(i); return e; }));
  obnov(); const adr = el('button.riadok-adresy', { type: 'button', 'aria-label': `Adresa: ${p.adresa}`, onclick: () => ukazAdresu(t, p.adresa, p.id, null, null) }, el('span', { text: p.adresa }));
  return { el: obraz(t.hlava('Web'), adr, telo), zmena: obnov, mysli: () => p.bloky.some(b => b.b === 'tlacidlo' && dovolene(h.den, h.stav, `stranka:${p.id}:${b.co}`)) };
}

/* ── Hovory ── */
export function hovory(t: Telefon): Obraz {
  const h = t.h, kto = h.den.vlakna.filter(v => v.druh === 'hovor').map(v => v.id.slice(6)), telo = el('div.telo', null, el('div.riadky', null, kto.map(k => riadok(tvar(k), h.osoba(k).meno, h.den.ludia.find(l => l.id === k)?.kde ?? '', () => { t.z.tuk(); t.chod({ a: 'hovor', kto: k }); }, ikona(IK.zavolaj)))));
  return { el: obraz(t.hlava('Hovory'), telo), ohnisko: () => $('.riadok', telo) };
}
/* a call is a short exchange in words over a wave that moves with whoever is speaking */
export function hovor(t: Telefon, kto: string): Obraz {
  const h = t.h, id = `hovor-${kto}`, od = h.stav.zaznam.length, os = h.osoba(kto), stav = el('p.stav', { role: 'status' }, 'zvoní…'), titulky = el('div.titulky', { role: 'log', 'aria-live': 'polite', 'aria-label': 'Čo zaznelo' }), dole = el('div', { style: 'width:100%' }), kresliDole = zivy(dole, () => null);
  const vlna = el('div', { style: 'width:100%', svg: '<svg class="vlna" viewBox="0 0 320 60" preserveAspectRatio="none" aria-hidden="true"><path/><path style="opacity:.45"/><path style="opacity:.22"/></svg>' }), cary = [...vlna.querySelectorAll('path')]; let sila = .1, ciel = .1, c = 0, hraGitara = false;
  const kresli = (ms: number): void => { c += ms / 1000; if (hraGitara) ciel = .75; sila += (ciel - sila) * Math.min(1, ms / 160); ciel += (.1 - ciel) * Math.min(1, ms / 900); cary.forEach((p, n) => { let d = 'M0 30'; for (let x = 8; x <= 320; x += 8) { const m = Math.sin(x / 320 * Math.PI); d += ` L${x} ${(30 + m * sila * 26 * Math.sin(x * .07 + c * 9 + n * .8) * Math.sin(x * .023 - c * 4 + n) * (1 - n * .2)).toFixed(1)}`; } p.setAttribute('d', d); }); };
  kresli(16); const stop = KLUD ? (): void => {} : t.p.animuj(ms => kresli(ms)); let zdvihol = false, skoncil = false;
  const zaves = el('button.zavesit', { type: 'button', onclick: () => { t.z.tuk(); t.vyssie(); } }); zaves.innerHTML = IK.poloz2; zaves.append('Zavesiť');
  const obnovDole = (): void => {
    const u = h.stav.fakty.hovor ? h.uzol(id) : undefined, o = odpovedeUzla(u, h.stav); kresliDole(o.length ? [el('div.moznosti', { role: 'group', 'aria-label': 'Čo povieš' }, o.map(q => el('button.moznost', { type: 'button', 'data-k': `${u!.id}:${q.id}`, text: h.t(q.text), onclick: () => h.urob({ u: 'odpoved', uzol: u!.id, odpoved: q.id }) })))] : []);
  };
  const x = obraz(el('div.hovor', null, tvar(kto, os.nikto), el('h2', { tabindex: -1 }, os.meno), stav, vlna, titulky, dole, zaves));
  setTimeout(() => { if (x.isConnected) h.urob({ u: 'urob', co: `volaj:${kto}` }); }, 60); t.z.brnkni(os.ton, .5, .5); const zv = setInterval(() => { if (zdvihol || skoncil) clearInterval(zv); else t.z.brnkni(os.ton, .4, .5); }, 1500);
  return {
    el: x, vlakno: id, mysli: () => !!h.stav.fakty.hovor, ohnisko: () => $('h2', x),
    zmena(deje) {
      for (const d of deje) {
        if ((d.d === 'prislo' || d.d === 'poslane') && d.zapis.vlakno === id && d.zapis.n >= od) { if (!zdvihol) { zdvihol = true; stav.textContent = 'hovor'; } titulky.append(el(d.zapis.od === 'ja' ? 'p.ja' : 'p', null, h.text(d.zapis))); while (titulky.children.length > 5) titulky.firstElementChild!.remove(); titulky.scrollTop = 1e6; ciel = 1; if (d.d === 'prislo') { t.z.brnkni(os.ton, .3); if (d.zapis.id === 'ela-hra') { hraGitara = true; t.z.zahraj(() => { hraGitara = false; }); } } }
        if (d.d === 'fakt' && d.fakt === 'hovor' && d.hodnota === null) { skoncil = true; stav.textContent = zdvihol ? 'hovor sa skončil' : 'nedvíha'; ciel = 0; zaves.lastChild!.textContent = 'Zavrieť'; }
      }
      obnovDole();
    },
    zrus() { stop(); clearInterval(zv); },
  };
}

/* ── Nastavenia: the sequences are real, two or three touches, worth knowing by hand ── */
export function nastavenia(t: Telefon, cast?: 'ucet' | 'blokovane' | 'profil'): Obraz {
  const h = t.h, telo = el('div.telo'), f = (k: string): boolean => !!h.stav.fakty[k];
  if (!cast) {
    const zvuk = el('button.riadok', { type: 'button', role: 'switch', 'aria-checked': String(t.z.zapnuty), onclick: () => { t.priZvuku?.(); obnov(); } });
    const obnov = (): void => { zvuk.setAttribute('aria-checked', String(t.z.zapnuty)); zvuk.replaceChildren(ikona(t.z.zapnuty ? IK.zvuk : IK.ticho), el('span.text', null, el('b', null, 'Zvuk'), el('span', null, t.z.zapnuty ? 'zapnutý' : 'vypnutý')), el('span'), naStrune('Zvuk')); }; obnov();
    telo.append(el('div.riadky.cele', null, riadok(ikona(IK.zamok), 'Účet', h.stav.fakty.ucet === 'cudzi' ? 'Nové prihlásenie. Neznáme zariadenie.' : 'prihlásené zariadenia, heslo', () => t.chod({ a: 'nastavenia', cast: 'ucet' }), ikona(IK.vpravo)), riadok(ikona(IK.ukazat), 'Môj profil', 'ako ťa vidia ostatní', () => t.chod({ a: 'nastavenia', cast: 'profil' }), ikona(IK.vpravo)), riadok(ikona(IK.zablokovat), 'Zablokované účty', 'kto ti nemôže písať', () => t.chod({ a: 'nastavenia', cast: 'blokovane' }), ikona(IK.vpravo)), zvuk));
    return { el: obraz(t.hlava('Nastavenia'), telo), ohnisko: () => $('.riadok', telo) };
  }
  if (cast === 'profil') {
    telo.append(el('div.profil-hlava', { style: 'padding:.3em .1em .8em' }, tvar(h.meno), el('div', null, el('b', { text: h.meno }), el('span', null, '8.B, ZŠ Lipová'))), el('ul.fakty', { style: 'padding:0 .1em' }, ['Meno a triedu vidí ktokoľvek.', 'Príspevky a fotky vidia kontakty.', 'Písať ti môže ktokoľvek. Od cudzích príde najprv žiadosť.'].map(x => el('li', null, x))));
    return { el: obraz(t.hlava('Môj profil'), telo) };
  }
  if (cast === 'blokovane') {
    const b = h.den.ludia.filter(l => f(`blokuj:${l.id}`) || h.stav.fakty[`ziadost:${l.id}`] === 'zablokovat'); telo.append(b.length ? el('div.riadky', null, b.map(l => riadok(tvar(l.id, true), l.meno, 'nemôže ti písať', null))) : el('p.stred.jemne', null, 'Nikto. Zablokovať sa dá v profile účtu alebo pri nahlásení správy.'));
    return { el: obraz(t.hlava('Zablokované účty'), telo) };
  }
  const krok = (nazov: string, veta: string, ano: string, co: string, po: () => void): void => {
    t.otvorVrstvu(el('div.zaclona', { role: 'dialog', 'aria-modal': 'true', 'aria-label': nazov }, el('button.hrot', { type: 'button', 'aria-label': 'Zavrieť', tabindex: -1, onclick: () => t.zavriVrstvu() }), el('div.panel', null, el('h3', null, nazov), el('p', null, veta), el('div.tlacidla', null, el('button.tl.hlavne', { type: 'button', 'data-prvy': true, onclick: () => { t.z.tuk(1.3); h.urob({ u: 'urob', co: `nastavenie:${co}` }); t.zavriVrstvu(); po(); } }, ano), el('button.tl.druhe', { type: 'button', onclick: () => t.zavriVrstvu() }, 'Teraz nie')))));
  };
  const cudzie = (od: string): HTMLElement => { const r = riadok(ikona(IK.telefon), 'Neznáme zariadenie', `prihlásené dnes o ${od}`, null); r.classList.add('cudzie'); return r; };
  let poznamka = ''; const kresli = zivy(telo);
  const obnov = (): void => {
    const cudzi = f('cudzie-zariadenie'), z = h.vlakna('telefon').at(-1), od = z ? naHodiny(z.o) : '18:40';
    const upoz = z ? el(`button.upozornenie${cudzi ? '.cudzie' : ''}`, { type: 'button', 'data-k': `sprava:${z.n}`, 'aria-haspopup': 'dialog', onclick: () => menuSpravy(t, z, el('div.bub', null, h.text(z))) }, el('small', { text: od }), el('span', null, h.text(z))) : null;
    kresli([upoz, el('div.podnadpis', null, 'Prihlásené zariadenia'), el('div.riadky', null, riadok(ikona(IK.telefon), 'Tento telefón', 'práve teraz', null), cudzi ? cudzie(od) : null),
      el('p', { style: poznamka ? 'padding:.8em .1em .2em' : null, role: 'status' }, poznamka),
      el('div.podnadpis', null, 'Zabezpečenie'), el('div.riadky', null,
        riadok(ikona(IK.zamok), 'Nové heslo', f('heslo-nove') ? 'zmenené dnes' : 'terajšie má už rok', () => krok('Nové heslo', 'Telefón navrhol dlhé heslo a zapamätá si ho: •••• •••• •••• ••••', 'Použiť', 'heslo', () => { poznamka = f('cudzie-zariadenie') ? 'Heslo je nové. Kto je už prihlásený, ostáva prihlásený.' : 'Heslo je nové.'; obnov(); }), undefined, false, 'heslo'),
        riadok(ikona(IK.zablokovat), 'Odhlásiť všade', 'okrem tohto telefónu', () => krok('Odhlásiť všade?', 'Každé iné zariadenie bude od tejto chvíle odhlásené.', 'Odhlásiť všade', 'odhlasit', () => { poznamka = f('heslo-nove') ? 'Odhlásené. Staré heslo už neplatí.' : 'Odhlásené. Kto pozná heslo, môže sa prihlásiť znova.'; obnov(); }), undefined, false, 'odhlasit'))]);
  };
  obnov(); return { el: obraz(t.hlava('Účet'), telo), vlakno: 'telefon', zmena: obnov, ohnisko: () => $('button.riadok', telo) };
}
