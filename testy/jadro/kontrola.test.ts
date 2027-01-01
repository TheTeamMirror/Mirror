/* The validator. One thing is broken at a time and it has to say exactly that one thing; next to it stands what looks
   similar and has to stay allowed, because a validator that shouts at good sentences is soon switched off. */
import { describe, expect, test } from 'vitest';
import type { Den, Podmienka, Sprava, Ucinok, Uzol } from '../../jadro/typy.ts';
import { skontroluj } from '../../jadro/kontrola.ts';
import { PONDELOK } from '../../pribeh/pondelok.ts';
import { MALY } from './malyDen.ts';

const po = (pokaz: (d: Den) => void): string[] => { const d = structuredClone(MALY); pokaz(d); return skontroluj(d); };
const sprava = (d: Den, id: string): Sprava => [...d.predtym, ...d.spravy].find(m => m.id === id)!, uzol = (d: Den, id: string): Uzol => d.uzly.find(u => u.id === id)!;
/* somebody says something else; the line under the axis says something else; the child is offered something else */
const povie = (id: string, text: string): string[] => po(d => { sprava(d, id).text = text; }), robi = (t: string): string[] => po(d => { sprava(d, 'mlieko').robi = t; }), odpovie = (t: string): string[] => po(d => { uzol(d, 'chut').odpovede[0].text = t; });
const mama = (t: string): string[] => povie('mlieko', t);

test('malý deň je v poriadku', () => { expect(skontroluj(MALY)).toEqual([]); });
test('aj deň, v ktorom sa nikto nič nedozvie v odpovedi', () => { expect(po(d => { delete d.vecer.povedane; })).toEqual([]); });
test('povie sa všetko, čo je zle, nielen prvá vec', () => { expect(po(d => { sprava(d, 'kolac-1').text = 'koláč'; sprava(d, 'mlieko').od = 'nikto'; })).toEqual(['mlieko: nikto sa nevolá nikto', 'kolac-1: deti píšu bez diakritiky: „koláč“']); });

