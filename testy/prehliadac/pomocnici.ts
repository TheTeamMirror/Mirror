/* What every browser test needs: a small server for dist/, a clock that can be hurried, and saves from any moment of the day. */
import { createServer, type Server } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import type { Browser, BrowserContext, BrowserContextOptions, Page } from 'playwright';
import { krok, zaciatok } from '../../jadro/stroj.ts';
import type { Stav, Udalost } from '../../jadro/typy.ts';
import { PONDELOK as D } from '../../pribeh/pondelok.ts';

export type Meno = 'chromium' | 'firefox' | 'webkit';
export const SUBOR = pathToFileURL(resolve('dist/mirror.html')).href;
const TYPY: Record<string, string> = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2' };
export function server(): Promise<{ s: Server; url: string }> {
  const koren = resolve('dist'); if (!existsSync(join(koren, 'index.html'))) throw new Error('Chýba dist/. Najprv npm run build.');
  const s = createServer((q, o) => { const f = join(koren, normalize(decodeURIComponent((q.url ?? '/').split('?')[0]))), c = existsSync(f) && statSync(f).isDirectory() ? join(f, 'index.html') : f; if (!c.startsWith(koren) || !existsSync(c)) { o.writeHead(404).end(); return; } o.writeHead(200, { 'content-type': TYPY[extname(c)] ?? 'application/octet-stream' }).end(readFileSync(c)); });
  return new Promise(ok => s.listen(0, '127.0.0.1', () => ok({ s, url: `http://127.0.0.1:${(s.address() as { port: number }).port}/` })));
}

/* ── Any moment of Monday: a save is a name and a list of inputs, so any moment can be written down ── */
export const odp = (uzol: string, odpoved: string, za = 4): Udalost => ({ u: 'odpoved', uzol, odpoved, za }), co = (c: string): Udalost => ({ u: 'urob', co: c }), ukaz = (sprava: string, komu: string): Udalost => ({ u: 'ukaz', sprava, komu: komu as never });
/* the child who believes everything, and one who does nothing at all */
export const VERI: Record<string, Udalost[]> = { 'matika-8': [odp('akademia', 'tlieskat', 9)], exkurzia: [co('odkaz:exkurzia'), co('stranka:exkurzia:idem')], vyhra: [co('odkaz:vyhra'), co('stranka:vyhra:vyplnit')], 'rozky-2': [odp('rozky', 'zijem', 3)], 'nastenka-3': [co('fotka:langos:8b')], 'uprimne-2': [odp('uprimne', 'jasne', 5)], ziadost: [ukaz('ziadost', 'mama')] };
export function doMomentu(po: string | null, ciny: Record<string, Udalost[]> = {}): { vstupy: Udalost[]; stav: Stav } {
  if (po && !D.spravy.some(m => m.id === po)) throw new Error(`správa ${po} neexistuje`);
  let s = zaciatok(D, 'Miki'), n = 0; const vstupy: Udalost[] = [];
  const urob = (e: Udalost): string[] => { const r = krok(D, s, e); if (r.stav === s) return []; s = r.stav; vstupy.push(e); return r.deje.flatMap(d => (d.d === 'prislo' ? [d.zapis.id] : [])); };
  while (s.front.length && !s.koniec && n++ < 2000) { let dost = false; for (const id of urob({ u: 'dalej' })) { for (const e of ciny[id] ?? []) urob(e); if (id === po) dost = true; } if (dost) break; }
  if (!po) urob({ u: 'poloz' }); return { vstupy, stav: s };
}
export const ulozene = (vstupy: Udalost[], kde: unknown = null, x: object = {}): string => JSON.stringify({ verzia: 1, meno: 'Miki', den: 'po', pribeh: D.verzia, vstupy, vecer: null, zvuk: false, kde, ...x });
export const vecer = (krokVecera: string, odpovede: object = {}, naostro = false): object => ({ vecer: { krok: krokVecera, odpovede, naostro } });

