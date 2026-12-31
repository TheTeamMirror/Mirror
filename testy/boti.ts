/* Ten thousand children who never get tired, and three with a character. Run by `npm run boti`. */
import { PONDELOK as D } from '../pribeh/pondelok.ts';
import { plati } from '../jadro/podmienky.ts';
import type { Stav, Udalost } from '../jadro/typy.ts';
import { uzliky } from '../jadro/vecer.ts';
import { druhaVerzia, nahoda, nahodnyDen, povaha, prichodzie } from './bot.ts';
import { bolo, vedeny, ZRIEDKA } from './vedeny.ts';

import { availableParallelism } from 'node:os';
import { isMainThread, parentPort, Worker, workerData } from 'node:worker_threads';

/* one share of the days; the last tenth of every share is curious and goes where nobody has been yet */
interface Diel { od: number; po: number }
interface Suhrn { doslo: [string, number][]; odpovede: string[]; samy: number[]; spolu: number[]; nic: number[]; chyby: string[]; verzii: number }
const DRUHY = 20;                                                                 // every which day is lived once more, from each of its knots
function hraj({ od, po }: Diel): Suhrn {
  const doslo = new Map<string, number>(), odpovede = new Set<string>(), v: Suhrn = { doslo: [], odpovede: [], samy: [], spolu: [], nic: [], chyby: [], verzii: 0 }, bolo = new Set<string>();
  for (let i = od; i < po; i++) {
    const zvedavy = i >= po - (po - od) / 10; if (zvedavy && !bolo.size) for (const o of odpovede) bolo.add(o);
    try {
      const d = nahodnyDen(D, i, zvedavy ? bolo : undefined), p = prichodzie(D, d.stav); if (!zvedavy) { v.spolu.push(p.spolu); v.samy.push(p.samy); v.nic.push(p.nic / p.spolu); }
      for (const z of d.stav.zaznam) if (z.druh === 'sprava') doslo.set(z.id, (doslo.get(z.id) ?? 0) + 1); else if (z.druh === 'ja') odpovede.add(z.id);
      if (i % DRUHY === 0) for (const u of uzliky(D, d.stav)) { v.verzii++; druhaVerzia(D, d.vstupy, u, nahoda(i * 31 + v.verzii)); }
    } catch (e) { v.chyby.push(`beh ${i}: ${(e as Error).message}`); }
  }
  v.doslo = [...doslo]; v.odpovede = [...odpovede]; return v;
}
if (!isMainThread) { parentPort!.postMessage(hraj(workerData as Diel)); process.exit(0); }

const N = Number(process.argv[2] ?? 10000), t0 = performance.now(), K = Math.max(1, Math.min(6, availableParallelism() - 2, Math.ceil(N / 200))), doslo = new Map<string, number>(), odpovede = new Set<string>();
const casti = await Promise.all(Array.from({ length: K }, (_, k) => new Promise<Suhrn>((ok, zle) => { const w = new Worker(new URL(import.meta.url), { workerData: { od: 1 + Math.floor(k * N / K), po: 1 + Math.floor((k + 1) * N / K) } }); w.once('message', ok); w.once('error', zle); })));
const spolu = casti.flatMap(c => c.spolu), samy = casti.flatMap(c => c.samy), nic = casti.flatMap(c => c.nic), chyby = casti.flatMap(c => c.chyby), chyb = chyby.length;
for (const c of casti) { for (const [id, n] of c.doslo) doslo.set(id, (doslo.get(id) ?? 0) + n); for (const o of c.odpovede) odpovede.add(o); } for (const c of chyby.slice(0, 5)) console.log(`  ✗ ${c}`);
const q = (a: number[], k: number): number => [...a].sort((x, y) => x - y)[Math.min(a.length - 1, Math.floor(k * a.length))];
const pas = (a: number[], f = (x: number): string => String(x)): string => [0, .05, .5, .95, 1].map(k => f(q(a, k))).join(' · ');
console.log(`${N} náhodných dní, ${casti.reduce((n, c) => n + c.verzii, 0)} druhých verzií, ${chyb} chýb, ${((performance.now() - t0) / 1000).toFixed(1)} s`);
if (process.argv.includes('--caste')) for (const [id, n] of [...doslo].filter(([id, n]) => n > .4 * N && D.spravy.some(s => s.id === id)).sort((a, b) => D.spravy.findIndex(s => s.id === a[0]) - D.spravy.findIndex(s => s.id === b[0]))) { const m = D.spravy.find(s => s.id === id)!; console.log(String(Math.round(100 * n / N)).padStart(4), m.o ?? '     ', id.padEnd(24), `${m.od}@${m.vlakno}`.padEnd(18), m.text.replaceAll('\n', ' ').slice(0, 110), m.robi || m.casti ? '●' : ''); }
console.log(`prichádzajúce správy (min · 5 % · medián · 95 % · max): ${pas(samy)}   spolu s vyžiadanými: ${pas(spolu)}`);
console.log(`z nich nič nechce: ${pas(nic, x => `${Math.round(x * 100)} %`)}`);
/* what is too rare for chance is reached by a day put together by hand, or nobody ever will see it */
const nestretla = [...D.spravy.filter(s => !doslo.has(s.id) && !['pise', 'koniec'].includes(s.typ ?? '')).map(s => s.id), ...D.uzly.flatMap(u => u.odpovede.filter(o => !o.vyber).map(o => `${u.id}/${o.id}`)).filter(o => !odpovede.has(o))], nikdy = nestretla.filter(id => !ZRIEDKA[id] || !bolo(vedeny(ZRIEDKA[id]), id)), vedene = nestretla.filter(id => !nikdy.includes(id));
if (vedene.length) console.log(`náhoda nestretla, vedený deň áno (${vedene.length}): ${vedene.join(', ')}`);
if (nikdy.length) console.log(`✗ nestretol to nikto (${nikdy.length}): ${nikdy.join(', ')}`);

