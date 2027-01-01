/* Hladina 2: WebGL2. From Appendix A of the brief, extended with a fade along each line (P.w), a glow that follows
   Čiara 24 and formations that write into one shared point instead of allocating sixteen thousand of them a frame. */
import { F, JAVISKO as J, M, N, cl, mix, type Bod, type MenoTvaru, type Tvar } from './tvary.ts';
import { RYCHLE } from './rychle.ts';

export interface Kreslic {
  cv: HTMLCanvasElement; strata: boolean;                          // the canvas; whether the graphics card has gone away
  W: number; H: number; S: number; to: MenoTvaru; k: number; t: number; tempo: number; dim: number;
  napatie: number; naklon: number; os: number | null; mx: number; my: number; ziara: number; ostrost: number; plna: number;
  P: Float32Array;                                                 // x, y, length so far, alpha of every point as last drawn
  size(): void; go(n: MenoTvaru, ms?: number): void; paint(c: string, l?: number[]): void;
  vlna(x: number, y: number, sila?: number): void; zPixelov(x: number, y: number): [number, number];
  krok(ms: number): void; kresli(): void;
}

const VS = `#version 300 es
precision highp float;precision highp sampler2D;uniform sampler2D P,L;uniform vec2 R;uniform float S,T,W,nap,tilt,os,zrk,ziara,strop,dolu;uniform vec4 V[8];uniform vec3 mys;uniform vec4 tel;uniform vec2 okr;uniform int prva;
out float ac,hw,s,al,yy;flat out vec4 far;flat out vec2 ds;
vec3 at(int i,int j){j=clamp(j,0,${M - 1});vec2 p=texelFetch(P,ivec2(j,i),0).xy;float z=0.;
  for(int n=0;n<8;n++){vec4 v=V[n];if(v.w<=0.)continue;float d=distance(p,v.xy),f=d-v.z*.62;z+=v.w*exp(-v.z*1.5)*exp(-f*f*90.)*cos(f*34.);}
  float u=float(j)/${(M - 1).toFixed(1)};z+=nap*.011*sin(u*3.14159)*sin(u*47.+float(i)*1.7+T*31.);
  vec2 m=p-mys.xy,w=m*exp(-dot(m,m)*38.)*mys.z;float h=z*.5-w.y;if(strop<.9){h=h>0.?strop*(1.-exp(-h/strop)):-dolu*(1.-exp(h/dolu));z=2.*h;}
  if(okr.y>0.){vec2 q=abs(p-tel.xy)-tel.zw+okr.x;float d=max(0.,length(max(q,0.))+min(max(q.x,q.y),0.)-okr.x),f=mix(1.,d/(d+length(vec2(w.x,h))+.8*abs(z)+1e-6),okr.y);w.x*=f;h*=f;z*=f;}
  return vec3(p.x+w.x,p.y-h,z);}
vec2 px(vec3 q){float a=q.y;if(zrk>.5){a=2.*os-q.y;q.x+=.006*sin(a*70.+T*1.3)*smoothstep(0.,.3,a-os);}
  float c=cos(tilt),n=sin(tilt),y=a*c-q.z*n,z=a*n+q.z*c,k=1.7/(1.7-z);return vec2(q.x*k,y*k)*S;}
void main(){int seg=gl_InstanceID%${M - 1},i=prva+gl_InstanceID/${M - 1},b=(gl_VertexID==2||gl_VertexID==3||gl_VertexID==5)?1:0,e=(gl_VertexID==1||gl_VertexID==4||gl_VertexID==5)?1:0;
  int j=seg+b;vec3 q=at(i,j);vec2 a=px(q),t=px(at(i,j+1))-px(at(i,j-1));t=length(t)<1e-4?vec2(1,0):normalize(t);
  vec4 A=texelFetch(P,ivec2(j,i),0);far=texelFetch(L,ivec2(0,i),0);vec4 B=texelFetch(L,ivec2(1,i),0);ds=B.xy;s=A.z*S;al=A.w;yy=zrk>.5?2.*os-q.y:q.y;
  hw=max(.5,W*.5*(far.w>.5?1.8:1.))*(ziara>0.?9.:1.);float o=hw+1.;ac=e==1?o:-o;vec2 c=a+vec2(-t.y,t.x)*ac;gl_Position=vec4(c.x*2./R.x,-c.y*2./R.y,0,1);
  if(max(al,texelFetch(P,ivec2(seg+1-b,i),0).w)<.004&&far.w<.5)gl_Position=vec4(2,2,2,1);}`;
