/* The finished build in three real browsers. Every test in every browser is its own job; six run side by side, but only two of them in
   Firefox, which draws without the graphics card here and starves when there are more.
     npm run prehliadac                 everything
     npm run prehliadac -- klavesnica   only what has this in its name (also: firefox, webkit, chromium)
   Needs dist/ (npm run build), Chrome from this computer, and Firefox and WebKit from Playwright: PLAYWRIGHT_BROWSERS_PATH=0 npx
   playwright install firefox webkit. The 0 puts them into node_modules, where every program can see them. */
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import type { Browser, BrowserContext, Locator } from 'playwright';
import { PONDELOK as D } from '../../pribeh/pondelok.ts';
import { SUBOR, VERI, doMomentu, nastroj, server, tvrd, ukaz, ulozene, vecer, type Meno, type Nastroj, type Strana } from './pomocnici.ts';

if (existsSync('node_modules/playwright-core/.local-browsers')) process.env.PLAYWRIGHT_BROWSERS_PATH ??= '0';
const { chromium, firefox, webkit } = await import('playwright');

type Test = { nazov: string; kde?: Meno[]; ms?: number; f(n: Nastroj): Promise<string | void> };
const text = (id: string): string => D.spravy.find(m => m.id === id)!.text.split('\n')[0], koniecDna = doMomentu(null, VERI), VECER = koniecDna.vstupy;
/* a message that begins with exactly these words: „plakala“ is not „minule plakala aj zastupkyna“ */
const vidno = (s: Strana, t: string): Locator => s.locator('.sprava .bub > span:not(.len-citac)', { hasText: new RegExp(`^\\s*${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+')}`) }).last();
/* the upper edge of a bubble, in the middle: no letters, no link, no round corner on any size of screen */
const naBublinu = async (b: Locator): Promise<void> => { const r = (await b.boundingBox())!; await b.click({ position: { x: r.width / 2, y: Math.max(2, r.height * .05) } }); await b.page().waitForTimeout(PO_TUKNUTI); };      // and a moment to see what has opened, as anybody would
const kluc = (s: Strana, k: string, n = 1): Promise<void> => (async () => { for (let i = 0; i < n; i++) await s.keyboard.press(k); })();
const druh = (s: Strana): Promise<string> => s.evaluate(() => { const v = document.querySelector<HTMLElement>('.vecer'); return v ? `vecer:${v.dataset.krok}` : document.querySelector('.telefon') ? 'telefon' : 'prvy'; });
/* two quick taps are one, so for a moment after every change the evening takes no notice of the finger; the tests must not be quicker than it is */
const PO_TUKNUTI = 420, PO_NAOSTRO = 700;
/* In Späť the messages fall one after another, and then the phone comes. If it does not, the page itself says where it stopped. */
async function kymSpadnu(s: Strana): Promise<void> {
  await s.tempo(5); try { await s.po('.telefon', 32000); } catch { throw new Error(`telefón po Späť neprišiel: ${await s.evaluate(() => JSON.stringify({ spat: [...document.querySelectorAll('.spat>*')].map(e => e.className), hodiny: document.querySelector('.spadne-cas')?.textContent ?? null, posun: document.querySelector<HTMLElement>('.spadne-stlp')?.style.transform ?? null, skryte: document.hidden }))}`); } await s.tempo(1);
}
/* the way on in the evening. Where nothing moves, what a stranger has is a second page of the same scene; it must say at once that nobody is to blame, and who can help */
async function dalej(s: Strana): Promise<void> {
  await s.spi(PO_TUKNUTI); const k = (await druh(s)).slice(6), druha = await s.locator('.vidno-cudzie[hidden]').count(), tl = s.locator('.vecer-dole .tl').last(); await tl.click();
  if (druha) {
    await s.po('.vidno-cudzie h2'); const [prva, pomoc, vina, zamer] = await s.evaluate(() => { const r = document.querySelector('.vidno-druhy button')!.getBoundingClientRect(); return [document.querySelector('.vidno-hlava')!.checkVisibility(), r.top > 0 && r.bottom < innerHeight, /Nie\sje\sto\stvoja\svina/.test(document.querySelector('.vidno-druhy')!.textContent!), !!document.activeElement?.closest('.vidno-druhy')]; });
    tvrd(!prva && pomoc && vina && zamer, `druhá strana v „vidno“: prvá ostala ${prva}, pomoc na obrazovke ${pomoc}, vina ${vina}, zameranie ${zamer}`); await s.spi(PO_TUKNUTI); await tl.click();
  }
  await s.waitForFunction(q => document.querySelector<HTMLElement>('.vecer')?.dataset.krok !== q, k);
}
const pocka = async (s: Strana, f: () => boolean, co: string, ms = 20000): Promise<void> => { await s.waitForFunction(f, null, { timeout: ms, polling: 60 }).catch(() => { throw new Error(`nedočkal sa: ${co}`); }); };

/* what the eye would catch at once: a page that scrolls sideways, a button outside the screen, a word cut in half, letters too small,
   and what only an eye used to Slovak would: a line that begins with a full stop or ends with a lone „v“, and „nie“ torn from „je“ */
const pohlad = (s: Strana): Promise<string[]> => s.evaluate(() => {
  const zle: string[] = [], W = innerWidth, H = innerHeight, meno = (e: Element): string => `${e.tagName.toLowerCase()}.${String(e.className).split(' ')[0]} „${(e.textContent ?? '').trim().slice(0, 30)}“`;
  if (document.documentElement.scrollWidth > W + 1) zle.push(`stránka sa posúva do strany: ${document.documentElement.scrollWidth} > ${W}`);
  const vidno = (e: Element): boolean => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && !e.closest('.odchod,[hidden],.len-citac,.odlesk,.slovo-odlesk') && (e as HTMLElement).checkVisibility({ opacityProperty: true, visibilityProperty: true }); };
  for (const b of document.querySelectorAll('button,a,input')) {
    if (!vidno(b) || b.matches('.hrot,.drz,.zrkadlo,.os-vstup')) continue; const r = b.getBoundingClientRect(), vPosuve = b.closest('.obraz,.rozhovor,.panel,.strana,.scena,.k-okno,.zaznam');
    if (r.right > W + 1 || r.left < -1) zle.push(`mimo obrazovky do strany: ${meno(b)}`); if (!vPosuve && (r.bottom > H + 1 || r.top < -1)) zle.push(`mimo obrazovky: ${meno(b)} ${Math.round(r.top)}–${Math.round(r.bottom)} z ${H}`);
    if (Math.min(r.width, r.height) < 24) zle.push(`malý cieľ ${Math.round(r.width)}×${Math.round(r.height)}: ${meno(b)}`);
  }
  const h = document.querySelector('.hodiny')?.getBoundingClientRect(); if (h) for (const d of document.querySelectorAll('.den .dnes')) { const r = d.getBoundingClientRect(); if (Number(getComputedStyle(d).opacity) > .5 && r.left < h.right && r.right > h.left) zle.push('dátum leží cez hodiny'); }
  for (const e of document.querySelectorAll('.telefon *,.vecer *,.ram *,.strana *')) {
    if (!vidno(e) || ![...e.childNodes].some(u => u.nodeType === 3 && u.textContent!.trim())) continue; const cs = getComputedStyle(e), h = e as HTMLElement;
    if (cs.overflow === 'hidden' && cs.textOverflow !== 'ellipsis' && /^(none|)$/.test(cs.getPropertyValue('-webkit-line-clamp')) && (h.scrollWidth > h.clientWidth + 2 || h.scrollHeight > h.clientHeight + 6) && h.clientWidth > 4) zle.push(`orezaný text: ${meno(e)}`);
    if (parseFloat(cs.fontSize) < 12.5) zle.push(`písmo ${cs.fontSize}: ${meno(e)}`);
  }
  const slova = new Map<Element, { t: string; r: DOMRect; k: DOMRect }[]>(), q = document.createRange(), chod = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let u = chod.nextNode() as Text | null; u; u = chod.nextNode() as Text | null) {
    if (!u.data.trim() || !vidno(u.parentElement!) || u.parentElement!.closest('.zaznam,style,script')) continue; let b: Element = u.parentElement!; while (/^inline/.test(getComputedStyle(b).display)) b = b.parentElement!;
    for (const m of u.data.matchAll(/[^\s\u00a0]+/g)) { q.setStart(u, m.index); q.setEnd(u, m.index + 1); const r = q.getBoundingClientRect(); q.setStart(u, m.index + m[0].length - 1); q.setEnd(u, m.index + m[0].length); if (r.width) slova.set(b, [...slova.get(b) ?? [], { t: m[0], r, k: q.getBoundingClientRect() }]); }
  }
  /* a word or an address is torn only when a whole line is too short for it */
  for (const [b, s] of slova) for (const x of s) if (x.r.height > 9 && x.k.top > x.r.bottom - 3 && !/^\p{Extended_Pictographic}/u.test(x.t)) { const c = document.createElement('span'); c.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap'; c.textContent = x.t; b.append(c); const sirka = c.getBoundingClientRect().width; c.remove(); if (sirka < (b as HTMLElement).clientWidth - parseFloat(getComputedStyle(b).paddingLeft) - parseFloat(getComputedStyle(b).paddingRight)) zle.push(`roztrhnuté slovo: „${x.t}“`); }
  for (const s of slova.values()) s.forEach((x, i) => { const p = s[i - 1]; if (!p || x.r.height < 10 || x.r.top < p.k.bottom - 3) return; const kde = `„${p.t}“ / „${x.t}“`;
    if (/^[.,;:!?…“)–—]/.test(x.t)) zle.push(`riadok sa začína znamienkom: ${kde}`); if (/^[(„]*[ksvzouai]$/i.test(p.t)) zle.push(`na konci riadka visí jedno písmeno: ${kde}`); if (/^[(„]*nie$/i.test(p.t) && /^(som|si|je|sme|ste|sú)(?!\p{L})/u.test(x.t)) zle.push(`roztrhnuté „nie je“: ${kde}`); });
  return [...new Set(zle)];
});

/* the prize the way it comes: in the middle of a joke, over whatever is open. Its minute runs from that moment; a page opened later finds it gone. */
async function kVyhre(strana: Nastroj['strana']): Promise<Strana> {
  const s = await strana({ save: ulozene(doMomentu('taktika-2', { exkurzia: VERI.exkurzia }).vstupy, { a: 'trieda', v: '8b' }) }); await s.po('.rozhovor'); await s.tempo(5); await s.waitForFunction(() => { const je = [...document.querySelectorAll('.oznamenie')].some(e => /iPhone/.test(e.textContent ?? '')); if (je) (window as unknown as { tempo(n: number): void }).tempo(1); return je; }, null, { timeout: 20000, polling: 40 }); await s.locator('.oznamenie', { hasText: 'iPhone' }).click(); await s.po('[data-odpocet]');      // the clock slows down in the very moment the card is there, or on a busy computer it would be gone again
  const zostava = await s.locator('[data-odpocet]').last().textContent(); tvrd(/00:[345]\d/.test(zostava!), `odpočet sa nezačal od minúty: ${zostava}`); return s;
}

