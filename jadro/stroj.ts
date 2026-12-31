/* The engine. Pure and deterministic: the same day and the same list of events always give the same state.
   No DOM, no clock, no chance. An event that makes no sense in a given state changes nothing. */
import type { Den, Dej, Hodnota, Kto, Odpoved, Planovane, Pravidlo, Sprava, Stav, Ucinok, Udalost, Uzol, Vlakno, Zapis } from './typy.ts';
import { hm, kedy } from './cas.ts';
import { plati } from './podmienky.ts';

/* ── The day, indexed once ── */
export interface Index {
  sprava: Map<string, Sprava>; uzol: Map<string, Uzol>; vlakno: Map<string, Vlakno>;
  poSprave: Map<string, Sprava[]>; uzolPo: Map<string, Uzol[]>; volne: Map<string, Uzol[]>;
  pravidla: { casti: string[]; p: Pravidlo; i: number }[];
}
const indexy = new WeakMap<Den, Index>();
const pridajDo = <K, V>(m: Map<K, V[]>, k: K, v: V): void => { const a = m.get(k); if (a) a.push(v); else m.set(k, [v]); };
export function index(den: Den): Index {
  let x = indexy.get(den); if (x) return x;
  x = { sprava: new Map(), uzol: new Map(), vlakno: new Map(), poSprave: new Map(), uzolPo: new Map(), volne: new Map(), pravidla: [] };
  for (const s of den.predtym) x.sprava.set(s.id, s);
  for (const s of den.spravy) { x.sprava.set(s.id, s); for (const p of s.po ?? []) pridajDo(x.poSprave, p, s); }
  for (const u of den.uzly) { x.uzol.set(u.id, u); if (u.po) pridajDo(x.uzolPo, u.po, u); if (u.volny) pridajDo(x.volne, u.vlakno, u); }
  for (const v of den.vlakna) x.vlakno.set(v.id, v);
  /* the most exact rule speaks first; among equals the one written first */
  x.pravidla = den.pravidla.map((p, i) => ({ casti: p.na.split(':'), p, i }))
    .sort((a, b) => a.casti.filter(c => c === '*').length - b.casti.filter(c => c === '*').length || a.i - b.i);
  indexy.set(den, x);
  return x;
}

const DEN = 1440;                                                               // yesterday is below zero
export function zaciatok(den: Den, ja: string): Stav {
  const front = den.spravy.map((s, por) => ({ s, por })).filter(({ s }) => s.o && !s.po)
    .map(({ s, por }): Planovane => ({ id: s.id, o: hm(s.o!), por, druh: 'sprava' })).sort(poradie);
  const zaznam = den.predtym.map((s, n): Zapis => ({ n, druh: 'sprava', id: s.id, vlakno: s.vlakno, od: s.od, o: hm(s.o!) - DEN, videne: true }));
  return { ja, cas: hm(den.od), por: den.spravy.length, fakty: {}, vztahy: {}, stopy: [], napatie: 0, zaznam, front, uzly: {}, otvorene: null, polozeny: false, pouzite: [], koniec: false };
}
/* whoever is on the line speaks first, then whoever is answering the child, both in the order they were asked; everybody else by the clock */
const poradie = (a: Planovane, b: Planovane): number => (b.prv ?? 0) - (a.prv ?? 0) || (a.prv ? 0 : a.o - b.o) || a.por - b.por;

/* ── Questions about a state ── */
/* What will be seen or heard next. A line whose condition does not hold at its hour will never be sent, and the silence of a question already answered is over: nobody waits for those, and nobody is seen typing them */
export function dalsie(den: Den, s: Stav): Planovane | undefined {
  const x = index(den);
  return s.front.find(p => p.druh === 'nula' || (p.druh === 'ticho' ? s.uzly[x.uzol.get(p.id)!.vlakno] === p.id : plati(x.sprava.get(p.id)!.ak, { ...s, cas: Math.max(s.cas, p.o) })));
}
export const prislo = (s: Stav, id: string): boolean => s.zaznam.some(z => z.druh === 'sprava' && z.id === id);

