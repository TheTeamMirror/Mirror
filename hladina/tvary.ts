/* Formations of the 96 lines. The ones from the slides (topo, waves, wings, odraz, still) are ported from Mirror.html
   unchanged in shape; the rest is new for the phone. A formation writes into `o`: x, y in units of S (the longer
   side of a 16 : 9 picture that covers the window), origin in the centre, y down; o[2] fades the line at that point. */
export const N = 96, M = 169, TAU = Math.PI * 2;
export const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
export const cl = (t: number): number => (t < 0 ? 0 : t > 1 ? 1 : t);
export const plynule = (a: number, b: number, x: number): number => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const rnd = (i: number, k = 0): number => { const s = Math.sin(i * 127.1 + k * 311.7 + 7) * 43758.5453; return s - Math.floor(s); };
const every = (i: number, n: number): number => (i % n === 0 ? 1 : 0);

export type Bod = Float64Array;                                  // x, y, fade
export interface Tvar {
  w: number;                                                    // stroke width
  a(i: number, u: number): number;                              // line alpha
  p(i: number, u: number, v: number, t: number, o: Bod): void;
  dash?(i: number): [number, number];
  mys?: number;                                                 // how far the pointer pushes the lines away; 0 where people read between them
  strop?(): number; dolu?(): number;                             // how far up and down anything may push the lines, where there are words above and below them
}

/* ── What the stage tells the lines. All in units of S. ── */
export const JAVISKO = {
  telefon: { x: 0, y: 0, w: .22, h: .44, r: .04 },              // centre, half sizes, corner
  rady: new Float64Array(8), strop: .004, dolu: .1,             // height of the eight strings words hang on, and how far a string may move up and down from its place
  text: [-.2, .2] as [number, number],                          // the column where people read
  kmit: new Float64Array(8), struna24: 2,                       // how much each string trembles; Čiara 24 is the first line of this one
  podS: .02,                                                    // how far from the middle of that strip its edges are
  pod: 0,                                                        // home on a phone: the free strip under the last icons, where Čiara 24 runs
  os: 0, zaves: new Float64Array(N),                             // the axis, and where each line hangs behind it
  ciele: new Float64Array(N), nepokoj: 1, polka: .5,             // where each line is going to lie, how much of the day is still to come, half the window
  silueta: new Float64Array(N), siluetaX: 0, siluetaY: 0, siluetaS: 1,
  vrkoc: { x: -.8, y: 0, dl: 1.6, sirka: .13, zvislo: false, uzly: [] as number[], svieti: -1, sila: new Float64Array(12) },
  kridla: { l: 1, p: 1, s: 1, x: 0, y: 0, sirka: 1,             // how far each wing is open
    oko: 0, okoS: .1, okoX: .2, okoY: 0, okoA: .1, okoB: .1,    // the eye in a wing: how far it is open, the size of the outline it splits, where the words stand (away from the body, along it) and how large they are
    uzke: false },                                             // a phone: one short line in a narrow wing
  odraz: { s: 1, x: 0, y: 0 },
  hustota: 1, hlavicka: null as number | null,                   // where a conversation has its head: Čiara 24 is the edge of the water under it
};
const J = JAVISKO;

/* the outline of a rounded rectangle, walked once from the middle of the top edge; written into `o` from place n on */
export function obvod(v: number, w: number, h: number, r: number, o: Float64Array | Float32Array, n = 0): void {
  r = Math.min(r, w, h);
  const a = w - r, b = h - r, q = r * TAU / 4, L = 4 * a + 4 * b + 4 * q; let s = v * L;
  if (s < a) { o[n] = s; o[n + 1] = -h; return } s -= a;
  if (s < q) { const f = s / r; o[n] = a + r * Math.sin(f); o[n + 1] = -b - r * Math.cos(f); return } s -= q;
  if (s < 2 * b) { o[n] = w; o[n + 1] = -b + s; return } s -= 2 * b;
  if (s < q) { const f = s / r; o[n] = a + r * Math.cos(f); o[n + 1] = b + r * Math.sin(f); return } s -= q;
  if (s < 2 * a) { o[n] = a - s; o[n + 1] = h; return } s -= 2 * a;
  if (s < q) { const f = s / r; o[n] = -a - r * Math.sin(f); o[n + 1] = b + r * Math.cos(f); return } s -= q;
  if (s < 2 * b) { o[n] = -w; o[n + 1] = b - s; return } s -= 2 * b;
  if (s < q) { const f = s / r; o[n] = -a - r * Math.cos(f); o[n + 1] = -b - r * Math.sin(f); return } s -= q;
  o[n] = -a + s; o[n + 1] = -h;
}