const FS = `#version 300 es
precision highp float;in float ac,hw,s,al,yy;flat in vec4 far;flat in vec2 ds;uniform float dim,os,zrk,ziara,plna;out vec4 o;
void main(){if(os<50.&&(yy>os)!=(zrk>.5))discard;float a=ziara>0.?.42*ziara*exp(-ac*ac/(hw*hw)*5.):clamp(hw+.5-abs(ac),0.,1.);
  if(ds.y>.5){float m=mod(s,ds.x+ds.y);a*=clamp(min(m,ds.x-m)+.5,0.,1.);}
  a*=far.w>.5?max(al,plna):al*dim;if(zrk>.5)a*=.5*exp(-(yy-os)*2.4);o=vec4(far.rgb*a,a);}`;

export const BRIDLICA = '#90A1B9';
const bod: Bod = new Float64Array(3);

export class Hladina2 implements Kreslic {
  cv: HTMLCanvasElement; g: WebGL2RenderingContext; p: WebGLProgram; U: Record<string, WebGLUniformLocation | null> = {};
  to: MenoTvaru = 'still'; k = 1; ms = 1400; t = 0; tempo = 1; dim = 1; napatie = 0; naklon = 0; os: number | null = null; mx = 9; my = 9; ziara = 0; ostrost = 1; plna = .9;
  vlny: [number, number, number, number][] = [];
  P = new Float32Array(N * M * 4); Q: Float32Array | null = null; L = new Float32Array(N * 8); farba: (string | null)[] = Array(N).fill(null);
  w = 1; qw = 1; m = .3; qm = .3; st = 1; qs = 1; dl = 1; ql = 1; ob = 0; qo = 0; qd?: Tvar['dash']; cas = 0; W = 1; H = 1; S = 1; d = 1; V = new Float32Array(32); strata = false;

