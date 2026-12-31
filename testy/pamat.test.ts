/* Nobody in the story forgets. Whoever has been told does not ask again, does not start from the beginning and does not warn of what is
   already over. The days here are put together by hand, so this file does name the story; the last test is for days played by chance. */
import { describe, expect, it } from 'vitest';
import type { Udalost } from '../jadro/typy.ts';
import { index } from '../jadro/stroj.ts';
import { vidno, zajtra } from '../jadro/vecer.ts';
import { Hra } from '../app/hra.ts';
import { PONDELOK as D } from '../pribeh/pondelok.ts';
import { LUDIA, nahodnyDen } from './bot.ts';

const odp = (uzol: string, odpoved: string): Udalost => ({ u: 'odpoved', uzol, odpoved, za: 4 }), co = (c: string): Udalost => ({ u: 'urob', co: c }), ukaz = (sprava: string, komu: string): Udalost => ({ u: 'ukaz', sprava, komu: komu as never }), posli = (sprava: string, kam: string): Udalost => ({ u: 'preposli', sprava, kam: kam as never });
const VYPLN = [co('odkaz:vyhra'), co('stranka:vyhra:vyplnit')], OPRAV = [co('nastavenie:heslo'), co('nastavenie:odhlasit')], IDEM = [co('odkaz:exkurzia'), co('stranka:exkurzia:idem')];

/* A whole day. After a message has come, the child does what stands beside it; what cannot be done is a mistake of the test. */
function den(plan: Record<string, Udalost[]>) {
  const h = new Hra(D, 'Miki'), kedy = new Map<Udalost, number>();
  for (let n = 0; n < 2000 && !h.stav.koniec && h.stav.front.length; n++) for (const d of h.urob({ u: 'dalej' })) if (d.d === 'prislo') for (const e of plan[d.zapis.id] ?? []) { const b = h.stav; h.urob(e); if (h.stav === b) throw Error(`po správe ${d.zapis.id} sa nedá ${JSON.stringify(e)}`); kedy.set(e, b.zaznam.length); }
  const prislo = h.stav.zaznam.filter(z => z.druh === 'sprava' && z.o >= 0);
  return { h, ma: (id: string) => prislo.some(z => z.id === id), od: (kto: string, vlakno = kto) => prislo.filter(z => z.od === kto && z.vlakno === vlakno).map(z => h.text(z)),
    /* everything that somebody has said since one act of the child */
    po: (e: Udalost, kto: string, vlakno = kto) => h.stav.zaznam.slice(kedy.get(e)).filter(z => z.druh === 'sprava' && z.od === kto && z.vlakno === vlakno).map(z => h.text(z)), zajtra: () => zajtra(D, h.stav), vidno: () => vidno(D, h.stav).map(v => v.id) };
}

describe('komu sa to už povedalo, ten nezačína odznova', () => {
  it.each(LUDIA.filter(k => k !== 'mama'))('cudzie prihlásenie, potom druhé: %s', kto => {
    const a = ukaz('prihlasenie', kto), b = ukaz('znova', kto), c = ukaz('znova', kto), d = den({ vyhra: VYPLN, prihlasenie: [a], 'nie-si-ty-2': [co('nastavenie:odhlasit')], znova: [b], retaz: [c] });
    const prve = d.po(a, kto)[0], druhe = d.po(b, kto)[0], tretie = d.po(c, kto)[0]; expect(new Set([prve, druhe, tretie]).size).toBe(3); expect(tretie).toMatch(/viem|vieme|platí|plati/i);
  });
  it.each(LUDIA)('kto vie o hesle od výhry, sa pri prihlásení nečuduje: %s', kto => {
    const povedz: Udalost[] = kto === 'triedna' ? [co('volaj:triedna')] : kto === 'babka' ? [] : [ukaz('vyhra', kto)], a = ukaz('prihlasenie', kto);
    const d = den({ vyhra: [...VYPLN, ...povedz], ...(kto === 'triedna' && { 'hovor-triedna-pise-1': [odp('triedna-1', 'heslo')] }), ...(kto === 'mama' && { 'mama-zadarmo': [odp('mama-zadarmo', 'stlacene')] }), prihlasenie: [a] }); expect(d.po(a, kto).join(' ')).not.toMatch(/čo je zariadenie|to nie si ty$|vymyslen|nahlás/i); expect(new Set(d.od(kto)).size).toBe(d.od(kto).length);
  });
  it.each(LUDIA)('keď je účet späť, nikto už neradí nové heslo: %s', kto => {
    const a = ukaz('prihlasenie', kto), d = den({ vyhra: VYPLN, 'nie-si-ty-2': OPRAV, retaz: [a] }), t = d.po(a, kto)[0]; expect(d.ma('znova')).toBe(false); expect(t).toBeTruthy(); expect(t).not.toMatch(/nov[éeý]\s+heslo|odhl[aá]s|zmeň|zmen/i);
  });
  it('Kubo, ktorý to už vie, neháda, kto píše z tvojho účtu', () => {
    const vie = den({ vyhra: [...VYPLN, ukaz('vyhra', 'kubo')] }), nevie = den({ vyhra: VYPLN }); expect([vie.ma('strazi-vie-1'), vie.ma('strazi-1')]).toEqual([true, false]); expect([nevie.ma('strazi-vie-1'), nevie.ma('strazi-1')]).toEqual([false, true]);
    const heslo = den({ vyhra: [...VYPLN, ukaz('vyhra', 'kubo')], 'nie-si-ty-2': [co('nastavenie:heslo')] }); expect([heslo.ma('strazi-vie-1'), heslo.ma('strazi-vie-2')]).toEqual([true, false]);       // the password is new already, so he does not ask for one
  });
  it('kto dostal výhru od teba do 8.B aj zvlášť, neteší sa dvakrát rovnako', () => {
    for (const [x, y] of [['8b', 'nina'], ['nina', '8b']]) { const d = den({ vyhra: [posli('vyhra', x)], 'pointa-2': [posli('vyhra', y)] }), t = [...d.od('nina', '8b'), ...d.od('nina')].filter(q => /aj mne|druhy/.test(q)); expect(new Set(t).size).toBe(t.length); }
  });
});

