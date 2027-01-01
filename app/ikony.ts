/* Drawings of our own, made of the same thin lines as everything else. None of them is anybody's icon. */
const k = (d: string, x = ''): string => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" ${x}>${d}</svg>`;
export const IK = {
  domov: k('<rect x="4" y="4" width="6.500" height="6.500" rx="2"/><rect x="13.500" y="4" width="6.500" height="6.500" rx="2"/><rect x="4" y="13.500" width="6.500" height="6.500" rx="2"/><rect x="13.500" y="13.500" width="6.500" height="6.500" rx="2"/>'),
  spravy: k('<path d="M6.200 4.500h11.600a2.700 2.700 0 0 1 2.700 2.700v6.600a2.700 2.700 0 0 1-2.700 2.700h-6.600L6.800 20v-3.500h-.6a2.700 2.700 0 0 1-2.700-2.700V7.200a2.700 2.700 0 0 1 2.700-2.700Z"/><path d="M7.500 10.500c1.100-1.800 2.200-1.800 3.300 0s2.200 1.800 3.300 0 1.700-1.700 2.400-.9"/>'),
  prud: k('<rect x="4.500" y="7.800" width="15" height="12.700" rx="2.400"/><path d="M7 4.800h10M12 17.200c-2.500-1.700-3.400-3-3.400-4.200a1.800 1.800 0 0 1 3.400-.8 1.800 1.800 0 0 1 3.400.8c0 1.200-.9 2.500-3.400 4.200Z"/>'),
  posta: k('<rect x="3.500" y="5.500" width="17" height="13" rx="2.200"/><path d="m4.300 7.200 6.200 5.300a2.300 2.300 0 0 0 3 0l6.200-5.300"/>'),
  web: k('<circle cx="12" cy="12" r="8.500"/><path d="M3.800 9.500c2.700-1.400 5.400-1.400 8.200 0s5.500 1.400 8.200 0M3.800 14.800c2.700-1.400 5.400-1.400 8.200 0s5.500 1.400 8.200 0M12 3.500v17"/>'),
  nastavenia: k('<path d="M3.500 7h8M16.500 7h4M3.500 12h2M10.500 12h10M3.500 17h9.500M18 17h2.500"/><circle cx="14" cy="7" r="2.400"/><circle cx="8" cy="12" r="2.400"/><circle cx="15.500" cy="17" r="2.400"/>'),
  oznam: k('<path d="M4 10.200v3.600h3.200l7.800 4.400V5.800l-7.800 4.400ZM7.200 13.800l1.200 5.400M18 9.200c1.300 1.700 1.300 3.900 0 5.600"/>'),
  poloz: k('<rect x="6.500" y="2.800" width="11" height="12.500" rx="2.200"/><path d="M2.500 19.200c2.400-1.300 4.400-1.300 6.700 0s4.300 1.300 6.700 0 4.300-1.300 5.600-.4"/>'),
  zdvihni: k('<rect x="6.500" y="2.800" width="11" height="18.400" rx="2.200"/><path d="M12 15.500V8.300M8.900 11.200 12 8.100l3.100 3.100"/>'),
  zavri: k('<path d="M14.800 4.500 7.300 12l7.500 7.500"/>'),
  krizik: k('<path d="m6 6 12 12M18 6 6 18"/>'),
  zavolaj: k('<path d="M7.100 3.900 9.300 4.300 10.400 8.400 8.300 10a12 12 0 0 0 5.700 5.700l1.600-2.100 4.100 1.100.4 2.200c.1 1.700-1.200 3.200-2.900 3.100C10.300 19.600 4.400 13.700 4 6.800 3.900 5.100 5.400 3.800 7.100 3.900Z"/>'),
  poloz2: k('<path transform="rotate(135 12 12)" d="M7.100 3.900 9.300 4.300 10.400 8.400 8.300 10a12 12 0 0 0 5.700 5.700l1.600-2.100 4.100 1.100.4 2.200c.1 1.700-1.200 3.200-2.900 3.100C10.300 19.600 4.400 13.700 4 6.800 3.900 5.100 5.400 3.800 7.100 3.900Z"/>'),
  pero: k('<path d="M4.500 19.500 6 14.800 15.800 5a2.100 2.100 0 0 1 3 3L9 17.900l-4.500 1.600Z"/>'),
  blizsie: k('<circle cx="10.800" cy="10.800" r="6.300"/><path d="m15.500 15.500 4.700 4.700"/>'),
  ukazat: k('<circle cx="7.300" cy="7.600" r="3.100"/><circle cx="16.700" cy="7.600" r="3.100"/><path d="M2.300 19c.3-3.700 2.200-5.700 5-5.700 2.200 0 3.800 1.200 4.700 3.300.9-2.100 2.500-3.300 4.700-3.300 2.800 0 4.700 2 5 5.700"/>'),
  ulozit: k('<path d="M6.500 3.500h11v17L12 16.300l-5.500 4.200Z"/>'),
  preposlat: k('<path d="M13 5.500 19.500 12 13 18.500M4.500 5.500 11 12l-6.500 6.500"/>'),
  nahlasit: k('<path d="M6 21V3.800M6 4.500c4-2 7.500 2 12.500 0v9c-5 2-8.500-2-12.500 0"/>'),
  zablokovat: k('<circle cx="12" cy="12" r="8.500"/><path d="m6.200 6.200 11.600 11.600"/>'),
  hraj: k('<path d="M8 5.200v13.600L19 12Z"/>'), stop: k('<path d="M8 5.500v13M16 5.500v13"/>'),
  zvuk: k('<path d="M3 12c1.500-5.300 3-5.300 4.500 0s3 5.300 4.500 0 3-5.300 4.500 0 3 5.300 4.500 0"/>'),
  ticho: k('<path d="M3 12h18"/>'),
  srdce: k('<path d="M12 20C5.500 15.500 3.300 12.200 3.300 8.900A4.700 4.700 0 0 1 12 6.500a4.700 4.700 0 0 1 8.700 2.400c0 3.300-2.200 6.600-8.700 11.100Z"/>'),
  os: k('<path d="M7.500 9.500 12 5l4.500 4.500M7.500 14.500 12 19l4.500-4.500"/>'),
  vpravo: k('<path d="M9.200 4.500 16.700 12l-7.500 7.500"/>'),
  sipka: k('<path d="M12 5v13M6.500 12.800 12 18.300l5.500-5.500"/>'),
  nahraj: k('<path d="M12 4v11M7.500 10.800 12 15.300l4.500-4.500M4.500 19.500h15"/>'),
  zamok: k('<rect x="5" y="10.500" width="14" height="9.500" rx="2"/><path d="M8.500 10.500V7.700a3.500 3.500 0 0 1 7 0v2.800"/>'),
  telefon: k('<rect x="6.500" y="2.800" width="11" height="18.400" rx="2.200"/><path d="M10.500 18h3"/>'),
  fotka: k('<rect x="3.500" y="5" width="17" height="14" rx="2"/><path d="M4 15.500c3.500-3.500 6-3.500 9 0 2.200-2.200 4.600-2.200 7 0"/>'),
};
/* the school's linden leaf, drawn like everything else here: one outline in several sizes */
export const LIPA = ((): string => {
  const obrys = (k: number): string => { let d = ''; for (let i = 0; i < 56; i++) { const t = i / 56 * Math.PI * 2, x = 16 * Math.sin(t) ** 3, y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t) - 4.5 * Math.exp(-(((t - Math.PI) / .3) ** 2)); d += `${i ? 'L' : 'M'}${(20 + k * x).toFixed(1)} ${(21 - k * (y - 1)).toFixed(1)}`; } return `<path d="${d}Z"/>`; };
  return `<svg viewBox="0 0 40 46" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">${[1.05, .82, .59, .36, .15].map(obrys).join('')}<path d="M20 16.500c.2-4.500 1.200-8.500 4.500-13"/></svg>`;
})();
/* nobody's face, as on the slides */
export const NIKTO = '<svg viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" fill="#CAD5E2"/><path fill="#90A1B9" d="M24 8.600c5.900 0 9.400 3.500 9.400 9.300 0 1.100-.1 1.900-.3 2.700.9.200 1 1.200.8 2.300-.3 1.400-1 2.400-2 2.500-.5 1.900-1.300 3.400-2.300 4.600v2.500c0 1.300.6 2.100 2 2.600 5.300 1.900 9.700 4 11.600 8.300L43.200 48H4.800v-4.600c1.900-4.300 6.300-6.400 11.600-8.300 1.400-.5 2-1.300 2-2.600V30c-1-1.200-1.800-2.700-2.300-4.600-1-.1-1.700-1.100-2-2.500-.2-1.100-.1-2.100.8-2.300-.2-.8-.3-1.600-.3-2.700 0-5.800 3.500-9.300 9.400-9.300Z"/></svg>';