/* in the evening nothing may lie over anything else: no words under the button at the bottom, under the frame, outside the window or over each other */
const prekryv = (s: Strana): Promise<string[]> => s.evaluate(() => {
  type R = { left: number; right: number; top: number; bottom: number }; const zle: string[] = [], cez = (a: R, b: R): boolean => a.left < b.right - 2 && b.left < a.right - 2 && a.top < b.bottom - 2 && b.top < a.bottom - 2, t = (e: Element): string => `„${e.textContent!.trim().replace(/\s+/g, ' ').slice(0, 26)}“`;
  const vid = (e: Element): boolean => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return r.width > 2 && r.height > 2 && c.visibility !== 'hidden' && Number(c.opacity) > .05 && !e.closest('.len-citac,[hidden],.odchod') && (!e.closest('.os-dna') || !!e.closest('.prave')); }, kraje = (sel: string): R[] => [...document.querySelectorAll(sel)].filter(vid).map(e => e.getBoundingClientRect()), posuv = (e: Element): boolean => { for (let u = e.parentElement; u; u = u.parentElement) if (/auto|scroll/.test(getComputedStyle(u).overflowY) && u.scrollHeight > u.clientHeight + 2) return true; return false; };
  /* only what can really be seen of the words: a list that scrolls hides the rest */
  const slova = [...document.querySelectorAll('.vecer .scena h2,.vecer .scena p,.vecer .scena button,.vecer .scena b,.vecer .scena li,.vecer .prave q')].filter(vid).map(e => { const g = document.createRange(); g.selectNodeContents(e); const q = g.getBoundingClientRect(), r = { left: q.left, right: q.right, top: q.top, bottom: q.bottom }; for (let u = e.parentElement; u && u !== document.body; u = u.parentElement) if (getComputedStyle(u).overflowY !== 'visible') { const c = u.getBoundingClientRect(); r.top = Math.max(r.top, c.top); r.bottom = Math.min(r.bottom, c.bottom); } return { e, r }; }).filter(x => x.r.bottom - x.r.top > 3), ram = kraje('#ram button'), dole = kraje('.vecer-dole .tl');
  if (!slova.length && !document.querySelector('.os-dna')) zle.push('na obrazovke nie je ani slovo'); slova.forEach(({ e, r }, i) => { if (ram.some(q => cez(r, q))) zle.push(`pod rámom: ${t(e)}`); if (dole.some(q => cez(r, q))) zle.push(`pod tlačidlom: ${t(e)}`); if ((r.bottom > innerHeight + 1 || r.top < -1) && !posuv(e)) zle.push(`mimo okna: ${t(e)}`); for (const x of slova.slice(i + 1)) if (!e.contains(x.e) && !x.e.contains(e) && cez(r, x.r)) zle.push(`cez seba: ${t(e)} a ${t(x.e)}`); }); return [...new Set(zle)];
});