/* ── three characters ── */
const prva = (_: Stav, uz: string, od: string): Udalost => ({ u: 'odpoved', uzol: uz, odpoved: od, za: 3 }), urob = (co: string): Udalost => ({ u: 'urob', co });
const VERI = (id: string, s: Stav): (Udalost | null)[] => ({
  exkurzia: [urob('odkaz:exkurzia'), urob('stranka:exkurzia:idem')], vyhra: [urob('odkaz:vyhra'), urob('stranka:vyhra:vyplnit')], 'nastenka-3': [urob('fotka:bicykel:8b')], 'rozky-2': [prva(s, 'rozky', 'ok')],
  'uprimne-2': [prva(s, 'uprimne', 'jasne')], ziadost: [urob('ziadost:tomas:prijat'), prva(s, 'tomas-1', 'kto')], retaz: [{ u: 'preposli', sprava: 'retaz', kam: '8b' } as Udalost],
} as Record<string, Udalost[]>)[id] ?? [];
const NEVERI = (id: string): (Udalost | null)[] => ({ vyhra: [urob('blokuj:vyhra')], 'nastenka-3': [urob('fotka:strop:8b')], ziadost: [urob('ziadost:tomas:zablokovat')] } as Record<string, Udalost[]>)[id] ?? [];
const PYTA = (id: string, s: Stav): (Udalost | null)[] => ({
  exkurzia: [{ u: 'ukaz', sprava: 'exkurzia', komu: 'kubo' }, urob('odkaz:exkurzia'), urob('stranka:exkurzia:idem')], vyhra: [{ u: 'ukaz', sprava: 'vyhra', komu: 'mama' }], 'nastenka-3': [urob('fotka:tiene:8b')], 'rozky-2': [prva(s, 'rozky', 'ok')],
  'uprimne-2': [prva(s, 'uprimne', 'poviem')], ziadost: [{ u: 'ukaz', sprava: 'ziadost', komu: 'mama' }],
} as Record<string, Udalost[]>)[id] ?? [];
const stopy = (s: Stav): { zle: string[]; dobre: string[]; vidno: number; ticho: number } => {
  const t = D.vecer.uzliky.filter(k => plati(k.ak, s)).map(k => ({ n: k.nazov, t: k.odraz.find(o => plati(o.ak, s))?.tvar ?? 0 }));
  return { zle: t.filter(x => x.t < 0).map(x => x.n), dobre: t.filter(x => x.t >= 0).map(x => x.n), vidno: D.vecer.vidno.filter(v => plati(v.ak, s)).length, ticho: 0 };
};
const vysledky = ([['verí všetkému', VERI], ['neverí ničomu', NEVERI], ['pýta sa a overuje', PYTA]] as const).map(([n, c]) => { const v = povaha(D, c), k = stopy(v.stav), p = prichodzie(D, v.stav); console.log(`${n}: zárezy ${k.zle.length} (${k.zle.join(', ') || 'žiadne'}), vidno ${k.vidno} vecí, správ ${p.samy}`); return k; });
const horsie = vysledky[0].zle.length > vysledky[2].zle.length && vysledky[1].zle.length > vysledky[2].zle.length;
console.log(horsie ? 'obaja prví majú viditeľne horší deň než ten, kto sa pýta' : '✗ povahy sa nelíšia tak, ako majú');
process.exit(chyb || nikdy.length || !horsie ? 1 : 0);
