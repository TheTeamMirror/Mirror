/* A photograph is never shown, only told. What can be seen is its relief: thirty lines that rise where something was.
   k dome · e egg · r slab · o ring · l ridge · s fur · c somebody standing; numbers are places on a sheet of 320 × 150, the last one is the height. */
const LISTY: Record<string, string> = {
  zosit: 'r 84 14 152 130 .45;l 108 46 196 46 3 .75;l 108 76 210 76 3 .75;l 108 106 184 106 3 .75;l 204 110 226 102 2 .7',
  langos: 'r 236 8 80 44 .45;c 98 40 1.45;c 206 36 1.5;l 116 72 138 78 4.5 .9;l 188 70 166 78 4.5 .9;o 152 76 15 4 .95;k 152 76 12 .5;r 20 130 280 40 .26',
  macka: 'l 58 4 58 122 4 .55;l 262 4 262 122 4 .55;l 160 4 160 122 3 .4;r 44 120 232 14 .55;e 122 106 38 19 1;k 84 98 15 1;l 76 88 74 78 3 .8;l 92 88 95 78 3 .8;l 156 112 184 118 4 .7;r 208 34 16 78 .4;l 216 34 216 16 3 .4',
  bicykel: 'k 84 98 42 .8;k 84 98 34 -.55;k 224 98 42 .8;k 224 98 34 -.55;l 134 50 202 50 4 1;l 202 50 224 98 4 1;l 84 98 134 50 4 1;e 130 38 18 5 1.05;l 202 50 196 32 4 1;l 190 30 218 28 3 1;r 288 0 40 150 .5',
  tiene: 'l 118 34 74 142 9 .8;k 122 22 11 .9;l 180 38 216 142 9 .8;k 176 26 11 .9;e 206 70 12 6 .9;l 190 62 204 70 4 .7',
  kukla: 'e 160 92 60 82 1;e 160 74 40 14 -.75;k 145 73 8 .9',
  strop: 'l 236 0 320 52 3 .4;o 316 6 20 2 .45;o 316 6 34 2 .4;o 316 6 48 2 .35;l 316 6 276 34 2 .4;l 316 6 300 54 2 .4',
  'p-kniznica': 'r 96 22 128 114 .55;l 108 22 108 136 3 -.25;o 168 80 25 3 .85',
  'p-urad': 'r 30 100 260 24 -.6;l 30 112 290 112 7 .8;c 96 26 1;c 152 20 1.08;c 208 28 .96',
  'p-riso': 'r 84 118 152 11 .7;c 160 34 1.15;l 146 56 122 16 4 .85;l 174 56 198 16 4 .85',
  'p-marek': 'r 62 118 152 11 .7;c 138 34 1.15;l 124 56 100 16 4 .85;l 152 56 176 16 4 .85;c 270 62 .74;r 284 104 13 13 .7',
  'p-jedalen': 'e 160 100 108 44 .5;e 160 98 78 28 -.35;e 160 100 66 20 .4;l 172 98 190 20 4 1;e 192 14 8 12 1',
  'p-nina': 'r 156 66 58 72 .85;l 172 66 162 20 3 .8;l 196 66 208 14 3 .8;l 66 142 128 58 6 .9;e 134 44 17 28 1',
  'p-borko': 'e 160 64 48 42 1;e 160 88 22 17 1.3;o 140 58 15 3 1.25;o 180 58 15 3 1.25;e 108 66 12 30 .8;e 212 66 12 30 .8;r 82 124 156 22 .6;k 236 124 13 -.6',
  'p-bodka': 'k 142 62 33 1;e 142 80 17 12 1.4;e 110 58 9 27 .95;e 174 58 9 27 .95;e 214 116 64 46 .8;l 268 96 296 66 6 .8;s 142 62 40 40 .2;s 214 116 64 46 .2',
  'p-pekaren': 'l 34 34 286 34 4 .6;l 34 74 286 74 4 .6;r 176 112 104 26 .45;e 196 108 12 6 1;e 222 106 12 6 1;e 248 108 12 6 1;e 208 98 12 6 1;e 234 97 12 6 1;e 221 89 12 6 1',
  'p-ela': 'e 96 78 38 32 .9;e 140 74 27 24 .9;k 122 76 10 -.6;l 162 70 262 52 5 .8;r 258 44 22 12 .85;e 214 122 66 20 .5;e 206 114 26 11 1.05;k 180 112 9 1.05',
  'p-gitara': 'e 96 78 38 32 .9;e 140 74 27 24 .9;k 122 76 10 -.6;l 162 70 262 52 5 .8;r 258 44 22 12 .85;e 306 142 52 46 1.1',
  'p-mina': 'k 160 52 22 1;o 160 52 44 12 .5;o 160 52 74 10 .25;l 160 74 160 150 3 .6;r 20 132 90 10 .35;r 210 132 90 10 .35',
};
type Prvok = { d: string; n: number[] };
/* head, shoulders, two legs */
const clovek = (x: number, y: number, m: number): Prvok[] => [{ d: 'k', n: [x, y, 10 * m, 1] }, { d: 'r', n: [x - 15 * m, y + 14 * m, 30 * m, 30 * m, .8] }, { d: 'l', n: [x - 8 * m, y + 44 * m, x - 9 * m, y + 72 * m, 4.5 * m, .7] }, { d: 'l', n: [x + 8 * m, y + 44 * m, x + 9 * m, y + 72 * m, 4.5 * m, .7] }];
const VYSKA = 21, hotove = new Map<string, string>();
const makka = (a: number, b: number): number => Math.max(0, Math.min(1, Math.min(a, b) / 5));
function vyska(p: Prvok[], x: number, y: number): number {
  let h = 0, dole = 0, srst = 0;
  for (const { d, n } of p) {
    const v = n[n.length - 1]; let k = 0;
    if (d === 'k' || d === 'e' || d === 's') { const rx = n[2], ry = d === 'k' ? n[2] : n[3], q = 1 - ((x - n[0]) / rx) ** 2 - ((y - n[1]) / ry) ** 2; k = q > 0 ? Math.sqrt(q) : 0; }
    else if (d === 'r') k = Math.min(makka(x - n[0], n[0] + n[2] - x), makka(y - n[1], n[1] + n[3] - y));
    else if (d === 'o') k = Math.exp(-(((Math.hypot(x - n[0], y - n[1]) - n[2]) / n[3]) ** 2));
    else { const ux = n[2] - n[0], uy = n[3] - n[1], t = Math.max(0, Math.min(1, ((x - n[0]) * ux + (y - n[1]) * uy) / (ux * ux + uy * uy))); k = Math.exp(-((Math.hypot(x - n[0] - t * ux, y - n[1] - t * uy) / n[4]) ** 2)); }
    if (d === 's') srst += k * v * Math.sin(x * 1.9 + y * 3.1); else if (v > 0) h = Math.max(h, k * v); else dole += k * v;
  }
  return h + dole + srst;
}
export function relief(id: string): string {
  const uz = hotove.get(id); if (uz) return uz; let s = 5; for (const c of id) s = (s * 33 + c.charCodeAt(0)) % 997;
  const p = (LISTY[id] ?? 'k 160 90 50 .8').split(';').flatMap((q): Prvok[] => { const [d, ...t] = q.split(' '), n = t.map(Number); return d === 'c' ? clovek(n[0], n[1], n[2]) : [{ d, n }]; }); let d = '';
  for (let y = 12, r = 0; y <= 170; y += 4.6, r++) {
    let c = ''; for (let x = -4; x <= 324; x += 4) c += `${c ? 'L' : 'M'}${x} ${(y - VYSKA * vyska(p, x, y) + 1.1 * Math.sin(x / 37 + r * .37 + s)).toFixed(1)}`;
    d += `<path d="${c}V190H-4Z" opacity="${r % 4 === 1 ? 1 : .78}"/>`;                             // each sheet of water hides what is behind it
  }
  const v = `<svg viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice" fill="#0B1124" stroke="#9FB0C8" stroke-width="1.15" stroke-linejoin="round" aria-hidden="true">${d}</svg>`; hotove.set(id, v); return v;
}
