/* Reads a day aloud: node testy/citaj.ts [ticho|veri|pyta|<seed>] */
import { PONDELOK as D } from '../pribeh/pondelok.ts';
import { Hra } from '../app/hra.ts';
import { naHodiny } from '../jadro/cas.ts';
import { slova } from '../jadro/vecer.ts';
import { nahodnyDen, odpovede, povaha } from './bot.ts';
const co = process.argv[2] ?? 'ticho';
const v = co === 'ticho' ? povaha(D, () => []) : co === 'vela' ? povaha(D, (id, s) => { const u = D.uzly.find(x => x.po === id && !x.volny); const o = u && odpovede(D, s).filter(e => e.u === 'odpoved' && e.uzol === u.id); return o?.length ? [o[Number(process.argv[3] ?? 0) % o.length]] : []; }) : nahodnyDen(D, Number(co));
const h = new Hra(D, 'Miki', v.vstupy); let n = 0;
for (const z of h.stav.zaznam) { if (z.o < 0) continue; const m = z.druh === 'sprava' ? h.sprava(z.id) : null; if (z.druh === 'sprava' && z.od !== 'ja') n++; console.log(`${naHodiny(z.o)} ${z.vlakno.padEnd(8)} ${(z.od === 'ja' ? '    TY' : h.osoba(z.od).meno).padEnd(16)} ${z.druh === 'citat' ? '⇢ ' : ''}${m?.popis ? `[${m.popis}] ` : ''}${h.text(z)}${m?.robi ? '   ⟶ ' + slova(m.robi, h.stav) : ''}`); }
console.log(n, 'prichádzajúcich');
