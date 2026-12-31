/* A player without a face. Knows only what the interface would offer at that moment. */
import type { Den, Stav, Udalost, Uzlik } from '../jadro/typy.ts';
import { indexPo, prehraj, vetva } from '../jadro/beh.ts';
import { dovolene, index, krok, odpovedeUzla, pravidlo, prislo, uzolVlakna, zaciatok } from '../jadro/stroj.ts';
import { plati } from '../jadro/podmienky.ts';

export const LUDIA = ['mama', 'kubo', 'ela', 'triedna', 'trenerka', 'babka'], KAM = ['8b', 'kubo', 'ela', 'nina', 'mama', 'babka'];
export const nahoda = (semeno: number): (() => number) => { let s = semeno >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; };

/* replies on offer right now, thread by thread */
export function odpovede(den: Den, s: Stav, r: () => number = () => 0): Udalost[] {
  const v: Udalost[] = [];
  for (const w of den.vlakna) {
    if (w.druh === 'hovor' && s.fakty.hovor !== w.id.slice(6)) continue;
    const u = uzolVlakna(den, s, w.id); if (!u) continue; const od = odpovedeUzla(u, s);
    if (!od.length) throw Error(`uzol ${u.id} nemá čo ponúknuť`);
    for (const o of od) v.push(o.vyber ? { u: 'urob', co: `fotka:${den.fotky[Math.floor(r() * den.fotky.length)].id}:${w.id}` } : { u: 'odpoved', uzol: u.id, odpoved: o.id, za: 4 });
  }
  return v;
}
/* everything else a hand can do */
export function ciny(den: Den, s: Stav, r: () => number): Udalost[] {
  const z = s.zaznam.filter(q => q.druh === 'sprava' && q.o >= 0), m = z.length ? z[Math.floor(r() * r() * z.length)] : null, posl = z.at(-1), v: Udalost[] = [];
  for (const q of [m, posl]) if (q) {
    for (const k of LUDIA) if (q.vlakno !== k) v.push({ u: 'ukaz', sprava: q.id, komu: k });
    for (const k of KAM) if (q.vlakno !== k) v.push({ u: 'preposli', sprava: q.id, kam: k });
    for (const c of ['uloz', 'zblizka', 'nahlas', 'odkaz', 'adresa', 'prehraj']) v.push({ u: 'urob', co: `${c}:${q.id}` });
  }
  for (const p of den.stranky) for (const b of p.bloky) if (b.b === 'tlacidlo' && plati(b.ak, s) && (p.zalozka || Object.keys(s.fakty).some(f => f.startsWith('odkaz:') && index(den).sprava.get(f.slice(6))?.stranka === p.id))) v.push({ u: 'urob', co: `stranka:${p.id}:${b.co}` });
  for (const c of ['prijat', 'vymazat', 'zablokovat']) v.push({ u: 'urob', co: `ziadost:tomas:${c}` });
  for (const l of den.vlakna.filter(w => w.druh === 'hovor')) v.push({ u: 'urob', co: `volaj:${l.id.slice(6)}` });
  v.push({ u: 'urob', co: 'zavesit' }, { u: 'urob', co: 'nastavenie:odhlasit' }, { u: 'urob', co: 'nastavenie:heslo' }, { u: 'urob', co: 'blokuj:vyhra' }, { u: 'urob', co: 'blokuj:tomas' });
  for (const q of den.posta) v.push({ u: 'urob', co: `mail:${q.id}` });
  return v.filter(e => e.u !== 'urob' || dovolene(den, s, e.co));
}
export interface Vysledok { stav: Stav; vstupy: Udalost[]; krokov: number }
/* one day by chance: how much the hand does and what it likes is drawn at the beginning */
/* bolo: what other players have already said and shown. A curious one takes what is not in there. */
export function nahodnyDen(den: Den, semeno: number, bolo?: Set<string>): Vysledok {
  const r = nahoda(semeno * 7919 + 13), pise = .15 + .8 * r(), robi = .22 * r() * r(), lezi = r() < .3 ? .05 : .004, zlaka = !!bolo || r() < .4, ukazuje = r() < .35 ? r() : 0, vstupy: Udalost[] = [];
  let s = zaciatok(den, 'Miki'), n = 0;
  const urob = (e: Udalost): void => { const q = krok(den, s, e); if (q.stav !== s) { s = q.stav; vstupy.push(e); } };
  while (!s.koniec) {
    if (++n > 2500) throw Error(`deň sa nekončí, ${s.cas}`);
    /* some follow every link to its end, some show everything that asks for something to one person or another */
    const posl = s.zaznam.at(-1), m = posl?.druh === 'sprava' ? index(den).sprava.get(posl.id) : undefined;
    if (zlaka && m?.stranka && r() < .7) { urob({ u: 'urob', co: `odkaz:${m.id}` }); for (const b of den.stranky.find(p => p.id === m.stranka)!.bloky) if (b.b === 'tlacidlo' && r() < .8) urob({ u: 'urob', co: `stranka:${m.stranka}:${b.co}` }); }
    if (bolo) {
      const o = odpovede(den, s, r).filter(e => e.u === 'odpoved' && !bolo.has(`${e.uzol}/${e.odpoved}`)); if (o.length && r() < .8) { const e = o[Math.floor(r() * o.length)] as Udalost & { u: 'odpoved' }; bolo.add(`${e.uzol}/${e.odpoved}`); urob(e); }
      const z = s.zaznam.filter(q => q.druh === 'sprava' && q.o >= 0), t = r() < .5 || !z.length ? m : index(den).sprava.get(z[Math.floor(r() * z.length)].id);
      if (t && r() < .6) for (const k of LUDIA) { const p = t.vlakno === k ? undefined : pravidlo(den, s, `ukaz:${t.id}:${k}`, `ukaz:@${t.od}:${k}`), kl = p && `${p.na}|${den.pravidla.indexOf(p)}`; if (kl && !bolo.has(kl)) { bolo.add(kl); urob({ u: 'ukaz', sprava: t.id, komu: k }); break; } }
    }
    if (bolo && m && den.vlakna.find(v => v.id === m.vlakno)?.druh === 'ziadost' && r() < .5) urob({ u: 'urob', co: `ziadost:${m.vlakno}:prijat` });
    if (bolo && s.fakty['cudzie-zariadenie'] && r() < .3) urob({ u: 'urob', co: `nastavenie:${r() < .5 ? 'odhlasit' : 'heslo'}` });
    if (m?.robi && r() < ukazuje) urob({ u: 'ukaz', sprava: m.id, komu: LUDIA[Math.floor(r() * LUDIA.length)] });
    if (r() < pise * .5) { const o = odpovede(den, s, r); if (o.length) urob(o[Math.floor(r() * o.length)]); }
    if (r() < robi) { const c = ciny(den, s, r); if (c.length) urob(c[Math.floor(r() * c.length)]); }
    if (r() < lezi) urob({ u: s.polozeny ? 'zdvihni' : 'poloz' });
    if (!s.front.length) throw Error('deň uviazol skôr, než sa skončil');
    urob({ u: 'dalej' });
  }
  /* The day is over and the phone is still in the hand. Nothing new begins, and whoever is asked now still answers to the end */
  if (s.polozeny) urob({ u: 'zdvihni' });
  for (let i = r() < .5 ? 0 : 1 + Math.floor(r() * 4); i > 0; i--) {
    const c = [...ciny(den, s, r).filter(e => e.u !== 'urob' || /^(volaj|zavesit|nastavenie)/.test(e.co)), ...odpovede(den, s, r)]; if (c.length) urob(c[Math.floor(r() * c.length)]);
    for (let k = Math.floor(r() * 6); k > 0 && s.front.length; k--) urob({ u: 'dalej' });
  }
  while (s.front.length) { if (++n > 2600) throw Error('po konci dňa sa niekto nevie zastaviť'); urob({ u: 'dalej' }); if (r() < .4) { const o = odpovede(den, s, r); if (o.length) urob(o[Math.floor(r() * o.length)]); } }
  if (s.fakty.hovor && !odpovede(den, s).some(e => e.u === 'odpoved' && e.uzol === `hovor-${s.fakty.hovor}`)) throw Error(`na linke ${s.fakty.hovor} ostalo ticho`);
  return { stav: s, vstupy, krokov: n };
}
/* The day once more from one of its knots, by the same hand: a few acts and what comes right after them, and then the rest. It has to end, nobody may be left on the line, and it has to be the same day when it is opened again */
export function druhaVerzia(den: Den, vstupy: readonly Udalost[], u: Uzlik, r: () => number): Stav {
  let s = prehraj(den, 'Miki', vstupy.slice(0, indexPo(den, 'Miki', vstupy, u.sprava))); const inak: Udalost[] = [];
  for (let i = Math.floor(r() * 5); i > 0; i--) { const c = r() < .4 ? [] : [...odpovede(den, s, r), ...ciny(den, s, r)], e: Udalost = c[Math.floor(r() * c.length)] ?? { u: 'dalej' }, q = krok(den, s, e).stav; if (q !== s) { s = q; inak.push(e); } }
  const v = vetva(den, 'Miki', vstupy, u, inak), co = `druhá verzia od ${u.id} (${JSON.stringify(inak)})`; if (!v.stav.koniec) throw Error(`${co} sa neskončila`); if (v.stav.fakty.hovor) throw Error(`${co} nechala otvorenú linku ${v.stav.fakty.hovor}`);
  if (JSON.stringify(prehraj(den, 'Miki', v.vstupy)) !== JSON.stringify(v.stav)) throw Error(`${co} je po otvorení iná`); return v.stav;
}
/* a character: for everything that lands, what this one does about it. What cannot be done is an error, or a renamed reply would quietly change who they are. */
export function povaha(den: Den, co: (id: string, s: Stav) => (Udalost | null)[]): Vysledok {
  let s = zaciatok(den, 'Miki'); const vstupy: Udalost[] = []; let n = 0;
  const urob = (e: Udalost): string[] => { const q = krok(den, s, e); if (q.stav === s) return []; s = q.stav; vstupy.push(e); return q.deje.flatMap(d => (d.d === 'prislo' ? [d.zapis.id] : [])); };
  while (!s.koniec) { if (++n > 2500 || !s.front.length) throw Error('deň sa nekončí'); for (const id of urob({ u: 'dalej' })) for (const e of co(id, s)) if (e) { const bolo = s; urob(e); if (bolo === s) throw Error(`po správe ${id} sa nedá spraviť ${JSON.stringify(e)}`); } }
  return { stav: s, vstupy, krokov: n };
}
export const prichodzie = (den: Den, s: Stav): { spolu: number; samy: number; nic: number } => {
  const x = index(den), z = s.zaznam.filter(q => q.druh === 'sprava' && q.o >= 0 && !q.vlakno.startsWith('hovor-'));
  /* what came because the child showed, forwarded, called or started talking is an answer, not a part of the day */
  const volne = den.uzly.filter(u => u.volny).map(u => u.id + '-'), vyziadane = z.filter(q => /^(ukaz|preposli|mejl|volaj|hovor|len-tebe)/.test(q.id) || volne.some(v => q.id.startsWith(v))).length;
  return { spolu: z.length, samy: z.length - vyziadane, nic: z.filter(q => { const m = x.sprava.get(q.id)!; return !m.robi && !m.casti; }).length };
};
export { prislo };
