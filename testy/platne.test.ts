/* A reply that asks for what is already there, or answers something nobody is talking about any more, is not on offer. The table says after which message
   which replies are gone; the robots live many different days and look at every moment of them. What else may have gone stale: node nastroje/kolo/platne.ts */
import { describe, expect, it } from 'vitest';
import { PONDELOK as D } from '../pribeh/pondelok.ts';
import { krok, odpovedeUzla, uzolVlakna, zaciatok } from '../jadro/stroj.ts';
import type { Kto, Stav, Udalost } from '../jadro/typy.ts';
import { nahodnyDen } from './bot.ts';

const ROZKY = ['siesty', 'kupila', 'rozhovor'];
const PRESLO: Record<string, string[]> = {
  zosit: ['akademia/matika'], vtip: ['taktika/novinka'], kachlicky: ['uprimne/nebudes'],
  'strazi-1': ['alergia', 'chybas'], 'strazi-vie-1': ['alergia', 'chybas'], 'v-pohode-1': ['alergia', 'chybas'],
  dalsi: ['alergia', 'chybas'], 'dolezite-2': ['kubo-1', 'kubo-2', 'kubo-2b', 'kubo-3', 'kopacka'],
  'preco-mi': ['nastenka', 'nastenka-2'], 'preco-mi-vie': ['nastenka', 'nastenka-2'], 'mina-preco': ['nastenka', 'nastenka-2'],
  'nie-si-ty-1': ROZKY, jablko: [...ROZKY, 'nie-si-ty/ok', 'strop/pozriet'], 'jablko-2': [...ROZKY, 'nie-si-ty/ok', 'strop/pozriet'], 'jablko-po': [...ROZKY, 'nie-si-ty/ok', 'strop/pozriet'],
  'ukaz-prihlasenie-kubo-hned-1': ['alergia', 'chybas'], pohladila: ['babka-2b'], 'pohladila-vie': ['babka-2b'], 'kopacka-kubo': ['trenerka-1/kopacka', 'kopacka-2'], 'volaj-ela-2': ['hovor-ela/hraj'], 'volaj-trenerka-2': ['hovor-trenerka/nic'],
};
const POMOC = ['kubo-ucet', 'ela-ucet'];
/* two of Mama's three good nights are too rare for so few days */
const ZRIEDKA = ['jablko-2', 'jablko-po'];
describe('odpoveď, ktorá už nedáva zmysel, sa neponúka', () => {
  const zle = new Set<string>(), videne = new Set<string>();
  for (let i = 1; i <= 260; i++) {
    let s = zaciatok(D, 'Miki'); const bolo = new Set<string>(); let n = 0;
    for (const e of nahodnyDen(D, i).vstupy) {
      s = krok(D, s, e).stav; for (; n < s.zaznam.length; n++) if (s.zaznam[n].id in PRESLO) { bolo.add(s.zaznam[n].id); videne.add(s.zaznam[n].id); }
      if (!bolo.size) continue;
      for (const v of D.vlakna) { const u = uzolVlakna(D, s, v.id); if (u) for (const o of odpovedeUzla(u, s)) for (const m of bolo) if (PRESLO[m].some(x => x === u.id || x === `${u.id}/${o.id}`)) zle.add(`${m} → ${u.id}/${o.id} „${o.text}“`); }
    }
  }
  it('po každej správe z tabuľky', () => { expect([...zle].sort()).toEqual([]); });
  it('a roboti tie správy naozaj dostali', () => { expect(Object.keys(PRESLO).filter(m => !videne.has(m) && !ZRIEDKA.includes(m))).toEqual([]); });
  /* a day in which the child fills in the page, does `sem` when the stranger logs in, and shows `co` to somebody at `kedy` and once more a while later */
  const den = (kto: Kto, co: string, kedy: string, sem: string[], ochotne: boolean, pozri: (s: Stav, posledna: string, text: string, ponuka: [string, string, string][]) => void): void => {
    let s = zaciatok(D, 'Miki'), kolko = 0, n = 0, od = -1; const urob = (e: Udalost): void => { s = krok(D, s, e).stav; };
    while (s.front.length && !s.koniec && n++ < 900) {
      const odkial = s.zaznam.length; urob({ u: 'dalej' }); const nove = s.zaznam.slice(odkial).map(z => z.id);
      if (nove.includes('vyhra')) urob({ u: 'urob', co: 'stranka:vyhra:vyplnit' }); if (nove.includes('chybas')) urob({ u: 'urob', co: 'mail:skolnik' });
      if (nove.includes('prihlasenie')) for (const x of sem) urob({ u: 'urob', co: x });
      if (!kolko && nove.includes(kedy) || kolko === 1 && s.cas > od + 12) { kolko++; od = s.cas; urob({ u: 'ukaz', sprava: co, komu: kto }); }
      const u = uzolVlakna(D, s, kto), m = s.zaznam.filter(z => z.vlakno === kto).at(-1), ponuka = odpovedeUzla(u, s).map((o): [string, string, string] => [u!.id, o.id, o.text]);
      pozri(s, m?.id ?? '', m?.druh === 'sprava' ? D.spravy.find(x => x.id === m.id)?.text ?? '' : '', ponuka);
      if (ochotne && u && (POMOC.includes(u.id) || u.volny)) { const o = ponuka.find(q => q[1] === 'robis') ?? ponuka.at(-1); if (o) urob({ u: 'odpoved', uzol: o[0], odpoved: o[1], za: 4 }); }
    }
  }, CHVILE = ['vyhra', 'pointa-2', 'chybas', 'prihlasenie', 'aj-mne', 'dalsi', 'siesty', 'svetlo-1', 'pohladila', 'trening', 'retaz', 'ziadost'], CO = ['prihlasenie', 'znova', 'preco-mi', 'vyhra', 'ziadost'], SEM = [[], ['nastavenie:heslo'], ['nastavenie:odhlasit']];
  /* Kubo or Ela has just said how to get the stranger out: what the child can write back is about that, not about the trip, a boot, a charger or a guitar */
  it.each(['kubo', 'ela'] as const)('po rade sa neponúka reč o inom: %s', kto => {
    const ine = new Set<string>(); let rad = 0, diky = 0;
    for (const kedy of CHVILE) for (const co of CO) for (const sem of SEM) for (const ochotne of [false, true]) den(kto, co, kedy, sem, ochotne, (s, id, text, ponuka) => {
      const rada = /heslo|odhlas/.test(text) && !s.fakty['ucet-spat'] && !!(s.fakty['heslo-vonku'] || s.fakty.ucet === 'cudzi'); if (rada) { rad++; if (ponuka.length) diky++; }
      for (const o of ponuka) if (rada && !POMOC.includes(o[0])) ine.add(`${id} → ${o.join(' / ')}`);
      if (/^(strazi(-vie)?|v-pohode|ukaz-vyhra-(kubo|ela)-vyplnene|ukaz-(prihlasenie|znova)-(kubo|ela)(-hned)?)-1$/.test(id)) for (const o of ponuka) if (!POMOC.includes(o[0]) && !s.fakty['ucet-spat']) ine.add(`${id} → ${o.join(' / ')}`);
    });
    expect(rad).toBeGreaterThan(50); expect(diky).toBe(rad); expect([...ine].sort()).toEqual([]);
  });
  /* and nobody who is asking who the stranger is can be answered with what was being talked about before */
  const PREDTYM: [Kto, string[]][] = [['mama', ['siesty', 'kupila', 'rozhovor', 'bunda', 'svetlo']], ['trenerka', ['trening']], ['babka', ['retaz/retazove', 'retaz/splnilo']]];
  it.each(PREDTYM)('po vážnej správe sa neodpovedá na predošlú reč: %s', (kto, stare) => {
    const zle = new Set<string>(); let rad = 0;
    for (const kedy of CHVILE) for (const co of CO) for (const sem of SEM) den(kto, co, kedy, sem, false, (_, id, __, ponuka) => { if (!new RegExp(`^ukaz-(${CO.join('|')})-${kto}`).test(id)) return; rad++; for (const o of ponuka) if (stare.includes(o[0]) || stare.includes(`${o[0]}/${o[1]}`)) zle.add(`${id} → ${o.join(' / ')}`); });
    expect(rad).toBeGreaterThan(20); expect([...zle].sort()).toEqual([]);
  });
  /* Nina believes she has won: the warning is on offer at once, and her own question is still there after it */
  it('Ninu sa dá varovať hneď a jej otázka ostane', () => {
    for (const kam of ['nina', '8b']) { let s = zaciatok(D, 'Miki'), n = 0; while (!s.zaznam.some(z => z.id === 'uprimne-2') && n++ < 400) s = krok(D, s, { u: 'dalej' }).stav; s = krok(D, s, { u: 'preposli', sprava: 'vyhra', kam }).stav;
      const ponuka = (): string[] => odpovedeUzla(uzolVlakna(D, s, 'nina'), s).map(o => o.id); expect(ponuka()).toEqual(['iphone', 'jasne']); s = krok(D, s, { u: 'odpoved', uzol: 'uprimne', odpoved: 'iphone', za: 4 }).stav; expect(ponuka()).toEqual(['jasne', 'poviem', 'nebudes']); s = krok(D, s, { u: 'odpoved', uzol: 'uprimne', odpoved: 'jasne', za: 4 }).stav; expect(ponuka()).not.toContain('neklikaj'); }
  });
  it('babka nenapíše to isté dvakrát', () => { den('babka', 'prihlasenie', 'pohladila', [], false, s => { expect(s.zaznam.filter(z => z.id.startsWith('pohladila')).length).toBeLessThan(2); }); });
  it('mená v tabuľke patria skutočným odpovediam', () => { for (const x of Object.values(PRESLO).flat()) { const [u, o] = x.split('/'), uzol = D.uzly.find(q => q.id === u); expect(uzol, x).toBeDefined(); if (o) expect(uzol!.odpovede.some(q => q.id === o), x).toBe(true); } });
});