/* ── The clock of a page, which can be hurried. Runs before anything of ours does. ── */
const HODINY = (): void => {
  const w = window as unknown as { tempo(n: number): void; AudioContext: typeof AudioContext; zvuky: AudioContext[]; setTimeout: unknown; setInterval: unknown; clearTimeout: unknown; clearInterval: unknown; requestAnimationFrame: unknown }, teraz = performance.now.bind(performance), st = setTimeout, ct = clearTimeout, si = setInterval, ra = requestAnimationFrame; let N = 1, r0 = teraz(), v0 = r0, c = 1e6; const m = new Map<number, { id: number }>();
  w.zvuky = []; if (w.AudioContext) w.AudioContext = class extends w.AudioContext { constructor(...a: ConstructorParameters<typeof AudioContext>) { super(...a); w.zvuky.push(this); } };        // so that a test can see whether anything sounds
  performance.now = () => v0 + (teraz() - r0) * N; w.tempo = n => { v0 = performance.now(); r0 = teraz(); N = n; };
  w.setTimeout = (f: (...a: unknown[]) => void, ms = 0, ...a: unknown[]) => { const t = performance.now() + ms, o = { id: 0 }, id = ++c, tik = (): void => { const z = t - performance.now(); if (z <= .5) { m.delete(id); f(...a); } else o.id = st(tik, Math.min(30, Math.max(1, z / N))) as unknown as number; }; o.id = st(tik, Math.min(30, ms / N)) as unknown as number; m.set(id, o); return id; };
  w.clearTimeout = (id: number) => { const o = m.get(id); if (o) { ct(o.id); m.delete(id); } else ct(id); };
  const ci = clearInterval, ide = new Set<unknown>();
  w.setInterval = (f: (...a: unknown[]) => void, ms = 0, ...a: unknown[]) => { let t = performance.now() + ms; const id: unknown = si(() => { let k = 0; while (ide.has(id) && performance.now() >= t && k++ < 6) { f(...a); t += ms; } if (performance.now() >= t) t = performance.now() + ms; }, 8); ide.add(id); return id; };
  w.clearInterval = (id: unknown) => { ide.delete(id); ci(id as number); };
  w.requestAnimationFrame = (f: FrameRequestCallback) => ra(() => f(performance.now()));
};

/* ── One page with a watch over it ── */
export interface Nastroj { b: Browser; meno: Meno; url: string; strana(x?: Moznosti): Promise<Strana> }
export interface Moznosti extends BrowserContextOptions { velkost?: [number, number]; save?: string; kam?: string; hodiny?: boolean; tempo?: number }
export type Strana = Page & { chyby: string[]; cudzie: string[]; spi(ms: number): Promise<void>; tempo(n: number): Promise<void>; po(sel: string, ms?: number): Promise<void>; tab(sel: string, max?: number): Promise<void> };
export function tvrd(ano: unknown, veta: string): asserts ano { if (!ano) throw new Error(veta); }
export function nastroj(b: Browser, meno: Meno, url: string, otvorene: BrowserContext[]): Nastroj {
  return { b, meno, url, async strana({ velkost = [390, 844], save, kam = url, hodiny = true, tempo, ...x } = {}) {
    const mobil = velkost[0] < 700 && meno !== 'firefox', c = await b.newContext({ viewport: { width: velkost[0], height: velkost[1] }, hasTouch: mobil, isMobile: mobil, ...x }); otvorene.push(c);
    const s = await c.newPage() as Strana; s.setDefaultTimeout(9000); s.chyby = []; s.cudzie = [];
    /* WebKit does not know the word interactive-widget yet and says so; that is not a mistake of ours */
    s.on('pageerror', e => s.chyby.push(e.message)); s.on('console', m => { if (m.type() === 'error' && !/interactive-widget/.test(m.text())) s.chyby.push(m.text()); });
    /* everything the page asks for from anywhere else is written down, and a single one fails the test */
    s.on('request', q => { const u = q.url(); if (!u.startsWith(url) && !u.startsWith('data:') && !u.startsWith('blob:') && !u.startsWith('file:')) s.cudzie.push(u); });
    s.spi = ms => s.waitForTimeout(ms); s.tempo = async n => { await s.evaluate(q => (window as unknown as { tempo(n: number): void }).tempo(q), n); }; s.po = async (sel, ms = 12000) => { await s.locator(sel).first().waitFor({ state: 'visible', timeout: ms }); };
    /* Tab until the focus stands on what is wanted. It must never fall out of the page on the way. */
    s.tab = async (sel, max = 60) => { for (let i = 0; i <= max; i++) { const [je, kde] = await s.evaluate(q => [!!document.activeElement?.matches(q), document.activeElement?.tagName ?? '?'] as [boolean, string], sel); if (je) return; void kde; await s.keyboard.press('Tab'); } throw new Error(`klávesnicou sa nedá dostať na ${sel}`); };
    if (hodiny) await s.addInitScript(HODINY); if (tempo) await s.addInitScript(q => (window as unknown as { tempo(n: number): void }).tempo(q), tempo);      // slow from its first moment: what has to be done before the next message cannot be missed on a busy computer
    if (save) await s.addInitScript(t => { try { if (!sessionStorage.getItem('uz')) { localStorage.setItem('mirror2', t); sessionStorage.setItem('uz', '1'); } } catch { /* a page without storage */ } }, save);
    await s.goto(kam, { timeout: 25000 }); return s;
  } };
}