describe('všetko má jedno meno a ukazuje na niečo, čo je', () => {
  test('dve správy ani dva uzly sa nevolajú rovnako; správa a uzol môžu', () => {
    expect(po(d => { d.spravy.push({ ...sprava(d, 'pekne') }); })).toEqual(['sprava pekne: tento názov už existuje']); expect(po(d => { d.predtym.push({ ...sprava(d, 'vcera-1'), id: 'pekne' }); })).toEqual(['sprava pekne: tento názov už existuje']);
    expect(po(d => { d.uzly.push({ ...uzol(d, 'mejl') }); })).toEqual(['uzol mejl: tento názov už existuje']); expect(po(d => { uzol(d, 'mejl').id = 'pekne'; })).toEqual([]);
  });
  test.each<[string, string, (d: Den) => Ucinok[]]>([
    ['správy', 'zlava', d => sprava(d, 'zlava').ucinky!], ['nuly', 'zlava', d => sprava(d, 'zlava').nula!], ['ticha', 'chut', d => uzol(d, 'chut').ticho!.ucinky], ['odpovede', 'chut/kusok', d => uzol(d, 'chut').odpovede[0].ucinky], ['pravidla', 'ukaz:*:mama', d => d.pravidla[0].ucinky],
  ])('účinok %s vedie len na správu, uzol a vlákno, ktoré sú', (_, kde, ucinky) => {
    expect(po(d => { ucinky(d).push({ naplanuj: 'nic', o: '+0' }); })).toEqual([`${kde}: plánuje správu nic, ktorá neexistuje`]); expect(po(d => { ucinky(d).push({ uzol: 'nic' }); })).toEqual([`${kde}: otvára uzol nic, ktorý neexistuje`]);
    expect(po(d => { ucinky(d).push({ zavri: 'nic' }); })).toEqual([`${kde}: zatvára vlákno nic, ktoré neexistuje`]); expect(po(d => { ucinky(d).push({ naplanuj: 'pekne', o: '+0' }, { uzol: 'chut' }, { zavri: 'partia' }, { zavri: 'partia', iba: 'chut' }); })).toEqual([]);
    for (const iba of ['pohar', 'nic']) expect(po(d => { ucinky(d).push({ zavri: 'partia', iba }); })).toEqual([`${kde}: zatvára otázku ${iba}, ktorá vo vlákne partia nie je`]);
  });
  test('správa aj uzol sú vo vlákne, ktoré je', () => {
    expect(po(d => { sprava(d, 'kolac-2').vlakno = 'nikde'; })).toEqual(['kolac-2: vlákno nikde neexistuje']); expect(po(d => { uzol(d, 'mejl').vlakno = 'nikde'; })).toEqual(['mejl: vlákno nikde neexistuje']);
  });
  test('píše len ten, kto v telefóne žije', () => { expect(po(d => { sprava(d, 'pekne').od = 'sused'; })).toEqual(['pekne: nikto sa nevolá sused']); });
  test('odkaz vedie na stránku, ktorá je', () => { expect(po(d => { sprava(d, 'zlava').stranka = 'nikde'; })).toEqual(['zlava: stránka nikde neexistuje']); });
  test('čakať sa dá len na správu, ktorá je', () => {
    expect(po(d => { sprava(d, 'roh').po = ['mlieko', 'nic']; })).toEqual(['roh: čaká na nic, ktorá neexistuje']); expect(po(d => { uzol(d, 'lyzica').po = 'nic'; })).toEqual(['lyzica: čaká na nic, ktorá neexistuje']);
  });
  test('časti dávajú dohromady text správy; posledná pri odpočte je na počítadle, nie v texte', () => {
    for (const i of [0, 1]) expect(po(d => { sprava(d, 'zlava').casti![i].t = 'Koláč skoro zadarmo!'; })).toEqual(['zlava: časti nedávajú dohromady text správy']);
    const casti = (t: string, odpocet?: number): string[] => po(d => { Object.assign(sprava(d, 'mlieko'), { casti: [{ t: 'Mlieko je v chladničke.', robi: 'Radí.' }, { t: 'Mama' }, ...(t ? [{ t }] : [])], odpocet }); });
    expect(casti('')).toEqual([]); expect(casti('Ešte 5 sekúnd.')).toEqual(['mlieko: časti nedávajú dohromady text správy']); expect(casti('Ešte 5 sekúnd.', 5)).toEqual([]);
  });
  test('odpoveď vedie do uzla, ktorý je', () => { expect(po(d => { uzol(d, 'chut').odpovede[0].dalej = 'nic'; })).toEqual(['chut/kusok: vedie do uzla nic, ktorý neexistuje']); });
  test('vždy sa dá niečo povedať: aspoň jedna odpoveď nemá podmienku', () => {
    expect(po(d => { uzol(d, 'lyzica').odpovede[0].ak = { prislo: 'foto' }; })).toEqual(['lyzica: môže ostať bez jedinej odpovede']);
    expect(po(d => { const u = uzol(d, 'lyzica'), ak = { prislo: 'foto' }; u.odpovede = [{ ...u.odpovede[0], ak }, { ...u.odpovede[0], id: 'opak', ak: { nie: ak } }]; })).toEqual([]);
    expect(po(d => { uzol(d, 'lyzica').odpovede.push({ id: 'mala', text: 'staci mala', ak: { prislo: 'foto' }, ucinky: [] }); })).toEqual([]);
  });
  test('uzol vrkoča visí na správe, ktorá je', () => { expect(po(d => { d.vecer.uzliky[1].sprava = 'nic'; })).toEqual(['zlava: uzol vrkoča visí na nic, ktorá neexistuje']); });
});

