/* The 96 lines as an instrument. Everything is made here with WebAudio, there are no sound files.
   A message plucks one string: the pitch belongs to the sender, so after a while you know who it is without looking.
   Čiara 24 is a tone you hardly hear; it goes out of tune as pressure rises and comes back when somebody is told. */

export const ZAKLAD = 110;                                                      // A2; Čiara 24 rests here
/* A minor pentatonic with one added second: any two people sound well together, an unknown account sits between the keys. */
export const TONY: Record<string, number> = {
  babka: 130.81, mama: 164.81, triedna: 146.83, trenerka: 174.61, kubo: 220, marek: 246.94, riso: 293.66,
  ela: 329.63, nina: 440, sara: 392, mina: 523.25, telefon: 196, nikto: 233.08,
};

type Uzly = { ac: AudioContext; von: GainNode; sucho: GainNode; dozvuk: GainNode };

export class Zvuk {
  private u: Uzly | null = null; private linka: { a: OscillatorNode; b: OscillatorNode; g: GainNode } | null = null;
  private napatie = 0; private struny = new Map<string, AudioBuffer>(); private spev: (() => void) | null = null; private prerusene?: () => void;
  zapnuty = true; ticho = false; private vzadu = false;
  private get mlci(): boolean { return !this.zapnuty || this.ticho || this.vzadu; }

  /* only ever called from a touch or a key */
  prebud(): void {
    if (this.u) { if (this.u.ac.state !== 'running') void this.u.ac.resume().catch(() => {}); return; }       // an iPhone also knows „interrupted“, after a call for example
    const A = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext; if (!A) return;
    try { this.u = postav(new A({ latencyHint: 'interactive' })); this.hlasitost(0); } catch { this.u = null; }
  }
  prepni(zap: boolean): void { this.zapnuty = zap; if (zap) this.prebud(); this.hlasitost(.25); }
  /* Pomoc silences everything at once, and it comes back only when the phone does */
  stis(ano: boolean): void { this.ticho = ano; this.hlasitost(ano ? .02 : .6); if (ano) this.utni(); }
  private utni(): void { if (!this.spev) return; this.spev(); this.prerusene?.(); }
  /* The phone locked, or another tab in front. A page that hums from somewhere in a pocket is the last thing a classroom needs. The clock of the
     sound stops too, so what is plucked meanwhile is thrown away: otherwise it would all sound at once when somebody comes back. */
  vPozadi(ano: boolean): void { this.vzadu = ano; const ac = this.u?.ac; if (!ac) return; if (ano) { this.utni(); void ac.suspend().catch(() => {}); } else void ac.resume().catch(() => {}); }
  private hlasitost(s: number): void { const u = this.u; if (!u) return; const g = u.von.gain, t = u.ac.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(this.zapnuty && !this.ticho ? .9 : 0, t, Math.max(.005, s / 3)); }

  /* one plucked string */
  brnkni(kto: string, sila = 1, zdvih = 1): void {
    const u = this.u; if (!u || this.mlci) return; const f = (TONY[kto] ?? TONY.nikto) * zdvih;
    const kluc = f.toFixed(2); let b = this.struny.get(kluc); if (!b) { b = strunaDoPamate(u.ac, f); this.struny.set(kluc, b); }
    prehraj(u, b, .17 * sila);
  }
  /* the child's own line: the same string, touched with a finger on it */
  poslane(): void { this.brnkni('kubo', .38, 1.5); }
  /* a page, a drawer, a switch: wood, not metal */
  tuk(sila = 1): void { const u = this.u; if (!u || this.mlci) return; tuknutie(u, sila); }
  /* a row turns over the axis */
  otoc(kto: string): void { this.brnkni(kto, .34, .5); }