/* butterfly silhouette traced from slide 9 (right half, top notch → bottom notch) */
const BF = [[0, -.36], [.14, -.62], [.42, -.96], [.78, -1.09], [.97, -1.02], [1, -.62], [.92, -.18], [.62, .1], [.76, .32], [.72, .6], [.48, .78], [.2, .72], [0, .46]];
const cr = (a: number, b: number, c: number, d: number, t: number): number => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
export const BFX = new Float64Array(M), BFY = new Float64Array(M);
for (let j = 0; j < M; j++) {
  const v = j / (M - 1), q = v > .5 ? 2 - 2 * v : 2 * v, k = q * (BF.length - 1), n = Math.min(BF.length - 2, Math.floor(k)), f = k - n;
  const g = (m: number): number[] => BF[Math.max(0, Math.min(BF.length - 1, m))];
  BFX[j] = Math.max(0, cr(g(n - 1)[0], g(n)[0], g(n + 1)[0], g(n + 2)[0], f)); BFY[j] = cr(g(n - 1)[1], g(n)[1], g(n + 1)[1], g(n + 2)[1], f);
}

/* Where a wing carries words, its lines part around them like water around a stone. A wing is one outline in many sizes, so every
   point lies on exactly one line, and to move a line there means to change its size there. The ones smaller than okoS always go round
   the inner side, the others round the outer one. Both are only squeezed, so no line can cross another, and none can cross a letter.
   Written into `o`: how much smaller the inner ones are, where the outer ones begin, how much closer together they are.
   In a narrow wing the words fill nearly all of its width, and lines that gave way just beside them would have to break. There they start
   giving way long before the words and come back long after them. */
const kladne = (x: number, mak = 1.6e-5): number => (x + Math.sqrt(x * x + mak)) / 2;
/* 1 while the wings are open. As they fold, Čiara 24 grows into the outermost outline and the others leave: what remains is one line. */
export const zlozene = (): number => plynule(.04, .4, Math.max(J.kridla.l, J.kridla.p));
export function oko(j: number, w: number, o: Float64Array): void {
  const K = J.kridla, x = BFX[j] * w / K.okoA, y = BFY[j] / K.okoB, a = x * x + y * y, cx = K.okoX / K.okoA, cy = K.okoY / K.okoB, s = a > 1e-9 ? (cx * x + cy * y) / a : 0, d = cx * cx + cy * cy - s * s * a;
  const U = K.uzke, g = K.oko && s > 0 ? Math.max(0, 1 - d / (U ? 4.6 : 2.9)) ** 2 : 0, z = !K.oko || s <= 0 ? 0 : K.oko * (U ? plynule(0, 1, 1 - Math.sqrt(d / 8.5)) : plynule(0, .42, g)) * plynule(0, .4, s * Math.sqrt(a / (cx * cx + cy * cy))); if (!z) { o[0] = o[2] = 1; o[1] = K.okoS; return; }
  const pol = (U ? 1.25 : 1.12) * g / Math.sqrt(a), posun = (U ? z : 1) * (s - K.okoS), mak = U ? (.16 * K.okoS) ** 2 : undefined, kraj = .49 * K.s; o[0] = Math.max(.05, 1 - z * kladne(pol - posun, mak) / K.okoS); o[1] = K.okoS + z * kladne(pol + posun, mak);
  o[2] = (kraj + (U ? z : 1) * kladne(o[1] + .07 * kraj - kraj, mak) - o[1]) / (kraj - K.okoS);
}
/* the words stand here, in units of S; the outline that passes through their middle is the one that splits, always between two drawn lines */
export function pripravOko(x: number, y: number): void {
  const K = J.kridla, krok = .46 * K.s * 3 / (N - 1), prva = .03 * K.s; let naj = -2, S = 0;
  for (let j = 0; j <= M >> 1; j++) { const a = BFX[j] * 1.064 * K.sirka, b = BFY[j], d = Math.hypot(a, b), k = (a * x + b * y) / d; if (k > naj) { naj = k; S = Math.hypot(x, y) / d; } }
  K.okoX = x; K.okoY = y; K.okoS = prva + (Math.max(1, Math.min(28, Math.floor((S - prva) / krok))) + .5) * krok;
}
const OKO = new Float64Array(3);