/* the replies on offer in a thread: the open node, or the first free one the child has not used yet */
export function uzolVlakna(den: Den, s: Stav, vlakno: string): Uzol | undefined {
  const x = index(den), u = s.uzly[vlakno] ? x.uzol.get(s.uzly[vlakno]) : undefined;
  return u ?? x.volne.get(vlakno)?.find(v => (v.opakuj || s.fakty[v.id] == null) && plati(v.ak, s));
}
export const odpovedeUzla = (u: Uzol | undefined, s: Stav): Odpoved[] => u?.odpovede.filter(o => plati(o.ak, s)) ?? [];

/* An act can be known by more than one key: „ukaz:hlad:kubo“ is also „ukaz:@kubo:kubo“, his own words shown to him. */
export function pravidlo(den: Den, s: Stav, ...kluce: string[]): Pravidlo | undefined {
  const k = kluce.map(x => x.split(':'));
  return index(den).pravidla.find(({ casti, p, i }) => k.some(a => casti.length === a.length && casti.every((c, n) => c === '*' || c === a[n]))
    && !(p.raz && s.pouzite.includes(`${i}`)) && plati(p.ak, s))?.p;
}

/* ── One step ── */
class Krok {
  s: Stav; deje: Dej[] = []; den: Den; x: Index; cin = false;                    // cin: this step is something the child does
  constructor(den: Den, s: Stav) {
    this.den = den; this.x = index(den);
    this.s = { ...s, fakty: { ...s.fakty }, vztahy: { ...s.vztahy }, stopy: [...s.stopy], zaznam: [...s.zaznam], front: [...s.front], uzly: { ...s.uzly }, pouzite: [...s.pouzite] };
  }

  fakt(fakt: string, hodnota: Hodnota): void { this.s.fakty[fakt] = hodnota; this.deje.push({ d: 'fakt', fakt, hodnota }); }
  zarad(p: Omit<Planovane, 'por'> & { por?: number }): void {
    const naLinke = p.druh === 'sprava' && p.o <= this.s.cas && this.x.vlakno.get(this.x.sprava.get(p.id)!.vlakno)!.druh === 'hovor';
    this.s.front.push({ ...p, ...(naLinke && { prv: 2 as const }), por: p.por ?? this.s.por++ }); this.s.front.sort(poradie);
  }
  otvorUzol(u: Uzol): void {
    this.s.uzly[u.vlakno] = u.id; this.deje.push({ d: 'uzol', vlakno: u.vlakno, uzol: u.id });
    if (u.ticho) { this.s.front = this.s.front.filter(p => p.druh !== 'ticho' || p.id !== u.id); this.zarad({ id: u.id, o: this.s.cas + u.ticho.po, druh: 'ticho' }); }      // asked again, waits again the whole time
  }
  ucinky(a: Ucinok[] | undefined): void {
    for (const u of a ?? []) {
      if ('fakt' in u) this.fakt(u.fakt, u.hodnota);
      else if ('vztah' in u) this.s.vztahy[u.vztah] = (this.s.vztahy[u.vztah] ?? 0) + u.o;
      else if ('stopa' in u) { if (!this.s.stopy.includes(u.stopa)) { this.s.stopy.push(u.stopa); this.deje.push({ d: 'stopa', stopa: u.stopa }); } }
      else if ('napatie' in u) { this.s.napatie = u.napatie; this.deje.push({ d: 'napatie', k: u.napatie }); }
      else if ('naplanuj' in u) { const o = kedy(u.o, this.s.cas); this.zarad({ id: u.naplanuj, o, druh: 'sprava', ...(this.cin && o <= this.s.cas ? { prv: 1 as const } : {}) }); }
      else if ('zavri' in u) { if (!u.iba || this.s.uzly[u.zavri] === u.iba) delete this.s.uzly[u.zavri]; }
      else { const n = this.x.uzol.get(u.uzol)!; if (plati(n.ak, this.s)) this.otvorUzol(n); }
    }
  }
  zapis(z: Omit<Zapis, 'n' | 'o' | 'videne'>, videne: boolean): Zapis {
    const r: Zapis = { ...z, n: this.s.zaznam.length, o: this.s.cas, videne };
    this.s.zaznam.push(r); return r;
  }