  /* Čiara 24 */
  spustLinku(): void {
    const u = this.u; if (!u || this.linka) return; const { ac } = u, a = ac.createOscillator(), b = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter();
    a.type = 'sine'; b.type = 'triangle'; a.frequency.value = ZAKLAD; b.frequency.value = ZAKLAD * 2; f.type = 'lowpass'; f.frequency.value = 420; g.gain.value = 0;
    const gb = ac.createGain(); gb.gain.value = .16; a.connect(g); b.connect(gb).connect(g); g.connect(f); f.connect(u.sucho); f.connect(u.dozvuk); a.start(); b.start();
    g.gain.setTargetAtTime(.02, ac.currentTime, 2.2); this.linka = { a, b, g };
  }
  napni(k: number): void {
    this.napatie = k; const l = this.linka, u = this.u; if (!l || !u) return; const t = u.ac.currentTime;
    l.a.frequency.setTargetAtTime(ZAKLAD * (1 - .012 * k), t, .5); l.b.frequency.setTargetAtTime(ZAKLAD * 2 * (1 + .034 * k), t, .5); l.g.gain.setTargetAtTime(.02 + .018 * k, t, .6);
  }
  /* somebody was told: the tone finds its place and a fifth opens above it */
  uvolni(): void { this.napni(0); const u = this.u; if (!u || this.mlci) return; [220, 329.63, 440].forEach((f, i) => prehraj(u, strunaDoPamate(u.ac, f, 3.4), .07, i * .16)); }
  stlm(s = 1.6): void { const l = this.linka, u = this.u; if (!l || !u) return; this.linka = null; const t = u.ac.currentTime; l.g.gain.cancelScheduledValues(t); l.g.gain.setTargetAtTime(0, t, s / 3); l.a.stop(t + s * 2); l.b.stop(t + s * 2); }
  zahraj(koniec?: () => void): void { const u = this.u; setTimeout(() => koniec?.(), 7000); if (!u || this.mlci) return; for (const [f, o] of ELIN_RIADOK) { const k = `g${f}`; let b = this.struny.get(k); if (!b) { b = strunaDoPamate(u.ac, f, 3); this.struny.set(k, b); } prehraj(u, b, .13, o); } }
  get jeNapata(): number { return this.napatie; }

  /* Nina's seven seconds from the bathroom: a hummed tune of our own with one note that did not come out. When Pomoc or a locked phone cuts it short, whoever draws it on the screen is told */
  zaspievaj(prerusene?: () => void): () => void {
    const u = this.u; if (!u || this.mlci) return () => {};
    this.prerusene = prerusene; const stop = spev(u, NININ_SPEV), dvere = KLOPANIE.map(o => setTimeout(() => { if (this.spev) klopnutie(u); }, o * 1000)); void dvere; this.spev = () => { stop(); this.spev = null; }; return this.spev;
  }
}

/* Ela's fourth line: a broken chord on the same strings, a little slower where she waits for Nina */
export const ELIN_RIADOK: [number, number][] = [[196, 0], [293.66, .42], [392, .84], [493.88, 1.26], [440, 1.7], [329.63, 2.2], [246.94, 2.62], [329.63, 3.04], [392, 3.5], [440, 4.2], [293.66, 5], [196, 5.5]];
export const KLOPANIE = [6.02, 6.2, 6.38];                                       // her mother at the door

/* tone in Hz, start and length in seconds, how far off it is in cents */
export interface Tonik { f: number; o: number; d: number; mimo?: number }
export const NININ_SPEV: Tonik[] = [
  { f: 392, o: 0, d: .62 }, { f: 440, o: .66, d: .3 }, { f: 493.88, o: .98, d: .92 }, { f: 440, o: 1.98, d: .42 }, { f: 392, o: 2.42, d: .42 },
  { f: 587.33, o: 2.92, d: 1.02, mimo: -64 }, { f: 493.88, o: 4.02, d: .5 }, { f: 440, o: 4.56, d: .5 }, { f: 392, o: 5.12, d: 1.5 },
];