/* The child's own reflection: what depends only on the decisions is worked out once. +1 safe, −1 fell for it, 0 told somebody:
   there all the rings ripple together, so that they never touch. */
export const OD = { A: new Float64Array(M), B: new Float64Array(M), C: new Float64Array(M) };
export function pripravOdraz(znaky: readonly number[]): void {
  const n = Math.max(1, znaky.length);
  for (let j = 0; j < M; j++) {
    const h = j / (M - 1) * TAU; let a = 0, b = 0, c = 0;
    znaky.forEach((m, k) => { let d = h - (k / n * TAU - TAU / 4); d = Math.atan2(Math.sin(d), Math.cos(d)); const g = Math.exp(-d * d * n * n * .09); if (m > 0) a += .16 * g; else if (m < 0) b -= .34 * g; else c += .07 * g * Math.cos(d * n * 2.7); });
    OD.A[j] = a; OD.B[j] = b; OD.C[j] = c;
  }
}

/* a head and shoulders, as a height above the paper */
export function busta(x: number, y: number): number {
  const oblo = (w: number): number => (w > 0 ? Math.sqrt(Math.max(0, 1 - (x / w) ** 2)) : 0);
  const hy = y + .205, h = 1 - (hy / .16) ** 2, hlava = h > 0 ? Math.sqrt(h) * oblo(.126 * Math.pow(h, .42) * (1 - .2 * Math.max(0, hy) / .16)) : 0;
  const krk = y > -.1 && y < .1 ? .66 * oblo(.066 + .02 * plynule(-.04, .04, y)) : 0, r = plynule(-.045, .17, y), plecia = y > -.045 ? .96 * oblo(.07 + .29 * Math.pow(r, .6) + .03 * plynule(.15, .5, y)) * Math.pow(r, .35) : 0;
  return Math.max(hlava, krk, plecia);
}

/* The braid bends at its knots and half-way between them, and is almost straight elsewhere; the columns gather where it bends. */
const ZHUSTI = .58, UZOL = .3;
export function zhusti(v: number, U: readonly number[]): number {
  const n = U.length; if (!n) return v; let m = 0; while (m < n && v > U[m]) m++;
  const a = m ? U[m - 1] : 0, b = m < n ? U[m] : 1, d = b - a, f = d > 0 ? (v - a) / d : 0; if (m && m < n) return a + d * (f - ZHUSTI * Math.sin(2 * TAU * f) / (2 * TAU) - UZOL * Math.sin(TAU * f) / TAU);
  const x = m ? f : 1 - f, y = x - ZHUSTI * Math.sin(TAU * x) / TAU - UZOL * Math.sin(Math.PI * x) / Math.PI; return m ? a + d * y : b - d * y;
}
/* How wide the braid is here: a small round bead at every knot, a neck on both sides of it, and loose in between. The second number
   is the bead alone, which trembles when a hand comes near. */