describe('na čo sa deň pýta a na čo ukazuje, to v ňom je', () => {
  test('otázka v hovore sa volá ako jeho vlákno', () => {
    expect(po(d => { const u = d.uzly.find(q => q.id === 'hovor-mama')!; u.id = 'telefonat'; d.spravy.find(m => m.id === 'halo')!.ucinky = [{ uzol: 'telefonat' }]; })).toEqual(['telefonat: otázka v hovore sa musí volať hovor-mama, inak ju Späť nepozná']);
  });
  const NIC = (k: string): string => `„${k}“ nie je o ničom, čo by v tomto dni bolo`;
  test.each<[string, (d: Den) => void, string]>([
    ['správa v podmienke, aj hlboko', d => { sprava(d, 'dazdnik').ak = { alebo: [{ prislo: 'mlieko' }, { a: [{ nie: { prislo: 'nic' } }] }] }; }, 'dazdnik: pýta sa na správu nic, ktorá neexistuje'],
    ['človek v podmienke', d => { uzol(d, 'pohar').ak = { a: [{ vztah: 'mama', aspon: 0 }, { vztah: 'sused', aspon: 1 }] }; }, 'pohar: nikto sa nevolá sused'],
    ['zápis, ktorý nikto nikdy nespraví', d => { d.vecer.vidno[2].ak = { fakt: 'udaj' }; }, 'udaje: pýta sa na „udaj“, a to nikto nikdy nezapíše'],
    ['čin so správou, ktorá nie je', d => { d.fotky[1].ak = { fakt: 'ukaz:nic:mama' }; }, `zuby: ${NIC('ukaz:nic:mama')}`],
    ['čin s človekom, ktorý nie je', d => { d.pravidla[2].na = 'ukaz:@sused:kubo'; }, `ukaz:@sused:kubo: ${NIC('ukaz:@sused:kubo')}`],
    ['čin, aký telefón nepozná', d => { d.pravidla[9].na = 'olizni:kubo'; }, `olizni:kubo: ${NIC('olizni:kubo')}`],
    ['ukázať niekomu, kto nie je', d => { d.vecer.uzliky[1].kluce[2] = 'ukaz:zlava:sused'; }, 'zlava: „ukaz:zlava:sused“ vedie do vlákna, ktoré neexistuje'],
    ['čo sa spravilo, slovami', d => { d.vecer.ciny['odkaz:nic'] = 'Nič nie je otvorené.'; }, `večer: ${NIC('odkaz:nic')}`],
    ['podmienka vo význame správy', d => { sprava(d, 'mlieko').robi = [{ ak: { prislo: 'nic' }, t: 'Raz.' }, { t: 'Dva.' }]; }, 'mlieko: pýta sa na správu nic, ktorá neexistuje'], ['podmienka v slovách o čine', d => { d.vecer.ciny['odkaz:zlava'] = [{ ak: { fakt: 'udaj' }, t: 'Raz.' }]; }, 'odkaz:zlava: pýta sa na „udaj“, a to nikto nikdy nezapíše'],
    ['vážna správa, ktorá v dni nie je', d => { d.vecer.vazne.nic = 'zlava'; }, `večer: ${NIC('ukaz:nic')}`], ['trápenie, ktoré sa nevie povedať slovami', d => { d.vecer.vazne.zlava = 'mokro'; }, 'večer: trápenie „mokro“ nemá meno'], ['odpoveď, ktorou sa to niekto dozvedel', d => { d.vecer.povedane = { 'chut/nic': [['zlava', 'mama']] }; }, `večer: ${NIC('odpoved:chut:nic')}`], ['veta, z ktorej vidno, že to niekto vie', d => { d.vecer.povedane = { nic: [['zlava', 'mama']] }; }, 'večer: ráta s vetou nic, ktorá neexistuje'], ['časť adresy, ktorá v nej nie je', d => { d.stranky[1].rozhoduje = 'kolace.nanecisto'; }, 'recepty: v adrese nie je kolace.nanecisto'],
    ['uzol s menom, ktoré si stroj necháva pre seba', d => { uzol(d, 'mejl').id = 'hovor'; }, 'hovor: takto si stroj zapisuje niečo svoje'],
    ['odpoveď na mail', d => { d.posta[0].vlakno = 'nikde'; }, 'recept: vlákno nikde neexistuje'], ['stránka v maili', d => { d.posta[0].stranka = 'nikde'; }, 'recept: stránka nikde neexistuje'],
    ['odkaz zo stránky na stránku', d => { d.stranky[1].bloky.push({ b: 'odkaz', t: 'Ďalej', kam: 'nikde' }); }, 'recepty: odkaz na nikde nikam nevedie'],
    ['včerajšok bez vlákna', d => { sprava(d, 'vcera-1').vlakno = 'nikde'; }, 'vcera-1: vlákno nikde neexistuje'], ['včerajšok od nikoho', d => { sprava(d, 'vcera-1').od = 'sused'; }, 'vcera-1: nikto sa nevolá sused'], ['včerajší odkaz', d => { sprava(d, 'vcera-1').stranka = 'nikde'; }, 'vcera-1: stránka nikde neexistuje'],
  ])('%s', (_, pokaz, chyba) => { expect(po(pokaz)).toEqual([chyba]); });
  test('a čo v ňom je, na to sa pýtať smie', () => {
    const ak = (...f: string[]): Podmienka => ({ a: f.map(fakt => ({ fakt })) });
    expect(po(d => { sprava(d, 'pekne').ak = ak('stranka:zlava:vyplnit', 'ziadost:tomas', 'otvor:ela', 'volaj:mama', 'profil:kubo', 'blokuj:zlava', 'paci:p-kolac', 'mail:recept', 'fotka:drobky:partia', 'nastavenie:heslo', 'odpoved:chut', 'uloz:foto', 'nula:zlava', 'ukaz:@mama:kubo', 'preposli:*:ela', 'chut', 'udaje', 'hovor'); })).toEqual([]);
    expect(po(d => { sprava(d, 'pekne').ak = { cas: { od: '08:10' } }; d.vecer.ukazane = { mama: 'mame', kubo: 'Kubovi' }; })).toEqual([]);
  });
});

