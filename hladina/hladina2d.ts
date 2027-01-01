/* The fallback for browsers without WebGL2: the 2D class of the prototype, with the same commands.
   It draws every line it has to, without the pull of the mouse, but with the same formations, the same lean and the same Čiara 24.
   A computer without a graphics card gets 60 frames a second from it, where emulated WebGL gives four. */
import { F, M, N, cl, mix, type MenoTvaru, type Tvar } from './tvary.ts';
import { BRIDLICA, OKO, medza, naPlochu, okolo, spocitaj, zdvih, type Kreslic } from './hladina2.ts';

export class Hladina2D implements Kreslic {
  cv: HTMLCanvasElement; g: CanvasRenderingContext2D;
  to: MenoTvaru = 'still'; k = 1; ms = 1400; t = 0; tempo = 1; dim = 1; napatie = 0; naklon = 0; os: number | null = null; mx = 9; my = 9; ziara = 0; ostrost = 1; plna = .9;
  P = new Float32Array(N * M * 4); Q: Float32Array | null = null; farba: (string | null)[] = Array(N).fill(null); vlny: [number, number, number, number][] = [];
  w = 1; qw = 1; st = 1; qs = 1; dl = 1; ql = 1; ob = 0; qo = 0; cas = 0; W = 1; H = 1; S = 1; strata = false;
  constructor(cv: HTMLCanvasElement) { const g = cv.getContext('2d'); if (!g) throw Error('2d'); this.cv = cv; this.g = g; this.size(); }
  size(): void { const d = Math.min(devicePixelRatio || 1, 2) * this.ostrost; this.W = innerWidth; this.H = innerHeight; this.S = Math.max(this.H, this.W * .5625); this.cv.width = Math.round(this.W * d); this.cv.height = Math.round(this.H * d); this.g.setTransform(d, 0, 0, d, 0, 0); }
  go(n: MenoTvaru, ms = 1400): void { if (n === this.to) return; this.Q = this.P.slice(); this.qw = this.w; this.qs = this.st; this.ql = this.dl; this.qo = this.ob; this.to = n; this.k = ms > 0 ? 0 : 1; this.ms = Math.max(1, ms); }
  paint(c: string, l: number[] = [24]): void { this.farba.fill(null); for (const i of l) this.farba[i] = c; }
  vlna(x: number, y: number, sila = .045): void { this.vlny.push([x, y, 0, Math.min(sila, .09)]); if (this.vlny.length > 3) this.vlny.shift(); }
  zPixelov(x: number, y: number): [number, number] { return naPlochu(x, y, this.W, this.H, this.S, this.naklon); }
  krok(ms: number): void { const s = ms / 1000; this.t += s * this.tempo; this.cas += s; this.k = Math.min(1, this.k + ms / this.ms); for (const v of this.vlny) v[2] += s; this.vlny = this.vlny.filter(v => v[2] < 3); this.kresli(); }
  kresli(): void {
    const { g, P, Q, W, H, S } = this, B = F[this.to] as Tvar; spocitaj(this.to, this.k, this.t, P, Q); this.w = Q ? mix(this.qw, B.w, this.k) : B.w; this.st = medza(B.strop?.() ?? 1, Q ? this.qs : null, this.k); this.dl = medza(B.dolu?.() ?? 1, Q ? this.ql : null, this.k); this.ob = mix(Q ? this.qo : +(this.to === 'telefon'), +(this.to === 'telefon'), this.k); if (this.k === 1) this.Q = null;
    g.globalAlpha = 1; g.fillStyle = '#000312'; g.fillRect(0, 0, W, H); g.lineCap = 'round';
    /* a line up to one pixel wide is drawn three times faster than one that is a little wider, so it is drawn as one pixel and that much brighter */
    const px = this.w * this.cv.width / W, tenka = px > 1 && px <= 1.4, sirka = tenka ? .999 * W / this.cv.width : this.w, jas = tenka ? px : 1; const cn = Math.cos(this.naklon), sn = Math.sin(this.naklon);
    /* a line may fade along its way; it is drawn in pieces of about the same brightness, usually just one */
    let c: string | null = null, zrk = 0, sum = 0, n = 0; const plna = Math.max(this.plna, .95 * this.ziara), tah = (): void => {
      if (!n) return; const a = c ? sum / n : sum / n * this.dim * (zrk ? .3 : 1); sum = n = 0; g.strokeStyle = c ?? BRIDLICA;
      if (c && this.ziara > .01) for (const [w, z] of [[11, .2], [6, .34]] as const) { g.lineWidth = w; g.globalAlpha = cl(z * this.ziara); g.stroke(); }
      g.lineWidth = c ? this.w * 1.8 : sirka; g.globalAlpha = cl(c ? a : a * jas); g.stroke();
    };
    for (zrk of this.os == null ? [0] : [0, 1]) for (let i = 0; i < N; i++) {
      c = this.farba[i]; if (!c && P[(i * M + (M >> 1)) * 4 + 3] < .004 && P[i * M * 4 + 3] < .004) continue;
      g.beginPath(); let kresli = false, jasno = -1;
      for (let j = 0; j < M; j++) {
        const q = (i * M + j) * 4, x = P[q], y0 = P[q + 1]; let h = 0; for (const v of this.vlny) { const f = Math.hypot(x - v[0], y0 - v[1]) - v[2] * .62; h += .5 * v[3] * Math.exp(-v[2] * 1.5 - f * f * 90) * Math.cos(f * 34); }
        if (this.napatie > .01) h += .0055 * this.napatie * Math.sin(j / (M - 1) * Math.PI) * Math.sin(j * .28 + i * 1.7 + this.cas * 31); let v = zdvih(h, this.st, this.dl); if (v && this.ob) v *= okolo(x, y0, 2.6 * Math.abs(v), this.ob); let y = y0 - v;
        if (this.os != null && y > this.os) { kresli = false; continue; } if (zrk) y = 2 * this.os! - y;
        const al = c ? Math.max(P[q + 3], plna) : P[q + 3]; if (al < .02) { kresli = false; continue; } const u = Math.round(al * 12);
        const k = OKO / (OKO - y * sn - 2 * v * cn), X = W / 2 + x * k * S, Y = H / 2 + (y * cn - 2 * v * sn) * k * S; if (kresli) g.lineTo(X, Y); else g.moveTo(X, Y); if (kresli && u !== jasno) { tah(); g.beginPath(); g.moveTo(X, Y); } sum += al; n++; jasno = u; kresli = true;
      }
      tah();
    }
  }
}