const hruby: [number, number] = [0, 0];
export function hrubka(v: number, q: number, m: number): readonly [number, number] {
  const V = J.vrkoc, U = V.uzly, n = U.length; hruby[1] = 0; if (!n) { hruby[0] = mix(.07, 1, Math.pow(Math.abs(Math.sin(Math.PI * q)), .75)); return hruby; }
  const D = Math.abs(v - U[m]) * V.dl, d = .22 * V.sirka, vedla = n < 2 ? .2 : v < U[m] ? U[Math.max(1, m)] - U[Math.max(1, m) - 1] : U[Math.min(n - 1, m + 1)] - U[Math.min(n - 1, m + 1) - 1];
  if (D < d) { hruby[1] = Math.sqrt(1 - (D / d) ** 2); hruby[0] = .07 + (.24 + .1 * V.sila[m]) * hruby[1]; } else hruby[0] = mix(.07, 1, Math.pow(Math.sin(Math.PI / 2 * cl((D - d) / (vedla * V.dl / 2 - d))), .8));
  return hruby;
}
export const PRAMENE = 6, NA_STRUNE = N / 8;
/* under a conversation Čiara 24 is the edge of its head (−1); the line that would lie there takes the place it left */
export const nahlave = (i: number): number => { if (J.hlavicka == null) return i; const z = Math.max(0, Math.min(N - 1, Math.round((J.hlavicka + .6) / 1.2 * (N - 1)))); return i === 24 ? -1 : i === z ? 24 : i; };
/* at home Čiara 24 runs under the last icons, next to where a stranger can be put out; the line that would lie there takes the place it left */
export const natapete = (i: number): number => { const z = Math.max(0, Math.min(N - 1, Math.round(((J.pod - J.telefon.y) / J.telefon.h + 1.25) / 2.5 * (N - 1)))); return i === 24 ? z : i === z ? 24 : i; };
/* the height of a line of the wallpaper, in half phones; Čiara 24 exactly in the middle of its strip */
export const vtapete = (i: number): number => (i === 24 ? (J.pod - J.telefon.y) / J.telefon.h : mix(-1.25, 1.25, natapete(i) / (N - 1)));
/* how much of its swing a line keeps: Čiara 24 has to stay between the names of the icons and the bar, and the lines next to it calm down with it */
export const KYV = .083, vpase = (b: number): number => { const k = Math.min(1, .7 * J.podS / (KYV * J.telefon.h)), d = (b - (J.pod - J.telefon.y) / J.telefon.h) / .3; return 1 - (1 - k) * Math.exp(-d * d); };
export const F = {
  /* ── from the slides ── */
  topo: { w: 1.3, a: (i: number) => every(i, 4) * .42, p(_i: number, u: number, v: number, t: number, o: Bod) {
    const h = v * TAU, R = .03 + u * 1.25, q = t * .05, r = R * (1 + .2 * Math.sin(2 * h + .7 + R * 1.6 + q) + .12 * Math.sin(3 * h - 1.1 - R * 2.6 - q) + .05 * Math.sin(5 * h + R * 5 + q * 2));
    o[0] = -.02 + r * Math.cos(h) * 1.12; o[1] = -.03 + r * Math.sin(h); } },
  waves: { w: .9, a: () => .5, p(i: number, u: number, v: number, t: number, o: Bod) {
    const s = i % 2, x = mix(-1.02, 1.02, v), g = s ? Math.sin(x * 4.6 + .9 + u * .9 + t * .12) : Math.sin(x * 3.5 - 1.9 + u * 1.5 - t * .1);
    o[0] = x; o[1] = .04 + g * mix(.05, .42, u) * (s ? .95 : .8) + (s ? -.02 : .05); } },
  wings: { w: 1.1, mys: 0, a: (i: number, u: number) => every(i, 3) * mix(.7, .34, u), p(i: number, u: number, v: number, t: number, o: Bod) {
    const j = Math.round(v * (M - 1)), L = v > .5, K = J.kridla, z = zlozene(), c = i === 24, S = (.03 + (c ? mix(1, u, z) : u) * .46) * K.s, w = (1 - .05 * (1 + Math.sin(t * 1.1))) * 1.12 * K.sirka * (L ? K.l : K.p); oko(j, w, OKO); const h = S < K.okoS ? S * OKO[0] : OKO[1] + (S - K.okoS) * OKO[2], bok = (L ? -1 : 1) * BFX[j] * h * w, dl = BFY[j] * h;
    o[0] = K.x + bok; o[1] = K.y + dl; o[2] = c ? 1 : z; } },
  odraz: { w: 1.2, a: (i: number, u: number) => every(i, 3) * mix(.75, .2, u), p(_i: number, u: number, v: number, t: number, o: Bod) {
    const j = Math.round(v * (M - 1)), h = v * TAU, R = .04 + u * .42, K = J.odraz;
    const r = R * (1 + OD.A[j] + OD.B[j] * u + OD.C[j]) * (1 + .012 * Math.sin(3 * h + u * 6 + t * .3));
    o[0] = K.x + r * Math.cos(h) * K.s; o[1] = K.y + r * Math.sin(h) * K.s; } },
  still: { w: 1, a: () => .05, p(_i: number, _u: number, v: number, _t: number, o: Bod) { o[0] = mix(-1.05, 1.05, v); o[1] = J.os; } },

  /* ── the phone ── */
  /* the phone displaces the water: every line is its outline a little further out, rounder and quieter */
  telefon: { w: 1.1, a: (i: number, u: number) => (i % 3 === 1 ? .26 : .5) * mix(1, .16, Math.sqrt(u)), p(i: number, u: number, v: number, t: number, o: Bod) {
    const T = J.telefon, d = .007 + .05 * u + 1.05 * u * u, vlni = d * (.10 * Math.sin(v * TAU * 2 + t * .11 + u * 5) + .06 * Math.sin(v * TAU * 5 - t * .07 + i * .11));
    obvod(v, T.w + d + vlni, T.h + d * .86 + vlni, T.r + d * 1.15, o); o[0] += T.x; o[1] += T.y; } },
  /* home on a phone, where the screen is everything there is: long slow waves behind the icons, like a picture behind them. On a larger screen home needs none, there the water around the phone is enough */
  tapeta: { w: 1, mys: .05, strop: () => .3 * J.podS, dolu: () => .3 * J.podS, a: (i: number) => (i % 4 === 0 ? .34 : .07), p(i: number, _u: number, v: number, t: number, o: Bod) {
    const T = J.telefon, q = mix(-1.15, 1.15, v), b = vtapete(i), k = vpase(b);
    o[0] = T.x + T.w * q; o[1] = T.y + T.h * (b + k * .065 * Math.sin(1.9 * q + 2.4 * b + t * .1) + k * .018 * Math.sin(4.1 * q - 3.7 * b - t * .07)); } },
  /* eight strings, twelve lines each: under the words that hang on them they run together, further out they open into one even field */
  struny: { w: .95, mys: .07, strop: () => J.strop, dolu: () => J.dolu, a: (i: number) => (i % NA_STRUNE === 0 || i % NA_STRUNE === NA_STRUNE - 1 ? .62 : .34), p(i: number, _u: number, v: number, t: number, o: Bod) {
    const z = J.struna24 * NA_STRUNE; i = i === 24 ? z : i === z ? 24 : i;       // the line it displaced takes its place
    const T = J.telefon, g = Math.floor(i / NA_STRUNE), k = i % NA_STRUNE, f = k / (NA_STRUNE - 1) - .5, x = mix(-1.06, 1.06, v);
    const dnu = Math.abs(x - T.x) / T.w, von = plynule(1.0, 3.4, dnu), m = cl((x - T.x + T.w) / (2 * T.w));
    const kmit = J.kmit[g] * Math.sin(m * Math.PI) * Math.sin(m * Math.PI * 3 + t * 34 + k * .35) * (dnu < 1 ? 1 : 0);
    const y0 = J.rady[g] + (f + .5) * .0013 + kmit * (kmit > 0 ? Math.min(.016, J.dolu) : .5 * J.strop) + .0006 * Math.sin(x * 9 + t * .7 + g * 2);
    const y1 = mix(-.62, .62, (i + .5) / N) + .02 * Math.sin(x * 2.2 + i * .06 + t * .16);
    o[0] = x; o[1] = mix(y0, y1, von); } },
  /* the water under a conversation */
  voda: { w: 1, a: (i: number) => (i % 4 === 0 ? .5 : .22) * J.hustota, p(i: number, _u: number, v: number, t: number, o: Bod) {
    const x = mix(-1.06, 1.06, v), k = nahlave(i), z = k < 0 ? .1 : 1; o[0] = x; o[1] = (k < 0 ? J.hlavicka! : mix(-.6, .6, k / (N - 1))) + z * (.008 * Math.sin(x * 5 + i * .21 + t * .33) + .005 * Math.sin(x * 11 - i * .13 - t * .21)); } },
  /* the evening: every line hangs from the axis and follows it at its own pace */
  zaves: { w: 1, mys: 0, a: (i: number) => (i % 3 === 0 ? .42 : .2), p(i: number, _u: number, v: number, t: number, o: Bod) {
    const x = mix(-1.06, 1.06, v), h = J.zaves[i] - J.os; o[0] = x; o[1] = J.os + h * (1 + .16 * Math.sin(x * 3.1 + i * .35 + t * .4)); } },
  /* the day turned over: what is still to come trembles on the axis, every ordinary message lies below as one still line */
  dno: { w: 1, mys: 0, a: (i: number) => (i % 3 === 0 ? .44 : .3), p(i: number, _u: number, v: number, t: number, o: Bod) {
    const x = mix(-1.06, 1.06, v), q = x / J.polka, d = J.zaves[i] - J.os, z = Math.exp(-d * d * 9000) * J.nepokoj; o[0] = x;
    o[1] = J.zaves[i] + z * (.0052 * Math.sin(q * 2.1 + i * .37 + t * .5) + .0026 * Math.sin(q * 4.3 - i * .23 - t * .37)) + .0005 * Math.sin(q * 5 + i * 1.7 + t * .6); } },
  /* what was visible: a head and shoulders, one group of lines for each thing given away */
  silueta: { w: 1.15, a: () => 1, p(i: number, u: number, v: number, t: number, o: Bod) {
    const s = J.siluetaS, x = mix(-.4, .4, v), yb = mix(-.44, .5, u), k = J.silueta[i], b = busta(x, yb);
    o[0] = J.siluetaX + x * s; o[1] = J.siluetaY + yb * s - b * .062 * s * k + .0016 * Math.sin(x * 14 + i + t * .5); o[2] = mix(.13, .42 + .58 * b, k) * plynule(0, .14, b) * plynule(.5, .4, yb); } },
  /* the day as a braid: it lies loose from one knot to the next, and a knot is where it could have gone differently */
  vrkoc: { w: 1.05, a: (i: number) => (i % 2 ? .34 : .62), p(i: number, _u: number, v: number, t: number, o: Bod) {
    const V = J.vrkoc, U = V.uzly, n = U.length, g = i % PRAMENE, k = Math.floor(i / PRAMENE) / (N / PRAMENE - 1) - .5; v = zhusti(v, U); let q = v * 5, m = 0;
    if (n > 1) { while (m < n - 2 && v > U[m + 1]) m++; q = m + (v - U[m]) / (U[m + 1] - U[m]); m = Math.max(0, Math.min(n - 1, Math.round(q))); }
    const [siroky, koralka] = hrubka(v, q, m), fi = Math.PI * q + g / PRAMENE * TAU + .09 * Math.sin(t * .4 + g), konce = V.zvislo ? plynule(0, .05, v) * plynule(1, .95, v) : 1;
    let y = (Math.sin(fi) * .72 + k * .5 * (.35 + Math.abs(Math.cos(fi)))) * V.sirka * siroky * mix(.12, 1, konce); const s = v * V.dl; if (koralka) y += .035 * V.sirka * V.sila[m] * koralka * Math.sin(t * 9 + i * 1.3);
    if (V.zvislo) { o[0] = V.x + y; o[1] = V.y + s } else { o[0] = V.x + s; o[1] = V.y + y }
    o[2] = .6 + .4 * Math.cos(fi); } },
} satisfies Record<string, Tvar>;
export type MenoTvaru = keyof typeof F;
export const nahoda = rnd;