const cislo = (id: string): number => { let h = 7; for (const c of id) h = (h * 31 + c.charCodeAt(0)) % 9973; return h; };
/* The rows of every list hang on strings, the way the names do at home. What is new weighs something: its string gives way and the others open under it. */
export function strunka(id: string, nove = false): string {
  const h = cislo(id), s = (h % 13) * .5, c = .44 + (h % 7) * .04, n = nove ? 6 : 2; let d = '';
  for (let k = 0; k < n; k++) { d += `<path vector-effect="non-scaling-stroke" opacity="${(nove ? .62 - k * .075 : .4 - k * .22).toFixed(2)}" d="`; for (let i = 0; i <= 28; i++) { const x = i / 28, m = Math.sin(Math.PI * x), y = 3 + m * .8 * Math.sin(x * 7 + s + k * .9) + (nove ? 11.5 * k / 5 * Math.sqrt(m) * Math.exp(-(((x - c) / .24) ** 2)) : 0); d += `${i ? 'L' : 'M'}${(x * 320).toFixed(0)} ${y.toFixed(2)}`; } d += '"/>'; }
  return `<svg viewBox="0 0 320 16" preserveAspectRatio="none" fill="none" stroke="currentColor" aria-hidden="true" focusable="false">${d}</svg>`;
}

/* Everybody has a wave of their own: the same five lines, bent by who they are. The letter lies on them. */
export function podpis(id: string): string {
  const h = cislo(id);
  const a = 2.2 + (h % 7) * .55, f = 1 + (h % 3), p = (h % 11) * .6, g = 1.4 + (h % 5) * .7; let d = '';
  for (let n = 0; n < 7; n++) { const y = 6 + n * 6; d += `<path d="M0 ${y}`; for (let x = 4; x <= 48; x += 4) d += ` L${x} ${(y + a * Math.sin(x / 48 * Math.PI * 2 * f + p + n * .5) + g * Math.sin(x / 48 * Math.PI * 5 + n)).toFixed(1)}`; d += '"/>'; }
  return `<svg viewBox="0 0 48 48" fill="none" stroke="#90A1B9" stroke-width="1" aria-hidden="true"><rect width="48" height="48" fill="#26344A" stroke="none"/><g opacity=".55">${d}</g></svg>`;
}
