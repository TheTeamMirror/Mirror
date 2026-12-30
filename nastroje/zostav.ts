/* The build. First the story is read by the validator; one problem in the text and nothing is built.
   Then dist/ for a server and dist/mirror.html, one file that opens with a double click and needs nothing else. */
import { gzipSync } from 'node:zlib';
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { build } from 'vite';
import { skontroluj } from '../jadro/kontrola.ts';
import { PONDELOK } from '../pribeh/pondelok.ts';
import { KTO } from '../app/kto.ts';

const ROZPOCET = 350 * 1024;                                                     // compressed JavaScript, from the brief
const koniec = (veta: string): never => { console.error(`\n✗ ${veta}`); process.exit(1); };
const chyby = [PONDELOK].flatMap(d => skontroluj(d).map(c => `${d.nazov}: ${c}`)); if (chyby.length) koniec(`Príbeh sa nedá postaviť:\n  ${chyby.join('\n  ')}`);
console.log('príbeh v poriadku'); await build({ logLevel: 'warn' });

const D = 'dist', subory = readdirSync(D, { recursive: true }).map(String).filter(f => statSync(join(D, f)).isFile() && !f.endsWith('mirror.html')), kb = (n: number): string => `${(n / 1024).toFixed(1)} kB`;
const js = subory.filter(f => f.endsWith('.js')), css = subory.filter(f => f.endsWith('.css')), pisma = subory.filter(f => f.endsWith('.woff2')), text = (f: string): string => readFileSync(join(D, f), 'utf8');
const stlacene = js.reduce((s, f) => s + gzipSync(readFileSync(join(D, f)), { level: 9 }).length, 0); if (stlacene > ROZPOCET) koniec(`JavaScript má ${kb(stlacene)}, smie mať ${kb(ROZPOCET)}`);

/* nothing in the finished product may point at the internet, except the slide's address, which is only text, and Pomoc */
const SMIE = [/^https:\/\/apple-vyhra\.sk\/ab49bZ$/, /^http:\/\/www\.w3\.org\//, /^https:\/\/\$\{/, /^https:\/\/$/];
for (const f of [...js, ...css, 'index.html']) for (const [a] of text(f).matchAll(/(?:https?|wss?):\/\/[^\s"'`<>)\\]*/g)) if (!SMIE.some(r => r.test(a)) && !(KTO.kontakt && a.includes(KTO.kontakt))) koniec(`${f} ukazuje von: ${a}`);

/* one file: styles, letters and code inside, in the same order as the page loads them */
const pismo = (s: string): string => s.replace(/url\((["']?)(?:\.\/|\/)?(?:assets\/)?([\w.-]+\.woff2)\1\)/g, (_, __, f: string) => `url(data:font/woff2;base64,${readFileSync(join(D, 'assets', f)).toString('base64')})`);
let html = text('index.html'), n = 0;
html = html.replace(/<link rel="stylesheet"[^>]*href="\.\/([^"]+)"[^>]*>/g, (_, f: string) => { n++; return `<style>${pismo(text(f))}</style>`; });
html = html.replace(/<script type="module"[^>]*src="\.\/([^"]+)"[^>]*><\/script>/g, (_, f: string) => { n++; return `<script type="module">${text(f).replace(/<\/(script)/gi, '<\\/$1')}</script>`; }).replace(/<link rel="modulepreload"[^>]*>/g, '');
if (n < 2 || /(?:src|href)="\.\//.test(html) || /url\((?!data:|["']?#)/.test(html.match(/<style>[\s\S]*?<\/style>/)?.[0] ?? '')) koniec('mirror.html nie je samostatný');
writeFileSync(join(D, 'mirror.html'), html);
console.log(`JavaScript ${kb(stlacene)} stlačený (smie ${kb(ROZPOCET)}) · štýly ${kb(css.reduce((s, f) => s + gzipSync(text(f)).length, 0))} · písma ${kb(pisma.reduce((s, f) => s + statSync(join(D, f)).size, 0))}\ndist/index.html pre server · dist/mirror.html ${kb(Buffer.byteLength(html))}, stačí otvoriť`);
if (!KTO.meno || !KTO.kontakt) console.log('! V app/kto.ts chýba, kto za Mirrorom stojí a kam sa dá napísať. Bez toho ho škole nedávajte.');
