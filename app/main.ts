/* Where everything meets: the surface, the frame, and whatever the child was in the middle of. */
import './fonty/fonty.css';
import './styl/zaklad.css';
import './styl/telefon.css';
import './styl/vecer.css';
import { KLUD, Povrch } from '../hladina/povrch.ts';
import { JAVISKO as J } from '../hladina/tvary.ts';
import { Zvuk } from '../hladina/zvuk.ts';
import { PONDELOK } from '../pribeh/pondelok.ts';
import { $, dvaSuJeden } from './dom.ts';
import { Hra } from './hra.ts';
import { Javisko } from './javisko.ts';
import { navrat } from './navrat.ts';
import { prvy } from './prvy.ts';
import { Ram } from './ram.ts';
import { Telefon, type Kam } from './telefon/telefon.ts';
import { nacitaj, prazdne, uloz, zabudni, type Ulozene } from './ulozisko.ts';
import { Vecer } from './vecer/vecer.ts';

const DNI = [PONDELOK], DEN = DNI[0], obsah = $('#obsah')!, p = new Povrch($<HTMLCanvasElement>('#hladina')!), zv = new Zvuk(), j = new Javisko(p);
let z: Ulozene = nacitaj(), telefon: Telefon | null = null, vecer: Vecer | null = null; zv.zapnuty = z.zvuk; obsah.append(j.el);
dvaSuJeden();
/* sound may start only from a hand; after a reload the first touch of anything is enough */
const prebud = (): void => { if (z.meno && z.zvuk) { zv.prebud(); zv.spustLinku(); } }; for (const u of ['pointerup', 'keydown'] as const) addEventListener(u, prebud, { capture: true });

const klavesy = (ano: boolean): void => { document.documentElement.toggleAttribute('data-dotyk', !ano); }; klavesy(false); addEventListener('keydown', () => klavesy(true), true); addEventListener('pointerdown', () => klavesy(false), true);

const ram = new Ram($('#ram')!, {
  zvuk: () => zv.zapnuty, prepniZvuk, meno: () => z.meno,
  skry(ano) { zv.stis(ano); obsah.inert = ano; obsah.hidden = ano; p.zastavene = ano; $('#hladina')!.style.visibility = ano ? 'hidden' : ''; if (telefon) telefon.d.stoji = ano; if (!ano) { j.rozmer(); vecer?.premeraj(); } },       // the phone may have been turned meanwhile, and hidden things have no size
  odznova, vymaz,
});
navrat(() => ram.nazad() || !!telefon?.nazad() || !!vecer?.nazad());
function prepniZvuk(): void { zv.prepni(!zv.zapnuty); z.zvuk = zv.zapnuty; if (z.meno) uloz(z); if (zv.zapnuty) { zv.spustLinku(); zv.brnkni('kubo', .7); } ram.obnov(); }

function odznova(): void { const { meno, zvuk } = z; z = { ...prazdne(), meno, zvuk }; uloz(z); location.reload(); }
function vymaz(): void { zabudni(); z = prazdne(); location.reload(); }

function zapni(kde?: Kam): void {
  z.pribeh = DEN.verzia; const h = new Hra(DEN, z.meno!, z.vstupy); h.priZmene = () => { z.vstupy = h.vstupy; uloz(z); };
  const t = telefon = new Telefon(h, p, zv, j); t.priZvuku = prepniZvuk; t.priChode = k => { z.kde = k; uloz(z); }; t.priKonci = () => zotmi(t); j.el.append(t.el); j.rozmer(); t.chod(kde ?? { a: 'plocha' }, { ticho: !kde }); if (h.stav.polozeny) t.zatmi(); p.napni(h.stav.napatie, 900); t.d.spusti(); if (h.stav.koniec) t.stisilo(); if (kde) t.d.medzitym();
}
/* 21:40 and the phone lies on the table. The glass goes dark, the water goes still, and we lean over it. */
function zotmi(t: Telefon): void {
  z.vecer = { krok: 'os', odpovede: {}, naostro: false }; uloz(z); t.d.zastav(); t.odchod = true; if (!t.lezi) t.zatmi(); t.el.classList.add('do-noci'); zv.napni(0);
  p.potom(KLUD ? 0 : 1900, () => { t.el.classList.add('do-zrkadla'); j.kamera(0, j.velke ? 1.75 : 1, 0, 2300); });
  p.potom(KLUD ? 0 : 2700, () => { J.zaves.fill(J.os = .1 * innerHeight / p.h.S); p.h.to === 'still' ? p.tvar('zaves', 900) : p.tvar('zaves', 1500); p.svetlo(.95); p.utlm(1); p.tempo(1); });
  p.potom(KLUD ? 0 : 4000, () => { t.zrus(); telefon = null; zrkadli(t.h); });
}
function zrkadli(h: Hra): void {
  const pamat = z.vecer!; vecer = new Vecer({ den: DEN, h, p, zv, j, pamat, uloz: () => uloz(z), odznova, vymaz, pomoc: () => ram.pomoc(), telefon: t => { telefon = t; if (t) t.priZvuku = prepniZvuk; } }, obsah); vecer.chod(pamat.krok);
}
document.addEventListener('visibilitychange', () => zv.vPozadi(document.hidden));
addEventListener('beforeunload', () => { if (z.meno) uloz(z); });
/* The wifi of a school drops out. A browser fetches a font only when it first needs it, which may be in the evening: as soon as the first screen
   stands, all of them are fetched, and from then on nothing at all is needed from the network. */
addEventListener('load', () => { setTimeout(() => { document.fonts?.forEach(f => { f.load().catch(() => {}); }); }, 1200); });

if (!z.meno) prvy(obsah, p, zv, j, DNI.length, meno => { z = { ...z, meno }; uloz(z); zapni(); });
else if (z.vecer) { p.tvar('still', 0); zrkadli(new Hra(DEN, z.meno, z.vstupy)); }
else { p.tvar(j.velke ? 'telefon' : 'tapeta', 0); zapni(z.kde ?? { a: 'plocha' }); }
if (import.meta.env.DEV) Object.assign(window, { M: { p, zv, j, get t() { return telefon; }, get z() { return z; }, get v() { return vecer; } } });
