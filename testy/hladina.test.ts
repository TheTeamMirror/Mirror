/* The formations are designed point by point (tvary.ts) and drawn column by column (rychle.ts). Here both must say the same. */
import { describe, expect, it } from 'vitest';
import { F, JAVISKO as J, M, N, OD, pripravOdraz, pripravOko, type MenoTvaru, type Tvar } from '../hladina/tvary.ts';
import { RYCHLE } from '../hladina/rychle.ts';
import { medza, odTelefonu, okolo, poBodoch, spocitaj, zdvih } from '../hladina/hladina2.ts';

let zrno = 1; const nah = (a = 0, b = 1): number => { zrno = (zrno * 16807) % 2147483647; return a + (b - a) * zrno / 2147483647; };
function javisko(seed: number): void {
  zrno = seed * 7919 + 1; const kus = (p: Float64Array, a: number, b: number): void => { for (let i = 0; i < p.length; i++) p[i] = nah(a, b); };
  Object.assign(J.telefon, { x: nah(-.2, .2), y: nah(-.1, .1), w: nah(.12, .5), h: nah(.2, .5), r: nah(0, .06) });
  for (let g = 0; g < 8; g++) { J.rady[g] = -.35 + g * .09; J.kmit[g] = nah() < .5 ? 0 : nah(0, 1.4); } J.pod = nah(-.3, .6); J.podS = nah(.004, .04); J.strop = nah(.002, .01); J.dolu = nah(.01, .1); J.struna24 = seed % 3 ? 2 : Math.floor(nah(0, 8));
  J.os = nah(-.3, .3); kus(J.zaves, -.5, .5); if (seed % 2) J.zaves.fill(J.os, 0, 40); J.nepokoj = nah(); J.polka = nah(.3, .9);
  kus(J.silueta, 0, 1); J.siluetaX = nah(-.3, .3); J.siluetaY = nah(-.1, .1); J.siluetaS = nah(.6, 1.2);
  Object.assign(J.vrkoc, { x: nah(-.8, 0), y: nah(-.4, .1), dl: nah(.8, 1.7), sirka: nah(.05, .15), zvislo: seed % 2 === 0, uzly: seed % 3 ? [.08, .21, .4, .66, .9].slice(0, 1 + seed % 5) : [] }); J.vrkoc.sila.fill(0); if (seed % 4 === 1) J.vrkoc.sila[1] = nah();
  Object.assign(J.kridla, { l: nah(), p: nah(), s: nah(.6, 1.2), x: nah(-.2, .2), y: nah(-.2, .2), sirka: nah(.6, 1), oko: seed % 3 ? nah() : 0, okoA: nah(.08, .2), okoB: nah(.05, .12) }); pripravOko(nah(.08, .3), nah(-.2, .1)); J.hlavicka = seed % 2 ? nah(-.4, -.2) : null; Object.assign(J.odraz, { s: nah(.5, 1.2), x: nah(-.2, .2), y: nah(-.2, .2) });
  pripravOdraz(Array.from({ length: seed % 7 }, () => Math.round(nah(-1, 1))));
}
describe('čiary po stĺpcoch sú tie isté ako po bodoch', () => {
  for (const n of Object.keys(RYCHLE) as MenoTvaru[]) it(n, () => {
    const A = new Float32Array(N * M * 4), B = new Float32Array(N * M * 4); let najviac = 0, kde = '';
    for (let s = 1; s <= 12; s++) { javisko(s); const t = s * 13.7; poBodoch(F[n] as Tvar, t, A); RYCHLE[n]!(t, B); for (let i = 0; i < A.length; i++) if (i % 4 !== 2) { const d = Math.abs(A[i] - B[i]); if (!(d <= najviac)) { najviac = d; kde = `javisko ${s}, čiara ${Math.floor(i / 4 / M)}, stĺpec ${Math.floor(i / 4) % M}, zložka ${i % 4}: ${A[i]} a ${B[i]}`; } } }
    expect(najviac, kde).toBeLessThan(2e-6);
  });
});
describe('slová v krídle', () => {
  const P = new Float32Array(N * M * 4), cary = Array.from({ length: 32 }, (_, k) => k * 3);
  /* a wing as on a computer and as on a phone, words of two sizes, at rest and in the middle of a beat */
  const KDE = [{ s: .76, sirka: 1.25, x: .3, y: -.19, a: .19, b: .075 }, { s: .76, sirka: 1.25, x: .3, y: -.19, a: .12, b: .05 }, { s: .48, sirka: 1.05, x: .15, y: .01, a: .09, b: .19 }, { s: .47, sirka: 1.33, x: .175, y: -.036, a: .135, b: .19 }];
  for (const [n, q] of KDE.entries()) for (const l of [1, .87]) for (const t of [1.4, 4.3]) it(`čiary ich obídu a nikde sa nedotknú (${n}, ${l}, ${t})`, () => {
    Object.assign(J.kridla, { l, p: l, s: q.s, x: 0, y: 0, sirka: q.sirka, oko: 1, okoA: q.a, okoB: q.b }); pripravOko(q.x, q.y); RYCHLE.wings!(t, P);
    for (const i of cary) for (let j = 0; j < M - 1; j++) for (let f = 0; f < 1; f += .125) {                                  // also between two points of a line
      const o = (i * M + j) * 4, x = Math.abs(P[o] + (P[o + 4] - P[o]) * f), y = P[o + 1] + (P[o + 5] - P[o + 1]) * f; expect(((x - q.x) / q.a) ** 2 + ((y - q.y) / q.b) ** 2, `čiara ${i}, stĺpec ${j}`).toBeGreaterThan(.96);
    }
    for (let j = 1; j < M - 1; j++) for (let k = 1; k < cary.length; k++) { const a = (cary[k - 1] * M + j) * 4, b = (cary[k] * M + j) * 4; expect(Math.hypot(P[b], P[b + 1]), `stĺpec ${j}, čiara ${cary[k]}`).toBeGreaterThan(Math.hypot(P[a], P[a + 1])); }
  });
});
/* a wide wing whose words fill nearly all of it: the longest message of the day on a phone on its side and on a school laptop. A line may bend round them, not break */
describe('dlhá správa v širokom krídle', () => {
  const P = new Float32Array(N * M * 4), KDE = { '844×390': { s: .5967, sirka: 2.5516, x: .4512, y: -.1462, a: .4315, b: .3062 }, '667×375': { s: .7142, sirka: 2.1317, x: .4512, y: -.1497, a: .4364, b: .4418 }, '1366×620': { s: .6117, sirka: 1.8222, x: .3303, y: -.1499, a: .276, b: .219 } };
  for (const [kde, q] of Object.entries(KDE)) for (const l of [1, .9]) for (const t of [1.4, 4.3]) it(`${kde}, ${l}, ${t}: čiara sa nikde neroztrhne`, () => {
    Object.assign(J.kridla, { l, p: l, s: q.s, x: 0, y: 0, sirka: q.sirka, oko: 1, okoA: q.a, okoB: q.b }); pripravOko(q.x, q.y); RYCHLE.wings!(t, P); let dlzka = 0, zlom = 0, kde2 = '';
    for (let i = 0; i < N; i += 3) for (let j = 1; j < (M >> 1) - 3; j++) {
      const [a, b, c] = [-1, 0, 1].map(d => { const o = (i * M + j + d) * 4; return [P[o], P[o + 1]]; }), u = Math.hypot(b[0] - a[0], b[1] - a[1]), v = Math.hypot(c[0] - b[0], c[1] - b[1]); if (u > dlzka) { dlzka = u; kde2 = `čiara ${i}, stĺpec ${j}`; }
      if (j > 2 && Math.min(u, v) > .003) zlom = Math.max(zlom, Math.acos(Math.min(1, ((b[0] - a[0]) * (c[0] - b[0]) + (b[1] - a[1]) * (c[1] - b[1])) / u / v)) * 180 / Math.PI);
    }
    expect(dlzka, kde2).toBeLessThan(.09); expect(zlom).toBeLessThan(120);
  });
});
/* a narrow wing on three phones, measured in the app: the size of the window, the wing, where the words stand and how large they are */
describe('slovo v úzkom krídle na telefóne', () => {
  const P = new Float32Array(N * M * 4), cary = Array.from({ length: 32 }, (_, k) => k * 3), stupne = (r: number): number => { const q = Math.abs(r) % (2 * Math.PI); return Math.min(q, 2 * Math.PI - q) * 180 / Math.PI; };
  const MOBILY = { '360×640': { S: 640, s: .551, sirka: .8743, x: .152, y: -.1647, a: .0873, b: .0518 }, '390×844': { S: 844, s: .4527, sirka: .8743, x: .1249, y: -.1353, a: .0662, b: .0393 }, '412×915': { S: 915, s: .4411, sirka: .8743, x: .1217, y: -.1318, a: .0617, b: .0362 } };
  for (const [kde, q] of Object.entries(MOBILY)) for (const l of [1, .9]) it(`${kde}, krídlo otvorené na ${l * 100} %: čiary sa ohýbajú, nelámu sa, a slovo má okolo seba miesto`, () => {
    Object.assign(J.kridla, { l, p: l, s: q.s, x: 0, y: 0, sirka: q.sirka, oko: 1, okoA: q.a, okoB: q.b, uzke: true }); pripravOko(q.x, q.y); RYCHLE.wings!(1.4, P); J.kridla.uzke = false;
    const sir = (q.a * Math.sqrt(1 - (1 / 1.7) ** 2)) * q.S - 7, vys = q.b / 1.7 * q.S - 6; let zlom = 0, blizko = 1e9, kde2 = '';
    for (const i of cary) for (let j = 1; j < (M >> 1) - 3; j++) {
      const b = [-1, 0, 1].map(d => { const o = (i * M + j + d) * 4; return [P[o] * q.S, P[o + 1] * q.S]; }), [u, v] = [Math.hypot(b[1][0] - b[0][0], b[1][1] - b[0][1]), Math.hypot(b[2][0] - b[1][0], b[2][1] - b[1][1])];
      if (j > 2 && Math.min(u, v) > 2.5) { const z = stupne(Math.atan2(b[2][1] - b[1][1], b[2][0] - b[1][0]) - Math.atan2(b[1][1] - b[0][1], b[1][0] - b[0][0])); if (z > zlom) { zlom = z; kde2 = `čiara ${i}, stĺpec ${j}`; } }
      for (let f = 0; f <= 1; f += .125) { const x = Math.abs(b[0][0] + (b[1][0] - b[0][0]) * f), y = b[0][1] + (b[1][1] - b[0][1]) * f; blizko = Math.min(blizko, Math.max(Math.abs(x - (q.x * q.S - 3)) - sir, Math.abs(y - q.y * q.S) - vys)); }
    }
    expect(zlom, kde2).toBeLessThan(32); expect(blizko).toBeGreaterThan(l === 1 ? 7.5 : 5);
    for (let j = 1; j < M - 1; j++) for (let k = 1; k < cary.length; k++) { const a = (cary[k - 1] * M + j) * 4, b = (cary[k] * M + j) * 4; expect(Math.hypot(P[b], P[b + 1]), `stĺpec ${j}, čiara ${cary[k]}`).toBeGreaterThan(Math.hypot(P[a], P[a + 1])); }
  });
});
describe('čiary a telefón', () => {
  const P = new Float32Array(N * M * 4);
  it('obtekajú ho zvonka a nič ich dnu nezatlačí', () => {
    for (let s = 1; s <= 12; s++) { javisko(s); J.telefon.r = nah(.02, .05); let blizko = 1; RYCHLE.telefon!(s * 13.7, P);
      for (let i = 0; i < N; i++) for (let j = 0; j < M - 1; j++) for (let f = 0; f < 1; f += .25) { const o = (i * M + j) * 4, x = P[o] + (P[o + 4] - P[o]) * f, y = P[o + 1] + (P[o + 5] - P[o + 1]) * f; blizko = Math.min(blizko, odTelefonu(x, y)); const u = nah(0, 7), h = nah(0, .09), k = h * okolo(x, y, h, 1); blizko = Math.min(blizko, odTelefonu(x + k * Math.cos(u), y + k * Math.sin(u))); }
      expect(blizko, `javisko ${s}`).toBeGreaterThan(0);
    }
  });
  it('na malej obrazovke ostane Čiara 24 v páse pod ikonami aj s nárazom', () => {
    for (let s = 1; s <= 12; s++) { javisko(s); let d = 0; for (let t = 0; t < 200; t += 7.7) { RYCHLE.tapeta!(t, P); for (let j = 0; j < M; j++) d = Math.max(d, Math.abs(P[(24 * M + j) * 4 + 1] - J.pod)); } expect(d + F.tapeta.strop(), `javisko ${s}`).toBeLessThanOrEqual(J.podS + 1e-6); }
  });
});
describe('odraz', () => {
  it('kruhy sa nikde nedotknú, nech sa v deň stalo čokoľvek', () => {
    for (let k = 0; k < 243; k++) { let najmenej = 1; const znaky = [0, 1, 2, 3, 4].map(n => Math.floor(k / 3 ** n) % 3 - 1); pripravOdraz(znaky); for (let j = 0; j < M; j++) for (let i = 1, r0 = 0; i < N; i++) { const u = i / (N - 1), r = (.04 + u * .42) * (1 + OD.A[j] + OD.B[j] * u + OD.C[j]); najmenej = Math.min(najmenej, r - r0); r0 = r; } expect(najmenej, String(znaky)).toBeGreaterThan(0); }
  });
});
describe('prechod medzi tvarmi', () => {
  const P = new Float32Array(N * M * 4), Q = new Float32Array(N * M * 4), C = new Float32Array(N * M * 4);
  it('na začiatku sú čiary tam, kde boli, na konci tam, kde majú byť', () => {
    javisko(3); spocitaj('voda', 1, 5, Q, null); spocitaj('telefon', 1, 5, C, null); spocitaj('telefon', 0, 5, P, Q); for (let i = 0; i < P.length; i += 4) { expect(P[i]).toBeCloseTo(Q[i], 5); expect(P[i + 3]).toBeCloseTo(Q[i + 3], 5); }
    spocitaj('telefon', 1, 5, P, Q); expect([...P.slice(0, 4000)]).toEqual([...C.slice(0, 4000)]);
  });
  it('dĺžka pozdĺž čiary začína nulou a rastie', () => { spocitaj('voda', 1, 5, P, null, true); for (let i = 0; i < N; i++) { expect(P[i * M * 4 + 2]).toBe(0); expect(P[(i * M + M - 1) * 4 + 2]).toBeGreaterThan(2.1); } });
  it('kde sú slová, tam čiaru nič nevytlačí', () => { for (const h of [-9, -1, -.1, 0, .1, 1, 9]) { expect(zdvih(h, .004, .02)).toBeLessThanOrEqual(.004); expect(zdvih(h, .004, .02)).toBeGreaterThanOrEqual(-.02); } expect(zdvih(.3, 1, 1)).toBe(.3); expect(medza(.004, null, .5)).toBe(.004); expect(medza(.004, 1, 0)).toBeCloseTo(1); expect(medza(.004, 1, 1)).toBe(.004); });
});