describe('mama o 21:20', () => {
  const VIE: [string, Record<string, Udalost[]>][] = [['napísané', { 'nie-si-ty-2': [odp('nie-si-ty', 'vzal')] }], ['po telefóne', { 'nie-si-ty-2': [co('volaj:mama')], 'volaj-mama-1': [odp('hovor-mama', 'heslo')] }], ['pri výhre', { 'pointa-2': [ukaz('vyhra', 'mama')], 'mama-zadarmo': [odp('mama-zadarmo', 'stlacene')] }], ['ukázané', { prihlasenie: [ukaz('prihlasenie', 'mama')] }]];
  it.each(VIE)('nepredstiera, že nevie: %s', (_, plan) => { const d = den({ vyhra: VYPLN, ...plan }); expect([d.ma('caj'), d.ma('caj-dva')]).toEqual([false, true]); });
  it('kto jej nič nepovedal, dostane čaj a ticho', () => { const d = den({ vyhra: VYPLN }); expect([d.ma('caj'), d.ma('caj-dva')]).toEqual([true, false]); });
  it('a kto jej to povie nad prvým čajom, druhý už nedostane', () => { const d = den({ vyhra: VYPLN, caj: [odp('caj', 'povedat')] }); expect([d.ma('caj'), d.ma('caj-dva')]).toEqual([true, false]); });
});

describe('mama o 16:10 chce vedieť, že žiješ', () => {
  const volaj = (po: string, ...x: Udalost[]): ReturnType<typeof den> => den({ [po]: [co('volaj:mama')], 'volaj-mama-1': x }), co_pisala = (d: ReturnType<typeof den>): string[] => ['bodka', 'bez-bodky', 'zelena', 'siesty', 'rozhovor'].filter(d.ma);
  it('kto jej zavolal, bodku už posielať nemusí', () => expect(co_pisala(volaj('rozky-2', odp('hovor-mama', 'nic')))).toEqual(['bez-bodky', 'rozhovor']));
  it('kto zavolal až potom, nedostane to isté druhý raz', () => expect(co_pisala(volaj('bodka', odp('hovor-mama', 'nic')))).toEqual(['bodka', 'rozhovor']));
  it('kto zložil bez slova, toho nepočula', () => expect(co_pisala(volaj('rozky-2', co('zavesit')))).toEqual(['bodka', 'zelena', 'rozhovor']));
  it('o rožkoch sa dá dohodnúť aj po telefóne, ale iba raz', () => { expect(co_pisala(volaj('rozky-2', odp('hovor-mama', 'rozky')))).toEqual(['siesty']); expect(() => den({ 'rozky-2': [odp('rozky', 'zijem'), co('volaj:mama')], 'volaj-mama-1': [odp('hovor-mama', 'rozky')] })).toThrow(/nedá/); });
});