describe('číta sa všetko, čo sa dá prečítať', () => {
  test.each<[string, (d: Den, t: string) => void, string]>([
    ['prečo sa správa nedá poslať', (d, t) => { sprava(d, 'hlas').neposielat = t; }, 'hlas'], ['pohľad zblízka', (d, t) => { sprava(d, 'foto').zblizka = [t]; }, 'foto'], ['od koho je mail', (d, t) => { d.posta[0].od = t; }, 'recept'],
    ['názov stránky', (d, t) => { d.stranky[1].nazov = t; }, 'recepty'], ['pravá strana riadku', (d, t) => { d.stranky[1].bloky.push({ b: 'riadok', t: 'Čas', vpravo: t }); }, 'recepty'], ['čo telefón vyplní', (d, t) => { d.stranky[1].bloky.push({ b: 'pole', nazov: 'Meno', vyplni: t }); }, 'recepty'],
    ['názov fotky', (d, t) => { d.fotky[0].nazov = t; }, 'drobky'], ['profil', (d, t) => { d.ludia[0].kontakt = t; }, 'ela'], ['prezývka', (d, t) => { d.ludia[1].prezyvka!.meno = t; }, 'kubo'], ['názov rozhovoru', (d, t) => { d.vlakna[0].nazov = t; }, 'partia'], ['názov uzla', (d, t) => { d.vecer.uzliky[0].nazov = t; }, 'chut'],
  ])('%s', (_, daj, kde) => { const t = 'tvoja vina'; expect(po(d => daj(d, t))).toEqual([`${kde}: obviňuje: „${t}“`]); });
});

describe('nič nie je napísané, k čomu sa nedá dostať', () => {
  test('správa bez hodiny, bez predchodcu a bez niekoho, kto by ju naplánoval', () => {
    const nova: Sprava = { id: 'nova', od: 'ela', vlakno: 'ela', text: 'je tam niekto' }; expect(po(d => { d.spravy.push(nova); })).toEqual(['nova: k tejto správe nevedie žiadna cesta']);
    for (const kto of [{ o: '09:00' }, { po: ['mlieko'] }]) expect(po(d => { d.spravy.push({ ...nova, ...kto }); })).toEqual([]);
    expect(po(d => { d.spravy.push(nova); sprava(d, 'oboje').po!.push('nova'); d.uzly.push({ ...uzol(d, 'mejl'), id: 'novy', volny: false, po: 'nova' }); })).toEqual(['oboje: k tejto správe nevedie žiadna cesta', 'nova: k tejto správe nevedie žiadna cesta', 'novy: tento uzol sa nikdy neotvorí']);      // nor can anything that waits for it
    expect(po(d => { d.spravy.push(nova); d.pravidla.push({ na: 'otvor:ela', ucinky: [{ naplanuj: 'nova', o: '+0' }] }); })).toEqual([]);
  });
  test('dve správy, ktoré čakajú jedna na druhú, neprídu nikdy', () => {
    expect(po(d => { d.spravy.push({ id: 'a', od: 'ela', vlakno: 'ela', text: 'prva', po: ['b'] }, { id: 'b', od: 'ela', vlakno: 'ela', text: 'druha', po: ['a'] }); })).toEqual(['a: k tejto správe nevedie žiadna cesta', 'b: k tejto správe nevedie žiadna cesta']);
  });
  test('na poradí, v akom je deň napísaný, nezáleží; ani na tom, či má nejaké pravidlo', () => {
    expect(po(d => { d.spravy.reverse(); d.uzly.reverse(); })).toEqual([]); expect(po(d => { d.pravidla = []; }).filter(x => /^(kolac|mlieko|vona|zlava|chut).*(cesta|neotvorí)$/.test(x))).toEqual([]);
  });
  test('uzol, ktorý nikto neotvorí', () => {
    const novy: Uzol = { id: 'novy', vlakno: 'ela', odpovede: [{ id: 'ano', text: 'ano', ucinky: [] }] }; expect(po(d => { d.uzly.push(novy); })).toEqual(['novy: tento uzol sa nikdy neotvorí']);
    for (const kto of [{ volny: true }, { po: 'mlieko' }]) expect(po(d => { d.uzly.push({ ...novy, ...kto }); })).toEqual([]);
    expect(po(d => { d.uzly.push(novy); uzol(d, 'lyzica').odpovede[0].dalej = 'novy'; })).toEqual([]);
  });
  test('keď sa pretrhne prvý článok, vidno všetko, čo na ňom viselo', () => {
    expect(po(d => { d.pravidla = d.pravidla.filter(p => p.na !== 'volaj:mama'); })).toEqual(['halo: k tejto správe nevedie žiadna cesta', 'ahoj: k tejto správe nevedie žiadna cesta', 'hovor-mama: tento uzol sa nikdy neotvorí']);
  });
});