  /* takes things off the front until one of them can be seen or heard */
  dalej(): void {
    for (let p = dalsie(this.den, this.s); p; p = dalsie(this.den, this.s)) {
      this.s.front.splice(0, this.s.front.indexOf(p) + 1); this.s.cas = Math.max(this.s.cas, p.o);
      if (p.druh === 'ticho') { this.ucinky(this.x.uzol.get(p.id)!.ticho!.ucinky); continue; }
      const m = this.x.sprava.get(p.id)!; if (p.druh === 'sprava') { this.pristan(m, p); return; }
      this.fakt(`nula:${p.id}`, true); this.deje.push({ d: 'nula', sprava: p.id }); this.ucinky(m.nula); return;
    }
    this.s.front = [];
  }
  pristan(m: Sprava, p: Planovane): void {
    /* the day is over: what the story had planned by the hour comes no more. Whoever is answering the child still does, however late it is */
    if (m.typ === 'koniec') { this.s.koniec = true; this.s.front = this.s.front.filter(q => q.por >= this.den.spravy.length); this.deje.push({ d: 'koniec' }); return; }
    if (m.typ === 'pise') { this.ucinky(m.ucinky); this.deje.push({ d: 'pise', kto: m.od as Kto, vlakno: m.vlakno }); return; }
    const videne = this.s.otvorene === m.vlakno && !this.s.polozeny;
    const zapis = this.zapis({ druh: 'sprava', id: m.id, vlakno: m.vlakno, od: m.od }, videne);
    this.deje.push({ d: 'prislo', zapis });
    this.ucinky(m.ucinky);
    if (m.odpocet) this.zarad({ id: m.id, o: Math.ceil(this.s.cas + m.odpocet / 60) + 3, druh: 'nula' });   // a few minutes on the clock, so that whatever is said and done meanwhile comes first
    /* whoever is answering the child finishes before anybody else goes on */
    for (const d of this.x.poSprave.get(m.id) ?? []) if (d.po!.every(id => prislo(this.s, id))) this.zarad({ id: d.id, o: d.o ? Math.max(this.s.cas, hm(d.o)) : this.s.cas, druh: 'sprava', ...(p.prv && !d.o && d.vlakno === m.vlakno ? { prv: p.prv, por: p.por } : {}) });
    for (const u of this.x.uzolPo.get(m.id) ?? []) if (plati(u.ak, this.s)) this.otvorUzol(u);
  }
  posli(druh: 'ja' | 'citat' | 'poslane' | 'fotka', id: string, vlakno: string): void {
    this.deje.push({ d: 'poslane', zapis: this.zapis({ druh, id, vlakno, od: 'ja' }, true) });
  }
  pouzi(...kluce: string[]): void {
    const p = pravidlo(this.den, this.s, ...kluce); if (!p) return;
    if (p.raz) this.s.pouzite.push(`${this.den.pravidla.indexOf(p)}`);
    this.ucinky(p.ucinky);
  }
}

/* Is this act possible now? The interface offers only what is; a replay after a change of the story may ask for more. */
export function dovolene(den: Den, s: Stav, co: string): boolean {
  const x = index(den), [c, a, b] = co.split(':');
  const m = a ? x.sprava.get(a) : undefined, doslo = !!m && prislo(s, a);
  switch (c) {
    case 'uloz': case 'zblizka': case 'nahlas': return doslo;
    case 'odkaz': case 'adresa': return doslo && !!m!.stranka;
    case 'prehraj': return doslo && m!.typ === 'hlas';
    case 'stranka': return den.stranky.some(p => p.id === a && p.bloky.some(k => k.b === 'tlacidlo' && k.co === b && plati(k.ak, s)));
    case 'ziadost': return x.vlakno.get(a)?.druh === 'ziadost' && s.zaznam.some(z => z.vlakno === a) && s.fakty[`ziadost:${a}`] == null && ['prijat', 'vymazat', 'zablokovat'].includes(b);
    case 'volaj': return !s.fakty.hovor && x.vlakno.has(`hovor-${a}`);
    case 'zavesit': return !!s.fakty.hovor;
    case 'profil': case 'blokuj': return den.ludia.some(l => l.id === a);
    case 'paci': return den.prispevky.some(p => p.id === a && hm(p.o) <= s.cas && plati(p.ak, s));
    case 'mail': return den.posta.some(q => q.id === a && hm(q.o) <= s.cas && plati(q.ak, s));
    case 'fotka': return den.fotky.some(f => f.id === a && plati(f.ak, s)) && odpovedeUzla(uzolVlakna(den, s, b), s).some(o => o.vyber === 'fotka');
    case 'nastavenie': return ['odhlasit', 'heslo'].includes(a);
    default: return false;
  }
}