describe('triedna nezdvihne a pýta sa, o čo ide', () => {
  const volaj = (po: string, v: number, ...x: Udalost[]): ReturnType<typeof den> => den({ [po]: [co('volaj:triedna')], [`hovor-triedna-pise-${v}`]: x });
  it('po tretej sa dá napísať, že na zozname niekto chýba', () => { const d = volaj('chybas', 1, odp('triedna-1', 'zoznam')); expect(d.od('triedna').join(' ')).toMatch(/Už ťa tam mám/); expect(d.h.stav.fakty['exkurzia-idem']).toBe(true); expect(() => volaj('taktika-1', 1, odp('triedna-1', 'zoznam'))).toThrow(/nedá/); });
  it('o výhre sa jej dá povedať, a keď ju potom uvidí, spozná ju', () => {
    const a = ukaz('vyhra', 'triedna'), d = volaj('pointa-2', 1, odp('triedna-1', 'vyhra'), a); expect(d.po(a, 'triedna').at(-1)).toBe('Áno, to je ona. Pán školník vyhral dvakrát.'); expect(d.ma('ukaz-vyhra-triedna-1')).toBe(false); expect(d.h.stav.fakty.dospely).toBe(true);
    expect(() => den({ vyhra: [ukaz('vyhra', 'triedna'), co('volaj:triedna')], 'hovor-triedna-pise-1': [odp('triedna-1', 'vyhra')] })).toThrow(/nedá/);
  });
});

describe('exkurzia', () => {
  it('koho už triedna zapísala, toho Kubo neposiela napísať jej', () => {
    expect(den({ chybas: [odp('dodatocne', 'uniklo'), odp('chybas', 'jakub')] }).od('kubo')).toContain('toho poznam. nosi dve desiaty'); expect(() => den({ chybas: [odp('dodatocne', 'overit'), odp('chybas', 'opravit')] })).toThrow(/nedá/); expect(() => den({ chybas: [odp('chybas', 'alergia')] })).toThrow(/nedá/);
  });
  it('kto ju už potvrdil, toho nikto neposiela potvrdiť ju', () => {
    const d = den({ exkurzia: [...IDEM, ukaz('exkurzia', 'triedna')], 'taktika-1': [ukaz('exkurzia', 'mama'), ukaz('exkurzia', 'trenerka')], 'taktika-2': [posli('exkurzia', 'mama')] }); for (const k of ['triedna', 'mama', 'trenerka']) expect(d.od(k).join(' ')).not.toMatch(/potvr|napíš jej/i);
  });
  it('po tretej ju už nikto neposiela potvrdiť, ale napísať', () => {
    const a = ukaz('exkurzia', 'mama'), b = ukaz('exkurzia', 'trenerka'), c = posli('exkurzia', 'mama'), d = den({ 'zoznam-b': [a, b], 'dochadzka-2': [c] }); for (const [e, k] of [[a, 'mama'], [b, 'trenerka'], [c, 'mama']] as const) { expect(d.po(e, k).join(' ')).toMatch(/napíš jej/i); expect(d.po(e, k).join(' ')).not.toMatch(/potvr/i); }
  });
  it('na to isté sa nedá spýtať dvakrát', () => {
    const d = den({ 'rezen-nic': [odp('rezen-neskoro', 'ruky')], exkurzia: [odp('kubo-exkurzia', 'fakt')], 'taktika-1': [ukaz('exkurzia', 'kubo')] }), t = d.od('kubo'); expect(t.filter(x => /na hodine/.test(x)).length).toBe(1); expect(() => den({ exkurzia: [odp('plati', 'plati'), co('volaj:triedna')], 'hovor-triedna-pise-1': [odp('triedna-1', 'exkurzia')] })).toThrow(/nedá/);
  });
});

/* A question that has answered itself can still be answered, but not as if nothing had been said in between. */
describe('neskorá odpoveď', () => {
  it.each([['rezen-nic', 'kubo', 'rezen', 'co', 'rezen-neskoro', 'ruky'], ['mina-kubo', '8b', 'mina-robit', 'postup', 'mina-neskoro', 'vieme'], ['v-nedelu', 'babka', 'retaz', 'dakujem', 'retaz-neskoro', 'zavolam']])('po správe %s', (po, vlakno, stary, stara, novy, nova) => {
    expect(() => den({ [po]: [odp(stary, stara)] })).toThrow(/nedá/); const e = odp(novy, nova), d = den({ [po]: [e] }), z = D.spravy.find(m => m.id === po)!; expect(d.po(e, z.od === 'kubo' && vlakno === '8b' ? 'mina' : z.od, vlakno).length).toBeGreaterThan(0);
  });
});