  constructor(cv: HTMLCanvasElement) {
    const g = cv.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true }); if (!g) throw Error('webgl2');   // none, or only pretended by the processor: the caller takes the 2D class
    this.cv = cv; this.g = g; this.p = this.priprav(); this.size();
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); this.strata = true; cv.style.visibility = 'hidden'; });       // without a context it would be a black hole in the water
    cv.addEventListener('webglcontextrestored', () => { this.U = {}; this.p = this.priprav(); this.strata = false; this.size(); this.kresli(); cv.style.visibility = ''; });
  }
  priprav(): WebGLProgram {
    const g = this.g, sh = (t: number, x: string): WebGLShader => { const h = g.createShader(t)!; g.shaderSource(h, x); g.compileShader(h); if (!g.getShaderParameter(h, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(h) ?? 'shader'); return h; };
    const p = g.createProgram()!; g.attachShader(p, sh(g.VERTEX_SHADER, VS)); g.attachShader(p, sh(g.FRAGMENT_SHADER, FS)); g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) throw Error(g.getProgramInfoLog(p) ?? 'program');
    this.p = p; g.useProgram(p); g.bindVertexArray(g.createVertexArray());
    const tx = (n: number, w: number, h: number): void => { g.activeTexture(g.TEXTURE0 + n); g.bindTexture(g.TEXTURE_2D, g.createTexture()); for (const q of [g.TEXTURE_MIN_FILTER, g.TEXTURE_MAG_FILTER]) g.texParameteri(g.TEXTURE_2D, q, g.NEAREST); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA32F, w, h, 0, g.RGBA, g.FLOAT, null); };
    tx(0, M, N); tx(1, 2, N); g.uniform1i(this.u('P'), 0); g.uniform1i(this.u('L'), 1); g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); g.clearColor(0, 3 / 255, 18 / 255, 1);
    return p;
  }
  u(n: string): WebGLUniformLocation | null { return (this.U[n] ??= this.g.getUniformLocation(this.p, n)); }
  size(): void {
    const d = this.d = Math.min(devicePixelRatio || 1, 2) * this.ostrost; this.W = innerWidth; this.H = innerHeight;
    this.cv.width = Math.round(this.W * d); this.cv.height = Math.round(this.H * d); this.S = Math.max(this.H, this.W * .5625); this.g.viewport(0, 0, this.cv.width, this.cv.height);
  }
  go(n: MenoTvaru, ms = 1400): void { if (n === this.to) return; this.Q = this.P.slice(); this.qd = (F[this.to] as Tvar).dash; this.qw = this.w; this.qm = this.m; this.qs = this.st; this.ql = this.dl; this.qo = this.ob; this.to = n; this.k = ms > 0 ? 0 : 1; this.ms = Math.max(1, ms); }
  paint(c: string, l: number[] = [24]): void { this.farba.fill(null); for (const i of l) this.farba[i] = c; this.vyfarbi(); }
  private vyfarbi(): void { for (let i = 0; i < N; i++) { const c = this.farba[i], h = c ?? BRIDLICA; for (let k = 0; k < 3; k++) this.L[i * 8 + k] = parseInt(h.slice(1 + 2 * k, 3 + 2 * k), 16) / 255; this.L[i * 8 + 3] = c ? 1 : 0; } }
  vlna(x: number, y: number, sila = .045): void { this.vlny.push([x, y, 0, Math.min(sila, .09)]); if (this.vlny.length > 8) this.vlny.shift(); }
  zPixelov(x: number, y: number): [number, number] { return naPlochu(x, y, this.W, this.H, this.S, this.naklon); }
  krok(ms: number): void {
    const s = ms / 1000; this.t += s * this.tempo; this.cas += s; this.k = Math.min(1, this.k + ms / this.ms);
    for (const v of this.vlny) v[2] += s; this.vlny = this.vlny.filter(v => v[2] < 3); this.kresli();
  }
  kresli(): void {
    if (this.strata) return;
    const { g, P, Q, L, S, d } = this, B = F[this.to] as Tvar, pol = this.k > .5; this.w = Q ? mix(this.qw, B.w, this.k) : B.w; this.m = mix(Q ? this.qm : B.mys ?? .3, B.mys ?? .3, this.k); this.st = medza(B.strop?.() ?? 1, Q ? this.qs : null, this.k); this.dl = medza(B.dolu?.() ?? 1, Q ? this.ql : null, this.k); this.ob = mix(Q ? this.qo : +(this.to === 'telefon'), +(this.to === 'telefon'), this.k); spocitaj(this.to, this.k, this.t, P, Q, !!(B.dash ?? this.qd));
    const dash = pol || !Q ? B.dash : this.qd; for (let i = 0; i < N; i++) { const D = dash?.(i); L[i * 8 + 4] = D ? D[0] * d : 0; L[i * 8 + 5] = D ? D[1] * d : 0; }
    if (this.k === 1) this.Q = null;
    g.activeTexture(g.TEXTURE0); g.texSubImage2D(g.TEXTURE_2D, 0, 0, 0, M, N, g.RGBA, g.FLOAT, P); g.activeTexture(g.TEXTURE1); g.texSubImage2D(g.TEXTURE_2D, 0, 0, 0, 2, N, g.RGBA, g.FLOAT, L);
    const f = (n: string, v: number): void => g.uniform1f(this.u(n), v); g.uniform2f(this.u('R'), this.cv.width, this.cv.height);
    f('S', S * d); f('T', this.cas); f('W', this.w * d * Math.max(1, S / 1300)); f('nap', this.napatie); f('tilt', this.naklon); f('dim', this.dim); f('strop', this.st); f('dolu', this.dl); f('os', this.os ?? 99); f('plna', Math.max(this.plna, .95 * this.ziara)); g.uniform3f(this.u('mys'), this.mx, this.my, this.m); g.uniform4f(this.u('tel'), J.telefon.x, J.telefon.y, J.telefon.w, J.telefon.h); g.uniform2f(this.u('okr'), J.telefon.r, this.ob);
    this.V.fill(0); this.vlny.forEach((v, i) => this.V.set(v, i * 4)); g.uniform4fv(this.u('V'), this.V); g.clear(g.COLOR_BUFFER_BIT);
    const kresli = (prva: number, n: number): void => { g.uniform1i(this.u('prva'), prva); g.drawArraysInstanced(g.TRIANGLES, 0, 6, (M - 1) * n); };
    for (const z of this.os == null ? [0] : [0, 1]) { f('zrk', z); if (this.ziara > .01) { f('ziara', this.ziara); this.farba.forEach((c, i) => { if (c) kresli(i, 1); }); } f('ziara', 0); kresli(0, N); }
  }
}