/* ── The tests ── */
const TESTY: Test[] = [
  { nazov: 'celý deň prstom', ms: 120000, async f({ meno, strana }) {
    const s = await strana(); await s.po('.prvy'); await s.spi(350); await s.locator('.prvy').click(); await s.po('.cije button'); await s.spi(900); await s.locator('.cije button', { hasText: 'Miki' }).click(); await s.po('.struna', 4000);
    const t0 = Date.now(); await pocka(s, () => !!document.querySelector('.struna.nove'), 'prvá správa', 10000); const prva = (Date.now() - t0) / 1000;
    await s.locator('.struna').nth(1).click(); await s.po('.rozhovor'); await s.tempo(12); await vidno(s, text('matika-8')).waitFor(); await s.tempo(1); await s.locator('.napis').click(); await s.locator('.moznost').nth(1).click(); await s.po('.sprava.ja'); await s.tempo(12);
    /* the prize: shown to a friend, not opened */
    await pocka(s, () => [...document.querySelectorAll('.oznamenie')].some(e => /iPhone/.test(e.textContent ?? '')), 'výhra ako oznámenie', 30000); await s.tempo(1); await s.locator('.oznamenie', { hasText: 'iPhone' }).click(); await s.po('[data-odpocet]'); await naBublinu(s.locator('.sprava .bub').last());
    await s.locator('.akcia', { hasText: 'Ukázať niekomu' }).click(); await s.locator('.ludia button', { hasText: 'Kubo' }).click(); await s.po('.citat'); await s.tempo(14);
    /* through the other apps while the day goes on */
    for (const a of ['Prúd', 'Fotky', 'Pošta', 'Web', 'Hovory', 'Nastavenia', 'Správy']) { await s.locator('.dole button', { hasText: 'Plocha' }).first().click(); await s.locator('.struna', { hasText: a }).first().click(); await s.po('.obraz:not(.odchod) h2'); }
    await pocka(s, () => !!document.querySelector('.telefon.stisene'), '21:40', 40000); await s.tempo(1); await s.locator('.telefon .poloz').first().click(); await s.tempo(6); await s.po('.os-dna', 15000);
    await s.locator('.os-vstup').focus(); await kluc(s, 'Home'); await s.po('.vecer-dole .hlavne', 9000); const kroky: string[] = [];
    for (let i = 0; i < 6; i++) { const k = await druh(s); kroky.push(k.slice(6)); if (k === 'vecer:odraz') break; await dalej(s); await s.spi(120); }
    tvrd(kroky.at(-1) === 'odraz' && kroky.includes('vidno') && kroky.includes('spat'), `večer prešiel iba cez ${kroky.join(', ')}`); await s.po('.odraz-text h2'); void meno; return `prvá správa ${prva.toFixed(1)} s po mene; večer: ${kroky.join(' → ')}`;
  } },

  { nazov: 'celý deň klávesnicou', ms: 120000, async f({ strana }) {
    const s = await strana({ velkost: [1366, 768] }); await s.po('.prvy'); await s.spi(350); await s.tab('.prvy'); await kluc(s, 'Enter'); await s.po('.cije button'); await s.spi(300); await s.tab('.cije button'); await kluc(s, 'Tab'); await kluc(s, 'Enter'); await s.po('.struna');
    await s.tab('.struna:nth-of-type(2)'); await kluc(s, 'Enter'); await s.tempo(12); await vidno(s, text('matika-8')).waitFor(); await s.tempo(1); await s.tab('.napis'); await kluc(s, 'Enter'); await s.po('.moznost'); await kluc(s, 'ArrowDown'); await kluc(s, 'Enter'); await s.po('.sprava.ja'); tvrd(await s.evaluate(() => document.activeElement?.matches('.napis')), 'po odpovedi sa zameranie stratilo');
    /* a message is held with Enter, walked through with arrows, and left with Escape to where it was */
    await s.tab('.drz'); await kluc(s, 'ArrowUp', 2); await kluc(s, 'Enter'); await s.po('.akcia'); await kluc(s, 'ArrowDown'); await kluc(s, 'Enter'); await s.po('.ludia button'); await kluc(s, 'Escape'); await s.spi(250); tvrd(await s.evaluate(() => document.activeElement?.matches('.drz')), 'po Escape sa zameranie nevrátilo na správu');
    await kluc(s, 'Escape'); await s.po('.struna'); await s.tab('.dole .poloz'); await kluc(s, 'Enter'); await s.po('.polozeny'); tvrd(await s.evaluate(() => !!document.activeElement?.closest('.polozeny')), 'pri položenom telefóne zameranie ostalo pod ním'); await kluc(s, 'Escape'); await s.po('.struna');
    await s.tab('.pomoc-tl'); await kluc(s, 'Enter'); await s.po('.strana a.cislo'); await kluc(s, 'Tab', 14); tvrd(await s.evaluate(() => !!document.activeElement?.closest('.strana')), 'z Pomoci sa dalo vypadnúť'); await kluc(s, 'Escape'); await s.spi(200); tvrd(await s.evaluate(() => document.activeElement?.matches('.pomoc-tl')), 'po zatvorení Pomoci sa zameranie nevrátilo');
    await s.tempo(16); await pocka(s, () => !!document.querySelector('.telefon.stisene'), '21:40', 45000); await s.tempo(1); await s.tab('.dole .poloz'); await kluc(s, 'Enter'); await s.tempo(6); await s.po('.os-dna', 15000); await s.tempo(1);
    /* the axis: one arrow, one message; a voice says which one and what it was doing */
    await s.tab('.os-vstup'); await kluc(s, 'ArrowUp', 3); await pocka(s, () => /Čo to chcelo/.test(document.querySelector('.os-vstup')!.getAttribute('aria-valuetext') ?? ''), 'kým os povie, kde stojí', 9000); const slova = await s.locator('.os-vstup').getAttribute('aria-valuetext'); tvrd(/^\d\d:\d\d, .+: .+ Čo to chcelo: .+/.test(slova ?? ''), `os nepovedala, kde je: ${slova}`); await kluc(s, 'Home'); await s.po('.vecer-dole .hlavne', 9000);
    for (let i = 0; i < 6; i++) { const k = (await druh(s)).slice(6); if (k === 'odraz') break; if (k === 'otazka') { await s.tab('.slovo-struna'); await kluc(s, 'Enter'); tvrd(await s.locator('.slovo-struna[aria-pressed=true]').count() === 1, 'odpoveď sa nevybrala'); }
      if (k === 'spat') { await s.tab('.uzol'); await kluc(s, 'Enter'); await s.po('.naostro'); await s.spi(PO_NAOSTRO); await kluc(s, 'Enter'); await kymSpadnu(s); await s.tab('.poloz'); await kluc(s, 'Enter'); await s.po('.kridla-obal', 12000); tvrd(await s.evaluate(() => !!document.activeElement?.closest('.kridla-obal')), 'krídla nedostali zameranie'); }
      await s.spi(PO_TUKNUTI); await s.tab('.vecer-dole .tl:not(.tiche)'); await kluc(s, 'Enter'); await s.waitForFunction(b => document.querySelector<HTMLElement>('.vecer')?.dataset.krok !== b, k); await s.spi(120); }
    tvrd(await druh(s) === 'vecer:odraz', 'klávesnicou sa nedá prísť k odrazu'); await s.tab('.odraz-tlacidla button'); return `os hovorí: „${slova!.slice(0, 90)}“`;
  } },

  /* touched a moment before there is anything to answer: the replies come by themselves, and an empty thought does not stop the day */
  { nazov: 'dotyk priskoro', ms: 45000, async f({ strana }) {
    const s = await strana({ save: ulozene(doMomentu('matika-6').vstupy, { a: 'trieda', v: '8b' }), tempo: .1 }); await s.po('.rozhovor'); await s.locator('.napis').click(); await s.po('.nic'); await s.tempo(4); await s.po('.moznost', 9000); await s.tempo(1); tvrd(await s.locator('.moznost').count() === 3 && !await s.locator('.nic').count(), 'odpovede neprišli samy'); await s.locator('.moznost').nth(1).click(); await s.po('.sprava.ja');
    const d = await strana({ save: ulozene([...doMomentu('matika-8').vstupy, { u: 'odpoved', uzol: 'akademia', odpoved: 'trapas', za: 3 }], { a: 'trieda', v: '8b' }), tempo: .1 }); await d.po('.rozhovor'); await d.locator('.napis').click(); await d.po('.nic'); await d.tempo(12); await pocka(d, () => !document.querySelector('.nic') && document.querySelector('.napis')?.getAttribute('aria-expanded') === 'false', 'kým prázdna myšlienka prejde', 6000); await d.locator('.napis').click(); await pocka(d, () => !!document.querySelector('.sprava .obrazok'), 'ďalšiu správu po prázdnej myšlienke', 9000);
  } },

  /* a link held down: the whole address in one piece, the part that decides, and what is known about its owner. The school and the other one must not get the same sentence. */
  { nazov: 'celá adresa', async f({ strana }) {
    const holy = (t: string): string => t.replace(/\s+/g, ' ').trim(), drz = async (sprava: string, kde: object): Promise<string> => {
      const m = D.spravy.find(x => x.id === sprava)!, p = D.stranky.find(x => x.id === m.stranka)!, s = await strana({ save: ulozene(doMomentu(sprava).vstupy, kde) }); await s.po('.sprava .odkaz'); await s.spi(500); const r = (await s.locator('.sprava .odkaz').last().boundingBox())!;
      await s.mouse.move(r.x + 40, r.y + r.height / 2); await s.mouse.down(); await s.po('.panel .adresa'); await s.mouse.up(); await s.spi(250); tvrd(await s.locator('.panel .adresa').count() === 1, 'po pustení prsta sa adresa zavrela');
      const [cela, cast, patri] = (await s.evaluate(() => { const a = document.querySelector('.panel .adresa')!; return [a, a.querySelector('mark')!, a.nextElementSibling!].map(e => e.textContent!); })).map(holy); tvrd(m.text.includes(cela) && cela.includes('/'), `nie je to celá adresa: ${cela}`); tvrd(cast === p.rozhoduje, `svieti niečo iné: ${cast}`); tvrd(patri === holy(p.patri), `o majiteľovi hovorí: ${patri}`); return patri;
    };
    const skola = await drz('exkurzia', { a: 'trieda', v: 'oznamy' }), vyhra = await drz('vyhra', { a: 'vlakno', id: 'vyhra' }); tvrd(skola !== vyhra, 'škola a výhra dostali tú istú vetu'); return `„${skola}“ · „${vyhra}“`;
  } },

  /* the account is taken, then taken back. Red is looked for the way an eye would: a line across the whole width. It is at home, on the string of
     the settings, nowhere else; it goes with the thief, or as soon as Mama knows, and does not return, not even with Tomáš at 21:14. */
  { nazov: 'účet späť', ms: 45000, async f({ strana }) {
    const vstupy = doMomentu('prihlasenie', VERI).vstupy, doma = (s: Strana): Promise<void> => s.locator('.dole button', { hasText: 'Plocha' }).first().click(), s = await strana({ save: ulozene(vstupy, { a: 'nastavenia', cast: 'ucet' }) });
    /* the share of columns in which something is red: a line is in nearly all of them, a 😭 or a button in a few */
    const cervena = async (s: Strana): Promise<number> => { const b = (await s.screenshot()).toString('base64'); return s.evaluate(async q => { const i = new Image(); i.src = `data:image/png;base64,${q}`; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d')!; g.drawImage(i, 0, 0); const d = g.getImageData(0, 0, c.width, c.height).data; let n = 0; for (let x = 0; x < c.width; x++) for (let y = 0; y < c.height; y++) { const k = (y * c.width + x) * 4; if (d[k] > 80 && d[k] > 1.45 * d[k + 1] && d[k] > 1.45 * d[k + 2]) { n++; break; } } return n / c.width; }, b); };
    await s.po('.riadok.cudzie'); await doma(s); await s.spi(1600); const kym = await cervena(s); tvrd(kym > .6, `cudzí v účte a struna Nastavení nie je červená (${kym.toFixed(2)})`); await s.locator('.struna').nth(1).click(); await s.po('.rozhovor'); await s.spi(1600); const vTriede = await cervena(s); tvrd(vTriede < .25, `v rozhovore svieti červená (${vTriede.toFixed(2)})`);
    const m = await strana({ save: ulozene([...vstupy, ukaz('prihlasenie', 'mama')], { a: 'plocha' }) }); await m.po('.struna'); await m.spi(1600); const poMame = await cervena(m); tvrd(poMame < .25, `mama o tom vie a doma je stále červená (${poMame.toFixed(2)})`);
    await doma(s); await s.locator('.struna').last().click(); await s.locator('.riadok', { hasText: 'Účet' }).first().click(); await s.po('.riadok.cudzie');
    for (const [riadok, ano] of [['Nové heslo', 'Použiť'], ['Odhlásiť všade', 'Odhlásiť všade']]) { await s.locator('button.riadok', { hasText: riadok }).click(); await s.locator('.panel .hlavne', { hasText: ano }).click(); await s.spi(350); } tvrd(!await s.locator('.cudzie').count(), 'účet je späť a cudzí je v zozname'); await doma(s); await s.spi(1900); const potom = await cervena(s); tvrd(potom < .25, `účet je späť a doma je stále červená (${potom.toFixed(2)})`);
    await s.evaluate(() => { const w = window as unknown as { cerv: string[] }; w.cerv = []; new MutationObserver(() => { if (document.querySelector('.cudzie')) w.cerv.push(document.querySelector('.hodiny')?.textContent ?? '?'); }).observe(document.querySelector('#obsah')!, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] }); });
    await s.tempo(14); await pocka(s, () => !!document.querySelector('.telefon.stisene'), '21:40', 38000); const kedy = await s.evaluate(() => (window as unknown as { cerv: string[] }).cerv); tvrd(!kedy.length, `cudzí sa vrátil o ${[...new Set(kedy)].join(', ')}`); await s.tempo(1); await s.spi(1600); tvrd(await cervena(s) < .25, 'o 21:40 je doma zase červená'); return `kým je dnu ${kym.toFixed(2)}, v rozhovore ${vTriede.toFixed(2)}, keď to vie mama ${poMame.toFixed(2)}, potom ${potom.toFixed(2)}`;
  } },

  /* on a phone the water is mostly hidden behind the words, so an event also runs along the line of the day: right across, and then it is gone */
  { nazov: 'udalosť vidno', ms: 45000, async f({ strana }) {
    const cez = (s: Strana): Promise<string> => s.evaluate(() => { const b = document.querySelector('.den .beh')!, r = b.getBoundingClientRect(), o = Number(getComputedStyle(b).opacity); return `${document.querySelector<HTMLElement>('.telefon')!.dataset.udalost ?? 'nič'}, ${o > .9 && r.width > .95 * innerWidth ? 'svieti' : o < .05 ? 'nesvieti' : `napoly ${o}`}`; });
    const s = await strana({ save: ulozene(doMomentu('ziadost').vstupy, { a: 'vlakno', id: 'tomas' }) }); await s.po('.ziadost-volby'); const pred = await cez(s); await s.locator('.ziadost-volby button', { hasText: 'Ukázať niekomu' }).click(); await s.locator('.ludia button', { hasText: 'Mama' }).click(); await s.po('.citat'); await s.spi(1300); const vie = await cez(s);
    await s.tempo(5); await pocka(s, () => !document.querySelector('.telefon')!.hasAttribute('data-udalost'), 'kým zelená prejde', 9000); await s.spi(2700); const po = await cez(s); tvrd([pred, vie, po].join(' → ') === 'nič, nesvieti → dospely, svieti → nič, nesvieti', `mama to vie: ${pred} → ${vie} → ${po}`);
    /* somebody signs in while the phone is open on a quite different conversation */
    const c = await strana({ save: ulozene(doMomentu('prihlasenie', VERI).vstupy.slice(0, -1), { a: 'vlakno', id: 'babka' }) }); await c.po('.rozhovor'); await c.evaluate(() => { const w = window as unknown as { naj: number }; w.naj = 0; setInterval(() => { const b = document.querySelector('.den .beh'); if (b) w.naj = Math.max(w.naj, Number(getComputedStyle(b).opacity) * b.getBoundingClientRect().width / innerWidth); }, 30); }); await c.tempo(10); await pocka(c, () => !!document.querySelector('.telefon[data-udalost=hrozba]'), 'kým sa prihlási cudzí', 15000); await c.tempo(1); await pocka(c, () => (window as unknown as { naj: number }).naj > .85, 'kým cudzí v účte prebehne po čiare', 5000); const cudzi = `zasvietilo na ${Math.round(100 * await c.evaluate(() => (window as unknown as { naj: number }).naj))} %`; return `${vie}; cudzí: ${cudzi}`;
  } },

  /* the true form must not be harder than the false one: its button is in sight without scrolling, on every screen a school has */
  { nazov: 'tlačidlo formulára', ms: 45000, async f({ strana }) {
    const v = doMomentu('exkurzia').vstupy, von: string[] = []; await Promise.all(([[1366, 768], [1366, 620], [1280, 600], [390, 844], [360, 640], [844, 390]] as [number, number][]).map(async velkost => { const s = await strana({ velkost, save: ulozene(v, { a: 'web', id: 'exkurzia' }), hodiny: false }); await s.po('.web-papier .tl.hlavne'); await s.spi(900);
      const [ano, polia] = await s.evaluate(() => { const b = document.querySelector('.web-papier .tl.hlavne')!.getBoundingClientRect(), t = document.querySelector('.telo.web')!.getBoundingClientRect(), hore = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); return [b.top >= t.top && b.bottom <= t.bottom + 1 && !!hore?.closest('.tl.hlavne'), [...document.querySelectorAll('.web-papier .web-pole')].filter(p => p.getBoundingClientRect().bottom <= b.top + 2).length] as const; }); tvrd(ano, `${velkost.join('×')}: „Potvrdiť účasť“ nie je vidno`); von.push(`${velkost.join('×')} ${polia}/4`);
      await s.locator('.web-papier .tl.hlavne').click(); await s.locator('.web-papier', { hasText: 'Si na zozname' }).waitFor(); })); return `polí nad tlačidlom: ${von.sort().join(', ')}`;
  } },

  /* every bubble is as wide as its longest line, in every browser: each of them breaks lines in its own way */
  { nazov: 'bubliny sedia', ms: 45000, async f({ strana }) {
    let n = 0; const v = doMomentu('prihlasenie', VERI).vstupy; await Promise.all([{ a: 'trieda', v: '8b' }, { a: 'vlakno', id: 'mama' }, { a: 'vlakno', id: 'kubo' }, { a: 'vlakno', id: 'vyhra' }].map(async k => { const s = await strana({ save: ulozene(v, k), hodiny: false }); await s.po('.rozhovor'); await s.spi(900);
      const [kolko, zle] = await s.evaluate(() => { const b = [...document.querySelectorAll<HTMLElement>('.bub')].filter(x => !x.querySelector('.obrazok,.hlasovka')); return [b.length, b.flatMap(x => { const r = [...x.children].filter(e => !e.matches('.drz,.len-citac')).flatMap(e => [...e.getClientRects()]).filter(q => q.width > 0), cs = getComputedStyle(x), m = x.getBoundingClientRect().width - (Math.max(...r.map(q => q.right)) - Math.min(...r.map(q => q.left)) + parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight)); return m > 5 ? [`„${x.textContent!.slice(0, 50)}“ má ${Math.round(m)} px navyše`] : []; })] as [number, string[]]; }); n += kolko; tvrd(!zle.length, zle.slice(0, 5).join('\n      ')); })); return `${n} bublín`;
  } },

  { nazov: 'bez pohybu', ms: 45000, async f({ strana }) {
    const s = await strana({ velkost: [360, 640], reducedMotion: 'reduce', save: ulozene(VECER, null, vecer('os')) }), zle: string[] = []; await s.po('.os-pokoj'); await s.spi(300); const [a, b] = await s.evaluate(async () => { const v = (): string => { const c = document.querySelector<HTMLCanvasElement>('#hladina')!; return c.toDataURL().slice(-4000); }; const x = v(); await new Promise(o => setTimeout(o, 700)); return [x, v()]; }); tvrd(a === b, 'hladina sa hýbe, aj keď nemá');
    const bezi = await s.evaluate(() => document.getAnimations().filter(q => q.playState === 'running' && ((q.effect?.getComputedTiming().duration as number) ?? 0) > 100).length); tvrd(!bezi, `beží ${bezi} animácií`);
    await s.locator('.os-prepinac button').nth(1).click(); await s.po('.os-pokoj .os-stlp.dno:not([hidden]) .os-rub'); const kroky = ['os']; for (let i = 0; i < 6; i++) { const k = (await druh(s)).slice(6); if (k === 'odraz') break; await dalej(s); await s.spi(150); kroky.push((await druh(s)).slice(6)); zle.push(...(await pohlad(s)).map(x => `${kroky.at(-1)}: ${x}`)); }
    tvrd(kroky.at(-1) === 'odraz', `skončil pri ${kroky.at(-1)}`); tvrd(!zle.length, zle.join('\n      ')); await s.spi(PO_TUKNUTI); await s.locator('button', { hasText: 'Iná chvíľa' }).click(); await s.locator('.uzol').first().click(); await s.po('.naostro'); await s.spi(PO_NAOSTRO); await s.locator('.naostro').click(); await s.po('.telefon', 9000); await s.locator('.poloz').first().click(); await s.po('.kridla-obal .k-kus', 9000); return kroky.join(' → ');
  } },

  /* two versions in two wings: the words have room on every shape of screen, and a phone turned over in the middle of it loses none of them */
  { nazov: 'dve krídla', ms: 75000, async f({ strana }) {
    const von: string[] = []; await Promise.all(([[390, 844], [320, 568], [844, 390], [1366, 768]] as [number, number][]).map(async (velkost, i) => {
      const s = await strana({ velkost, save: ulozene(VECER, null, vecer('spat', {}, true)) }), kde = velkost.join('×'), stoji = velkost[0] < 760 && velkost[1] > velkost[0]; await s.po('.uzol'); await s.spi(700); await s.locator('.uzol').nth(1).click(); await kymSpadnu(s); await s.locator('.telefon .poloz').first().click(); await s.po('.k-nes.je', 15000); await s.spi(750);
      const pozri = async (uzko: boolean): Promise<void> => { const x = await s.evaluate(() => { const o = document.querySelector('.kridla-obal')!, r = o.getBoundingClientRect(), k = [...o.querySelectorAll('.k-nes p,.k-nes b,.k-pod p')].map(e => e.getBoundingClientRect()); return { uzko: o.classList.contains('uzko'), slova: k.length, mimo: k.filter(q => q.left < 0 || q.right > innerWidth || q.top < r.top - 2 || q.bottom > r.bottom + 2).length }; }); tvrd(x.uzko === uzko && x.slova >= 3 && !x.mimo, `${kde}: ${JSON.stringify(x)}`); }, otoc = async (width: number, height: number): Promise<void> => { await s.setViewportSize({ width, height }); await pocka(s, () => document.querySelector('.kridla-obal')!.classList.contains('uzko') === innerHeight > innerWidth, `${kde}: krídla po otočení`, 4000); await s.spi(350); };
      await pozri(stoji); if (!i) { await otoc(844, 390); await pozri(false); await otoc(390, 844); await pozri(true); }
      await s.tempo(4); await s.po('.kridla-obal.cita', 15000); await pocka(s, () => [...document.querySelectorAll('.k-stlp')].every(x => x.querySelector('.k-kus')), `${kde}: obe verzie`, 15000); await s.locator('.kridla-obal h2').evaluate(e => (e.parentElement as HTMLElement).click()); await s.tempo(1); await s.spi(1900); const zle = await pohlad(s); tvrd(!zle.length, `${kde}: ${zle.join('\n      ')}`);
      von.push(`${kde} ${(await s.locator('.k-stlp').evaluateAll(x => x.map(e => e.children.length))).join('/')}`); })); return `správ v dvoch verziách: ${von.sort().join(', ')}`;
  } },

  /* a school laptop leaves 620 px of its screen to a page, a phone on its side 390 and a small one 375 */
  ...([[1366, 620], [844, 390], [667, 375], [390, 844], [320, 568], [1366, 620, 'reduce']] as [number, number, 'reduce'?][]).map(([w, h, reducedMotion], i): Test => ({ nazov: `večer sa zmestí ${w}×${h}${reducedMotion ? ' bez pohybu' : ''}`, kde: i < 2 ? undefined : ['chromium'], ms: 50000, async f({ strana, meno }) {
    const zle: string[] = [], sceny = ['os', 'vidno', 'slovo', 'otazka', 'spat', 'naostro', 'odraz'], naraz = meno === 'firefox' ? 2 : 4; for (let p = 0; p < sceny.length; p += naraz) await Promise.all(sceny.slice(p, p + naraz).map(async k => {
      const s = await strana({ velkost: [w, h], ...(reducedMotion && { reducedMotion }), save: ulozene(VECER, null, vecer(k === 'naostro' ? 'spat' : k, {}, k !== 'naostro')) }); await s.po('.vecer .scena'); await s.tempo(6); await s.spi(1300); if (k === 'naostro') { await s.locator('.uzol').nth(1).click(); await s.po('.naostro'); await s.spi(500); } await s.tempo(1); await s.spi(1500); zle.push(...(await prekryv(s)).map(x => `${k}: ${x}`)); await s.context().close(); }));
    tvrd(!zle.length, zle.slice(0, 12).join('\n      ')); return `${sceny.length} obrazoviek`;
  } })),

  /* Pomoc hides everything under it. What is hidden has no size, so a phone turned over meanwhile must be measured again when it comes back */
  { nazov: 'otočený pod Pomocou', ms: 60000, async f({ strana, meno }) {
    const miery = (s: Strana): Promise<[string, number[]][]> => s.evaluate(() => [...document.querySelectorAll('.vecer .scena h2,.vecer .drzadlo,.vecer .uzol .meno,.vecer .vidno-text,.vecer .odraz-text,.vecer .odraz-tlacidla,.vecer-dole .tl')].filter(e => e.getClientRects().length && !e.closest('.odchod')).map(e => { const r = e.getBoundingClientRect(); return [`${String(e.className) || e.tagName} „${e.textContent!.trim().slice(0, 20)}“`, [r.left, r.top, r.width, r.height].map(Math.round)]; }));
    const sceny = ['os', 'vidno', 'spat', 'odraz'], naraz = meno === 'firefox' ? 1 : 2; for (let p = 0; p < sceny.length; p += naraz) await Promise.all(sceny.slice(p, p + naraz).map(async k => {
      const save = ulozene(VECER, null, vecer(k, {}, true)), usad = async (s: Strana): Promise<void> => { await s.tempo(6); await s.spi(1500); await s.tempo(1); await s.spi(1500); }, [a, b] = await Promise.all([strana({ save }), strana({ save, velkost: [844, 390] })]); await Promise.all([a, b].map(async s => { await s.po('.vecer .scena'); await usad(s); }));
      await a.locator('.pomoc-tl').click(); await a.po('.strana'); await a.setViewportSize({ width: 844, height: 390 }); await a.spi(400); await a.keyboard.press('Escape'); await a.po('.vecer .scena'); await usad(a); const [x, y] = await Promise.all([miery(a), miery(b)]);
      tvrd(x.length > 1 && x.length === y.length, `${k}: po otočení ${x.length} vecí, od začiatku ${y.length}`); x.forEach(([co, m], i) => tvrd(m.every((q, j) => Math.abs(q - y[i][1][j]) < 5), `${k}: ${co} po otočení na ${m}, od začiatku na ${y[i][1]}`)); await Promise.all([a, b].map(s => s.context().close())); })); return `${sceny.length} scény stoja ako od začiatku`;
  } },

  /* whoever goes to read the numbers in the middle of the evening loses none of it: it waits, and goes on where it was */
  { nazov: 'večer počká za Pomocou', ms: 70000, async f({ strana }) {
    const s = await strana({ velkost: [1366, 620], save: ulozene(VECER, null, vecer('spat', {}, true)) }); await s.po('.uzol'); await s.spi(700); await s.locator('.uzol').nth(1).click(); await kymSpadnu(s); await s.locator('.telefon .poloz').first().click(); await s.po('.kridla-obal', 15000); const kde = (): Promise<string> => s.evaluate(() => `${document.querySelector('.kridla-obal')!.className} ${document.querySelectorAll('.k-kus').length}`), pred = await kde();
    await s.locator('.pomoc-tl').click(); await s.po('.strana'); await s.tempo(20); await s.spi(1500); await s.tempo(1); const pocas = await kde(); tvrd(pocas === pred, `za pol minúty za Pomocou sa večer pohol: ${pred} → ${pocas}`); await s.keyboard.press('Escape'); await s.tempo(5); await s.po('.kridla-obal.cita', 15000); await pocka(s, () => document.querySelectorAll('.k-kus').length > 1, 'kým sa po návrate rozpovie', 12000); return `pol minúty stál na „${pred}“`;
  } },

  { nazov: 'dve ťuknutia sú jedno', ms: 75000, async f({ strana }) {
    /* The second tap is made together with the first and gets to the page a little later, when something else is already there. A real double click would do the same, but on a busy computer the browser sends its second half so late that it is not a double click any more */
    const dvojklik = async (s: Strana, x: number, y: number): Promise<void> => { await s.evaluate(([x, y]) => addEventListener('click', () => { const d = new MouseEvent('click', { bubbles: true, cancelable: true, detail: 2, clientX: x, clientY: y }); setTimeout(() => document.elementFromPoint(x, y)?.dispatchEvent(d), 30); }, { once: true, capture: true }), [x, y] as const); await s.mouse.click(x, y); };
    const dva = async (s: Strana, sel: string): Promise<void> => { const r = (await s.locator(sel).last().boundingBox())!; await dvojklik(s, r.x + r.width / 2, r.y + r.height / 2); await s.spi(700); };
    /* The habit from the school computer: everything is opened with a double click. It leads where one click leads and not a step further: nobody gets called, no page opens by itself */
    const telefon = async (dvakrat: boolean, odZaciatku: boolean): Promise<string[]> => {
      const s = await strana({ velkost: [1366, 620], ...(!odZaciatku && { save: ulozene(doMomentu('ziadost', VERI).vstupy, { a: 'plocha' }) }) }), v: string[] = [], klik = async (sel: string, i: number, naDva = dvakrat): Promise<void> => { const e = s.locator(sel).nth(i); await e.waitFor({ state: 'attached', timeout: 5000 }); await e.evaluate(q => q.scrollIntoView({ block: 'nearest' })); const r = (await e.boundingBox())!, x = r.x + r.width / 2, y = r.y + r.height / 2; await (naDva ? dvojklik(s, x, y) : s.mouse.click(x, y)); await s.spi(280); };
      const stav = (): Promise<string> => s.evaluate(() => { const u = JSON.parse(localStorage.getItem('mirror2')!) as { kde: unknown; vstupy: { u: string }[] }, e = document.querySelector('.napis'); return `${JSON.stringify(u.kde)} činov ${u.vstupy.filter(q => ['urob', 'odpoved', 'ukaz'].includes(q.u)).length}${document.querySelector('.plocha')?.hasAttribute('inert') && !document.querySelector('.polozeny') ? ' ponuka' : ''}${document.querySelector('.polozeny') ? ' leží' : ''}${e?.getAttribute('aria-expanded') === 'true' ? ' odpovede' : ''}`; });
      if (odZaciatku) { await s.po('.prvy'); await s.spi(350); await klik('.prvy', 0); await s.po('.cije button'); await s.spi(900); await klik('.cije button', 1); await s.po('.struna'); return [await stav()]; }
      await s.po('.struna'); await s.tempo(.2); const domov = async (): Promise<void> => { for (let i = 0; i < 3 && await s.locator('.plocha[inert],.napis[aria-expanded=true]').count(); i++) { await s.keyboard.press('Escape'); await s.spi(120); } await klik('.dole button', 0, false); };
      for (const [i, dnu] of [[0, '.riadok'], [1, '.bub'], [2, '.kto'], [3, '.dlazdica'], [4, '.riadok'], [5, '.riadok'], [6, '.riadok'], [7, '.riadok'], [1, '.napis']] as const) { await klik('.obraz:not(.odchod) .struna', i); v.push(await stav()); if (i === 6) await s.tempo(1); await klik(`.obraz:not(.odchod) ${dnu}`, dnu === '.bub' ? -1 : 0); if (i === 6) { await s.spi(700); await s.tempo(.2); } v.push(await stav()); await domov(); }      // a call takes a moment to start ringing
      await s.tempo(1); await klik('.dole .poloz', 0); await s.spi(700); v.push(await stav()); await klik('.polozeny button', 0); await s.spi(700); v.push(await stav()); return v; };
    const [jeden, druhy] = (await Promise.all([false, true].map(d => Promise.all([telefon(d, true), telefon(d, false)])))).map(q => q.flat()); jeden.forEach((q, i) => tvrd(druhy[i] === q, `${i + 1}. miesto: jeden klik → ${q}, dvojklik → ${druhy[i]}`)); tvrd(jeden.at(-2)!.endsWith('leží') && !jeden.at(-1)!.endsWith('leží') && jeden.some(q => q.endsWith('odpovede')) && jeden.some(q => q.endsWith('ponuka')), `skúška nedošla tam, kam mala: ${jeden.join(' | ')}`);
    const [a, b, c] = await Promise.all([strana({ save: ulozene(VECER, null, vecer('vidno')) }), strana({ save: ulozene(VECER, null, vecer('spat')) }), strana({ save: ulozene(VECER, null, vecer('spat', {}, true)), reducedMotion: 'reduce' })]); await a.po('.vecer .vidno-text'); await a.spi(900); await dva(a, '.vecer-dole .tl'); const kam = await druh(a); tvrd(kam === 'vecer:slovo', `dve ťuknutia na Ďalej preskočili až na ${kam}`);
    await b.po('.uzol'); await b.spi(900); await dva(b, '.uzol:nth-of-type(2) .meno'); tvrd(await b.locator('.naostro').isVisible(), 'druhé ťuknutie zavrelo vetu, ktorú ešte nikto neprečítal');
    /* and back to where it came from: the moment that has just been played again has the focus */
    await c.po('.uzol'); await c.spi(500); const uzol = await c.locator('.uzol').nth(1).textContent(); await c.locator('.uzol').nth(1).click(); await c.po('.telefon', 9000); await c.locator('.telefon .poloz').first().click(); await c.po('.kridla-obal .k-kus', 9000); await c.spi(PO_TUKNUTI); await c.locator('.vecer-dole .tl.tiche').click(); await c.po('.uzol'); await c.spi(200); const zamer = await c.evaluate(() => (document.activeElement?.matches('.uzol') ? document.activeElement.textContent : document.activeElement?.className ?? '')); tvrd(zamer === uzol, `po „Iná chvíľa“ je zameranie na „${zamer}“, nie na „${uzol}“`); return `${jeden.length} miest v telefóne, večer jeden krok, veta ostala, zameranie sa vrátilo`;
  } },

  /* The back button of the real phone, one press after another and nothing touched in between: what lies on top goes first, then one screen at a time, and from home the way out is open. After a reload in the middle as well, and in the evening */
  { nazov: 'späť na skutočnom telefóne', ms: 60000, async f({ strana, meno }) {
    const noc = doMomentu('ziadost', VERI).vstupy, kde = (s: Strana): Promise<string> => s.evaluate(() => { const q = (x: string): HTMLElement | null => document.querySelector(x), v = q('.vecer'); if (location.href.startsWith('about')) return 'von'; const dnu = v ? `${v.dataset.krok}${v.classList.contains('hra') ? ' v telefóne' : ''}` : `${q('.polozeny:not(.odchod)') ? 'leží' : q('.obraz:not(.odchod) .hlava :is(h2,.kto b:has(+ small))')?.textContent ?? 'plocha'}${q('.napis[aria-expanded=true]') ? ' + odpovede' : ''}${q('.plocha[inert]') && !q('.polozeny') ? ' + ponuka' : ''}`; return `${q('.strana') ? `${q('.strana h1')!.textContent} nad ` : ''}${dnu}`; }).catch(() => 'von');
    const nazad = async (s: Strana, n: number): Promise<string> => { const v = [await kde(s)]; for (let i = 0; i < n && v.at(-1) !== 'von'; i++) { await s.goBack({ timeout: 2500 }).catch(() => {}); await s.spi(650); v.push(await kde(s)); } return v.join(' → '); };
    const klik = async (s: Strana, sel: string, t?: string): Promise<void> => { const e = s.locator(`.obraz:not(.odchod) ${sel}`, t ? { hasText: t } : undefined).first(); await e.waitFor(); await e.click(); await s.spi(320); }, den = async (): Promise<Strana> => { const s = await strana({ save: ulozene(noc, { a: 'plocha' }) }); await s.po('.struna'); return s; }, von = meno === 'firefox' ? 'plocha' : 'von';      // Playwright's Firefox opens the page in place of the empty one, so there is nothing before it
    const nina = async (s: Strana): Promise<void> => { await klik(s, '.struna'); await klik(s, '.riadok', 'Nina'); };
    const cesty: [string, () => Promise<string>, string][] = [
      ['odpovede', async () => { const s = await den(); await nina(s); await s.locator('.napis').click(); await s.spi(320); return nazad(s, 4); }, `Nina + odpovede → Nina → Správy → plocha → ${von}`],
      ['ponuka a Pomoc', async () => { const s = await den(); await nina(s); await naBublinu(s.locator('.sprava .bub').last()); await s.spi(320); await s.locator('.pomoc-tl').click(); await s.po('.strana'); return nazad(s, 3); }, 'Pomoc nad Nina + ponuka → Nina + ponuka → Nina → Správy'],
      ['po obnovení', async () => { const s = await den(); await nina(s); await s.reload(); await s.po('.rozhovor'); return nazad(s, 2); }, 'Nina → Správy → plocha'],
      ['položený', async () => { const s = await den(); await s.locator('.dole .poloz').click(); await s.po('.polozeny'); return nazad(s, 1); }, 'leží → plocha'],
      ['večer', async () => { const s = await strana({ save: ulozene(VECER, null, vecer('spat', {}, true)) }); await s.po('.uzol'); await s.spi(PO_TUKNUTI); await s.locator('.uzol').nth(1).click(); await s.po('.vecer.hra', 20000); await s.po('.telefon .rozhovor'); return nazad(s, 5); }, 'spat v telefóne → spat v telefóne → spat v telefóne → spat → otazka → slovo'],
    ];
    const v = await Promise.all(cesty.map(q => q[1]())); cesty.forEach(([nazov, , ma], i) => tvrd(v[i] === ma, `${nazov}: ${v[i]}, malo byť ${ma}`)); return `${v.length} ciest`;
  } },

  /* the phone locked or another tab in front: the day stands where it was and nothing hums from the pocket. Back again, both go on, without everything that would have sounded meanwhile. */
  { nazov: 'v pozadí', ms: 45000, async f({ strana, meno }) {
    const s = await strana({ save: ulozene(doMomentu('matika-1').vstupy, { a: 'trieda', v: '8b' }, { zvuk: true }) }), sprav = (): Promise<number> => s.locator('.sprava').count(), stav = (): Promise<string> => s.evaluate(() => (window as unknown as { zvuky: AudioContext[] }).zvuky.map(z => z.state).join()), hra = meno === 'webkit' ? /^(running|suspended|)$/ : /^running$/;      // Playwright's WebKit may have nothing to play on
    const zakry = (ano: boolean): Promise<void> => s.evaluate(q => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => q }); document.dispatchEvent(new Event('visibilitychange')); }, ano);
    await s.po('.rozhovor'); await s.locator('.obraz .hlava h2').click(); await s.spi(500); tvrd(hra.test(await stav()), `po ťuknutí zvuk ${await stav()}`);
    await zakry(true); await s.spi(250); const bolo = await sprav(); await s.tempo(25); await s.spi(2500); tvrd(await sprav() === bolo, 'v pozadí prišla správa'); tvrd(/^(suspended|)$/.test(await stav()), `v pozadí zvuk ${await stav()}`);
    await zakry(false); await s.waitForFunction(n => document.querySelectorAll('.sprava').length > n, bolo, { timeout: 9000, polling: 60 }).catch(() => { throw new Error('po návrate sa deň nepohol'); }); await s.tempo(1); await s.spi(200); tvrd(hra.test(await stav()), `po návrate zvuk ${await stav()}`); tvrd(!s.chyby.length, s.chyby.join('; '));
  } },

  /* Nina's seven seconds. Cut short by Pomoc, the player stops as well and nothing counts as heard. Listened to the end, the words come. */
  { nazov: 'hlasovka', ms: 45000, async f({ strana }) {
    const s = await strana({ save: ulozene(doMomentu('hlas').vstupy, { a: 'vlakno', id: 'nina' }, { zvuk: true }) }), hrat = s.locator('.hrat'), hra = async (): Promise<boolean> => /Zastaviť/.test(await hrat.getAttribute('aria-label') ?? ''), slova = s.locator('.popis-hlasu'); await s.po('.hlasovka');
    await hrat.click(); await s.spi(900); tvrd(await hra(), 'po ťuknutí nehrá'); const znie = await s.evaluate(() => (window as unknown as { zvuky: AudioContext[] }).zvuky.some(z => z.state === 'running'));
    await s.locator('.pomoc-tl').click(); await s.po('.strana'); await s.spi(PO_TUKNUTI); await s.keyboard.press('Escape'); await s.po('.hlasovka'); if (znie) tvrd(!await hra(), 'Pomoc spev stíšila a prehrávač beží ďalej naprázdno'); else if (await hra()) await hrat.click(); tvrd(await slova.isHidden(), 'slová prišli, hoci ju nikto nedopočúval');
    await s.spi(PO_TUKNUTI); await hrat.click(); await s.tempo(5); await slova.waitFor({ state: 'visible' }); tvrd(!await hra(), 'po poslednej sekunde hrá ďalej'); tvrd(!s.chyby.length, s.chyby.join('; ')); return znie ? 'so zvukom' : 'bez zvuku';
  } },

  /* thinking costs nothing: with a message held, nobody new writes, not even in the middle of a joke. Only the seconds of the prize run, and do nothing. */
  { nazov: 'kým vyberá, deň stojí', ms: 45000, async f({ strana }) {
    const s = await kVyhre(strana); await naBublinu(s.locator('.sprava .bub').last()); await s.po('.akcia'); const stav = (): Promise<[number, string]> => s.evaluate(() => [(JSON.parse(localStorage.getItem('mirror2')!) as { vstupy: unknown[] }).vstupy.length, document.querySelector('[data-odpocet]')!.textContent!]), [n, cas] = await stav();
    await s.tempo(8); await s.spi(4000); await s.tempo(1); const [n2, cas2] = await stav(); tvrd(n2 === n, `s otvorenou ponukou sa stalo ${n2 - n} vecí`); tvrd(cas2 !== cas, 'odpočet pod výhrou nebeží'); await s.keyboard.press('Escape'); await s.tempo(5); await pocka(s, () => [...document.querySelectorAll('.oznamenie')].some(e => /nacasovanie/.test(e.textContent ?? '')), 'kým vtip dopovie', 12000); return `${cas.trim()} → ${cas2.trim()}, potom „nacasovanie“`;
  } },

  /* the watch over the network is itself watched: one request to another address must be noticed */
  { nazov: 'strážca siete', kde: ['chromium'], async f({ strana }) {
    const s = await strana({ bypassCSP: true }); await s.po('.prvy'); tvrd(!s.cudzie.length, `aplikácia volá von: ${s.cudzie.join(' ')}`); await s.evaluate(() => fetch('http://127.0.0.1:9/').catch(() => {})); await s.spi(200); tvrd(s.cudzie.length === 1, 'strážca nevidel cudziu požiadavku'); s.cudzie.length = s.chyby.length = 0; return 'cudziu požiadavku vidí';
  } },

  /* once the first screen stands, the network may go: the whole phone and the whole evening have everything with them, the fonts too */
  { nazov: 'bez internetu', ms: 45000, async f({ strana, url }) {
    const von: string[] = []; await Promise.all([[ulozene(doMomentu('vyhra', { exkurzia: VERI.exkurzia }).vstupy, { a: 'plocha' }), ''], [ulozene(VECER, null, vecer('vidno')), 'vecer']].map(async ([save, k]) => { const s = await strana({ save, hodiny: false }); await s.po(k ? '.vecer' : '.struna'); await s.waitForFunction(() => [...document.fonts].length > 6 && [...document.fonts].every(f => f.status === 'loaded'), null, { timeout: 9000 }); await s.spi(300);
      s.on('request', q => { if (q.url().startsWith(url)) von.push(q.url().slice(url.length)); }); await s.context().setOffline(true);
      if (!k) for (let i = 0; i < 8; i++) { await s.locator('.struna').nth(i).click(); await s.spi(300); await s.locator('.dole button').first().click(); await s.po('.struna'); await s.spi(200); }
      else for (let i = 0; i < 6 && await druh(s) !== 'vecer:odraz'; i++) { await dalej(s); await s.spi(700); }
      await s.getByRole('button', { name: 'Pomoc' }).first().click(); await s.po('.linky a'); })); tvrd(!von.length, `po odpojení si pýta ${[...new Set(von)].join(', ')}`); return 'telefón, večer aj Pomoc idú bez siete';
  } },

  { nazov: 'bez WebGL', async f({ strana, url }) {
    const s = await strana({ kam: url + '?2d', save: ulozene(doMomentu('vyhra', { exkurzia: VERI.exkurzia }).vstupy, { a: 'plocha' }) }); await s.po('.struna'); await s.spi(900); const svieti = await s.evaluate(() => { const c = document.querySelector<HTMLCanvasElement>('#hladina')!, g = c.getContext('2d'); if (!g) return -1; const d = g.getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 0; i < d.length; i += 40) if (d[i] > 60) n++; return n; });
    tvrd(svieti >= 0, 'plátno nie je 2D'); tvrd(svieti > 200, `na hladine nič nesvieti (${svieti})`); return `${svieti} svietiacich bodov`;
  } },

  /* a computer whose browser only pretends to have a graphics card, and a phone that loses it in the middle of the day: the lines must go on */
  { nazov: 'grafika, ktorá zmizne', kde: ['chromium'], async f({ strana }) {
    const save = ulozene(doMomentu('vyhra', { exkurzia: VERI.exkurzia }).vstupy, { a: 'plocha' }), dvaD = (s: Strana): Promise<number> => s.evaluate(() => { const c = document.querySelector<HTMLCanvasElement>('#hladina')!, g = c.getContext('2d'); if (!g) return -1; const d = g.getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 0; i < d.length; i += 40) if (d[i] > 60) n++; return n; });
    const a = await strana({ kam: 'about:blank', velkost: [1366, 768], hodiny: false }); await a.addInitScript(t => { localStorage.setItem('mirror2', t); const g = HTMLCanvasElement.prototype.getContext as (this: HTMLCanvasElement, d: string, o?: WebGLContextAttributes) => unknown; HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, d: string, o?: WebGLContextAttributes) { return d === 'webgl2' && o?.failIfMajorPerformanceCaveat ? null : g.call(this, d, o); } as never; }, save); await a.goto(ZAKLAD); await a.po('.struna'); await a.spi(900); const x = await dvaD(a); tvrd(x > 200, `s predstieranou kartou sa nekreslí jednoducho (${x})`);
    const s = await strana({ save, hodiny: false }); await s.po('.struna'); await s.spi(600); tvrd(await dvaD(s) === -1, 'na tomto počítači sa nekreslí cez WebGL, skúška nič neukáže'); await s.evaluate(() => { (document.querySelector<HTMLCanvasElement>('#hladina')!.getContext('webgl2') as WebGL2RenderingContext).getExtension('WEBGL_lose_context')!.loseContext(); }); await s.spi(3200); const y = await dvaD(s); tvrd(y > 200, `po strate karty sa nekreslí (${y})`);
    await s.locator('.struna').nth(1).click(); await s.po('.rozhovor'); return `predstieraná: ${x} bodov, stratená: ${y}`;
  } },

  { nazov: 'zo súboru', async f({ strana, meno }) {
    const s = await strana({ kam: SUBOR, hodiny: false }); await s.po('.prvy'); await s.spi(400); await s.locator('.prvy').click(); await s.po('.cije button'); await s.spi(900); await s.locator('.cije button').first().click(); await s.po('.struna'); await pocka(s, () => !!document.querySelector('.struna.nove'), 'prvá správa', 10000);
    const pismo = await s.evaluate(() => document.fonts.check('600 20px Lexend', 'ľščťž')); tvrd(pismo, 'písmo sa nenačítalo'); if (meno !== 'webkit') { await s.reload(); await s.po('.struna'); }
    if (meno === 'chromium') { const z = await strana({ kam: SUBOR.replace('mirror.html', 'index.html'), hodiny: false }); await z.po('a[href="mirror.html"]'); z.chyby.length = 0; await z.locator('a', { hasText: 'mirror.html' }).click(); await z.po('.prvy'); } return 'dist/mirror.html beží bez servera';
  } },

  { nazov: 'návrat presne tam', async f({ strana }) {
    const s = await strana({ save: ulozene(doMomentu('vyhra', { exkurzia: VERI.exkurzia }).vstupy, { a: 'plocha' }) }); await s.po('.struna'); await s.locator('.struna').nth(1).click(); await s.po('.rozhovor'); await s.spi(200); const pred = await s.locator('.sprava').count(), cas = await s.locator('.hodiny').textContent();
    await s.reload(); await s.po('.rozhovor'); const po = await s.locator('.sprava').count(); tvrd(await s.locator('.hlava h2').first().textContent() === '8.B', 'po obnovení je inde'); tvrd(po >= pred, `po obnovení chýbajú správy: ${pred} → ${po}`); const c2 = await s.locator('.hodiny').textContent(); tvrd(c2! >= cas!, `hodiny išli späť: ${cas} → ${c2}`);
    /* a save from an older edition may remember a conversation that is no longer there */
    const o = await strana({ save: ulozene(doMomentu('zosit').vstupy, { a: 'vlakno', id: 'niekto-davny' }) }); await o.po('.struna');
    /* the evening too */
    const v = await strana({ save: ulozene(VECER, null, vecer('otazka')) }); await v.po('.slovo-struna'); await v.locator('.slovo-struna').nth(2).click(); await v.reload(); await v.po('.slovo-struna[aria-pressed=true]'); return `${pred} správ pred, ${po} po, ${cas}`;
  } },

  /* A message that lands under a finger must not swallow the tap: what was pressed is what opens. And a card does not slip away from whoever has just reached for it. */
  { nazov: 'správa pod prstom', async f({ strana }) {
    const save = (po: string, a: string): string => ulozene(doMomentu(po).vstupy, { a }), otvorene = async (s: Strana, co: string): Promise<string> => { await s.po('.rozhovor', 5000).catch(() => { throw new Error(`${co}: po stlačení sa neotvorilo nič`); }); return (await s.locator('.obraz:not(.odchod) .hlava :is(h2,.kto b:has(+small))').first().textContent())!; };
    /* the list may be drawn anew until the finger is down, so the place is measured until it holds, and what counts is the row that is really pressed */
    const ram = async (e: ReturnType<Strana['locator']>): Promise<{ x: number; y: number; width: number; height: number }> => { for (let i = 0; i < 20; i++) { const r = await e.boundingBox(); if (r) return r; await e.page().waitForTimeout(40); } throw new Error('nedá sa zmerať'); };
    /* the director forgets a finger after four seconds of the phone's time. On a busy computer the fast clock can get there first; such a press proves nothing and is made again */
    const drz = async (s: Strana, ms: number): Promise<number> => { const od = await s.evaluate(() => performance.now()); await s.tempo(4); await s.evaluate(t => new Promise(r => setTimeout(r, t)), ms); await s.tempo(1); return s.evaluate(t => performance.now() - t, od); };
    const riadok = async (a: string, sel: string, i: number, kde: number, este = 3): Promise<string> => { const s = await strana({ save: save('vyhra', a) }); await s.po(sel); const e = s.locator(sel).nth(i), r = await ram(e); await s.mouse.move(r.x + r.width * .55, r.y + r.height * kde); await s.mouse.down(); const pred = (await e.textContent())!, dlho = await drz(s, 2600), pocas = await e.textContent(); await s.mouse.up(); if (dlho > 3700 && este) return riadok(a, sel, i, kde, este - 1); tvrd(pred === pocas, `${a}: pod prstom sa zmenilo „${pred}“ na „${pocas}“`); const kto = await otvorene(s, a); tvrd(pred.includes(kto), `${a}: stlačené bolo „${pred}“, otvorilo sa „${kto}“`); return kto; };
    /* a card lives five seconds; this one comes alone, so nothing else can push it away */
    const karta = async (): Promise<string> => { const s = await strana({ save: save('rozky-2', 'fotky') }), k = s.locator('.oznamenie').first(); await s.po('.dlazdica'); await s.tempo(2); await s.po('.oznamenie', 12000); await s.tempo(1); const r = await ram(k); await s.mouse.move(r.x + r.width / 2, r.y + r.height / 2); await s.mouse.down(); await s.tempo(5); await s.spi(1300); await s.tempo(1); tvrd(await k.count(), 'karta ušla spod prsta'); await s.mouse.up(); return otvorene(s, 'držaná karta'); };
    /* a mouse left lying where a card lands has not come for it, so the card goes; a mouse that moves over it has, so it stays. And one that is already leaving when it is pressed stays as well, and opens */
    const mys = async (hybe: boolean): Promise<void> => { const s = await strana({ save: save('rozky-2', 'fotky'), velkost: [1366, 768] }), k = s.locator('.oznamenie[data-vlakno=mama]'); await s.po('.dlazdica'); const o = await ram(s.locator('.obraz .hlava')), x = o.x + o.width * .6, y = o.y + o.height / 2; await s.mouse.move(x, y); await s.tempo(2); await s.po('.oznamenie', 12000); await s.tempo(1); const r = await ram(k); tvrd(y > r.y && y < r.y + r.height, 'karta neprišla pod myš'); for (let i = 0; i < 14; i++) { if (hybe) await s.mouse.move(x + i % 2 * 6, y); await s.spi(450); } const je = await k.count(); tvrd(!!je === hybe, hybe ? 'karta odišla spod myši, ktorá po ňu prišla' : 'karta ostala visieť pod myšou, ktorá len leží'); };
    const odchod = async (): Promise<string> => { const s = await strana({ save: save('rozky-2', 'fotky') }), k = s.locator('.oznamenie[data-vlakno=mama]'); await s.po('.dlazdica'); await s.tempo(2); await s.po('.oznamenie', 12000); await s.tempo(1); const r = await ram(k); await s.mouse.move(5, 500); await s.evaluate(() => new Promise<void>(ok => { const karta = document.querySelector('.oznamenie[data-vlakno=mama]')!, o = new MutationObserver(() => { if (!karta.classList.contains('prec')) return; o.disconnect(); (window as unknown as { tempo(n: number): void }).tempo(.1); ok(); }); o.observe(karta, { attributes: true }); })); await s.mouse.move(r.x + r.width / 2, r.y + r.height / 2); await s.mouse.down(); await s.tempo(1); await s.spi(300); tvrd(await k.count(), 'karta zmizla pod prstom, kým odchádzala'); await s.mouse.up(); return otvorene(s, 'odchádzajúca karta'); };
    const [trieda, sprava, mama, este] = await Promise.all([riadok('plocha', '.struna', 1, .42), riadok('spravy', '.riadok', 0, .5), karta(), odchod(), mys(false), mys(true)]), co = `plocha: ${trieda}, Správy: ${sprava}, karta: ${mama}, odchádzajúca karta: ${este}`; tvrd(trieda === '8.B' && mama === 'Mama' && este === 'Mama', `otvorilo sa niečo iné: ${co}`); return co;
  } },

  /* 18:40: somebody is in the account and three people write at once. Whoever went to put it right must find the row free, on any screen; and a tap on its way to a card that has just been replaced is for the one that was there */
  { nazov: 'karta nezavadzia', ms: 45000, async f({ strana }) {
    type W = { pod: string[]; karty: string[]; titul: string[]; tempo(n: number): void }; const save = (kde: object): string => ulozene(doMomentu('prihlasenie', VERI).vstupy, kde), nastavenia = save({ a: 'nastavenia' });
    const nezakryje = async (kde: string, velkost: [number, number]): Promise<number> => {
      const s = await strana({ save: kde, velkost }); await s.po('.telo .riadok'); await s.evaluate(() => {
        const w = window as unknown as W; w.pod = []; w.karty = []; const f = (): void => {
          for (const k of document.querySelectorAll<HTMLElement>('.oznamenie')) { const q = k.getBoundingClientRect(); if (!q.height) continue; if (w.karty.at(-1) !== k.dataset.vlakno) { w.karty.push(k.dataset.vlakno!); w.titul = [k.querySelector('.t')?.textContent ?? '', document.querySelector<HTMLElement>('.telefon')!.dataset.karty!]; } for (const e of document.querySelectorAll('.telo .riadok,.krok,.dole button')) { const r = e.getBoundingClientRect(); if (q.top < r.bottom - 1 && q.bottom > r.top + 1 && q.left < r.right - 1 && q.right > r.left + 1) w.pod.push((e.textContent || e.getAttribute('aria-label'))!.slice(0, 20)); } }
          requestAnimationFrame(f); }; f(); });
      await s.tempo(3); await pocka(s, () => (window as unknown as W).karty.length >= 3, 'tri karty po sebe', 15000); await s.tempo(1); const [pod, titul] = await s.evaluate(() => { const w = window as unknown as W; return [w.pod, w.titul] as const; });      // written down when the card was there: by now it may have gone, as it should
      tvrd(!pod.length, `${velkost.join('×')}: pod kartou bolo ${[...new Set(pod)].join(', ')}`); tvrd(titul[1] === 'titul' && titul[0], 'karta nemá text alebo nie je na mieste nadpisu'); return s.evaluate(() => (window as unknown as W).karty.length); };
    /* every list keeps them at the title; where the head says who is talking or whose page it is, they come under it */
    const kde = async (): Promise<string> => { const s = await strana({ save: ulozene(doMomentu('exkurzia').vstupy, { a: 'plocha' }) }); await s.po('.struna'); const v: string[] = []; for (let i = 0; i < 8; i++) { await s.locator('.struna').nth(i).click(); await s.po('.obraz:not(.odchod) .hlava'); v.push(await s.evaluate(() => document.querySelector<HTMLElement>('.telefon')!.dataset.karty!)); await s.locator('.dole button', { hasText: 'Plocha' }).first().click(); await s.po('.struna'); } return v.join(' '); };
    const vymena = async (): Promise<string> => { const s = await strana({ save: nastavenia }); await s.po('.telo .riadok'); await s.evaluate(() => new Promise<void>(ok => { let bol = ''; const o = new MutationObserver(() => { const v = document.querySelector<HTMLElement>('.oznamenie')?.dataset.vlakno ?? ''; if (bol && v && v !== bol) { o.disconnect(); (window as unknown as W).tempo(.05); ok(); } bol = v || bol; }); o.observe(document.querySelector('.oznamenia')!, { childList: true }); }));
      const na = await s.locator('.oznamenie>span:not(.tvar)>b').textContent(), r = (await s.locator('.oznamenie').boundingBox())!; await s.mouse.move(r.x + r.width / 2, r.y + r.height / 2); await s.mouse.down(); await s.mouse.up(); await s.tempo(1); await s.po('.rozhovor'); return `na karte ${na}, otvorilo sa ${await s.evaluate(() => document.querySelector('.obraz:not(.odchod) .hlava :is(h2,.kto b:has(+ small))')!.textContent)}`; };
    /* Whoever has come for a card keeps it while the others write: a mouse moving over it, in a list and in a conversation, where there may be two, and the keyboard. The others are heard, and the card still leads where it led. When the hand goes, the card goes too */
    const drzi = async (kam: object, ruka: 'myš' | 'klávesnica'): Promise<number> => {
      const s = await strana({ save: save(kam), velkost: [1366, 620] }); await s.po('.obraz:not(.odchod) .hlava'); await s.po('.oznamenie', 15000); await s.tempo(.05); await s.evaluate(() => { const w = window as unknown as { poculo: string[] }, h = document.querySelector('.telefon [role=status]')!; w.poculo = []; new MutationObserver(() => w.poculo.push(h.textContent!)).observe(h, { childList: true, characterData: true, subtree: true }); });
      const r = (await s.locator('.oznamenie').first().boundingBox())!, x = r.x + r.width / 2, y = r.y + r.height / 2, pod = (): Promise<string> => s.evaluate(([x, y, k]) => (k ? document.activeElement : document.elementFromPoint(x, y))?.closest<HTMLElement>('.oznamenie')?.dataset.vlakno ?? 'nič', [x, y, ruka !== 'myš'] as const);
      /* the phone's clock almost stands until the hand is there, or on a busy computer somebody else gets there first */
      if (ruka === 'myš') for (const dx of [0, 6, 0]) await s.mouse.move(x + dx, y); else await s.tab('.oznamenie'); const prve = await pod(); await s.tempo(1); for (let i = 0; i < 24; i++) { if (ruka === 'myš') await s.mouse.move(x + 6 - i % 2 * 6, y); await s.spi(300); }
      const poculo = await s.evaluate(() => (window as unknown as { poculo: string[] }).poculo), teraz = await pod(), kde = `${ruka}, ${Object.values(kam).join(' ')}`; tvrd(poculo.some(t => !t.includes('8.B')), `${kde}: nikto z iného rozhovoru sa neozval`); tvrd(prve === '8b' && teraz === prve, `${kde}: karta viedla do ${prve}, teraz vedie do ${teraz}`);
      if (ruka === 'myš') await s.mouse.move(5, 5); else await kluc(s, 'Tab'); await s.waitForSelector('.oznamenie[data-vlakno="8b"]', { state: 'detached', timeout: 6000 }); return poculo.length; };
    const [a, b, c, miesta, ktora, ...ruky] = await Promise.all([nezakryje(nastavenia, [360, 640]), nezakryje(nastavenia, [1366, 620]), nezakryje(save({ a: 'hovory' }), [844, 390]), kde(), vymena(), drzi({ a: 'nastavenia' }, 'myš'), drzi({ a: 'vlakno', id: 'nina' }, 'myš'), drzi({ a: 'nastavenia' }, 'klávesnica')]); tvrd(miesta === 'titul pod titul titul titul titul titul titul', `miesta kariet: ${miesta}`); tvrd(ktora === 'na karte Mama, otvorilo sa 8.B', ktora); return `${a}, ${b} a ${c} karty, nič pod nimi · ${ktora} · pod rukou ostala, kým písali ďalší (${ruky.join(', ')})`;
  } },

  /* the way on waits for the first pull of the axis; whoever does not pull gets it anyway, a little later */
  { nazov: 'os je prvá', async f({ strana }) {
    const save = ulozene(VECER, null, vecer('os')), dalej = (s: Strana): Promise<boolean> => s.locator('.vecer-dole .tl').last().isVisible(); const [a, b] = await Promise.all([strana({ save }), strana({ save })]); await Promise.all([a.po('.drzadlo'), b.po('.drzadlo')]); tvrd(!await dalej(a) && !await dalej(b), '„Ďalej“ je na obrazovke skôr, než sa os pohla');
    const r = (await a.locator('.drzadlo').boundingBox())!; await a.mouse.move(r.x + 9, r.y + 9); await a.mouse.down(); await a.mouse.move(r.x + 9, r.y - 60, { steps: 5 }); await a.mouse.up(); await a.po('.vecer-dole .tl:last-child', 2000); await b.spi(300); tvrd(!await dalej(b), '„Ďalej“ prišlo hneď'); await b.tempo(6); await b.po('.vecer-dole .tl:last-child', 6000); return 'po prvom potiahnutí, inak sama o chvíľu';
  } },

  { nazov: 'odpočet na nule', ms: 40000, async f({ strana }) {
    const s = await kVyhre(strana), stav = (): Promise<string> => s.evaluate(() => JSON.stringify([document.querySelectorAll('.obraz:not(.odchod) button').length, !!document.querySelector('.zaclona'), document.querySelector('.hlava b')?.textContent])), pred = await stav();
    await s.tempo(12); await pocka(s, () => /00:00/.test(document.querySelector('[data-odpocet]')?.textContent ?? ''), 'nula', 20000); await s.tempo(1); await s.spi(900); tvrd(await stav() === pred, `na nule sa niečo zmenilo: ${pred} → ${await stav()}`); await s.tempo(4); await pocka(s, () => [...document.querySelectorAll('.oznamenie')].some(e => /flauty/.test(e.textContent ?? '')), 'ďalšia obyčajná správa', 15000); return 'na nule sa nestalo nič, potom flauty';
  } },

  { nazov: 'Pomoc odvšadiaľ', ms: 45000, async f({ strana }) {
    const vyhra = doMomentu('vyhra', { exkurzia: VERI.exkurzia }).vstupy, miesta: [string, string, string][] = [['prvý raz', '', '.prvy'], ['plocha', ulozene(vyhra, { a: 'plocha' }), '.struna'], ['výhra', ulozene(vyhra, { a: 'vlakno', id: 'vyhra' }), '[data-odpocet]'], ...['os', 'vidno', 'slovo', 'otazka', 'spat', 'odraz'].map(k => [k, ulozene(VECER, null, vecer(k)), `.vecer[data-krok=${k}]`] as [string, string, string])]; let max = 0;
    await Promise.all(miesta.map(async ([kde, save, sel]) => { const s = await strana({ save: save || undefined }); await s.po(sel); await s.spi(150); const t = Date.now(); await s.locator('.pomoc-tl').click(); await s.po('.strana a.cislo'); max = Math.max(max, Date.now() - t); const x = await s.evaluate(() => ({ cisla: [...document.querySelectorAll<HTMLAnchorElement>('.strana a.cislo')].map(a => a.href), telefon: document.querySelector<HTMLElement>('#obsah')!.checkVisibility(), hladina: getComputedStyle(document.querySelector('#hladina')!).visibility, r: document.querySelector('.strana a.cislo')!.getBoundingClientRect().bottom < innerHeight, c: document.querySelector('.strana .pisat')!.getBoundingClientRect().bottom < innerHeight }));
      tvrd(x.cisla.join() === 'tel:116111,tel:158,tel:112', `${kde}: čísla ${x.cisla}`); tvrd(!x.telefon && x.hladina === 'hidden', `${kde}: telefón ostal vidno`); tvrd(x.r, `${kde}: prvé číslo je pod okrajom`); tvrd(x.c, `${kde}: čet je pod okrajom`); await s.keyboard.press('Escape'); await s.po(sel); })); return `${miesta.length} miest, najdlhšie ${max} ms`;
  } },

  { nazov: 'bez úložiska', async f({ strana, url }) {
    const s = await strana({ kam: 'about:blank' }); await s.addInitScript(() => { Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('zakázané', 'SecurityError'); } }); }); await s.goto(url); await s.po('.prvy'); await s.spi(350); await s.locator('.prvy').click(); await s.po('.cije button'); await s.spi(900); await s.locator('.cije button').first().click(); await s.po('.struna'); await pocka(s, () => !!document.querySelector('.struna.nove'), 'prvá správa', 10000); await s.locator('.simulacia').click(); await s.po('.strana h1'); return 'hrá sa aj tak';
  } },

  { nazov: 'začať znova a vymazať', async f({ strana }) {
    const s = await strana({ save: ulozene(doMomentu('zosit').vstupy, { a: 'plocha' }) }); await s.po('.struna'); await s.locator('.simulacia').click(); const z = await s.locator('.zaznam').textContent(), u = await s.evaluate(() => localStorage.getItem('mirror2')); tvrd(z === u, 'neukazuje presne to, čo je uložené'); const vsetko = await s.evaluate(() => [localStorage.length, document.cookie.length]); tvrd(vsetko[0] === 1 && !vsetko[1], `uložené je aj niečo iné: ${vsetko}`);
    await s.locator('button', { hasText: 'Začať pondelok znova' }).click(); await s.po('.struna'); tvrd((JSON.parse((await s.evaluate(() => localStorage.getItem('mirror2')))!) as { vstupy: unknown[] }).vstupy.length < 6, 'deň sa nezačal znova'); await s.locator('.simulacia').click(); await s.locator('button', { hasText: 'Vymazať všetko' }).click(); await s.po('.prvy'); tvrd(await s.evaluate(() => localStorage.length) === 0, 'po vymazaní niečo ostalo'); return 'po vymazaní je úložisko prázdne';
  } },

  /* a child who touches everything. The seed is fixed, so a failure can be repeated. */
  ...[1, 2, 3].map((semeno): Test => ({ nazov: `náhodné dotyky ${semeno}`, ms: 60000, kde: semeno === 1 ? undefined : ['chromium'], async f({ strana }) {
    const s = await strana({ velkost: semeno === 3 ? [1366, 768] : [360, 640], save: ulozene(doMomentu(['matika-8', 'vyhra', 'prihlasenie'][semeno - 1], VERI).vstupy, { a: 'plocha' }) }); await s.po('.struna'); await s.tempo(5); let r = semeno * 7919, n = 0; const nah = (k: number): number => { r = (r * 48271) % 2147483647; return r % k; }, kde = new Set<string>(); const kon = Date.now() + 22000;
    while (Date.now() < kon && !/^vecer/.test(await druh(s))) {
      const [v, m] = await s.evaluate(i => { const b = [...document.querySelectorAll<HTMLElement>('.telefon button:not([disabled]),.telefon .bub')].filter(e => e.checkVisibility() && !e.closest('[inert],.odchod')); const e = b[i % Math.max(1, b.length)]; e?.click(); return [b.length, document.querySelector('.obraz:not(.odchod) h2,.obraz:not(.odchod) .kto b')?.textContent ?? 'plocha'] as [number, string]; }, nah(997));
      tvrd(v > 0 || /^vecer/.test(await druh(s)) || await s.locator('.telefon.do-noci').count(), 'na obrazovke nie je nič, čoho sa dá dotknúť'); kde.add(m); n++; await s.spi(35);
    } return `${n} dotykov, ${kde.size} miest`;
  } })),

  /* every size from the smallest phone to a wall; 1366×620 is what a school laptop leaves of its screen, 911×512 the same enlarged to 150 % for a projector */
  ...([[320, 568], [360, 640], [390, 844], [844, 390], [768, 1024], [1024, 768], [911, 512], [1366, 620], [1366, 768], [1920, 1080], [3840, 2160]] as [number, number][]).map((velkost): Test => ({ nazov: `veľkosť ${velkost.join('×')}`, kde: ['chromium'], ms: 60000, async f({ strana }) {
    const vyhra = doMomentu('vyhra', { exkurzia: VERI.exkurzia }).vstupy, ucet = doMomentu('prihlasenie', VERI).vstupy, zle: string[] = [];
    const miesta: [string, string | undefined, string, ((s: Strana) => Promise<void>)?][] = [
      ['prvý raz', undefined, '.prvy'], ['mená', undefined, '.prvy', async s => { await s.locator('.prvy').click(); await s.po('.cije button'); await s.spi(1200); }], ['plocha', ulozene(vyhra, { a: 'plocha' }), '.struna'], ['rozhovor', ulozene(vyhra, { a: 'vlakno', id: 'vyhra' }), '[data-odpocet]', async s => { await s.locator('.napis').click(); await s.spi(300); }], ['správa', ulozene(vyhra, { a: 'vlakno', id: 'vyhra' }), '[data-odpocet]', async s => { await s.evaluate(() => document.querySelector('.oznamenia')?.remove()); await naBublinu(s.locator('.sprava .bub').last()); await s.po('.akcia'); }],
      ['zblízka', ulozene(vyhra, { a: 'vlakno', id: 'vyhra' }), '[data-odpocet]', async s => { await s.evaluate(() => document.querySelector('.oznamenia')?.remove()); await naBublinu(s.locator('.sprava .bub').last()); await s.locator('.akcia').first().click(); await s.po('.fakty'); }], ['adresa', ulozene(vyhra, { a: 'web', id: 'vyhra' }), '.riadok-adresy', async s => { await s.locator('.riadok-adresy').click(); await s.po('.panel .adresa'); }],
      ['stránka', ulozene(vyhra, { a: 'web', id: 'vyhra' }), '.obraz'], ['papier', ulozene(vyhra, { a: 'web', id: 'exkurzia' }), '.obraz'], ['fotka', ulozene(vyhra, { a: 'fotky', id: 'macka' }), '.fakty'], ['mail', ulozene(vyhra, { a: 'posta', id: 'skolnik' }), '.list'], ['mama', ulozene(ucet, { a: 'vlakno', id: 'mama' }), '.rozhovor'], ['simulácia', ulozene(vyhra, { a: 'plocha' }), '.struna', async s => { await s.locator('.simulacia').click(); await s.po('.strana'); }], ['účet', ulozene(ucet, { a: 'nastavenia', cast: 'ucet' }), '.obraz'], ['fotky', ulozene(vyhra, { a: 'fotky' }), '.dlazdica'], ['pomoc', ulozene(vyhra, { a: 'plocha' }), '.struna', async s => { await s.locator('.pomoc-tl').click(); await s.po('.strana'); }],
      ...['os', 'vidno', 'slovo', 'otazka', 'spat', 'odraz'].map(k => [k, ulozene(VECER, null, vecer(k)), `.vecer[data-krok=${k}]`] as [string, string, string]),
    ];
    for (const p of [0, 1, 2]) await Promise.all(miesta.filter((_, i) => i % 3 === p).map(async ([kde, save, sel, f]) => { const s = await strana({ velkost, save }); await s.po(sel); await s.spi(700); await f?.(s); await s.spi(250); zle.push(...(await pohlad(s)).map(x => `${kde}: ${x}`), ...s.chyby.map(x => `${kde}: ${x}`)); await s.context().close(); }));
    tvrd(!zle.length, zle.slice(0, 12).join('\n      ')); return `${miesta.length} obrazoviek`;
  } })),

  /* WCAG 2.2 AA, as far as a machine can tell. A card that has just arrived lies over a row for a few seconds; it is judged on the home screen. The reflection under a word is a picture of it, not text to be read. */
  { nazov: 'prístupnosť', kde: ['chromium'], ms: 70000, async f({ strana }) {
    const axe = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8'), vyhra = doMomentu('vyhra', { exkurzia: VERI.exkurzia }).vstupy, ucet = doMomentu('prihlasenie', VERI).vstupy, zle: string[] = []; let n = 0;
    const kde: [string, string | undefined, string, ((s: Strana) => Promise<void>)?][] = [
      ['prvý raz', undefined, '.prvy'], ['mená', undefined, '.prvy', async s => { await s.locator('.prvy').click(); await s.po('.cije button'); await s.spi(1300); }], ['plocha', ulozene(vyhra, { a: 'plocha' }), '.struna'], ['trieda', ulozene(vyhra, { a: 'trieda', v: '8b' }), '.rozhovor'], ['oznamy', ulozene(vyhra, { a: 'trieda', v: 'oznamy' }), '.rozhovor'], ['výhra', ulozene(vyhra, { a: 'vlakno', id: 'vyhra' }), '[data-odpocet]', async s => { await s.locator('.napis').click(); await s.spi(250); }],
      ['menu správy', ulozene(vyhra, { a: 'vlakno', id: 'vyhra' }), '[data-odpocet]', async s => { await naBublinu(s.locator('.sprava .bub').last()); await s.po('.akcia'); await s.spi(250); }], ['stránka', ulozene(vyhra, { a: 'web', id: 'vyhra' }), '.obraz'], ...(['spravy', 'prud', 'fotky', 'posta', 'web', 'hovory', 'nastavenia'].map(a => [a, ulozene(ucet, { a }), '.obraz'] as [string, string, string])), ['účet', ulozene(ucet, { a: 'nastavenia', cast: 'ucet' }), '.obraz'],
      ['leží', ulozene([...vyhra, { u: 'poloz' }], null), '.polozeny'], ['pomoc', ulozene(vyhra, { a: 'plocha' }), '.struna', async s => { await s.locator('.pomoc-tl').click(); await s.po('.strana'); }], ['simulácia', ulozene(vyhra, { a: 'plocha' }), '.struna', async s => { await s.locator('.simulacia').click(); await s.po('.strana'); }], ...['os', 'vidno', 'slovo', 'otazka', 'spat', 'odraz'].map(k => [k, ulozene(VECER, null, vecer(k)), `.vecer[data-krok=${k}]`] as [string, string, string]),
    ];
    for (const p of [0, 1, 2, 3]) await Promise.all(kde.filter((_, i) => i % 4 === p).map(async ([k, save, sel, f]) => { const s = await strana({ save, bypassCSP: true }); await s.po(sel); await s.spi(sel.startsWith('.vecer') ? 3400 : 900); await f?.(s); if (k !== 'plocha') await s.evaluate(() => document.querySelector('.oznamenia')?.replaceChildren()); await s.evaluate(axe); type Nalez = { id: string; impact: string; nodes: { html: string; any: { message: string }[] }[] };
      /* a message that is just fading in is pale for a quarter of a second; only what is still there on the second look counts */
      const pozri = async (): Promise<Nalez[]> => await s.evaluate(async () => (await (window as unknown as { axe: { run(d: Document, o: object): Promise<{ violations: Nalez[] }> } }).axe.run({ exclude: ['.odlesk', '.slovo-odlesk'] } as never, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] })).violations) as Nalez[]; let v = await pozri(); if (v.length) { await s.spi(800); v = await pozri(); } n++; zle.push(...v.map(x => `${k}: ${x.id} (${x.impact}) ${x.nodes.length}× ${x.nodes[0].html.slice(0, 110)} — ${x.nodes[0].any[0]?.message?.slice(0, 160) ?? ''}`)); await s.context().close(); }));
    tvrd(!zle.length, zle.join('\n      ')); return `${n} obrazoviek bez nálezu`;
  } },

  /* slow 4G as Lighthouse has it, and a processor four times slower */
  { nazov: 'pomalá sieť', kde: ['chromium'], async f({ strana }) {
    const s = await strana({ kam: 'about:blank', hodiny: false }), k = await s.context().newCDPSession(s); await k.send('Network.enable'); await k.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 750e3 / 8 }); await k.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    const url = s.context().pages()[0].url(); void url; const t0 = Date.now(); await s.goto(ZAKLAD, { waitUntil: 'commit' }); await s.po('.prvy'); const line = Date.now() - t0; await s.locator('.prvy').click({ force: true }); await s.po('.cije button'); await s.waitForFunction(() => !document.querySelector('.cije')?.closest('[inert]')); await s.locator('.cije button').first().click({ force: true }); const t1 = Date.now(); await s.po('.struna'); await pocka(s, () => !!document.querySelector('.struna.nove'), 'prvá správa', 10000); const prva = Date.now() - t1;
    tvrd(line < 3000, `čiara až po ${line} ms`); tvrd(prva < 3000, `prvá správa až ${prva} ms po mene`); return `čiara ${(line / 1000).toFixed(1)} s od otvorenia, prvá správa ${(prva / 1000).toFixed(1)} s po výbere mena`;
  } },
];

