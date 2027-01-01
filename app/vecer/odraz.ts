/* Odraz: the day's decisions bend the rings on the water. No number, no grade. It can be kept as a picture or printed as lines. */
import { odraz, uzliky } from '../../jadro/vecer.ts';
import { F, JAVISKO as J, M, N, OD, TAU, pripravOdraz, type Bod } from '../../hladina/tvary.ts';
import { el } from '../dom.ts';
import type { Scena, Vecer } from './vecer.ts';

const MOJ = 'Takto vyzeral môj pondelok.';                                         // on paper and in the picture it is the child who speaks
/* the same rings as on the surface, as lists of points around zero */
function kruhy(): { d: [number, number][]; a: number }[] {
  const K = { ...J.odraz }, o: Bod = new Float64Array([0, 0, 1]), v: { d: [number, number][]; a: number }[] = []; Object.assign(J.odraz, { s: 1, x: 0, y: 0 });
  for (let i = 0; i < N; i++) { const u = i / (N - 1), a = F.odraz.a(i, u); if (!a) continue; const d: [number, number][] = []; for (let k = 0; k < M; k++) { F.odraz.p(i, u, k / (M - 1), 0, o); d.push([o[0], o[1]]); } v.push({ d, a }); }
  Object.assign(J.odraz, K); return v;
}
/* A smooth line that bends at every point and passes through the middles between them; made of straight pieces it would show its corners on paper. */
const hladko = (d: [number, number][], R: number): { b: number[]; s: number[] }[] => { const b = d.slice(0, -1); return b.map(([x, y], i) => { const [u, w] = b[(i + 1) % b.length]; return { b: [x * R, y * R], s: [(x + u) / 2 * R, (y + w) / 2 * R] }; }); };
export const cary = (R: number): string => kruhy().map(k => { const q = hladko(k.d, R), t = (x: number[]): string => x.map(c => c.toFixed(2)).join(' '); return `<path d="M${t(q.at(-1)!.s)}Q${t(q[0].b)} ${t(q[0].s)}${q.slice(1).map(c => 'T' + t(c.s)).join('')}Z"/>`; }).join('');
/* how far the outermost line reaches in one direction, in the same units */
function okraj(h: number): number { const j = Math.round(((h % TAU + TAU) % TAU) / TAU * (M - 1)); let r = 0; for (let i = 0; i < N; i += 3) { const u = i / (N - 1); r = Math.max(r, (.04 + u * .42) * (1 + OD.A[j] + OD.B[j] * u + OD.C[j])); } return r; }
async function obrazok(veta: string): Promise<Blob | null> {
  await Promise.all(["800 64px 'Lexend I'", '800 64px Lexend', '400 30px Lexend'].map(f => document.fonts.load(f, 'MIRROR ľščťžý'))).catch(() => {});
  const R = 1600, c = document.createElement('canvas'); c.width = c.height = R; const g = c.getContext('2d')!; g.fillStyle = '#000312'; g.fillRect(0, 0, R, R); g.lineJoin = 'round'; g.lineWidth = 2.6;
  g.save(); g.translate(R / 2, R * .455); for (const k of kruhy()) { g.globalAlpha = Math.min(1, k.a * 1.25); g.strokeStyle = '#CAD5E2'; const q = hladko(k.d, 1290); g.beginPath(); g.moveTo(q.at(-1)!.s[0], q.at(-1)!.s[1]); for (const c of q) g.quadraticCurveTo(c.b[0], c.b[1], c.s[0], c.s[1]); g.closePath(); g.stroke(); } g.restore();
  g.textAlign = 'center'; g.fillStyle = '#E2E8F0'; g.font = "800 62px 'Lexend I',Lexend,sans-serif"; g.fillText('MIRROR', R / 2, R - 128); if (veta) { g.fillStyle = '#90A1B9'; g.font = '400 30px Lexend,sans-serif'; g.fillText(veta, R / 2, R - 72); }
  return new Promise(ok => c.toBlob(ok, 'image/png'));
}

