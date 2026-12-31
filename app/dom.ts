/* DOM with Slovak typesetting. Strings are always set as text, never as markup. Ported from Mirror.html. */
const LEPI = /^[(„]*[ksvzouaiKSVZOUAI]$/, NIE = /^[(„]*nie$/i, PRED = /^[(„]*(číslo|č\.|ZŠ)$/i, MESIAC = /^(januára|februára|marca|apríla|mája|júna|júla|augusta|septembra|októbra|novembra|decembra)(?!\p{L})/u, JE = /^(som|si|je|sme|ste|sú)(?!\p{L})/u, NB = '\u00a0';
/* a non-breaking space after one-letter prepositions and conjunctions, before a dash and before a face, inside „nie je“, „číslo 14“, „20. mája“ and „8.A 16“, and between a number and its unit */
export function sadzba(text: string): string {
  const w = text.split(' '); let v = w[0];
  for (let i = 1; i < w.length; i++) v += (LEPI.test(w[i - 1]) || PRED.test(w[i - 1]) || (/^\d{1,2}\.$/.test(w[i - 1]) && MESIAC.test(w[i])) || (/^\d\.[A-Z]$/.test(w[i - 1]) && /^\d/.test(w[i])) || (NIE.test(w[i - 1]) && JE.test(w[i])) || /^([—–]$|\p{Extended_Pictographic})/u.test(w[i]) || (/^\d+$/.test(w[i - 1]) && /^(\d+|z|min|minút|rokov|sekúnd|%)$/.test(w[i])) ? NB : ' ') + w[i];
  return v;
}
type Dieta = Node | string | null | undefined | false | Dieta[];
type Vlastnosti = { svg?: string; text?: string } & { [k: string]: unknown };
/* el('button.tl.hlavne', { onclick }, 'Text') */
export function el<K extends keyof HTMLElementTagNameMap>(znacka: K | `${K}.${string}`, p?: Vlastnosti | null, ...deti: Dieta[]): HTMLElementTagNameMap[K];
export function el(znacka: string, p?: Vlastnosti | null, ...deti: Dieta[]): HTMLElement {
  const [t, ...tr] = znacka.split('.'), e = document.createElement(t || 'div'); if (tr.length) e.className = tr.join(' ');
  for (const [k, v] of Object.entries(p ?? {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v as EventListener);
    else if (k === 'svg') e.innerHTML = v as string;                            // only ever our own drawings
    else if (k === 'text') e.textContent = v as string;                         // exactly as typed
    else e.setAttribute(k, v === true ? '' : String(v));
  }
  const vloz = (d: Dieta): void => { if (Array.isArray(d)) d.forEach(vloz); else if (d != null && d !== false) e.append(typeof d === 'string' ? sadzba(d) : d); };
  deti.forEach(vloz); return e;
}
/* an address inside a sentence moves to the next line whole, if it fits there, and takes the full stop behind it along */
export const ADRESA = /https?:\/\/[^\s)]+|[\w.-]+\.nanecisto[^\s)]*/;
const HOLA = /[\w-]+\.sk(?![\w-])/;                                          // the mirror names a site without its https
export const sAdresou = (t: string, a = (ADRESA.exec(t) ?? HOLA.exec(t))?.[0]): (string | HTMLElement)[] => {
  const i = a ? t.indexOf(a) : -1; if (i < 0) return [t]; const k = i + a!.length, n = k + /^[.,!?:“)]*/.exec(t.slice(k))![0].length;
  return [t.slice(0, i), el('span.adr', { text: t.slice(i, n) }), t.slice(n)];
};
export const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document): T | null => r.querySelector<T>(s);
/* Two quick clicks in one place are one click. On a school computer everything is opened with two, and the second would press whatever has just come under the pointer: the row opens the list of calls, and the phone is already calling Nina.
   It is the time the taps were made that counts, not the time a slow phone got to them. A tap that has hit nothing is not the first of two: that one is allowed to be put right at once */
export function dvaSuJeden(): void {
  let x = 0, y = 0, kedy = -1e9;
  for (const u of ['pointerdown', 'click'] as const) addEventListener(u, e => {
    if (u === 'click' && !e.detail) return;                                      // from the keyboard
    if (e.timeStamp - kedy < 400 && Math.hypot(e.clientX - x, e.clientY - y) < 24) { e.preventDefault(); e.stopImmediatePropagation(); }
    else if (u === 'click' && (e.target as Element).closest('button,a,.bub')) { x = e.clientX; y = e.clientY; kedy = e.timeStamp; }
  }, true);
}
export const cakaj = (ms: number): Promise<void> => new Promise(ok => setTimeout(ok, ms));
export const skryte = (t: string): HTMLElement => el('span.len-citac', { text: t });
