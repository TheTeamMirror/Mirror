/* A guided day: put together by hand, message by message. Tests of what people remember are made of these, and so is the
   proof that what chance never meets can still happen. Shared by pamat.test.ts and boti.ts, so there is no test runner in here. */
import type { Udalost } from '../jadro/typy.ts';
import { Hra } from '../app/hra.ts';
import { PONDELOK as D } from '../pribeh/pondelok.ts';

export type Plan = Record<string, Udalost[]>;
export const odp = (uzol: string, odpoved: string): Udalost => ({ u: 'odpoved', uzol, odpoved, za: 4 }), co = (c: string): Udalost => ({ u: 'urob', co: c }), ukaz = (sprava: string, komu: string): Udalost => ({ u: 'ukaz', sprava, komu: komu as never }), posli = (sprava: string, kam: string): Udalost => ({ u: 'preposli', sprava, kam: kam as never });
export const VYPLN = [co('odkaz:vyhra'), co('stranka:vyhra:vyplnit')], OPRAV = [co('nastavenie:heslo'), co('nastavenie:odhlasit')], IDEM = [co('odkaz:exkurzia'), co('stranka:exkurzia:idem')];

/* A whole day. After a message has come, the child does what stands beside it; what cannot be done is a mistake of the plan. */
export function vedeny(plan: Plan): Hra & { kedy: Map<Udalost, number> } {
  const h = Object.assign(new Hra(D, 'Miki'), { kedy: new Map<Udalost, number>() });
  for (let n = 0; n < 2000 && !h.stav.koniec && h.stav.front.length; n++) for (const d of h.urob({ u: 'dalej' })) if (d.d === 'prislo') for (const e of plan[d.zapis.id] ?? []) { const b = h.stav; h.urob(e); if (h.stav === b) throw Error(`po správe ${d.zapis.id} sa nedá ${JSON.stringify(e)}`); h.kedy.set(e, b.zaznam.length); }
  return h;
}

/* What ten thousand players by chance have never met, or meet once in a while. It is rare, and it still has to be possible: how to get there. */
const KUBOVI = [...VYPLN, ukaz('vyhra', 'kubo')], S_JABLKOM = (id: string, prvy: Udalost[] = VYPLN): Plan => ({ vyhra: prvy, ziadost: [ukaz('ziadost', 'mama')], 'ukaz-ziadost-mama-2': [ukaz(id, 'mama')] });
const DVAKRAT = (a: string, b: string): Plan => ({ ...([a, b].includes('zoznam-a') && { exkurzia: IDEM }), 'taktika-2': a === 'exkurzia' ? [posli(a, '8b')] : [], 'dochadzka-1': a === 'exkurzia' ? [] : [posli(a, '8b')], 'dochadzka-3': [posli(b, '8b')] });
const S_CHLADNICKOU: Plan = { vyhra: VYPLN, 'pointa-2': [ukaz('vyhra', 'mama')], 'mama-zadarmo': [odp('mama-zadarmo', 'stlacene')], 'dochadzka-3': [co('volaj:mama')], 'volaj-mama-1': [odp('hovor-mama', 'heslo-spolu')] };
export const ZRIEDKA: Record<string, Plan> = {
  'ukaz-vyhra-triedna-pozna': { 'pointa-2': [co('volaj:triedna')], 'hovor-triedna-pise-1': [odp('triedna-1', 'vyhra'), ukaz('vyhra', 'triedna')] },
  ...Object.fromEntries(['kubo', 'mama', 'ela', 'triedna', 'trenerka', 'babka'].map(kto => [`ukaz-znova-${kto}-prec`, { vyhra: VYPLN, 'nie-si-ty-2': [co('nastavenie:odhlasit')], znova: OPRAV, retaz: [ukaz('znova', kto)] }])),
  'preposli-vyhra-nina-zas': { vyhra: [posli('vyhra', '8b')], 'pointa-2': [posli('vyhra', 'nina')] },
  'preposli-exkurzia-8b-zas': DVAKRAT('zoznam-a', 'exkurzia'), 'preposli-zoznam-a-8b-zas': DVAKRAT('exkurzia', 'zoznam-a'), 'preposli-zoznam-b-8b-zas': DVAKRAT('exkurzia', 'zoznam-b'),
  'preposli-exkurzia-mama-zas': { 'zoznam-b': [ukaz('exkurzia', 'mama')], 'dochadzka-2': [posli('exkurzia', 'mama')] },
  'preposli-zosit-kubo-zas': { 'rezen-2': [posli('zosit', 'kubo'), posli('zosit', 'kubo')] },
  'jablko-2': { 'svetlo-1': [odp('svetlo', 'kubo'), ukaz('ziadost', 'mama')] },
  'ukaz-prihlasenie-mama-jablko': S_JABLKOM('prihlasenie'), 'ukaz-preco-mi-mama-jablko': S_JABLKOM('preco-mi'), 'ukaz-aj-mne-mama-jablko': S_JABLKOM('aj-mne'), 'ukaz-preco-mi-vie-mama-jablko': S_JABLKOM('preco-mi-vie', KUBOVI),
  'ukaz-preco-mi-vie-mama-vie': { vyhra: [...KUBOVI, ukaz('vyhra', 'mama')], 'mama-zadarmo': [odp('mama-zadarmo', 'stlacene')], 'preco-mi-vie': [ukaz('preco-mi-vie', 'mama')] },
  'ukaz-preco-mi-vie-triedna-prec': { vyhra: KUBOVI, 'aj-mne': [...OPRAV, ukaz('preco-mi-vie', 'triedna')] },
  'hovor-mama/heslo-spolu': S_CHLADNICKOU, 'hovor-mama-heslo-spolu-1': S_CHLADNICKOU, 'hovor-mama-heslo-spolu-2': S_CHLADNICKOU,
};
/* a message has come, or the child has said it */
export const bolo = (h: Hra, id: string): boolean => h.stav.zaznam.some(z => z.id === id && z.o >= 0);