export function scenaOdrazu(v: Vecer): Scena {
  const { den, h, p, zv } = v.o, uz = uzliky(den, h.stav), znaky = odraz(den, h.stav); pripravOdraz(znaky);
  const vlny = uz.filter((_, i) => znaky[i] === 0).map(u => u.nazov).join(', ');                                   // the only shape that is explained, because it is the only one somebody can be asked about
  const mena = uz.map(u => el('span.odraz-meno', { 'aria-hidden': 'true' }, u.nazov)), miesto = el('div.odraz-miesto', { role: 'img', 'aria-label': `Kruhy na vode. Ohýbajú ich chvíle dňa: ${uz.map(u => u.nazov).join(', ')}.${vlny ? ` Čiary sa vlnia tu: ${vlny}.` : ''}` }, mena), stav = el('p.odraz-stav', { role: 'status' });
  const uloz = async (): Promise<void> => { zv.tuk(); try { const b = await obrazok(MOJ); if (!b) throw Error(); const u = URL.createObjectURL(b); el('a', { href: u, download: 'mirror-odraz.png' }).click(); setTimeout(() => URL.revokeObjectURL(u), 4000); stav.textContent = 'Obrázok je uložený.'; } catch { stav.textContent = 'Obrázok sa tu nedá uložiť. Pomôže snímka obrazovky.'; } };
  const papier = el('div.papier', { 'aria-hidden': 'true', svg: `<svg viewBox="-660 -640 1320 1280" fill="none" stroke="#000" stroke-width="2" stroke-linejoin="round">${cary(1180)}</svg>` }); papier.append(el('b', { text: 'MIRROR' }), el('p', null, MOJ), el('small', null, 'Keď ide o niečo naozaj: Linka detskej istoty 116\u00a0111')); document.body.append(papier);
  const e = el('div.odraz-scena', null, miesto, el('div.odraz-text', null, el('h2', { tabindex: -1 }, 'Takto vyzeral tvoj pondelok.'), el('p', null, `Tento tvar vytvorili tvoje rozhodnutia. Lepší ani horší nie je. ${vlny ? 'Kde sú vlnky, tam o tom okrem teba vedel ešte niekto.' : 'Každému vyjde iný.'}`),
    el('div.odraz-naozaj', null, el('p', null, 'Deje sa ti niečo z toho naozaj? Alebo sa to stalo už dávno? ', el('span.vcelku', null, 'Nie je to tvoja vina.')), el('button.tl.druhe', { type: 'button', 'aria-haspopup': 'dialog', onclick: () => v.o.pomoc() }, 'Kto ti pomôže')),
    el('div.odraz-tlacidla', null, el('button.tl.druhe', { type: 'button', onclick: () => void uloz() }, 'Uložiť obrázok'), el('button.tl.druhe', { type: 'button', onclick: () => { zv.tuk(); print(); } }, 'Vytlačiť')), stav,
    el('p.odraz-koniec', null, 'Tu sa pondelok končí. Utorok ešte len píšeme.'), el('div.odraz-tlacidla.zas', null, el('button.tl.tiche', { type: 'button', onclick: () => v.chod('spat') }, 'Iná chvíľa'), el('button.tl.tiche', { type: 'button', onclick: () => v.chod('os') }, 'Zrkadlo'), el('button.tl.tiche', { type: 'button', onclick: () => v.o.odznova() }, 'Celý deň znova')), el('button.tl.druhe.odraz-skoncit', { type: 'button', onclick: () => v.o.vymaz() }, 'Skončiť a vymazať')));
  function rozmer(): void {
    const r = miesto.getBoundingClientRect(), { S, W, H } = p.h, uhol = (i: number): number => i / uz.length * TAU - TAU / 4, von = uz.map((_, i) => 2 * okraj(uhol(i)) + .05); let sirka = 1, vyska = 1; for (let k = 0; k < 48; k++) { const h2 = k / 48 * TAU, o = 2 * okraj(h2); sirka = Math.max(sirka, o * Math.abs(Math.cos(h2))); vyska = Math.max(vyska, o * Math.abs(Math.sin(h2))); }
    /* a name stands right at the edge of its own bend, wherever that edge is */
    const R = Math.max(70, Math.min((r.width / 2 - 6) / sirka, (r.height / 2 - 8) / vyska, ...mena.flatMap((m, i) => { const x = Math.abs(Math.cos(uhol(i))), y = Math.abs(Math.sin(uhol(i))); return [(r.width / 2 - m.offsetWidth * (x < .25 ? .5 : 1)) / (von[i] * Math.max(x, .12)), (r.height / 2 - m.offsetHeight) / (von[i] * Math.max(y, .12))]; }))); J.odraz.s = R / .5 / S; J.odraz.x = (r.left + r.width / 2 - W / 2) / S; J.odraz.y = (r.top + r.height / 2 - H / 2) / S;
    mena.forEach((m, i) => { const h2 = uhol(i), x = Math.cos(h2), y = Math.sin(h2), q = R * von[i]; m.style.transform = `translate(${(r.width / 2 + x * q - m.offsetWidth * (.5 - .5 * Math.sign(Math.abs(x) < .25 ? 0 : x)) ).toFixed(1)}px,${(r.height / 2 + y * q - m.offsetHeight * (.5 - .5 * (Math.abs(x) < .25 ? Math.sign(y) : y))).toFixed(1)}px)`; }); p.ozivni(300);
  }
  e.addEventListener('scroll', rozmer, { passive: true });                      // the rings lie on the surface, not in the page
  p.odraz(null); p.svetlo(.95); p.utlm(1, 700); p.ciara('klud', 700); p.tvar('odraz', 2000); setTimeout(() => zv.uvolni(), 500);
  return { el: e, dalej: null, rozmer, zrus() { papier.remove(); } };
}