/* Where there are words above a line and below it, nothing pushes it into them: not a ripple, not tension, not a finger.
   Between two formations the limit changes by ratio, so a ripple on its way is not cut off. */
export const medza = (b: number, od: number | null, k: number): number => (od == null || k >= 1 ? b : Math.exp(mix(Math.log(od), Math.log(b), k)));
export const zdvih = (h: number, strop: number, dolu: number): number => (strop > .9 ? h : h > 0 ? strop * (1 - Math.exp(-h / strop)) : -dolu * (1 - Math.exp(h / dolu)));

/* Around the phone nothing pushes a line further than it has room: how much of a push of this size is left at this distance from its edge.
   d / (d + push) is always less than the way there, and a line that was nearer stays nearer, so they only crowd together in front of it. */
export const odTelefonu = (x: number, y: number): number => { const T = J.telefon, a = Math.abs(x - T.x) - T.w + T.r, b = Math.abs(y - T.y) - T.h + T.r; return Math.hypot(Math.max(a, 0), Math.max(b, 0)) + Math.min(Math.max(a, b), 0) - T.r; };
export const okolo = (x: number, y: number, sila: number, ob: number): number => { if (!ob) return 1; const d = Math.max(0, odTelefonu(x, y)); return mix(1, d / (d + sila + 1e-6), ob); };

/* every point of every line for one frame; while a formation changes, from wherever the lines were. The length along a line is needed for dashes only. */
export function spocitaj(to: MenoTvaru, k: number, t: number, P: Float32Array, Q: Float32Array | null, dlzka = false): void {
  const B = F[to] as Tvar, cele = RYCHLE[to]; if (cele) cele(t, P); else poBodoch(B, t, P);
  for (let i = 0, n = 0; i < N; i++) {
    const u = i / (N - 1), q = cl(k * 1.6 - u * .6), e = q * q * q * (q * (q * 6 - 15) + 10), a = B.a(i, u), koniec = n + M * 4;
    if (Q && e < 1) for (; n < koniec; n += 4) { P[n] = mix(Q[n], P[n], e); P[n + 1] = mix(Q[n + 1], P[n + 1], e); P[n + 3] = mix(Q[n + 3], P[n + 3] * a, e); }
    else for (; n < koniec; n += 4) P[n + 3] *= a;
    if (dlzka) for (let m = koniec - M * 4, s = 0; m < koniec; m += 4) { if (m > koniec - M * 4) s += Math.hypot(P[m] - P[m - 4], P[m + 1] - P[m - 3]); P[m + 2] = s; }
  }
}
export function poBodoch(B: Tvar, t: number, P: Float32Array): void {
  for (let i = 0, n = 0; i < N; i++) for (let j = 0; j < M; j++, n += 4) { bod[2] = 1; B.p(i, i / (N - 1), j / (M - 1), t, bod); P[n] = bod[0]; P[n + 1] = bod[1]; P[n + 3] = bod[2]; }
}

/* The surface leans away by `naklon`, seen from 1.7 S. The phone is laid on the same plane in CSS, so both must agree. */
export const OKO = 1.7;
export function naPlochu(x: number, y: number, W: number, H: number, S: number, naklon: number): [number, number] {
  const X = (x - W / 2) / S, Y = (y - H / 2) / S, c = Math.cos(naklon), n = Math.sin(naklon), a = Y * OKO / (OKO * c + Y * n);
  return [X * (OKO - a * n) / OKO, a];
}
export function zPlochy(x: number, y: number, W: number, H: number, S: number, naklon: number): [number, number] {
  const k = OKO / (OKO - y * Math.sin(naklon)); return [W / 2 + x * k * S, H / 2 + y * Math.cos(naklon) * k * S];
}
