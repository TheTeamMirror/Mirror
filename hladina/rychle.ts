/* The same formations as in tvary.ts, computed by columns. There a formation says where one point of one line is; there are
   sixteen thousand of them in every frame, and almost everything in those formulas depends on the column alone or on the line alone.
   sin(a + b) needs no sine once those of a and of b are known. A test keeps both versions equal, so a formation is always designed
   there and only repeated here. */
import { BFX, BFY, JAVISKO as J, M, N, NA_STRUNE, OD, PRAMENE, TAU, busta, cl, hrubka, mix, nahlave, natapete, obvod, oko, plynule, zhusti, zlozene, type MenoTvaru } from './tvary.ts';

export type Cele = (t: number, P: Float32Array) => void;         // x, y and fade (the fourth number) of every point of every line
const V = Float64Array.from({ length: M }, (_, j) => j / (M - 1)), X = V.map(v => mix(-1.06, 1.06, v)), stlpec = (): Float64Array => new Float64Array(M);

/* the sine and the cosine of something that changes from column to column */
interface Vlna { s: Float64Array; c: Float64Array; k: number }
const prazdna = (): Vlna => ({ s: stlpec(), c: stlpec(), k: NaN });
function naplnena(T: Vlna, x: Float64Array, k: number): Vlna { if (T.k !== k) { T.k = k; for (let j = 0; j < M; j++) { T.s[j] = Math.sin(x[j] * k); T.c[j] = Math.cos(x[j] * k); } } return T; }
const vlna = (x: Float64Array, k: number): Vlna => naplnena(prazdna(), x, k);

const X22 = vlna(X, 2.2), X31 = vlna(X, 3.1), X5 = vlna(X, 5), X11 = vlna(X, 11), K1 = vlna(V, TAU), K2 = vlna(V, TAU * 2), K3 = vlna(V, TAU * 3), K5 = vlna(V, TAU * 5);
const D21 = prazdna(), D43 = prazdna(), D5 = prazdna(), Q1 = prazdna();

/* wallpaper */
const QT = V.map(v => mix(-1.15, 1.15, v)), T19 = vlna(QT, 1.9), T41 = vlna(QT, 4.1);
/* strings: what a column knows about the phone, and what a group of twelve has in common */
const von = stlpec(), m = stlpec(), rad = stlpec(), kmit = stlpec();
/* silhouette: the bust never moves, only what is lit does */
const SX = V.map(v => mix(-.4, .4, v)), S14 = vlna(SX, 14); let BUSTA: Float32Array | null = null, OKRAJ: Float32Array;
/* braid */
const vyska = stlpec(), pozdlz = stlpec(), chvej = stlpec();
/* wings: how the lines of one column part around the words */
const kus = new Float64Array(3), sir = stlpec(), mensie = stlpec(), odkial = stlpec(), hustejsie = stlpec();