describe('čo z toho ostane na zajtra', () => {
  const POVEDZ = /Povedz to niekomu/, NIELEN = /nevieš len ty/;
  it('„povedz to niekomu“ počuje iba ten, kto to ešte nikomu nepovedal', () => {
    expect(den({ vyhra: VYPLN }).zajtra()).toMatch(POVEDZ); expect(den({ vyhra: [...VYPLN, ukaz('vyhra', 'kubo')] }).zajtra()).toMatch(NIELEN); expect(den({ vyhra: [...VYPLN, ukaz('vyhra', 'kubo')] }).zajtra()).not.toMatch(POVEDZ);
    expect(den({ ziadost: [co('ziadost:tomas:prijat')] }).zajtra()).toMatch(POVEDZ); expect(den({ ziadost: [co('ziadost:tomas:prijat'), ukaz('ziadost', 'ela')] }).zajtra()).toMatch(NIELEN);
    /* the password is known at home, the stranger is not: one of the two is still a secret */
    expect(den({ vyhra: [...VYPLN, ukaz('vyhra', 'kubo')], ziadost: [co('ziadost:tomas:prijat')] }).zajtra()).toMatch(POVEDZ);
  });
  it('Tomáša povedaného po telefóne si pamätá aj po druhom hovore', () => {
    const d = den({ ziadost: [co('ziadost:tomas:prijat'), co('volaj:kubo')], 'volaj-kubo-1': [odp('hovor-kubo', 'tomas')], 'dolezite-1': [co('volaj:kubo')], 'volaj-kubo-2': [odp('hovor-kubo', 'nic')] }); expect(d.zajtra()).toMatch(NIELEN); expect(d.vidno()).toContain('tomas-vedia'); expect(d.vidno()).not.toContain('tomas');
  });
  it('nové heslo zadané na tej istej stránke je zase vonku', () => { const d = den({ 'mina-robit': [co('nastavenie:heslo')], retaz: [co('odkaz:mina-vyhra'), co('stranka:vyhra:vyplnit')] }); expect(d.vidno()).toContain('heslo'); expect(d.zajtra()).toMatch(/dá sa to zastaviť/); });
  it('zablokovaný Tomáš už nenapíše, ani keď práve písal', () => { const d = (...x: Udalost[]) => den({ ziadost: [co('ziadost:tomas:prijat'), odp('tomas-1', 'kto'), ...x] }).ma('tomas-ig'); expect([d(), d(co('blokuj:tomas'))]).toEqual([true, false]); });
});

/* What ten thousand players by chance have never met. It is rare, and it still has to be possible. */
it('čo sa stáva zriedka, sa stať môže', () => {
  const babka = den({ vyhra: VYPLN, 'nie-si-ty-2': [co('nastavenie:odhlasit')], znova: OPRAV, retaz: [ukaz('znova', 'babka')] }), nina = den({ vyhra: [posli('vyhra', '8b')], 'pointa-2': [posli('vyhra', 'nina')] }), trieda = (a: string, b: string) => den({ ...([a, b].includes('zoznam-a') && { exkurzia: IDEM }), 'taktika-2': a === 'exkurzia' ? [posli(a, '8b')] : [], 'dochadzka-1': a === 'exkurzia' ? [] : [posli(a, '8b')], 'dochadzka-3': [posli(b, '8b')] });
  expect(babka.ma('ukaz-znova-babka-prec')).toBe(true); expect(nina.ma('preposli-vyhra-nina-zas')).toBe(true); for (const [a, b] of [['zoznam-a', 'exkurzia'], ['exkurzia', 'zoznam-a'], ['exkurzia', 'zoznam-b']]) expect(trieda(a, b).ma(`preposli-${b}-8b-zas`)).toBe(true);
});

/* Days by chance. Only what is said about anything at all may come twice: „ok. vidim“, „Vidím.“, the network about a second login. */
it('v náhodnom dni nepovie nikto tú istú vetu dvakrát', () => {
  const x = index(D), HOCICO = /^(ukaz-x-|preposli-x-|ukaz-od-|znova$|hovor-(nina|triedna)-pise-3|triedna-3-omyl)/, zle: string[] = [];
  for (let i = 1; i <= 300; i++) { const bolo = new Map<string, string>(); for (const z of nahodnyDen(D, i).stav.zaznam) if (z.druh === 'sprava' && z.o >= 0 && !z.vlakno.startsWith('hovor-')) { const m = x.sprava.get(z.id)!, k = `${m.od}: ${m.text}`; if (m.text && bolo.has(k) && !HOCICO.test(m.id)) zle.push(`deň ${i}, ${k} (${bolo.get(k)}, potom ${m.id})`); bolo.set(k, m.id); } }
  expect(zle).toEqual([]);
}, 30000);