describe('čo sa nesmie povedať', () => {
  test('obviňovať dieťa; povedať, že to nie je jeho vina, sa smie a má', () => {
    expect(mama('Je to tvoja vina. Mama')).toEqual(['mlieko: obviňuje: „Je to tvoja vina. Mama“']); expect(mama('Nie je to tvoja vina. Mama')).toEqual([]);
    expect(mama('Nie je to tvoja vina. Alebo je to tvoja vina? Mama')).toHaveLength(1);
    for (const t of ['Mal si si to všimnúť.', 'Mala si sa opýtať.', 'Keby si mala rozum.', 'To je nesprávne.', 'nespravne']) expect(robi(t)).toEqual([`mlieko: obviňuje: „${t}“`]);
    expect(robi('Nemusíš nič. Mama to má na chladničke.')).toEqual([]);
  });
  test('skutočná značka; mená zo slajdov a slová, ktoré ňou len môžu byť, sú v poriadku', () => {
    for (const t of ['Mlieko je z Lidl. Mama', 'Je to na YouTube. Mama']) expect(mama(t)).toEqual([`mlieko: skutočná značka: „${t}“`]);
    expect(povie('kolac-2', 'daj to na ig hned')).toEqual(['kolac-2: skutočná značka: „daj to na ig hned“']);
    for (const t of ['pise mi apple_official_1', 'zoznam mam doma']) expect(povie('kolac-2', t)).toEqual([]);
  });
  test('skutočná adresa, každá zvlášť; adresa zo slajdu a vymyslené .nanecisto sú v poriadku', () => {
    expect(mama('Recept: kolace24.sk/jablkovy alebo https://www.varime365.com Mama')).toEqual(['mlieko: skutočná adresa: kolace24.sk/jablkovy', 'mlieko: skutočná adresa: https://www.varime365.com']);
    expect(mama('Neklikaj na https://apple-vyhra.sk/ab49bZ. Mama')).toEqual([]); expect(mama('Recept je na kolace.nanecisto/jablkovy. Mama')).toEqual([]);
  });
  test('telefónne číslo; linka pomoci, hodina a počet sú v poriadku', () => {
    for (const t of ['0905 123 456', '0905123456', '905 123 456', '+421905123456', '00421905123456'].map(c => `Volaj ${c}. Mama`)) expect(mama(t)).toEqual([`mlieko: telefónne číslo: „${t}“`]);
    expect(mama('Linka 116 111 je tu nonstop. O 14:33 nás bolo 412. Mama')).toEqual([]);
  });
  test('čo do detského telefónu nepatrí', () => { expect(mama('Vyzleč si ten mokrý kabát. Mama')).toEqual(['mlieko: sem to nepatrí: „Vyzleč si ten mokrý kabát. Mama“']); expect(mama('Daj dole ten mokrý kabát. Mama')).toEqual([]); });
  test('známkovať a naháňať; obyčajné „správne“ vo vete je v poriadku', () => {
    for (const t of ['Správne. Mama', 'Príde to čoskoro. Mama', 'Prosím, vráť sa. Mama', 'Voľba je na tebe. Mama']) expect(mama(t)).toEqual([`mlieko: toto telefón nehovorí: „${t}“`]); expect(mama('Odmeraj múku správne. Mama')).toEqual([]);
  });
  test('učené slovo pod osou; v rozhovore a vo večernom slove zaznieť môže', () => {
    expect(robi('Toto je manipulácia.')).toEqual(['mlieko: cudzie slovo pod osou: „Toto je manipulácia.“']); expect(po(d => { sprava(d, 'zlava').casti![1].robi = 'Typický phishing.'; })).toEqual(['zlava: cudzie slovo pod osou: „Typický phishing.“']);
    expect(mama('V rádiu hovorili o phishingu. Mama')).toEqual([]); expect(po(d => { d.vecer.pomenovanie!.text = 'phishing'; })).toEqual([]);
    expect(po(d => { d.vecer.pomenovanie!.pred = 'Bol to phishing.'; })).toEqual(['večer: cudzie slovo skôr, než zaznie: „Bol to phishing.“']); expect(po(d => { delete d.vecer.pomenovanie; })).toEqual([]);
  });
  test('komu sa niečo ukázalo, vie večer povedať v správnom páde', () => {
    expect(po(d => { d.vecer.ukazane = { mama: 'mame' }; })).toEqual(['kubo: chýba tvar pre „Ukázané komu“', 'kubo: chýba tvar pre „Ukázané komu“']);
  });
  test('význam má jednu dve vety: 120 znakov áno, 121 už nie, ak na to nie je dôvod', () => {
    const t = 'x'.repeat(121); expect(robi(t.slice(1))).toEqual([]); expect(robi(t)).toEqual([`mlieko: význam je pridlhý: „${t}“`]); expect(po(d => { sprava(d, 'mlieko').robi = t; d.vynimky!.mlieko = 'slovo po slove zo zadania'; })).toEqual([]);
  });
  test('Tomáš povie len to, čo je na slajdoch', () => {
    expect(povie('ziadost', 'ahoj, ako sa mas')).toEqual(['ziadost: Tomáš hovorí viac, než musí: „ahoj, ako sa mas“']); for (const t of ['ahojjj nechces spoznat', 'videl som tvoj ig', '16 😛']) expect(povie('ziadost', t)).toEqual([]);
  });
});