export function postav(ac: BaseAudioContext & { destination: AudioNode }): Uzly {
  const von = ac.createGain(), sucho = ac.createGain(), dozvuk = ac.createGain(), k = ac.createConvolver(), lim = ac.createDynamicsCompressor();
  lim.threshold.value = -14; lim.ratio.value = 6; k.buffer = miestnost(ac); sucho.gain.value = 1; dozvuk.gain.value = .34;
  sucho.connect(von); dozvuk.connect(k).connect(von); von.connect(lim).connect(ac.destination); von.gain.value = 0;
  return { ac: ac as AudioContext, von, sucho, dozvuk };
}
/* still water in a large dark room */
function miestnost(ac: BaseAudioContext): AudioBuffer {
  const n = Math.floor(ac.sampleRate * 2.4), b = ac.createBuffer(2, n, ac.sampleRate); let s = 7;
  const r = (): number => { s = (s * 16807) % 2147483647; return s / 1073741823.5 - 1; };
  for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let y = 0; for (let i = 0; i < n; i++) { const t = i / n; y += (r() - y) * mixf(.55, .06, t); d[i] = y * Math.pow(1 - t, 2.6) * (i < 400 ? i / 400 : 1); } }
  return b;
}
const mixf = (a: number, b: number, t: number): number => a + (b - a) * t;
/* Karplus–Strong: a string made of a short noise and an average, plucked softly and near its middle */
export function strunaDoPamate(ac: BaseAudioContext, f: number, dlzka = 2.6): AudioBuffer {
  const sr = ac.sampleRate, n = Math.floor(sr * dlzka), b = ac.createBuffer(1, n, sr), d = b.getChannelData(0), P = sr / f, L = Math.floor(P), frac = P - L, k = new Float32Array(L + 2); let s = Math.floor(f * 97) + 1, y = 0;
  for (let i = 0; i < L; i++) { s = (s * 16807) % 2147483647; const w = s / 1073741823.5 - 1; y += (w - y) * .22; k[i] = y * Math.sin(Math.PI * i / L); }
  const utlm = Math.pow(.0012, 1 / (f * dlzka)), jas = .5; let p = 0, zv = 0;
  for (let i = 0; i < n; i++) { const a = k[p], c = k[(p + 1) % L], x = a + (c - a) * frac; const o = (x * (1 - jas * .5) + zv * jas * .5) * utlm; zv = x; k[p] = o; p = (p + 1) % L; d[i] = o * (i < 60 ? i / 60 : 1); }
  let m = 0; for (let i = 0; i < n; i++) m = Math.max(m, Math.abs(d[i])); if (m) for (let i = 0; i < n; i++) d[i] *= Math.min(1, (n - i) / (sr * .3)) / m;
  return b;
}
function prehraj(u: Uzly, b: AudioBuffer, sila: number, za = 0): void {
  const z = u.ac.createBufferSource(), g = u.ac.createGain(); z.buffer = b; g.gain.value = sila; z.connect(g); g.connect(u.sucho); g.connect(u.dozvuk); z.start(u.ac.currentTime + za);
}
function tuknutie(u: Uzly, sila: number): void {
  const o = u.ac.createOscillator(), g = u.ac.createGain(), t = u.ac.currentTime; o.type = 'sine'; o.frequency.setValueAtTime(210, t); o.frequency.exponentialRampToValueAtTime(88, t + .05);
  g.gain.setValueAtTime(.05 * sila, t); g.gain.exponentialRampToValueAtTime(.0001, t + .09); o.connect(g).connect(u.sucho); o.start(t); o.stop(t + .1);
}
function klopnutie(u: Uzly): void {
  const o = u.ac.createOscillator(), g = u.ac.createGain(), t = u.ac.currentTime; o.type = 'triangle'; o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(62, t + .06);
  g.gain.setValueAtTime(.13, t); g.gain.exponentialRampToValueAtTime(.0001, t + .13); o.connect(g); g.connect(u.sucho); g.connect(u.dozvuk); o.start(t); o.stop(t + .15);
}
export function spev(u: Uzly, noty: readonly Tonik[]): () => void {
  const { ac } = u, t0 = ac.currentTime + .06, g = ac.createGain(), hlas = ac.createOscillator(), vibr = ac.createOscillator(), gv = ac.createGain(), k = noty.at(-1)!, dl = k.o + k.d + .3;
  const vlna = ac.createPeriodicWave(new Float32Array([0, 0, 0, 0, 0, 0]), new Float32Array([0, 1, .42, .2, .08, .03])); hlas.setPeriodicWave(vlna); vibr.frequency.value = 5.3; gv.gain.value = 0; vibr.connect(gv).connect(hlas.detune); g.gain.value = 0;
  const f1 = ac.createBiquadFilter(), f2 = ac.createBiquadFilter(); f1.type = 'peaking'; f1.frequency.value = 480; f1.Q.value = 1.4; f1.gain.value = 9; f2.type = 'lowpass'; f2.frequency.value = 1700;
  hlas.connect(f1).connect(f2).connect(g); const s = ac.createGain(); s.gain.value = .55; g.connect(s).connect(u.sucho); g.connect(u.dozvuk);
  for (const n of noty) {
    const a = t0 + n.o, z = a + n.d, f = n.f * Math.pow(2, (n.mimo ?? 0) / 1200);
    hlas.frequency.setTargetAtTime(f, a, .028); if (n.mimo) hlas.frequency.setTargetAtTime(f * 1.012, a + n.d * .62, .1);          // she hears it and tries to climb back
    g.gain.setTargetAtTime(.12, a, .04); g.gain.setTargetAtTime(.035, z - .08, .05); gv.gain.setTargetAtTime(n.d > .7 ? 16 : 3, a + .25, .15);
  }
  g.gain.setTargetAtTime(0, t0 + k.o + k.d, .09); hlas.start(t0); vibr.start(t0); hlas.stop(t0 + dl); vibr.stop(t0 + dl);
  return () => { const t = ac.currentTime; g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(0, t, .04); try { hlas.stop(t + .3); vibr.stop(t + .3); } catch { /* already over */ } };
}