export const RYCHLE: { [K in MenoTvaru]?: Cele } = {
  struny(t, P) {
    const T = J.telefon, dole = Math.min(.016, J.dolu), hore = .5 * J.strop, z = J.struna24 * NA_STRUNE;
    for (let j = 0; j < M; j++) { von[j] = plynule(1.0, 3.4, Math.abs(X[j] - T.x) / T.w); m[j] = cl((X[j] - T.x + T.w) / (2 * T.w)); }
    for (let g = 0; g < N / NA_STRUNE; g++) {
      const sila = J.kmit[g];
      for (let j = 0; j < M; j++) { rad[j] = J.rady[g] + .0006 * Math.sin(X[j] * 9 + t * .7 + g * 2); kmit[j] = sila && Math.abs(X[j] - T.x) / T.w < 1 ? sila * Math.sin(m[j] * Math.PI) : 0; }
      for (let k = 0; k < NA_STRUNE; k++) {
        const i = g * NA_STRUNE + k, f = k / (NA_STRUNE - 1), y1 = mix(-.62, .62, (i + .5) / N), b = i * .06 + t * .16, cb = .02 * Math.cos(b), sb = .02 * Math.sin(b);
        for (let j = 0, n = (i === 24 ? z : i === z ? 24 : i) * M * 4; j < M; j++, n += 4) {
          let y = rad[j] + f * .0013; if (kmit[j]) { const q = kmit[j] * Math.sin(m[j] * Math.PI * 3 + t * 34 + k * .35); y += q * (q > 0 ? dole : hore); }
          P[n] = X[j]; P[n + 1] = von[j] ? y + (y1 + X22.s[j] * cb + X22.c[j] * sb - y) * von[j] : y; P[n + 3] = 1;
        }
      }
    }
  },
  tapeta(t, P) {
    const T = J.telefon;
    for (let i = 0, n = 0; i < N; i++) {
      const b = mix(-1.25, 1.25, natapete(i) / (N - 1)), c = 2.4 * b + t * .1, d = -3.7 * b - t * .07, y = T.y + T.h * b, cc = .065 * T.h * Math.cos(c), sc = .065 * T.h * Math.sin(c), cd = .018 * T.h * Math.cos(d), sd = .018 * T.h * Math.sin(d);
      for (let j = 0; j < M; j++, n += 4) { P[n] = T.x + T.w * QT[j]; P[n + 1] = y + T19.s[j] * cc + T19.c[j] * sc + T41.s[j] * cd + T41.c[j] * sd; P[n + 3] = 1; }
    }
  },
  telefon(t, P) {
    const T = J.telefon;
    for (let i = 0, n = 0; i < N; i++) {
      const u = i / (N - 1), d = .007 + .05 * u + 1.05 * u * u, a = t * .11 + u * 5, b = i * .11 - t * .07, ca = .1 * d * Math.cos(a), sa = .1 * d * Math.sin(a), cb = .06 * d * Math.cos(b), sb = .06 * d * Math.sin(b), w = T.w + d, h = T.h + d * .86, r = T.r + d * 1.15;
      for (let j = 0; j < M; j++, n += 4) { const v = K2.s[j] * ca + K2.c[j] * sa + K5.s[j] * cb + K5.c[j] * sb; obvod(V[j], w + v, h + v, r, P, n); P[n] += T.x; P[n + 1] += T.y; P[n + 3] = 1; }
    }
  },
  voda(t, P) {
    for (let i = 0, n = 0; i < N; i++) {
      const k = nahlave(i), z = k < 0 ? .1 : 1, y = k < 0 ? J.hlavicka! : mix(-.6, .6, k / (N - 1)), a = i * .21 + t * .33, b = -i * .13 - t * .21, ca = .008 * z * Math.cos(a), sa = .008 * z * Math.sin(a), cb = .005 * z * Math.cos(b), sb = .005 * z * Math.sin(b);
      for (let j = 0; j < M; j++, n += 4) { P[n] = X[j]; P[n + 1] = y + X5.s[j] * ca + X5.c[j] * sa + X11.s[j] * cb + X11.c[j] * sb; P[n + 3] = 1; }
    }
  },
  zaves(t, P) {
    for (let i = 0, n = 0; i < N; i++) {
      const h = J.zaves[i] - J.os, a = i * .35 + t * .4, ca = .16 * h * Math.cos(a), sa = .16 * h * Math.sin(a);
      for (let j = 0; j < M; j++, n += 4) { P[n] = X[j]; P[n + 1] = J.zaves[i] + X31.s[j] * ca + X31.c[j] * sa; P[n + 3] = 1; }
    }
  },
  dno(t, P) {
    const p = J.polka; naplnena(D21, X, 2.1 / p); naplnena(D43, X, 4.3 / p); naplnena(D5, X, 5 / p);
    for (let i = 0, n = 0; i < N; i++) {
      const d = J.zaves[i] - J.os, z = Math.exp(-d * d * 9000) * J.nepokoj, a = i * .37 + t * .5, b = -i * .23 - t * .37, c = i * 1.7 + t * .6;
      const ca = .0052 * z * Math.cos(a), sa = .0052 * z * Math.sin(a), cb = .0026 * z * Math.cos(b), sb = .0026 * z * Math.sin(b), cc = .0005 * Math.cos(c), sc = .0005 * Math.sin(c);
      for (let j = 0; j < M; j++, n += 4) { P[n] = X[j]; P[n + 1] = J.zaves[i] + D21.s[j] * ca + D21.c[j] * sa + D43.s[j] * cb + D43.c[j] * sb + D5.s[j] * cc + D5.c[j] * sc; P[n + 3] = 1; }
    }
  },
  silueta(t, P) {
    if (!BUSTA) { BUSTA = new Float32Array(N * M); OKRAJ = new Float32Array(N * M); for (let i = 0; i < N; i++) for (let j = 0, y = mix(-.44, .5, i / (N - 1)); j < M; j++) { const b = BUSTA[i * M + j] = busta(SX[j], y); OKRAJ[i * M + j] = plynule(0, .14, b) * plynule(.5, .4, y); } }
    const s = J.siluetaS;
    for (let i = 0, n = 0; i < N; i++) {
      const yb = mix(-.44, .5, i / (N - 1)), k = J.silueta[i], y = J.siluetaY + yb * s, a = i + t * .5, ca = .0016 * Math.cos(a), sa = .0016 * Math.sin(a), hrb = .062 * s * k;
      for (let j = 0; j < M; j++, n += 4) { const b = BUSTA[i * M + j]; P[n] = J.siluetaX + SX[j] * s; P[n + 1] = y - b * hrb + S14.s[j] * ca + S14.c[j] * sa; P[n + 3] = (.13 + (.29 + .58 * b) * k) * OKRAJ[i * M + j]; }
    }
  },
  vrkoc(t, P) {
    const W = J.vrkoc, U = W.uzly, pocet = U.length; let svieti = false;
    for (let j = 0; j < M; j++) {
      const v = pozdlz[j] = zhusti(V[j], U); let q = v * 5, z = 0; if (pocet > 1) { while (z < pocet - 2 && v > U[z + 1]) z++; q = z + (v - U[z]) / (U[z + 1] - U[z]); z = Math.max(0, Math.min(pocet - 1, Math.round(q))); }
      const [siroky, koralka] = hrubka(v, q, z), konce = W.zvislo ? plynule(0, .05, v) * plynule(1, .95, v) : 1;
      vyska[j] = W.sirka * siroky * mix(.12, 1, konce); Q1.s[j] = Math.sin(Math.PI * q); Q1.c[j] = Math.cos(Math.PI * q); chvej[j] = pocet ? .035 * W.sirka * W.sila[z] * koralka : 0; if (chvej[j]) svieti = true;
    }
    for (let i = 0, n = 0; i < N; i++) {
      const g = i % PRAMENE, k = Math.floor(i / PRAMENE) / (N / PRAMENE - 1) - .5, a = g / PRAMENE * TAU + .09 * Math.sin(t * .4 + g), ca = Math.cos(a), sa = Math.sin(a), chvenie = svieti ? Math.sin(t * 9 + i * 1.3) : 0;
      for (let j = 0; j < M; j++, n += 4) {
        const sfi = Q1.s[j] * ca + Q1.c[j] * sa, cfi = Q1.c[j] * ca - Q1.s[j] * sa, y = (sfi * .72 + k * .5 * (.35 + Math.abs(cfi))) * vyska[j] + chvej[j] * chvenie, s = pozdlz[j] * W.dl;
        P[n] = W.x + (W.zvislo ? y : s); P[n + 1] = W.y + (W.zvislo ? s : y); P[n + 3] = .6 + .4 * cfi;
      }
    }
  },
  odraz(t, P) {
    const O = J.odraz;
    for (let i = 0, n = 0; i < N; i++) {
      const u = i / (N - 1), R = (.04 + u * .42) * O.s, a = u * 6 + t * .3, ca = .012 * Math.cos(a), sa = .012 * Math.sin(a);
      for (let j = 0; j < M; j++, n += 4) { const r = R * (1 + OD.A[j] + OD.B[j] * u + OD.C[j]) * (1 + K3.s[j] * ca + K3.c[j] * sa); P[n] = O.x + r * K1.c[j]; P[n + 1] = O.y + r * K1.s[j]; P[n + 3] = 1; }
    }
  },
  wings(t, P) {
    const O = J.kridla, z = zlozene(), w = (1 - .05 * (1 + Math.sin(t * 1.1))) * 1.12 * O.sirka; for (let j = 0; j < M; j++) { const b = w * (V[j] > .5 ? O.l : O.p); oko(j, b, kus); sir[j] = BFX[j] * (V[j] > .5 ? -b : b); mensie[j] = kus[0]; odkial[j] = kus[1]; hustejsie[j] = kus[2]; }
    for (let i = 0, n = 0; i < N; i++) {
      const u = i / (N - 1), S = (.03 + (i === 24 ? mix(1, u, z) : u) * .46) * O.s, dnu = S < O.okoS, a = i === 24 ? 1 : z;
      for (let j = 0; j < M; j++, n += 4) { const h = dnu ? S * mensie[j] : odkial[j] + (S - O.okoS) * hustejsie[j], bok = sir[j] * h, dl = BFY[j] * h; P[n] = O.x + bok; P[n + 1] = O.y + dl; P[n + 3] = a; }
    }
  },
};
