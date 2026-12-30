/* A workbench for the surface: /testy/hladina.html?tvar=telefon&naklon=.2&vlna=1 */
import { Povrch, type Farba24 } from '../hladina/povrch.ts';
import { JAVISKO as J, pripravOdraz, type MenoTvaru } from '../hladina/tvary.ts';
import '../app/fonty/fonty.css';
const q = new URLSearchParams(location.search), cis = (k: string, d: number): number => +(q.get(k) ?? d);
const p = new Povrch(document.querySelector('canvas')!), t = document.querySelector<HTMLElement>('#telefon')!, S = p.h.S;
const mob = innerWidth < 700, w = mob ? innerWidth : Math.min(innerHeight * .56, 1200), h = mob ? innerHeight - 44 : innerHeight * .86;
t.style.cssText += `;width:${w}px;height:${h}px;border-radius:${mob ? 0 : 38}px`; if (q.has('bez')) t.style.display = 'none';
Object.assign(J.telefon, { x: 0, y: 0, w: w / 2 / S, h: h / 2 / S, r: 38 / S });
for (let g = 0; g < 8; g++) J.rady[g] = (-h / 2 + 60 + (g + .72) * (h - 100) / 8) / S; J.neprecitane[1] = 1; J.neprecitane[4] = .5;
if (!mob) document.querySelector<HTMLElement>('#javisko')!.style.transform = `perspective(${1.7 * S}px) rotateX(${cis('naklon', 0)}rad)`;
pripravOdraz([1, 1, -1, 0, 1, 1]); J.vrkoc.uzly = [.08, .2, .42, .66, .84]; if (mob) Object.assign(J.vrkoc, { zvislo: true, x: 0, y: -.42, dl: .84, sirka: .11 });
J.silueta.forEach((_, i) => { J.silueta[i] = (i * 7) % 12 < cis('kolko', 6) ? 1 : 0; });
J.os = cis('os', 9) === 9 ? 0 : cis('os', 0); if (q.has('os')) p.odraz(J.os);
p.h.naklon = cis('naklon', 0); p.h.dim = cis('dim', 1); p.h.napatie = cis('napatie', 0); p.tvar((q.get('tvar') ?? 'telefon') as MenoTvaru, 0); p.ciara((q.get('farba') ?? 'klud') as Farba24, 1);
if (q.has('vlna')) setTimeout(() => p.dopad(innerWidth / 2, innerHeight * .7, .06), 200);
if (q.has('kmit')) setInterval(() => { J.kmit[+q.get('kmit')!] = 1; p.ozivni(); }, 100);
if (q.has('zaves')) { J.zaves.fill(.42); J.os = -.1; }
Object.assign(window, { p, J });