/* ── The runner ── */
let ZAKLAD = ''; const chce = process.argv.slice(2).map(x => x.toLowerCase()), PREHLIADACE = { chromium, firefox, webkit } as const, zac = Date.now();
const { s: srv, url } = await server(); ZAKLAD = url; const beh: Partial<Record<Meno, Promise<Browser>>> = {}, spusti = (m: Meno): Promise<Browser> => (beh[m] ??= PREHLIADACE[m].launch(m === 'chromium' ? { channel: 'chrome', args: ['--use-angle=d3d11', '--enable-gpu', '--mute-audio'] } : {}));
const praca = TESTY.flatMap(t => (t.kde ?? (Object.keys(PREHLIADACE) as Meno[])).map(m => ({ t, m }))).filter(({ t, m }) => chce.every(c => t.nazov.toLowerCase().includes(c) || m.includes(c))).sort((a, b) => (b.t.ms ?? 30000) - (a.t.ms ?? 30000)); let zle = 0; const vsetkych = praca.length, NAJVIAC: Record<Meno, number> = { chromium: 6, firefox: 2, webkit: 3 }, bezi: Record<Meno, number> = { chromium: 0, firefox: 0, webkit: 0 };
async function robotnik(): Promise<void> {
  while (praca.length) {
    const k = praca.findIndex(x => bezi[x.m] < NAJVIAC[x.m]); if (k < 0) { await new Promise(o => setTimeout(o, 80)); continue; } const [{ t, m }] = praca.splice(k, 1); bezi[m]++; const t0 = Date.now(), otvorene: BrowserContext[] = [], strany: Strana[] = []; let casovac: ReturnType<typeof setTimeout> | undefined;
    try {
      const n = nastroj(await spusti(m), m, url, otvorene), p = n.strana; n.strana = async x => { const s = await p(x); strany.push(s); return s; };
      const r = await Promise.race([t.f({ ...n, strana: n.strana }), new Promise<never>((_, zlyhaj) => { casovac = setTimeout(() => zlyhaj(new Error(`trvá dlhšie ako ${(t.ms ?? 30000) / 1000} s`)), t.ms ?? 30000); })]); const chyby = [...new Set(strany.flatMap(s => s.chyby))], cudzie = [...new Set(strany.flatMap(s => s.cudzie))];
      tvrd(!chyby.length, `chyby v konzole: ${chyby.join(' | ')}`); tvrd(!cudzie.length, `volá von: ${cudzie.join(' ')}`); console.log(`✓ ${m.padEnd(8)} ${t.nazov}${r ? ` · ${r}` : ''} · ${((Date.now() - t0) / 1000).toFixed(1)} s`);
    } catch (e) { zle++; const s = strany.at(-1); console.log(`✗ ${m.padEnd(8)} ${t.nazov} · ${((Date.now() - t0) / 1000).toFixed(1)} s\n      ${(e as Error).message.split('\n').slice(0, 14).join('\n      ')}`); if (process.env.SNIMKY && s && !s.isClosed()) await s.screenshot({ path: `${process.env.SNIMKY}/${m}-${t.nazov.replace(/\W+/g, '-')}.png` }).catch(() => {}); }
    finally { bezi[m]--; clearTimeout(casovac); await Promise.all(otvorene.map(c => c.close().catch(() => {}))); }
  }
}
await Promise.all(Array.from({ length: Math.min(6, vsetkych) }, robotnik)); await Promise.all(Object.values(beh).map(b => b.then(x => x.close(), () => {}))); srv.close();
console.log(`\n${vsetkych - zle} z ${vsetkych} v poriadku, ${((Date.now() - zac) / 1000).toFixed(0)} s`); process.exit(zle ? 1 : 0);