test('deň nemusí nič pomenúvať ani mať čo zastaviť', () => { expect(po(d => { delete d.vecer.pomenovanie; delete d.vecer.zajtra; })).toEqual([]); });
test('adresa zo slajdu sa dá v celom pondelku vymeniť za takú, akú si nikto nikdy nekúpi', () => {
  const t = JSON.stringify(PONDELOK), d = JSON.parse(t.replaceAll('apple-vyhra.sk', 'apple-vyhra.nanecisto')) as Den; expect(t.split('apple-vyhra.sk').length).toBeGreaterThan(5); expect(skontroluj(PONDELOK)).toEqual([]); expect(skontroluj(d)).toEqual([]);
});

describe('ako kto píše', () => {
  test('deti bez diakritiky: kamaráti, včerajšie vlastné správy aj ponúkané odpovede; dospelí s ňou', () => {
    expect(mama('Kúpila som čerstvé mlieko. Mama')).toEqual([]);
    expect(povie('kolac-1', 'koláč je v rúre')).toEqual(['kolac-1: deti píšu bez diakritiky: „koláč je v rúre“']); expect(povie('vcera-2', 'dobre, môžeš')).toEqual(['vcera-2: deti píšu bez diakritiky: „dobre, môžeš“']);
    expect(odpovie('mne kúsok')).toEqual(['chut/kusok: deti píšu bez diakritiky: „mne kúsok“']);
  });
  test('v hovore sa nepíše, hovorí sa; a čo o deťoch oznámi telefón, má diakritiku', () => {
    expect(po(d => { Object.assign(sprava(d, 'muka'), { vlakno: 'hovor-ela', text: 'Nemôžem. Mám múku na uchu.' }); })).toEqual([]); expect(po(d => { Object.assign(sprava(d, 'kolac-2'), { typ: 'system', text: 'Kubo opustil rúru.' }); })).toEqual([]);
  });
  test('kto píše dieťaťu, neprezradí jeho rod; o sebe hovoriť môže', () => {
    for (const t of ['Kde si bola? Mama', 'Kde si bol? Mama', 'Si unavená? Mama', 'Pozrela som si to. Kde si bola? Mama']) expect(mama(t)).toEqual([`mlieko: prezrádza rod: „${t}“`]);
    for (const t of ['Kde si? Mama', 'Pozrela som si to. Mama', 'Si jediný človek, čo to vie. Mama']) expect(mama(t)).toEqual([]);
    expect(povie('kolac-2', 'ze si official')).toEqual([]);                                                  // looks like a participle and is not one
  });
  test('návnada smie hovoriť po svojom a výnimka má svoj dôvod', () => {
    expect(po(d => { const m = sprava(d, 'zlava'); m.text = 'Vyhral si koláč!'; delete m.casti; })).toEqual([]); expect(po(d => { delete d.vynimky; })).toEqual(['roh: prezrádza rod: „kubo, zjedol si roh?“']);
  });
  test('dieťa samo o sebe rod neprezradí, ani včera, ani v odpovedi', () => {
    expect(povie('vcera-2', 'uz som zjedol vsetko')).toEqual(['vcera-2: prezrádza rod: „uz som zjedol vsetko“']); expect(povie('vcera-2', 'uz som doma')).toEqual([]);
    for (const t of ['som hotovy', 'uz som to videla', 'som to este nevidela', 'rada by som kusok', 'cakal som']) expect(odpovie(t)).toEqual([`chut/kusok: prezrádza rod: „${t}“`]); for (const t of ['som doma', 'mam hlad', 'idem tam']) expect(odpovie(t)).toEqual([]);
  });
});

