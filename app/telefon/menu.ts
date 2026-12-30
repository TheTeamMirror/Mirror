/* What can be done with a message. The same five verbs, always in the same order, and „Ukázať niekomu“ always second. */
import type { Zapis } from '../../jadro/typy.ts';
import { ADRESA, el, sAdresou } from '../dom.ts';
import { IK } from '../ikony.ts';
import { tvar, type Telefon } from './telefon.ts';

export const DOSPELI_A_PRIATELIA = [['mama', 'Mama'], ['kubo', 'Kubo'], ['ela', 'Ela'], ['triedna', 'Triedna'], ['trenerka', 'Trénerka'], ['babka', 'Babka']] as const;
const KAM_POSLAT = [['8b', '8.B'], ['kubo', 'Kubo'], ['ela', 'Ela'], ['nina', 'Nina'], ['mama', 'Mama'], ['babka', 'Babka']] as const;

const vrstva = (t: Telefon, nazov: string, ...deti: (HTMLElement | null)[]): HTMLElement => {
  const z = el('div.zaclona', { role: 'dialog', 'aria-modal': 'true', 'aria-label': nazov }, el('button.hrot', { type: 'button', 'aria-label': 'Zavrieť', tabindex: -1, onclick: () => t.zavriVrstvu() }), deti);
  z.addEventListener('keydown', e => { if (e.key !== 'Tab' && e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return; const f = [...z.querySelectorAll<HTMLElement>('button:not(.hrot):not([disabled]),a')], i = f.indexOf(document.activeElement as HTMLElement); if (!f.length) return; e.preventDefault(); f[(i + (e.shiftKey || e.key === 'ArrowUp' ? -1 : 1) + f.length) % f.length].focus(); });
  return z;
};
const akcia = (ikona: string, text: string, onclick: () => void, prvy = false): HTMLElement => { const b = el('button.akcia', { type: 'button', onclick, 'data-prvy': prvy }); b.innerHTML = ikona; b.append(el('span', null, text)); return b; };

export function menuSpravy(t: Telefon, z: Zapis, bub: HTMLElement): void {
  const kopia = bub.cloneNode(true) as HTMLElement; kopia.classList.remove('drzim'); kopia.querySelectorAll('button,.len-citac').forEach(b => { if (b.classList.contains('drz') || b.classList.contains('len-citac')) b.remove(); else { const s = document.createElement('span'); s.className = b.className; s.textContent = b.textContent; b.replaceWith(s); } });
  t.z.tuk(1.2); t.otvorVrstvu(vrstva(t, 'Čo s touto správou', el('div.drzana', { 'aria-hidden': 'true' }, kopia), el('div.panel', null,
    akcia(IK.blizsie, 'Pozrieť bližšie', () => zblizka(t, z.id), true), akcia(IK.ukazat, 'Ukázať niekomu', () => ukazat(t, z.id)), akcia(IK.ulozit, 'Uložiť', () => { t.h.urob({ u: 'urob', co: `uloz:${z.id}` }); hotovo(t, 'Uložené vo Fotkách.'); }), akcia(IK.preposlat, 'Preposlať', () => preposlat(t, z.id)), akcia(IK.nahlasit, 'Nahlásiť', () => nahlasit(t, z.id)))));
}
function hotovo(t: Telefon, text: string): void { t.z.tuk(); t.otvorVrstvu(vrstva(t, text, el('div.panel', null, el('h3', null, text), el('div.tlacidla', null, el('button.tl.druhe', { type: 'button', onclick: () => t.zavriVrstvu() }, 'Dobre'))))); }

export function ukazat(t: Telefon, sprava: string): void {
  const od = t.h.sprava(sprava).vlakno; t.z.tuk(.7);
  t.otvorVrstvu(vrstva(t, 'Ukázať niekomu', el('div.panel', null, el('h3', null, 'Komu to ukážeš?'), el('div.ludia', null, DOSPELI_A_PRIATELIA.map(([id, meno]) => el('button', { type: 'button', disabled: id === od, style: id === od ? 'opacity:.35' : null, onclick: () => { t.chod({ a: 'vlakno', id }, { spat: true }); t.h.urob({ u: 'ukaz', sprava, komu: id }); } }, tvar(id), el('span', null, meno)))))));
}
export function preposlat(t: Telefon, sprava: string): void {
  const od = t.h.sprava(sprava).vlakno, nejde = t.h.sprava(sprava).neposielat; t.z.tuk(.7);
  if (nejde) { t.otvorVrstvu(vrstva(t, 'Preposlať', el('div.panel', null, el('h3', null, nejde), el('div.tlacidla', null, el('button.tl.druhe', { type: 'button', 'data-prvy': true, onclick: () => ukazat(t, sprava) }, 'Ukázať niekomu'), el('button.tl.druhe', { type: 'button', onclick: () => t.zavriVrstvu() }, 'Nechať tak'))))); return; }
  t.otvorVrstvu(vrstva(t, 'Preposlať', el('div.panel', null, el('h3', null, 'Komu to pošleš ďalej?'), el('div.ludia', null, KAM_POSLAT.map(([id, meno]) => el('button', { type: 'button', disabled: id === od, style: id === od ? 'opacity:.35' : null, onclick: () => { t.chod(id === '8b' ? { a: 'trieda', v: '8b' } : { a: 'vlakno', id }, { spat: true }); t.h.urob({ u: 'preposli', sprava, kam: id }); } }, tvar(id, false, 'span', id === '8b' ? '8' : undefined), el('span', null, meno)))))));
}
/* facts only; what they mean is up to the one who holds the phone */
export function zblizka(t: Telefon, sprava: string): void {
  const m = t.h.sprava(sprava), c = t.h.den.ludia.find(l => l.id === m.od), z = t.h.stav.zaznam.find(q => q.id === sprava); t.h.urob({ u: 'urob', co: `zblizka:${sprava}` }); t.z.tuk(.7);
  const f = m.zblizka ?? [`Prišlo o ${String(Math.floor((z?.o ?? 0) / 60)).padStart(2, '0')}:${String(Math.floor((z?.o ?? 0) % 60)).padStart(2, '0')}.`, c ? `${c.meno}: ${c.kontakt}` : '', m.popis ? `Na obrázku: ${m.popis}` : ''].filter(Boolean);
  t.otvorVrstvu(vrstva(t, 'Zblízka', el('div.panel', null, el('h3', null, c?.meno ?? ''), el('ul.fakty', null, f.map(x => el('li', null, t.h.t(x)))), el('div.tlacidla', null, m.stranka ? el('button.tl.druhe', { type: 'button', onclick: () => adresa(t, sprava) }, 'Celá adresa') : null, el('button.tl.druhe', { type: 'button', 'data-prvy': true, onclick: () => ukazat(t, sprava) }, 'Ukázať niekomu')))));
}
/* the whole address, large and in one piece, the part that decides who owns it lit; below it what a phone can know about the owner */
export function adresa(t: Telefon, sprava: string): void { const m = t.h.sprava(sprava); t.h.urob({ u: 'urob', co: `adresa:${sprava}` }); ukazAdresu(t, ADRESA.exec(m.text)?.[0] ?? '', m.stranka!, () => ukazat(t, sprava), () => { t.h.urob({ u: 'urob', co: `odkaz:${sprava}` }); t.chod({ a: 'web', id: m.stranka }, { spat: true }); }); }
export function ukazAdresu(t: Telefon, text: string, stranka: string, ukaz: (() => void) | null, otvor: (() => void) | null): void {
  const p = t.h.den.stranky.find(s => s.id === stranka)!, i = text.indexOf(p.rozhoduje); t.z.tuk(.7);
  t.otvorVrstvu(vrstva(t, 'Celá adresa', el('div.panel', null, el('p.adresa', null, el('span', { text: text.slice(0, i) }), el('mark', { text: p.rozhoduje }), el('span', { text: text.slice(i + p.rozhoduje.length) })), el('p', null, sAdresou(p.patri, p.rozhoduje)), el('div.tlacidla', null, otvor ? el('button.tl.druhe', { type: 'button', onclick: otvor }, 'Otvoriť') : null, ukaz ? el('button.tl.druhe', { type: 'button', onclick: ukaz }, 'Ukázať niekomu') : null, el('button.tl.druhe', { type: 'button', 'data-prvy': true, onclick: () => t.zavriVrstvu() }, 'Zavrieť')))));
}
export function profil(t: Telefon, kto: string): void {
  const c = t.h.den.ludia.find(l => l.id === kto); if (!c) return; const cudzi = c.tvar === 'nikto', blok = !!t.h.stav.fakty[`blokuj:${kto}`]; t.h.urob({ u: 'urob', co: `profil:${kto}` }); t.z.tuk(.7);
  const vola = t.h.den.vlakna.some(v => v.id === `hovor-${kto}`), pise = t.h.den.vlakna.some(v => v.id === kto) && !cudzi;
  t.otvorVrstvu(vrstva(t, `Profil: ${c.meno}`, el('div.panel', null, el('div.profil-hlava', null, tvar(kto, cudzi), el('div', null, el('b', { text: c.meno }), el('span', null, c.kde))), el('ul.fakty', null, [c.kontakt, c.spolocne, c.fotky].filter(Boolean).map(x => el('li', null, x))),
    el('div.tlacidla', null, pise && t.obraz?.vlakno !== kto ? el('button.tl.druhe', { type: 'button', onclick: () => t.chod({ a: 'vlakno', id: kto }, { spat: true }) }, 'Napísať') : null, vola ? el('button.tl.druhe', { type: 'button', onclick: () => t.chod({ a: 'hovor', kto }, { spat: true }) }, 'Zavolať') : null, cudzi ? el('button.tl.druhe', { type: 'button', disabled: blok, onclick: () => { t.h.urob({ u: 'urob', co: `blokuj:${kto}` }); hotovo(t, 'Zablokované. Tento účet ti už nenapíše.'); } }, blok ? 'Zablokované' : 'Zablokovať') : null, el('button.tl.druhe', { type: 'button', 'data-prvy': true, onclick: () => t.zavriVrstvu() }, 'Zavrieť')))));
}
/* what a report really is: a reason, a confirmation, and what happens then */
export function nahlasit(t: Telefon, sprava: string): void {
  const m = t.h.sprava(sprava), c = t.h.den.ludia.find(l => l.id === m.od); t.z.tuk(.7);
  const potvrd = (dovod: string): void => { t.otvorVrstvu(vrstva(t, 'Nahlásiť', el('div.panel', null, el('h3', null, `Nahlásiť: ${dovod}`), el('p', null, 'Správa ostane v telefóne. Kto ju písal, sa nedozvie, kto ju nahlásil.'), el('div.tlacidla', null, el('button.tl.hlavne', { type: 'button', 'data-prvy': true, onclick: () => { t.h.urob({ u: 'urob', co: `nahlas:${sprava}` }); if (c?.tvar === 'nikto' && !t.h.stav.fakty[`blokuj:${m.od}`]) dalej(); else hotovo(t, 'Nahlásené.'); } }, 'Nahlásiť'), el('button.tl.druhe', { type: 'button', onclick: () => t.zavriVrstvu() }, 'Nechať tak'))))); };
  const dalej = (): void => { t.z.tuk(); t.otvorVrstvu(vrstva(t, 'Nahlásené', el('div.panel', null, el('h3', null, 'Nahlásené.'), el('p', null, 'Účet môžeš aj zablokovať. Potom ti už nenapíše.'), el('div.tlacidla', null, el('button.tl.druhe', { type: 'button', 'data-prvy': true, onclick: () => { t.h.urob({ u: 'urob', co: `blokuj:${m.od}` }); hotovo(t, 'Zablokované.'); } }, 'Zablokovať'), el('button.tl.druhe', { type: 'button', onclick: () => t.zavriVrstvu() }, 'Stačí takto'))))); };
  t.otvorVrstvu(vrstva(t, 'Nahlásiť', el('div.panel', null, el('h3', null, 'Čo je s tou správou?'), ['Obťažuje ma', 'Vydáva sa za niekoho iného', 'Pýta si odo mňa údaje', 'Ubližuje niekomu'].map((d, i) => akcia(IK.vpravo, d, () => potvrd(d.toLowerCase()), i === 0)))));
}