/* seconds of story time an act takes: a phone in the hand, not a stopwatch */
const TRVA = { odpoved: .3, ukaz: .3, preposli: .2, urob: .1 };

export function krok(den: Den, stav: Stav, e: Udalost): { stav: Stav; deje: Dej[] } {
  const nic = { stav, deje: [] as Dej[] }, x = index(den);
  const k = new Krok(den, stav), s = k.s; k.cin = e.u === 'odpoved' || e.u === 'ukaz' || e.u === 'preposli' || e.u === 'urob';
  switch (e.u) {
    case 'dalej': if (!stav.front.length) return nic; k.dalej(); break;
    case 'poloz': if (stav.polozeny) return nic; s.polozeny = true; s.otvorene = null; k.pouzi('poloz'); break;
    case 'zdvihni': if (!stav.polozeny) return nic; s.polozeny = false; k.pouzi('zdvihni'); break;
    case 'otvor': {
      if (e.vlakno === stav.otvorene || (e.vlakno && !x.vlakno.has(e.vlakno))) return nic;
      s.otvorene = e.vlakno;
      if (e.vlakno) { s.zaznam = s.zaznam.map(z => (z.vlakno === e.vlakno && !z.videne ? { ...z, videne: true } : z)); k.pouzi(`otvor:${e.vlakno}`); }
      break;
    }
    case 'odpoved': {
      const u = x.uzol.get(e.uzol); if (!u || uzolVlakna(den, stav, u.vlakno) !== u) return nic;
      const o = odpovedeUzla(u, stav).find(q => q.id === e.odpoved); if (!o || o.vyber) return nic;          // one that needs a photo is sent by the photo
      s.cas += TRVA.odpoved; delete s.uzly[u.vlakno]; k.fakt(u.id, o.id);
      if (e.za != null) k.fakt('odpovede', `${s.fakty.odpovede ?? ''} ${Math.round(e.za)}`.trim());
      k.posli('ja', `${u.id}/${o.id}`, u.vlakno); k.ucinky(o.ucinky);
      const n = o.dalej ? x.uzol.get(o.dalej)! : null; if (n && plati(n.ak, s)) k.otvorUzol(n);
      break;
    }
    case 'ukaz': case 'preposli': {
      const kam = e.u === 'ukaz' ? e.komu : e.kam;
      const m = x.sprava.get(e.sprava); if (!m || !prislo(stav, e.sprava) || !x.vlakno.has(kam) || m.vlakno === kam || (e.u === 'preposli' && m.neposielat)) return nic;
      s.cas += TRVA[e.u]; k.fakt(`${e.u}:${e.sprava}:${kam}`, true);
      k.posli(e.u === 'ukaz' ? 'citat' : 'poslane', e.sprava, kam); k.pouzi(`${e.u}:${e.sprava}:${kam}`, `${e.u}:@${m.od}:${kam}`);
      break;
    }
    case 'urob': {
      if (!dovolene(den, stav, e.co)) return nic;
      const [c, a, b] = e.co.split(':'); s.cas += TRVA.urob;
      if (c === 'paci') k.fakt(e.co, !stav.fakty[e.co]); else k.fakt(e.co, true);
      if (c === 'ziadost') k.fakt(`ziadost:${a}`, b);
      if (c === 'fotka') k.posli('fotka', a, b);
      if (c === 'volaj') { k.fakt('hovor', a); s.otvorene = `hovor-${a}`; }
      if (c === 'zavesit') { const v = `hovor-${stav.fakty.hovor}`; s.front = s.front.filter(p => p.druh !== 'sprava' || x.sprava.get(p.id)!.vlakno !== v); delete s.uzly[v]; k.fakt('hovor', null); s.otvorene = null; }
      k.pouzi(e.co);
      break;
    }
  }
  return { stav: s, deje: k.deje };
}