describe('číta sa všetko, čo sa v telefóne ukáže', () => {
  const T = 'Je to tvoja vina.';
  test.each<[string, string, (d: Den) => void]>([
    ['včerajšia správa', 'vcera-1', d => { sprava(d, 'vcera-1').text = T; }], ['popis obrázka', 'foto', d => { sprava(d, 'foto').popis = T; }], ['význam časti', 'zlava', d => { sprava(d, 'zlava').casti![1].robi = T; }], ['význam, ktorý závisí od dňa', 'zlava', d => { sprava(d, 'zlava').casti![2].robi = [{ ak: { fakt: 'udaje' }, t: 'Nič.' }, { t: T }]; }], ['čin, ktorého slová závisia od dňa', 'večer', d => { d.vecer.ciny['odkaz:zlava'] = [{ ak: { fakt: 'udaje' }, t: 'Nič.' }, { t: T }]; }], ['čo sa dá ešte spraviť', 'večer', d => { d.vecer.zajtra![1].text = T; }], ['odpoveď', 'chut/kusok', d => { uzol(d, 'chut').odpovede[0].text = T; }],
    ['obraz príspevku', 'p-kolac', d => { d.prispevky[0].obraz = T; }], ['text príspevku', 'p-kolac', d => { d.prispevky[0].t = T; }], ['komentár', 'p-kolac', d => { d.prispevky[0].komentare[0].t = T; }],
    ['predmet mailu', 'recept', d => { d.posta[0].predmet = T; }], ['adresa mailu', 'recept', d => { d.posta[0].adresa = T; }], ['text mailu', 'recept', d => { d.posta[0].text[1] = T; }],
    ['adresa stránky', 'zlava', d => { Object.assign(d.stranky[0], { adresa: T, rozhoduje: 'vina' }); }], ['komu stránka patrí', 'zlava', d => { d.stranky[0].patri = T; }], ['hlavička stránky', 'recepty', d => { d.stranky[1].hlavicka = T; }], ['nadpis na stránke', 'zlava', d => { d.stranky[0].bloky[0] = { b: 'nadpis', t: T }; }], ['pole na stránke', 'zlava', d => { d.stranky[0].bloky[2] = { b: 'pole', nazov: T, vyplni: '' }; }],
    ['popis fotky', 'drobky', d => { d.fotky[0].popis = T; }], ['fotka zblízka', 'drobky', d => { d.fotky[0].zblizka[0] = T; }], ['čo bolo vidno', 'udaje', d => { d.vecer.vidno[2].text = T; }],
  ])('%s', (_, kde, pokaz) => { expect(po(pokaz)).toEqual([`${kde}: obviňuje: „${T}“`]); });
});
