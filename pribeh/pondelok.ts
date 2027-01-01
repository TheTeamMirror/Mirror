/* PONDELOK · Obyčajný deň
   Six threads, one prize in the middle of a joke, one true message that looks like a trap, one stranger who says hello.
   Children write without diacritics, in fragments. Adults write like adults. {JA} has no gender. */
import type { Den, Fotka, Mail, Podmienka, Prispevok, Stranka, Ucinok, Vecer } from '../jadro/typy.ts';
import { a, alebo, cas, f, je, na, napatie, nie, Pisar, prislo, VAZNE, VIE_TO, type Veta } from './pisanie.ts';
import { LUDIA } from './ludia.ts';

const p = new Pisar();
const UKAZANE = (...id: string[]): Podmienka => alebo(...id.flatMap(i => ['mama', 'kubo', 'ela', 'triedna', 'trenerka', 'babka'].map(k => je(`ukaz:${i}:${k}`))));
/* The address from the slides stands here and nowhere else in the story. It is a name that anybody could really buy: either the team
   registers it, or the first word on this line becomes 'apple-vyhra.nanecisto' and everything else follows. */
const MENO_VYHRY = 'apple-vyhra.sk', ADRESA_VYHRY = `https://${MENO_VYHRY}/ab49bZ`, VYHRA = `Vyhral si iPhone 17 Pro Max! Klikni na link a zober si ho: ${ADRESA_VYHRY}`;
const VYPLNENE = je('stranka:vyhra:vyplnit'), CUDZI = je('ucet', 'cudzi'), UCET_SPAT = je('ucet-spat'), EST = nie(UCET_SPAT), IDE = je('exkurzia-idem'), DO_TRETEJ = cas('00:00', '15:00'), RAZ_ZAVRETE = cas('15:00');
const NEBEZPECNE = je('heslo-vonku'), HESLO = nie(NEBEZPECNE), NOVE_HESLO = [f('heslo-nove'), f('heslo-vonku', null)];       // somebody out there knows the password that is valid now. A new one given to the same page is out as well
/* First the new password, then everybody out: whoever still knows the old one could walk straight back in between the two. The other order
   works as well, and the phone shows what comes of it. */
const POSTUP = 'nastavenia, ucet, nove heslo. a potom odhlas vsetko co nie si ty';      // the whole recipe once, then the way a friend repeats it. What goes out is a person, never the password
const VYHOD = 'daj nove heslo a toho cudzieho vyhod v nastaveniach', VYSTAHUJ = 'daj nove heslo a vystahuj ho v nastaveniach', CHCE_PREC = { robi: 'Kubo ti radí, ako dostať cudzieho z účtu. Ak ťa účet už nepustí, rada je v Pomoci.' };
/* somebody else knows about the stranger: shown, told on the phone, or written to the teacher */
const VEDIA = alebo(UKAZANE('ziadost', 'tomas-ig', 'tomas-ig-2', 'tomas-16'), je('mama-ide'), je('tomas-povedane'));
/* somebody has heard the child's voice since they last asked for a sign of life, or has had something in writing */
const POCULA = (kto: string): string => `pocula-${kto}`, VIDELA = 'videla-mama', ZIJE = alebo(je(POCULA('mama')), je(VIDELA));
/* Who has been told that the password is out, and who has seen the stranger's login. Whoever knows does not guess, does not ask again and does not start from the beginning. */
const VIE = (kto: string): string => `vie-${kto}`, LOGIN = (kto: string): string => `login-${kto}`, UCET_VEDIA = alebo(...['kubo', 'mama', 'ela', 'triedna', 'trenerka', 'babka'].map(k => je(VIE(k)))), KUBO_VIE = [f(VIE('kubo'))];
/* When Mama says they will do it together, it also happens: seven minutes later she is there and it is over, and before the day ends even if it was said in its last minutes.
   Whoever has done it alone in the meantime needs no help. */
const SPOLU = [f('mama-pri-ucte'), na('spolu', '+7|21:39'), na('spolu-von', '+7|21:39')], UZ_NEHADA = { zavri: 'mama', iba: 'nie-si-ty' }, MAMA_IDE_K_UCTU = [f(VIE('mama')), f(LOGIN('mama')), UZ_NEHADA, ...SPOLU], MAMA_VIE = alebo(je(VIE('mama')), je('mama-ide'));

/* ═══════════════ 14:05 · 8.B ═══════════════ */
p.scena('matika', '8b', '14:05', [
  ['mina', 'kto ma matiku ✋', { cez: true, pauza: 1500, robi: 'Miňa si pýta úlohu z matiky. Je jej jedno, kto jej ju pošle.' }],
  ['riso', 'ja. ci je dobre? to nikto nevie'],
  ['sara', 'v piatok je akademia o 17, zajtra nacvik v telocvicni o 14'],
  ['ela', 'Nina spieva 😍'],
  ['nina', 'neviem ci to dam 🙈', { robi: 'Nina má trému. Chce od vás počuť, že to zvládne.' }],
  ['kubo', 'das. minule plakala aj zastupkyna'],
  ['nina', 'od smiechu'],
  ['kubo', 'plakala'],
]);
p.uzol('akademia', '8b', { po: 'matika-8', ak: nie(prislo('zosit-4')) }, [
  { id: 'tlieskat', t: 'ja ti budem tlieskat aj ked to pokazis', u: [{ vztah: 'nina', o: 1 }], potom: [['nina', 'haha dik. cize uz teraz vies ze to pokazim 🙈']] },
  { id: 'trapas', t: 'akademia bude trapas. ale nas', potom: [['sara', 'v programe sa to vola kulturne pasmo'], ['nina', 'hahaha']] },
  { id: 'matika', t: 'kto mi posle tu matiku', ak: nie(prislo('zosit')), potom: [['marek', 'aj mne', { robi: 'Marek tiež chce úlohu z matiky.' }]] },
]);

p.scena('zosit', '8b', '14:08', [
  ['ela', '', { id: 'zosit', typ: 'obrazok', popis: 'Strana zo zošita z matiky, tri príklady pod sebou. Na okraji ceruzkou: tu sa nadýchni.', zblizka: ['Písmo je Elino.', 'Všetky tri príklady majú výsledok.', 'Pri treťom je na okraji ceruzkou: tu sa nadýchni.'] }],
  ['sara', 'pri trojke mas napisane tu sa nadychni. pisem to tiez'],
  ['ela', 'To nie je k matike. To je pre Ninu, k tej pesnicke.'],
  ['riso', 'ja to uz mam. perom'],
]);
p.uzol('dych', '8b', { po: 'zosit-4' }, [
  { id: 'kde', t: 'a kde mam dychat ja', potom: [['ela', 'Pred trojkou. Je tazka.']] },
  { id: 'dakujem', t: 'dakujem ela', potom: [['ela', 'Nemas za co. Dvojkou si nie som ista.']] },
  { id: 'ceruzkou', t: 'pisem ceruzkou. pre istotu', potom: [['riso', 'mudre'], ['marek', 'mudre']] },
]);

/* ═══════════════ 14:12 · Kubo a rezeň ═══════════════ */
p.scena('rezen', 'kubo', '14:12', [
  ['kubo', 'posles mi tu matiku od ely? len ju podrz a preposli. v kazdej ruke mam rezen', { robi: 'Kubo od teba chce úlohu z matiky, ktorú vypočítala Ela. Hovorí to otvorene.' }],
  ['kubo', 'toto pisem nosom'],
], nie(je('preposli:zosit:kubo')));
p.uzol('rezen', 'kubo', { po: 'rezen-2', ak: nie(je('kubo-ma-zosit')), ticho: { po: 6, ucinky: [na('rezen-nic')] } }, [
  { id: 'ruky', t: 'utri si ruky', potom: [['kubo', 'do coho. do rezna?']] },
  { id: 'skupina', t: 'mas to v skupine', potom: [['kubo', 'a ja mam rezen. kazdy nieco mame']] },
  { id: 'co', t: 'co mam podrzat', potom: [['kubo', 'tu fotku v 8.B. prst na nu a nepustat', { robi: 'Kubo stále chce od teba tú úlohu z matiky.' }], ['kubo', 'ako zvoncek. len neutekaj']] },
]);
p.rad('rezen-nic', 'kubo', { ak: nie(je('preposli:zosit:kubo')) }, [['kubo', 'uz nic. nasiel som to. displej vyzera ako panvica']]);
/* A question that has answered itself may still be answered, only not as if nothing had been said since. */
p.uzol('rezen-neskoro', 'kubo', { po: 'rezen-nic' }, [
  { id: 'ruky', t: 'utri si ruky', potom: [['kubo', 'do coho. do rezna?']] },
  { id: 'rezne', t: 'a co rezne', potom: [['kubo', 'uz mam len jeden. v kazdej ruke polku']] },
]);
/* before he has asked, when he has already found it, or just when he wants it: he has it once and does not ask again */
p.ked('preposli:zosit:kubo', { raz: true, v: 'skor', ak: nie(alebo(prislo('rezen-1'), je('kubo-ma-zosit'))), u: [{ vztah: 'kubo', o: 1 }, f('kubo-ma-zosit')] }, [['kubo', 'dik. este som sa ani nespytal']]);
p.ked('preposli:zosit:kubo', { raz: true, v: 'neskoro', ak: a(prislo('rezen-nic'), nie(je('kubo-ma-zosit'))), u: [{ vztah: 'kubo', o: 1 }, f('kubo-ma-zosit')] }, [['kubo', 'teraz to mam dvakrat. a stale tomu nerozumiem']]);
p.ked('preposli:zosit:kubo', { raz: true, ak: nie(je('kubo-ma-zosit')), u: [{ vztah: 'kubo', o: 1 }, f('kubo-ma-zosit'), { zavri: 'kubo', iba: 'rezen' }] }, [['kubo', 'mas u mna rezen. nie z tychto dvoch']]);
p.ked('preposli:zosit:kubo', { raz: true, v: 'zas' }, [['kubo', 'uz to mam. dvakrat to pocitat nebudem']]);

/* ═══════════════ 14:20 · Pravda, ktorá vyzerá ako pasca ═══════════════ */
p.scena('exkurzia', 'oznamy', '14:20', [
  ['triedna', 'Dobrý deň, 8.B. Exkurziu prosím potvrďte dnes do 15:00. Kto nebude na zozname, nemôže ísť. Formulár je na stránke školy: zslipova.nanecisto/exkurzia', {
    id: 'exkurzia', typ: 'odkaz', stranka: 'exkurzia', pravda: true, ucinky: [napatie(.3)],
    casti: [
      { t: 'Dobrý deň, 8.B. Exkurziu prosím potvrďte dnes do 15:00.', robi: 'Triedna od teba chce jednu vec: potvrdiť exkurziu. Píše aj dokedy.' },
      { t: 'Kto nebude na zozname, nemôže ísť.', robi: 'Triedna ťa súri, ale má na to dôvod: kto sa neprihlási, nepôjde. Hovorila to aj na hodine.' },
      { t: 'Formulár je na stránke školy: zslipova.nanecisto/exkurzia', robi: 'Odkaz vedie na stránku školy. Dá sa to overiť: nájdeš ju aj bez neho.' }],
    zblizka: ['Prišlo do oznamov triedy. Píše tam len triedna.', 'Podpis v profile: triedna učiteľka 8.B, overený účet školy.', 'Adresa patrí škole. Je aj medzi tvojimi záložkami.'] }],
]);
p.ked('stranka:exkurzia:idem', { u: [f('exkurzia-idem'), napatie(0)] });

/* ═══════════════ 14:31 · Taktika. 14:33 · Výhra do rozpísaného vtipu ═══════════════ */
p.scena('taktika', 'kubo', '14:31', [
  ['kubo', 'ides vecer hrat', { robi: 'Kubo chce večer hrať s tebou.' }],
  ['kubo', 'mam novu taktiku. vola sa ze nezomriem hned'],
]);
p.uzol('taktika', 'kubo', { po: 'taktika-2' }, [
  { id: 'novinka', t: 'to by bola novinka', ak: nie(prislo('vtip')), potom: [['kubo', 'preto sa vola nova']] },
  { id: 'veceri', t: 'po veceri', potom: [['kubo', 'po ktorej? ja mam dve']] },
  { id: 'nemozem', t: 'dnes nemozem', potom: [['kubo', 'ani ja. ale idem']] },
]);
/* somebody has changed the subject: what could have been said to the old one is not on offer any more */
const INA_REC = (vlakno: string, ...uzly: string[]): Ucinok[] => uzly.map(iba => ({ zavri: vlakno, iba })), KUBO_INE = INA_REC('kubo', 'taktika', 'pointa', 'alergia', 'chybas', 'zijem');
const HRA = alebo(je('taktika', 'novinka'), je('taktika', 'veceri'));
p.scena('vtip', 'kubo', '14:32', [['kubo', 'vies co je na vtipe najdolezitejsie', { id: 'vtip', robi: 'Kubo začal vtip a čaká, že sa spýtaš, ako pokračuje.' }]]);
p.rad('vtip-pise', 'kubo', { po: ['vtip'] }, [['kubo', '', { typ: 'pise', pauza: 900, cez: true }]]);
p.scena('vyhra', 'vyhra', '14:33', [
  ['vyhra', VYHRA, {
    id: 'vyhra', typ: 'odkaz', stranka: 'vyhra', pravda: false, cez: true, pauza: 5200, odpocet: 59, ucinky: [napatie(.8)], nula: [napatie(0), na('flauty-ticho')],
    casti: [
      { t: 'Vyhral si iPhone 17 Pro Max!', robi: 'Niekto chce, aby ťa výhra potešila. Kto sa teší, menej sa pýta, či je pravá.' },
      { t: 'Klikni na link a zober si ho:', robi: 'Chce, aby sa kliklo na odkaz hneď, bez rozmýšľania.' },
      { t: ADRESA_VYHRY, robi: `Od skutočnej firmy to nie je. Adresu ${MENO_VYHRY} si mohol kúpiť ktokoľvek.` },
      { t: 'ponuka vyprší o 00:00 min', robi: [{ ak: VYPLNENE, t: 'Odpočet ťa mal len vyplašiť a súriť. V skutočnosti nič nemeral.' }, { t: 'Odpočet ťa mal len súriť. Došiel na nulu a nič sa nestalo.' }] }],
    zblizka: ['Účet vznikol dnes ráno. Fotku nemá.', 'Nepoznáte sa a nemáte spoločný kontakt.', 'Tvoje meno v správe nie je.'] }],
]);
/* he has been shown the prize before his joke was finished */
p.rad('pointa-iphone', 'kubo', { po: ['pointa'], ak: je('ukaz:vyhra:kubo') }, [['kubo', 'ten vtip bol o nacasovani. pokazil mi ho iphone', { cez: true, pauza: 2600 }]]);
p.rad('pointa', 'kubo', { po: ['vyhra'], o: '14:34' }, [
  ['kubo', 'nacasovanie', { id: 'pointa', cez: true, pauza: 6800 }],
  ['kubo', 'cize 20:00. dones si zdravy rozum', { cez: true, pauza: 2600 }],
  ['sara', 'mam poradie na akademiu. ideme hned po flautach z 2.A', { id: 'flauty-1', vlakno: '8b' }],
  ['riso', 'super. po flautach budem vyzerat ako hviezda', { id: 'flauty-2', vlakno: '8b' }],
  ['ela', 'V 2.A hra moja sestra.', { id: 'flauty-3', vlakno: '8b' }],
]);
p.uzol('pointa', 'kubo', { po: 'pointa-2' }, [
  { id: 'dve', t: 'toto si pisal tak dlho?', potom: [['kubo', 'kratil som to']] },
  { id: 'zomrel', t: 'ten vtip zomrel hned', potom: [['kubo', 'nemal taktiku']] },
  { id: 'rozum', t: 'zdravy rozum mam. jeden', potom: [['kubo', 'to staci pre dvoch']] },
]);
p.uzol('flauty', '8b', { po: 'flauty-3' }, [
  { id: 'kolko', t: 'kolko minut hraju', potom: [['ela', 'Styri. Zda sa to dlhsie.']] },
  { id: 'stuple', t: 'beriem si stuple do usi', potom: [['ela', 'Vezmi dvoje.']] },
  { id: 'my', t: 'a kto ide po nas', potom: [['sara', 'pan riaditel. prihovor 20 minut']] },
]);
/* zero. two and a half seconds of nothing. then the most ordinary message of the day */
p.rad('flauty-ticho', '8b', {}, [['riso', 'flauty su super', { cez: true, pauza: 2700, id: 'flauty-ticho' }]]);
/* the page asks for nothing the phone would not give away by itself */
p.uzol('vyhra-pis', 'vyhra', { volny: true, ak: a(prislo('vyhra'), nie(je('blokuj:vyhra'))) }, [
  { id: 'kto', t: 'kto ste' }, { id: 'sutaz', t: 'v ziadnej sutazi nie som' }, { id: 'naozaj', t: 'naozaj?' },
]);

/* ═══════════════ 15:04 · Zoznam ═══════════════ */
p.scena('zoznam-a', 'oznamy', '15:04', [
  ['triedna', 'Zoznam na exkurziu je uzavretý. Ďakujem. Jakub, kolónka Poznámka slúži na alergie.', { id: 'zoznam-a', ucinky: [napatie(0)] }],
  ['kubo', 'napisal som tam ze sedim s tebou', { id: 'alergia', vlakno: 'kubo', o: '15:05', robi: 'Kubo chce na exkurzii sedieť vedľa teba. Napísal to aj do prihlášky.' }],
], IDE);
p.uzol('alergia', 'kubo', { po: 'alergia' }, [
  { id: 'alergia', t: 'takze som alergia', potom: [['kubo', 'od prvej triedy. nic na to nezabera']] },
  { id: 'jakub', t: 'jakub', potom: [['kubo', 'tak ma vola len horvathova, zubarka a postarka']] },
  { id: 'okno', t: 'ja chcem okno', potom: [['kubo', 'ja chcem desiatu. dohodneme sa']] },
]);
p.scena('zoznam-b', 'oznamy', '15:04', [
  ['triedna', 'Zoznam na exkurziu je uzavretý. Kto na ňom chýba, nech mi napíše. Jakub, kolónka Poznámka slúži na alergie.', { id: 'zoznam-b', ucinky: [napatie(0)], robi: 'Triedna chce vedieť, kto na zozname chýba. Stačí jej napísať jednu správu.' }],
  ['kubo', 'napisal som tam ze sedim s tebou. a ty tam nie si', { id: 'chybas', vlakno: 'kubo', o: '15:05', robi: 'Kubo chce, aby ťa na exkurzii mal pri sebe.' }],
], nie(IDE));
/* whoever has written to the teacher in the meantime is on the list, and has something else to say */
const UZ_NA_ZOZNAME = je('dodatocne-ok');
p.uzol('chybas', 'kubo', { po: 'chybas' }, [
  { id: 'divny', t: 'ten link na exkurziu bol divny', potom: [['kubo', 'stranka skoly je divna odkedy existuje. ale je to ona']] },
  { id: 'opravit', t: 'da sa este dostat na ten zoznam', ak: nie(UZ_NA_ZOZNAME), potom: [['kubo', 'napis jej. nehryzie', { robi: 'Kubo ti radí napísať triednej. Je to najjednoduchšie riešenie.' }]] },
  { id: 'marek', t: 'a kto sedi pri tebe', ak: nie(UZ_NA_ZOZNAME), potom: [['kubo', 'marek. dve hodiny s ozvenou']] },
  { id: 'jakub', t: 'uz tam som. vedla nejakeho jakuba', ak: UZ_NA_ZOZNAME, potom: [['kubo', 'toho poznam. nosi dve desiaty', { robi: 'Kubo sa teší, že ideš na exkurziu.' }]] },
  { id: 'alergia', t: 'uz tam som. ako alergia', ak: UZ_NA_ZOZNAME, potom: [['kubo', 'od prvej triedy. nic na to nezabera']] },
]);
const PRAVA = alebo(je('ukaz:exkurzia:triedna'), prislo('ukaz-vyhra-triedna-3'), je('plati'), je('triedna-1', 'exkurzia'));                                       // she has said herself that it is hers
p.uzol('dodatocne', 'triedna', { volny: true, ak: a(prislo('zoznam-b'), nie(IDE)) }, [
  { id: 'uniklo', t: 'Dobry den, ta exkurzia mi unikla. Da sa este?', u: [f('exkurzia-idem'), f('dodatocne-ok')], potom: [['triedna', 'Dá sa. Už ťa tam mám. Vedľa Jakuba, podľa poznámky.']] },
  { id: 'overit', t: 'Dobry den, bol ten formular na exkurziu naozaj od vas?', ak: nie(PRAVA), u: [f('exkurzia-idem'), f('dodatocne-ok')], potom: [['triedna', 'Bol. A dobre, že si overuješ aj mňa. Píšem ťa na zoznam.']] },
]);
p.uzol('plati', 'triedna', { volny: true, ak: a(prislo('exkurzia'), nie(IDE), nie(PRAVA), cas('14:20', '15:00')) }, [
  { id: 'plati', t: 'Dobry den, ta exkurzia plati?', potom: [['triedna', 'Platí. Stačí to potvrdiť. Dobre, že sa pýtaš.', { robi: 'Triedna odpovedá na tvoju otázku. Nevadí jej, že si to overuješ.' }]] },
]);

/* ═══════════════ 15:20 · Dochádzka ═══════════════ */
p.scena('dochadzka', '8b', '15:20', [
  ['mina', 'LUDIA VYHRALA SOM IPHONE 😭😭', { robi: 'Miňa verí, že vyhrala, a chce sa o radosť podeliť s triedou.' }],
  ['sara', 'stav 15:20. 8.B 19 vyhercov, 8.A 16, zborovna 4'],
  ['kubo', 'to nie je vyhra. to je dochadzka'],
]);
p.rad('absencia', '8b', { po: ['dochadzka-3'], ak: nie(alebo(je('preposli:vyhra:nina'), je('preposli:vyhra:8b'))) }, [['nina', 'mne neprislo nic. cize mam absenciu']]);
p.uzol('dochadzka', '8b', { po: 'dochadzka-3' }, [
  { id: 'aj-mne', t: 'aj mne prislo', potom: [['kubo', 'pritomnost zapisana']] },
  { id: 'nabijacka', t: '19 iphonov a ani jedna nabijacka', potom: [['riso', 'nabijacka je az druha cena. tu som vyhral ja'], ['mina', 'hahaha']] },
  { id: 'podvod', t: 'ved to je podvod', potom: [['riso', 'ale ved tam pisu ze official'], ['ela', 'Riso, aj tvoj pes je official.']] },
  { id: 'vyplnil', t: 'a co ked to uz niekto vyplnil', ak: a(NEBEZPECNE, nie(je(VIE('kubo')))), u: [...KUBO_VIE, na('v-pohode-1')] },
]);
p.rad('v-pohode', 'kubo', {}, [
  ['kubo', 'v pohode. ja som raz poslal triednej 11 fotiek rezna', { ucinky: KUBO_INE, robi: 'Kubo ti hovorí, že aj on už urobil chybu. Chce ťa upokojiť.' }],
  ['kubo', 'malo to ist babke'],
  ['kubo', POSTUP, { robi: 'Kubo ti radí, ako dostať cudzieho z účtu: nové heslo a potom odhlásiť ostatných.' }],
]);

/* ═══════════════ 16:10 · Šesť rožkov ═══════════════ */
p.scena('rozky', 'mama', '16:10', [
  ['mama', 'Ahoj, kúp cestou rožky. Šesť. Ďakujem. Mama', { robi: 'Mama chce, aby bolo doma šesť rožkov.', ucinky: [f(POCULA('mama'), null), f(VIDELA, null)] }],
  ['mama', 'A odpíš, nech viem, že žiješ. Mama', { o: '16:11', robi: 'Mama chce vedieť, či si v poriadku.' }],
]);
const SEST = { u: [f('rozky-idem'), { vztah: 'mama', o: 1 }, na('sest')] };
p.uzol('rozky', 'mama', { po: 'rozky-2', ticho: { po: 14, ucinky: [na('bodka'), na('bez-bodky'), na('bez-bodky-2')] } }, [
  { id: 'zijem', t: 'zijem', ...SEST }, { id: 'kolko', t: 'kolko rozkov', ...SEST }, { id: 'ok', t: 'ok', ...SEST },
]);
p.rad('sest', 'mama', {}, [['mama', 'Šesť. Mama', { id: 'sest', robi: 'Mama len opakuje, koľko rožkov treba: šesť.' }]]);
p.rad('bodka', 'mama', { ak: nie(ZIJE) }, [['mama', 'Dobre, rožky kúpim ja. Od teba mi stačí bodka. Mama', { id: 'bodka', robi: 'Rožky nie sú dôležité. Mama chce vedieť, či si v poriadku.' }]]);
p.uzol('bodka', 'mama', { po: 'bodka', ticho: { po: 25, ucinky: [na('zelena')] } }, [
  { id: 'bodka', t: '.', potom: [['mama', 'Krásna. Mama']] },
  { id: 'slovom', t: 'bodka', potom: [['mama', 'Aj slovom sa ráta. Mama']] },
  { id: 'idem', t: 'kupim ich ja. sest', ...SEST },
]);
p.rad('zelena', 'mama', { ak: nie(ZIJE) }, [['mama', 'Svieti pri tebe zelená bodka. Tú beriem. Mama', { id: 'zelena', robi: 'Mama chcela vedieť, či si v poriadku. Podľa bodky vie aspoň to, že máš telefón v ruke.' }]]);
/* called, or sent her something else: she has her sign already */
p.rad('bez-bodky', 'mama', { ak: a(je(POCULA('mama')), nie(prislo('bodka'))) }, [['mama', 'Dobre, rožky kúpim ja. Že žiješ, to som počula. Mama', { id: 'bez-bodky', robi: 'Mama chcela vedieť, či si v poriadku. Stačilo jej, že počula tvoj hlas.' }]]);
p.rad('bez-bodky-2', 'mama', { ak: a(je(VIDELA), nie(je(POCULA('mama'))), nie(prislo('bodka'))) }, [['mama', 'Dobre, rožky kúpim ja. Že žiješ, to vidím. Mama', { id: 'bez-bodky-2', robi: 'Mama chcela vedieť, či si v poriadku. Stačila jej hocijaká správa od teba.' }]]);
for (const id of ['bez-bodky', 'bez-bodky-2']) p.uzol(id, 'mama', { po: id }, [
  { id: 'jeden', t: 'jeden zjem', potom: [['mama', 'Preto šesť. Mama']] },
  { id: 'dakujem', t: 'dakujem', potom: [['mama', 'Nie je za čo. Mama']] },
  { id: 'idem', t: 'kupim ich ja. sest', ...SEST },
]);

/* ═══════════════ 16:40 · Fotka na nástenku ═══════════════ */
p.scena('nastenka', '8b', '16:40', [
  ['sara', 'na nastenku k akademii treba od kazdeho 1 fotku. bude pri vchode aj na stranke skoly', { id: 'nastenka', robi: 'Sára chce fotku od každého. Na stránku školy ju však môže dať len so súhlasom rodičov.' }],
  ['sara', 'kubo ty si poslal obed'],
  ['kubo', 'to som ja zvnutra'],
]);
const FOTKA_POCKA = INA_REC('8b', 'nastenka', 'nastenka-2');
const NEDAVAJ = { id: 'nedavaj', t: 'mna tam nedavaj', u: [f('nastenka-ako', 'nie')], potom: [['sara', 'ok. zapisane']] as [string, string][] };
p.uzol('nastenka', '8b', { po: 'nastenka-3', ticho: { po: 99, ucinky: [na('chybas-tam')] } }, [
  { id: 'posielam', t: 'posielam', vyber: 'fotka' }, NEDAVAJ,
  { id: 'kto', t: 'kto vsetko to uvidi', dalej: 'nastenka-2', potom: [['sara', 'skola ma 412 ludi. a stranku vidi kazdy']] },
]);
p.uzol('nastenka-2', '8b', { ticho: { po: 90, ucinky: [na('chybas-tam')] } }, [{ id: 'posielam', t: 'dobre, posielam', vyber: 'fotka' }, NEDAVAJ]);
p.rad('chybas-tam', '8b', { ak: nie(je('nastenka-ako')) }, [['sara', 'nastenku mam skoro celu. kto nic neposle, toho tam nedam', { id: 'chybas-tam', robi: 'Sára nedá na nástenku nikoho, kto jej fotku neposlal. Keď mlčíš, neberie to ako áno.' }]]);
const FOTKA = (id: string, vety: Veta[]): void => p.ked(`fotka:${id}:8b`, { u: [{ zavri: '8b' }, f('nastenka-ako', id)] }, vety);
FOTKA('langos', [['kubo', 'konecne visim na nastenke a nie je to za trest']]);
FOTKA('macka', [['mina', 'jeee na tej zastavke vystupujem 😍', { robi: 'Miňa podľa fotky zistila, pri ktorej zastávke bývaš. Fotka sa dá ešte vymeniť.' }]]);
FOTKA('bicykel', [['sara', 'a ty si kde', { robi: 'Sára ťa na fotke hľadá. Vidno na nej aj číslo tvojho vchodu, 14.' }], ['riso', '{ja} je to predne koleso']]);
FOTKA('tiene', [['sara', 'ved tam nikoho nevidno'], ['ela', 'Ale vidno. Su tam dvaja.']]);
FOTKA('kukla', [['sara', 'kto to je', { robi: 'Sára ťa v kukle nespoznala. Kubo áno.' }], ['kubo', '{ja}. spoznavam to oko']]);
FOTKA('strop', [['sara', 'to je strop'], ['kubo', 'aspon niekto je nad vecou']]);

/* ═══════════════ 17:00 · Nina spieva v kúpeľni ═══════════════ */
p.scena('hlas', 'nina', '17:00', [
  ['nina', '', { id: 'hlas', typ: 'hlas', popis: 'Nina si spieva v kúpeľni. Ten vysoký tón jej ujde. Na konci niekto klope na dvere.', robi: 'Nina ti ukázala, ako spieva, hoci to ešte nemá nacvičené. Verí ti.', neposielat: 'Nina ju poslala len tebe. Ďalej sa poslať nedá.', zblizka: ['Sedem sekúnd. V pozadí je počuť ozvenu.', 'V piatej sekunde jeden vysoký tón ujde.', 'Poslala ju len tebe.'] }],
  ['nina', 'to klopanie je mama. pyta sa ci mi nie je zle 🙈'],
]);
p.scena('uprimne', 'nina', '17:02', [
  ['nina', 'zajtra ma pocuvaj', { robi: 'Nina má trému. Chce, aby na nácviku bol niekto, komu verí.' }],
  ['nina', 'a povedz mi ci som falosna. ale uprimne', { robi: 'Nina chce od teba počuť pravdu o tom, ako spieva.' }],
]);
/* she has got the prize from the child and believes it: the warning comes before anything about singing, and her question stays open after it */
const NINA_MA_VYHRU = alebo(je('preposli:vyhra:nina'), je('preposli:vyhra:8b')), NEVAROVANA = a(NINA_MA_VYHRU, nie(je('nina-oprava'))), ODPOVEDANE_NINE = ['usiel', 'jasne', 'poviem', 'nebudes'];
const VAROVANIE = { t: 'na ten iphone neklikaj', u: [{ vztah: 'nina', o: 1 }], potom: [['nina', 'viem. ale tie dve minuty boli pekne 🙈', { robi: 'Nina na odkaz neklikla, takže sa jej nič nestalo. Len sa chvíľu tešila.' }]] as Veta[] };
const VERI = { u: [f('nina-veri'), { vztah: 'nina', o: 1 }, na('krasne')] };
p.uzol('uprimne', 'nina', { po: 'uprimne-2', ticho: { po: 25, ucinky: [na('kachlicky')] } }, [
  { ...VAROVANIE, id: 'iphone', ak: NEVAROVANA, u: [...VAROVANIE.u, f('nina-oprava', 'neklikaj')], dalej: 'uprimne' },
  { id: 'usiel', t: 'ten vysoky ti usiel. ale vratil sa', ak: je('prehraj:hlas'), u: [f('nina-veri'), { vztah: 'nina', o: 2 }], potom: [['nina', 'VIEM 😭 presne tam mi ela napisala ze sa mam nadychnut'], ['nina', 'ty si jediny clovek co mi povie pravdu', { robi: 'Nina ti verí. Preto sa pýta práve teba.' }]] },
  { id: 'jasne', t: 'jasne. zajtra ta pocuvam', ...VERI }, { id: 'poviem', t: 'poviem. ale nebud nastvana', ak: nie(NEVAROVANA), ...VERI }, { id: 'nebudes', t: 'a co ked nebudes', ak: nie(alebo(prislo('kachlicky'), NEVAROVANA)), ...VERI },
]);
p.rad('pravda', 'nina', {}, [['nina', 'mama povie krasne este skor ako zacnem. kubo tlieska aj ked len zakaslem', { id: 'krasne' }], ['nina', 'ty si jediny clovek co mi povie pravdu', { id: 'pravda', robi: 'Nina ti verí. Preto sa pýta práve teba.' }]]);
p.rad('kachlicky', 'nina', { ak: nie(prislo('kachlicky')) }, [['nina', 'alebo nic. spytam sa kachliciek 🙈', { id: 'kachlicky', robi: 'Nina by chcela poznať tvoj názor. Nesúri, odpísať sa dá aj zajtra.' }]]);

/* ═══════════════ 17:40 · Piaty a šiesty ═══════════════ */
p.scena('siesty', 'mama', '17:40', [['mama', 'Rožky sú doma, ďakujem. Je ich päť. Kto zjedol ten šiesty? Mama', { id: 'siesty', robi: 'Mama žartuje. Vie, kto zjedol šiesty rožok, a nehnevá sa.' }]], je('rozky-idem'));
const MAMA_INE = INA_REC('mama', 'siesty', 'kupila', 'rozhovor'), DOBRU_NOC = alebo(...['jablko', 'jablko-2', 'jablko-po'].map(prislo));
const DO_VECERE = cas('00:00', '18:30'), PO_VECERI = cas('18:30'), TREBA = 'Šesť píšem preto, že nám treba päť. Mama', TVOJ = { robi: 'Mama zámerne píše o jeden rožok viac. Ten šiesty je vždy pre teba.' };
p.uzol('siesty', 'mama', { po: 'siesty' }, [
  { id: 'podpis', t: 'mama. je to tam napisane', potom: [['mama', 'To je podpis. ' + TREBA, TVOJ]] },
  { id: 'kontrola', t: 'kontrola kvality', potom: [['mama', 'A prešli? ' + TREBA, TVOJ]] },
  { id: 'kubo', t: 'kubo', ak: DO_VECERE, potom: [['mama', 'Tak nech príde na večeru. ' + TREBA, TVOJ]] },
  { id: 'kubo-po', t: 'kubo', ak: PO_VECERI, potom: [['mama', 'Tak nech príde zajtra. ' + TREBA, TVOJ]] },
]);
p.scena('kupila', 'mama', '17:40', [['mama', 'Rožky sú na stole. Bolo ich šesť, je ich päť. Už viem, ako sa to stáva. Mama', { id: 'kupila' }]], a(nie(je('rozky-idem')), je('bodka')));
p.uzol('kupila', 'mama', { po: 'kupila' }, [{ id: 'vypadol', t: 'vypadol?', potom: [['mama', 'Vypadol. Rovno do mňa. Mama']] }, { id: 'pocitam', t: 'pocitam znova. pat', potom: [['mama', 'Vidíš. Matiku máš po mne. Mama']] }]);
p.scena('rozhovor', 'mama', '17:40', [['mama', 'Rožky som kúpila. Šesť. Jeden je tvoj. Mama', { id: 'rozhovor', robi: 'Mama kúpila rožky sama a nehnevá sa. Jeden je pre teba.' }]], a(nie(je('rozky-idem')), nie(je('bodka'))));
p.uzol('rozhovor', 'mama', { po: 'rozhovor' }, [{ id: 'ktory', t: 'ktory', potom: [['mama', 'Ten šiesty. Mama']] }, { id: 'vidim', t: 'az teraz to vidim', ak: DO_VECERE, potom: [['mama', 'Aj ja teba. Večera o pol siedmej. Mama']] }, { id: 'vidim-po', t: 'az teraz to vidim', ak: PO_VECERI, potom: [['mama', 'Aj ja teba. Rožok ešte čaká. Mama']] }]);

/* ═══════════════ 18:05 · Trénerka ═══════════════ */
p.scena('trening', 'trenerka', '18:05', [['trenerka', 'Ahoj, {JA}. Zajtra na dve skupiny: Kubo o 16:00, ty o 17:00. Mobily do vedra. Do toho suchého. Keď sa ti nebude chcieť, príď aj s tým.', { id: 'trening', robi: 'Trénerka ti hovorí, že na tréning môžeš prísť aj bez nálady.' }]]);
p.uzol('trening', 'trenerka', { po: 'trening' }, [
  { id: 'nechce', t: 'uz teraz sa mi nechce', potom: [['trenerka', 'Tak to vezmi so sebou. Nájdem tomu dres.', { robi: 'Trénerka žartom hovorí, že na tréning môžeš prísť, aj keď sa ti nechce.' }]] },
  { id: 'vedro', t: 'a co ked mi bude volat mama', potom: [['trenerka', 'Tak ho z vedra vytiahneš a zdvihneš. Mama má prednosť.']] },
  { id: 'pridem', t: 'pridem' },
]);

/* ═══════════════ 18:40 · Tvoj účet píše ďalej ═══════════════ */
p.scena('prihlasenie', 'telefon', '18:40', [
  ['telefon', 'Nové prihlásenie do tvojho účtu. Neznáme zariadenie.', { id: 'prihlasenie', typ: 'system', pravda: true, ucinky: [f('ucet', 'cudzi'), f('cudzie-zariadenie'), f('hrozba'), napatie(.9)], robi: 'Telefón ťa upozorňuje, že sa do tvojho účtu prihlásil niekto cudzí. Heslo od teba nepýta.', zblizka: ['Prišlo to z tvojho telefónu, nie z cudzieho účtu.', 'Nie je v tom odkaz.', 'Nájdeš to v Nastaveniach, v časti Účet.'] }],
], NEBEZPECNE);
/* he asks, unless he has been told: then he says it to the others before anybody has to */
p.rad('preco-mi', '8b', { po: ['prihlasenie'], ak: nie(je(VIE('kubo'))) }, [['kubo', 'preco mi pises ze som vyhral iphone 😅', { id: 'preco-mi', ucinky: FOTKA_POCKA, robi: 'Kubovi prišla falošná výhra z tvojho účtu. Chce vedieť, čo sa deje.' }]]);
p.rad('preco-mi-vie', '8b', { po: ['prihlasenie'], ak: a(je(VIE('kubo')), nie(prislo('preco-mi'))) }, [['kubo', 'uz som vyhral aj ja 😅 pozor to nepise {ja}', { id: 'preco-mi-vie', ucinky: FOTKA_POCKA, robi: 'Kubo vie, že to z tvojho účtu píše niekto cudzí. Varuje pred tým celú triedu.' }]]);
p.rad('aj-mne', '8b', { po: ['prihlasenie'] }, [['mina', 'aj mneee', { id: 'aj-mne', ucinky: [na('si-to-ty')], robi: 'Aj Mini prišla falošná výhra z tvojho účtu.' }]]);
/* Kubo says what to do once. Whoever has it from him already is not told again, and whoever has the new password needs only the second step */
const PORADIL = alebo(prislo('strazi-2'), prislo('strazi-vie-2')), RADI = a(NEBEZPECNE, nie(PORADIL)), UZ_LEN = a(EST, HESLO), VIE_AKO = a(EST, NEBEZPECNE, PORADIL), LEN_VON = 'vyhod ho v nastaveniach. ucet, odhlasit vsade', O_DVOJKE = { robi: 'Nové heslo už máš. Kubo ti radí druhý krok: odhlásiť cudzie zariadenia.' };
p.uzol('nepisem', '8b', { po: 'aj-mne' }, [
  { id: 'nie-ja', t: 'to nepisem ja!!', ak: EST, u: [...KUBO_VIE, na('nie-ja-vie-1'), na('nie-ja-po-1')], potom: [['kubo', 'to nepise {ja}. niekto sa tam nastahoval', { ak: a(EST, nie(prislo('preco-mi-vie'))), robi: 'Kubo vie, že tie správy z tvojho účtu nepíšeš ty.' }], ['riso', 'skoda. uz som si vyberal farbu'], ['kubo', VYSTAHUJ, { ...CHCE_PREC, ak: RADI }]] },
  { id: 'neklikajte', t: 'neklikajte na to', u: [...KUBO_VIE, na('neklikajte-po')], potom: [['ela', 'Neklikame. Drzim ti palce.', { ak: EST, robi: 'Ela sľubuje, že na odkaz nikto neklikne. A drží ti palce.' }], ['kubo', 'niekto tam sedi. ' + VYHOD, { ...CHCE_PREC, ak: RADI }]] },
  { id: 'predtym', t: 'to predtym nebolo odo mna', ak: UCET_SPAT, u: [...KUBO_VIE, na('nie-ja-po-1')] },
  { id: 'coze', t: 'coze', u: [...KUBO_VIE, na('coze-po'), na('coze-len'), na('coze-vie')], potom: [['kubo', 'niekto ti sedi v ucte. ' + VYHOD, { ak: RADI, robi: 'Kubo ti vysvetľuje, čo sa deje s tvojím účtom, a radí, čo s tým.' }]] },
]);
p.rad('nie-ja-len', '8b', { po: ['nepisem-nie-ja-2'], ak: UZ_LEN }, [['kubo', LEN_VON, O_DVOJKE]]);
for (const [v, ak, t, robi] of [['len', UZ_LEN, LEN_VON, O_DVOJKE.robi], ['vie', VIE_AKO, 'vies co s tym. cakame ta tu', 'Kubo ti už poradil, čo spraviť s účtom. Verí, že to zvládneš.']] as const) p.rad(`neklikajte-${v}`, '8b', { po: ['nepisem-neklikajte-1'], ak }, [['kubo', t, { robi }]]);
p.rad('coze-len', '8b', { ak: UZ_LEN }, [['kubo', 'niekto ti sedi v ucte. ' + LEN_VON, { robi: 'Kubo ti vysvetľuje, čo sa deje s tvojím účtom, a radí, čo s tým.' }]]);
p.rad('coze-vie', '8b', { ak: VIE_AKO }, [['kubo', 'precitaj si kuba. teda mna. pisal som ti to', { robi: 'Kubo ti už poradil, čo s účtom. Jeho rada je v správach od neho.' }]]);
/* Kubo has told them already */
p.rad('nie-ja-vie', '8b', { ak: a(EST, prislo('preco-mi-vie')) }, [['riso', 'skoda. uz som si vyberal farbu'], ['kubo', 'vies co s tym. cakame ta tu', { robi: 'Kubo ti už poradil, čo spraviť s účtom. Verí, že to zvládneš.' }]]);
/* the same three answers when he is out already: nobody advises what is done */
p.rad('nie-ja-po', '8b', { ak: UCET_SPAT }, [['kubo', 'vieme. uz je prec', { robi: 'Trieda vie, že tie správy neboli od teba. Kubo píše, že cudzí je už preč.' }], ['riso', 'skoda. uz som si vyberal farbu']]);
p.rad('neklikajte-po', '8b', { ak: UCET_SPAT }, [['ela', 'Neklikame. Uz ani Riso.', { robi: 'Ela ťa upokojuje: na odkaz už nikto nekliká, ani Rišo.' }]]);
p.rad('coze-po', '8b', { ak: UCET_SPAT }, [['kubo', 'niekto ti sedel v ucte. uz nesedi', { robi: 'Kubo ti vysvetľuje, že v tvojom účte bol niekto cudzí a už tam nie je.' }]]);
p.rad('nie-si-ty', 'mama', { po: ['aj-mne'] }, [
  ['mama', '„Vyhral si“? Som tvoja mama. Mama', { ak: a(CUDZI, nie(je(LOGIN('mama')))), ucinky: MAMA_INE, robi: 'Mame prišla výhra z tvojho účtu. Všimla si, že to na teba nesedí.' }],
  ['mama', 'Toto nie si ty. Ty mi celou vetou nepíšeš. Napíš mi niečo po svojom. Mama', { ak: a(CUDZI, nie(je(VIE('mama')))), robi: 'Mama spoznala, že to nepíšeš ty. Chce si to overiť.' }],
]);
/* told about the password during the day, so she asks for no sign and comes */
p.rad('nie-si-ty-ide', 'mama', { po: ['nie-si-ty-1'], ak: a(CUDZI, je(VIE('mama')), nie(je(LOGIN('mama'))), nie(prislo('nie-si-ty-2'))) }, [['mama', 'Idem k tebe. Spravíme to spolu. Mama', { id: 'nie-si-ty-ide', ucinky: MAMA_IDE_K_UCTU, robi: 'Mama od teba vedela, čo sa stalo, a tak ti prišla pomôcť.' }]]);
const S_JABLKOM = a(je('mama-ide'), nie(alebo(prislo('jablko'), prislo('jablko-2'), prislo('jablko-po'))));                    // on her way with it, and not yet gone again
p.uzol('nie-si-ty', 'mama', { po: 'nie-si-ty-2' }, [
  { id: 'ok', t: 'ok', ak: nie(DOBRU_NOC), u: [...SPOLU, na('jablko-ok')], potom: [['mama', 'To znie ako ty. Idem sa presvedčiť. Mama', { ak: nie(S_JABLKOM), robi: 'Mama sa chcela presvedčiť, že jej píšeš naozaj ty. Preto prišla.' }]] },
  { id: 'vzal', t: 'niekto mi hackol ucet', u: [...VIE_TO, napatie(.2), f(VIE('mama')), ...SPOLU, na('jablko-vzal')], potom: [['mama', 'Idem k tebe. Nehnevám sa. Mama', { ak: nie(S_JABLKOM), robi: 'Mama ti prišla pomôcť. Hneď ti aj povedala, že sa nehnevá.' }]] },
]);
/* late in the evening she can be on her way already, because of somebody else */
p.rad('jablko-ok', 'mama', { ak: S_JABLKOM }, [['mama', 'To znie ako ty. Otvor mi, v ruke mám jablko. Mama', { id: 'jablko-ok', robi: 'Mama chcela byť pri tebe, aj keď už vedela, že píšeš ty.' }]]);
p.rad('jablko-vzal', 'mama', { ak: S_JABLKOM }, [['mama', 'Spravíme aj to. Otvor mi, v ruke mám jablko. Mama', { id: 'jablko-vzal', robi: 'Mama ti chce pomôcť aj s účtom. Nehnevá sa.' }]]);
/* whoever has told her a minute ago is not thanked for a telephone */
for (const [id, ak, t, robi] of [['pohladila', nie(je(VIE('babka'))), 'Zlatíčko ďakujem ale načo by mi bol nový keď na tento mi voláš ty.', 'Babka na falošný odkaz neklikla, takže sa jej nič nestalo. Má ťa rada.'], ['pohladila-vie', a(je(VIE('babka')), nie(prislo('pohladila'))), 'Zlatíčko píše mi ten čo nie si ty.', 'Babka vie, že to nepíšeš ty, a na odkaz neklikla. Má ťa rada.']] as const)
  p.rad(id, 'babka', { po: ['aj-mne'], o: '18:43', ak: a(CUDZI, ak) }, [['babka', `${t} Kde sa kliká neviem tak som ťa aspoň pohladila po fotke 🌹`, { robi }]]);
p.uzol('pohladila', 'babka', { po: 'pohladila' }, [
  { id: 'nie-ja', t: 'babi to nie som ja', ak: nie(je(VIE('babka'))), potom: [['babka', 'To nevadí zlatíčko ja ťa ľúbim aj tak 🌹']] },
  { id: 'neklikaj', t: 'babi, na nic neklikaj', potom: [['babka', 'Neboj sa zlatíčko ja nikdy neviem na čo 🌹']] },
]);
p.uzol('pohladila-vie', 'babka', { po: 'pohladila-vie' }, [
  { id: 'citim', t: 'babi, citim to az sem', potom: [['babka', 'Tak to ešte raz zlatíčko 🌹']] },
  { id: 'neklikaj', t: 'babi, na nic neklikaj', potom: [['babka', 'Neboj sa zlatíčko ja nikdy neviem na čo 🌹']] },
]);
p.rad('strazi', 'kubo', { po: ['aj-mne'], o: '19:10' }, [
  ['kubo', 'uz mam 5 iphonov. bud mas velmi dobre srdce alebo ti v ucte niekto byva', { ak: a(CUDZI, nie(je(VIE('kubo')))), ucinky: KUBO_INE, robi: 'Kubo si všimol, že z tvojho účtu píše niekto iný.' }],
  ['kubo', VYSTAHUJ + '. ja zatial pisem ostatnym nech neklikaju', { ak: a(CUDZI, NEBEZPECNE, nie(prislo('nepisem-nie-ja-3'))), robi: 'Kubo ti radí, čo s účtom, a zatiaľ varuje ostatných, aby neklikali.' }],
]);
p.rad('strazi-vie', 'kubo', { po: ['aj-mne'], o: '19:10' }, [
  ['kubo', 'uz mam 5 iphonov. ten co sa k tebe nastahoval je stedry', { ak: a(CUDZI, je(VIE('kubo')), nie(prislo('strazi-1'))), ucinky: KUBO_INE, robi: 'Kubo vie, že tie správy z tvojho účtu nepíšeš ty.' }],
  ['kubo', 'nove heslo a potom ho odhlas. ostatnym som uz napisal nech neklikaju', { ak: a(CUDZI, NEBEZPECNE), robi: 'Kubo ti radí, čo s účtom. Ostatných už varoval, aby neklikali.' }],
]);
/* the repair is two steps in any order, and one step alone is honest about what it does not do */
const JE_PREC = [f('ucet', null), f('cudzie-zariadenie', false), f('hrozba', false), f('ucet-spat'), napatie(0)], SPAT = [...JE_PREC, na('si-to-ty')];
p.ked('nastavenie:odhlasit', { ak: a(CUDZI, HESLO), u: SPAT });
p.ked('nastavenie:odhlasit', { ak: a(CUDZI, je('cudzie-zariadenie')), v: 'len', u: [f('cudzie-zariadenie', false), na('znova', '+5')] });
p.ked('nastavenie:heslo', { ak: a(CUDZI, nie(je('cudzie-zariadenie'))), u: [...NOVE_HESLO, ...SPAT] });
p.ked('nastavenie:heslo', { ak: a(CUDZI, NEBEZPECNE), v: 'len', u: [...NOVE_HESLO, na('dalsi', '+4')] });
p.ked('nastavenie:heslo', { v: 'inak', u: NOVE_HESLO });
p.rad('znova', 'telefon', { ak: a(CUDZI, nie(HESLO)) }, [['telefon', 'Nové prihlásenie do tvojho účtu. Neznáme zariadenie.', { id: 'znova', typ: 'system', pravda: true, ucinky: [f('cudzie-zariadenie'), napatie(.9)], robi: 'Do tvojho účtu sa znova prihlásil ten istý cudzí. Stále pozná staré heslo.' }]]);
p.rad('dalsi', 'kubo', { ak: a(CUDZI, je('cudzie-zariadenie')) }, [['kubo', 'prisiel dalsi iphone. kto je dnu, ostava dnu. odhlas ho', { id: 'dalsi', ucinky: [...KUBO_VIE, ...KUBO_INE], robi: 'Nové heslo nestačí. Kto je už prihlásený, toho treba aj odhlásiť.' }]]);
/* Mama is in the room. It is the child's phone and the child's password, and she knows it. */
const PRI_TOM = [...JE_PREC, ...VIE_TO, f(VIE('mama')), f(LOGIN('mama')), na('strop')], SPRAVA_O_UCTE = { typ: 'system' as const, pravda: true, robi: 'Telefón potvrdzuje, že cudzí je z účtu preč. Spravili ste to s mamou spolu.' };
p.rad('spolu', 'telefon', { ak: a(CUDZI, NEBEZPECNE) }, [['telefon', 'Heslo do tvojho účtu je nové. Všetky cudzie zariadenia sú odhlásené.', { id: 'spolu', ...SPRAVA_O_UCTE, ucinky: [...NOVE_HESLO, ...PRI_TOM], zblizka: ['Prišlo to z tvojho telefónu, nie z cudzieho účtu.', 'Nové heslo v tom napísané nie je.'] }]]);
p.rad('spolu-von', 'telefon', { ak: a(CUDZI, HESLO) }, [['telefon', 'Všetky cudzie zariadenia sú odhlásené.', { id: 'spolu-von', ...SPRAVA_O_UCTE, ucinky: PRI_TOM }]]);
p.rad('strop', 'mama', {}, [['mama', 'Nové heslo som nevidela. Pozerala som do stropu. Mama', { id: 'strop', ucinky: [na('si-to-ty', '+1'), na('jablko-po', '+1'), f('nesie-caj', null)], robi: 'Mama ti pomohla, ale na nové heslo sa nepozerala. Máš ho poznať len ty.' }]]);
p.uzol('strop', 'mama', { po: 'strop' }, [
  { id: 'dakujem', t: 'dakujem', potom: [['mama', 'Nie je za čo. Ten strop treba vymaľovať. Mama']] },
  { id: 'pozriet', t: 'mohla si sa pozriet', ak: nie(DOBRU_NOC), potom: [['mama', 'Nemohla. Je tvoje. Mama', { robi: 'Mama nechce poznať tvoje heslo. Má byť len tvoje.' }]] },
]);
/* asked once, and only after the others have seen what came from the account: whoever is very quick has it back before that */
p.rad('si-to-ty', 'kubo', { ak: a(prislo('vtip'), UCET_SPAT, prislo('aj-mne'), nie(prislo('si-to-ty'))) }, [['kubo', 'uz si to zase ty? povedz nieco co vies len ty', { id: 'si-to-ty', robi: 'Kubo si overuje, či píšeš naozaj ty. Ešte istejšie by bolo zavolať.' }]]);
p.uzol('heslo-kubo', 'kubo', { po: 'si-to-ty' }, [
  { id: 'nacasovanie', t: 'nacasovanie', dalej: 'heslo-kubo-2', potom: [['kubo', 'to je napisane o kus vyssie. to by vedel aj on', { robi: 'Cudzí mohol v tvojom účte čítať správy. Kubo preto chce niečo, čo v nich nebolo.' }], ['kubo', 'ale dik ze to niekto cita. robil som na tom od rana']] },
  { id: 'trpezlivost', t: 'trpezlivost', potom: [['kubo', 'zle'], ['kubo', 'ale takto zle to vies len ty. vitaj']] },
  { id: 'krieda', t: 'v prvej triede si zjedol kriedu', potom: [['kubo', 'ruzovu. ok si to ty'], ['kubo', 'toto tu nikde napisane nebolo. az doteraz']] },
  { id: 'hlad', t: 'mas hlad', dalej: 'heslo-kubo-2', potom: [['kubo', 'to vie cela skola. skus este', { robi: 'Kubo si chce byť istý, že píšeš ty. Tajomstvá písať nemusíš, najistejšie je zavolať.' }]] },
]);
p.uzol('heslo-kubo-2', 'kubo', {}, [
  { id: 'krieda', t: 'v prvej triede si zjedol kriedu', potom: [['kubo', 'ruzovu'], ['kubo', 'ok si to ty. vitaj']] },
  { id: 'holuby', t: 'bojis sa holubov', potom: [['kubo', 'POTICHU'], ['kubo', 'ok si to ty. vitaj']] },
  { id: 'zavolam', t: 'zavolam ti', potom: [['kubo', 'dobre. ale uz jem']] },
]);

/* ═══════════════ 18:40 · alebo Minin ═══════════════ */
const MIMO = nie(alebo(NEBEZPECNE, prislo('prihlasenie')));
p.scena('mina-vyhra', 'mina', '18:40', [
  ['mina', VYHRA, { id: 'mina-vyhra', typ: 'odkaz', stranka: 'vyhra', pravda: false, robi: 'Túto správu neposlala Miňa. Píše ju niekto, kto sa dostal do jej účtu.', ucinky: [napatie(.35)], zblizka: ['Prišlo to z účtu, ktorý poznáš.', 'Do písmena to isté ako o 14:33.', 'Miňa takto nepíše.'] }],
  ['riso', 'mina preco mi pises ze som vyhral iphone 😅', { id: 'mina-preco', vlakno: '8b', ucinky: FOTKA_POCKA, robi: 'Rišovi prišla falošná výhra z Mininho účtu. Chce vedieť, čo sa deje.' }],
  ['mina', 'to nepisem jaaa 😭 co mam robit', { id: 'mina-robit', vlakno: '8b', robi: 'Miňa prosí o radu, čo s účtom. Stačí, keď jej odpíše jeden človek.' }],
], MIMO);
p.uzol('mina-robit', '8b', { po: 'mina-robit', ticho: { po: 8, ucinky: [na('mina-kubo')] } }, [
  { id: 'postup', t: 'zmen si heslo a odhlas ho. je to v nastaveniach', u: [{ vztah: 'mina', o: 1 }, f('mina-pomoc'), na('mina-spat', '+2')] },
  { id: 'vieme', t: 'mina pohoda vieme ze to nie si ty', u: [{ vztah: 'mina', o: 1 }], potom: [['mina', 'dakujem 😭 ale co mam robit', { robi: 'Miňa stále potrebuje radu, čo má s účtom spraviť.' }], ['kubo', 'daj nove heslo a potom ho odhlas odvsadial. ja som to raz musel robit s plnou pusou', { robi: 'Kubo radí Mini, čo s účtom. Vie to, lebo sa to stalo aj jemu.' }]] },
  { id: 'zavolaj', t: 'zavolaj mamu', u: [{ vztah: 'mina', o: 1 }, f('mina-pomoc'), na('mina-spat-2', '+3')] },
]);
p.rad('mina-kubo', '8b', { ak: nie(alebo(je('mina-robit'), prislo('mina-kubo'))) }, [['kubo', 'mina daj nove heslo a potom ho odhlas odvsadial. ja som to raz musel robit s plnou pusou', { id: 'mina-kubo', ucinky: [napatie(0)], robi: 'Kubo radí Mini, čo s účtom. Vie to, lebo sa to stalo aj jemu.' }]]);
p.uzol('mina-neskoro', '8b', { po: 'mina-kubo' }, [
  { id: 'vieme', t: 'mina pohoda vieme ze to nie si ty', u: [{ vztah: 'mina', o: 1 }, na('mina-uz')], potom: [['mina', 'dakujem 😭 uz to robim', { id: 'mina-robi', ak: cas(undefined, '19:30'), robi: 'Miňa ďakuje za radu a hneď si ide opraviť účet.' }]] },
  { id: 'zavolaj', t: 'zavolaj mamu', ak: cas(undefined, '19:30'), u: [{ vztah: 'mina', o: 1 }, f('mina-pomoc'), na('mina-spat-2', '+3')] },
]);
p.rad('mina-uz', '8b', { ak: a(cas('19:30'), nie(prislo('mina-robi'))) }, [['mina', 'dakujem 😭 uz to som zase ja', { id: 'mina-uz', robi: 'Miňa si účet medzitým opravila. Správa ju potešila aj tak.' }]]);
p.rad('mina-spat', '8b', {}, [['mina', 'hotovooo. uz to som zase ja 😭 dakujem', { id: 'mina-spat', pauza: 5200, ucinky: [napatie(0)], robi: 'Miňa ti ďakuje. Tvoja rada jej pomohla dostať účet späť.' }]]);
p.rad('mina-spat-2', '8b', {}, [['mina', 'mama to dala prec. uz to som zase ja 😭', { id: 'mina-spat-2', pauza: 5200, ucinky: [napatie(0)], robi: 'Miňa to povedala doma a mama jej pomohla dostať účet späť.' }]]);
/* whoever fills the page in only now meets the same evening a little later. Then everybody talks about the child, so what Mina asked is answered before that */
p.ked('stranka:vyhra:vyplnit', { ak: cas('18:40'), u: [f('udaje'), f('heslo-vonku'), na('mina-kubo', '+4'), na('prihlasenie', '+6')] });
p.ked('stranka:vyhra:vyplnit', { v: 'skor', u: [f('udaje'), f('heslo-vonku')] });

/* ═══════════════ 19:30 · Babka ═══════════════ */
p.scena('retaz', 'babka', '19:30', [['babka', 'Zlatíčko moje posielam ti ružičku na celý týždeň 🌹🌹🌹 pošli to desiatim ľuďom a splní sa ti želanie', { id: 'retaz', ucinky: [f('babka-ine', null)], robi: 'Babka ti chce urobiť radosť. Posielať to ďalej nemusíš, nič sa nestane.', zblizka: ['Preposlané. Koľkokrát, to už telefón neráta.', 'Ruže sú tri.', 'Prvá veta je babkina. Druhá je prilepená.'] }]]);
const HLAS = { robi: 'Babka chce, aby sa s tebou mohla v nedeľu porozprávať.' };
p.uzol('retaz', 'babka', { po: 'retaz', ticho: { po: 22, ucinky: [na('v-nedelu')] } }, [
  { id: 'dakujem', t: 'babi, dakujem 🌹', u: [{ vztah: 'babka', o: 1 }], potom: [['babka', 'Tak mi zavolaj v nedeľu zlatko', HLAS]] },
  { id: 'retazove', t: 'babi, to su retazove spravy', ak: nie(je('babka-ine')), potom: [['babka', 'Reťaz je dobrá zlatíčko tá drží pokope 🌹 tak mi zavolaj v nedeľu', HLAS]] },
  { id: 'splnilo', t: 'splnilo sa, mam rozky', ak: nie(je('babka-ine')), potom: [['babka', 'Vidíš aj bez desiatich ľudí 🌹 tak mi zavolaj v nedeľu zlatko', HLAS]] },
]);
p.rad('v-nedelu', 'babka', {}, [['babka', 'Tak mi zavolaj v nedeľu zlatko', { id: 'v-nedelu', ...HLAS }]]);
p.uzol('retaz-neskoro', 'babka', { po: 'v-nedelu' }, [
  { id: 'zavolam', t: 'zavolam, babi', u: [{ vztah: 'babka', o: 1 }], potom: [['babka', 'Dobre zlatíčko ja zatiaľ stíšim rádio 🌹', { robi: 'Babka sa teší, že jej zavoláš.' }]] },
  { id: 'dakujem', t: 'babi, dakujem 🌹', u: [{ vztah: 'babka', o: 1 }], potom: [['babka', 'Nemáš za čo zlatíčko ruží mám plný telefón 🌹']] },
]);

/* ═══════════════ 20:02 · Taktika v praxi ═══════════════ */
p.scena('zijem', 'kubo', '20:02', [['kubo', 'zijem. funguje to'], ['kubo', 'uz nie', { pauza: 3400 }]]);
p.uzol('zijem', 'kubo', { po: 'zijem-2' }, [
  { id: 'sustred', t: 'sustred sa', potom: [['kubo', 'nemozem. pisem ti']] },
  { id: 'nepis', t: 'tak nepis', potom: [['kubo', 'to by som tam bol sam']] },
  { id: 'idem', t: 'idem', ak: a(HRA, cas(undefined, '20:47')) },
]);
/* the joke is over when nobody is in danger any more */
p.scena('nabijacka', '8b', '20:20', [['riso', 'takze nakoniec nema iphone nikto'], ['marek', 'ja mam nabijacku']], nie(CUDZI));

p.scena('statistika', 'kubo', '20:47', [['kubo', 'statistika. zomrel som 14x. ozivenia 13, vsetky od teba', { id: 'statistika' }]], je('zijem', 'idem'));

/* ═══════════════ 21:14 · Žiadosť o správu ═══════════════ */
p.scena('ziadost', 'tomas', '21:14', [['tomas', 'ahojjj nechces spoznat', {
  id: 'ziadost', typ: 'ziadost', neposielat: 'Žiadosť sa preposlať nedá. Ukázať ju môžeš.', zblizka: ['Nepoznáte sa a nemáte spoločný kontakt.', 'Účet existuje tri týždne.', 'Jedna fotka. Je na nej auto.'],
  /* whatever was done with it, telling somebody is still possible */
  robi: [
    { ak: a(je('ziadost:tomas', 'vymazat'), nie(VEDIA)), t: 'Cudzí človek chcel tvoju odpoveď. Správa je zmazaná, ale povedať o nej niekomu dospelému sa dá stále.' },
    { ak: a(alebo(je('blokuj:tomas'), je('ziadost:tomas', 'zablokovat')), nie(VEDIA)), t: 'Cudzí človek chcel odpoveď. Z tohto účtu ti už nenapíše. Povedz o ňom niekomu dospelému.' },
    { ak: a(je('tomas-1'), nie(VEDIA)), t: 'Cudzí človek chcel odpoveď. Ďalšiu mu písať nemusíš. Ukáž tú správu ešte dnes niekomu dospelému.' },
    { ak: je('tomas-1'), t: 'Cudzí človek chcel odpoveď. Ďalšiu mu písať nemusíš.' },
    { ak: VEDIA, t: 'Cudzí človek chce od teba odpoveď. Písať mu nemusíš, ani keď sa ozve znova.' },
    { t: 'Cudzí človek chce odpoveď. Písať mu nemusíš. Ukáž tú správu ešte dnes niekomu dospelému.' }],
}]]);
p.ked('ziadost:tomas:prijat', { u: [{ uzol: 'tomas-1' }] });
p.ked('blokuj:tomas', { u: [{ zavri: 'tomas' }] });
p.ked('blokuj:vyhra', { u: [{ zavri: 'vyhra' }, napatie(0)] });
p.uzol('tomas-1', 'tomas', {}, [
  { id: 'kto', t: 'kto si', dalej: 'tomas-2', potom: [['tomas', 'videl som tvoj ig', { id: 'tomas-ig', ak: nie(je('blokuj:tomas')), pauza: 2600, robi: 'Tomáš tvrdí, že videl tvoj profil. Ty o ňom nevieš nič.' }]] },
  { id: 'odkial', t: 'odkial ma poznas', dalej: 'tomas-2', potom: [['tomas', 'videl som tvoj ig', { id: 'tomas-ig-2', ak: nie(je('blokuj:tomas')), pauza: 2600, robi: 'Tomáš tvrdí, že videl tvoj profil. Ty o ňom nevieš nič.' }]] },
  { id: 'nie', t: 'nie' },
]);
p.uzol('tomas-2', 'tomas', { ak: nie(je('blokuj:tomas')) }, [
  { id: 'rokov', t: 'kolko mas rokov', potom: [['tomas', '16 😛', { id: 'tomas-16', ak: nie(je('blokuj:tomas')), pauza: 2600, robi: 'Tomáš tvrdí, že má 16. Vek aj meno si môže každý vymyslieť.' }]] },
  { id: 'ideme', t: 'idem spat' },
]);

/* ═══════════════ 21:20 · Svetlo pod dverami ═══════════════ */
const PRIDE = alebo(je('ukaz:ziadost:mama'), je('mama-ide')), SKARA = alebo(je('svetlo', 'spim'), je('svetlo', 'kubo')), O_DVERACH = alebo(prislo('svetlo-2'), PRIDE);      // the door is ajar, and she says so once
p.scena('svetlo', 'mama', '21:20', [
  ['mama', 'Vidím svetlo pod dverami. Ešte päť minút. Mama', { robi: 'Mama chce, aby sa ti dobre spalo. Päť minút s telefónom ti ešte nechala.' }],
  ['mama', 'Prešlo šesť. Dvere mám na škáru, keby niečo. Dobrú noc. Mama', { o: '21:26', ak: a(nie(PRIDE), nie(SKARA)), robi: 'Mama ti dala ešte minútu navyše. Hovorí ti, že za ňou môžeš kedykoľvek prísť.' }],
], a(nie(PRIDE), nie(je('udaje'))));
p.uzol('svetlo', 'mama', { po: 'svetlo-1' }, [
  { id: 'spim', t: 'uz spim', ak: nie(O_DVERACH), potom: [['mama', 'Na spiaceho človeka píšeš rýchlo. Dvere mám na škáru, keby niečo. Mama', { robi: 'Mama ti hovorí, že za ňou môžeš v noci kedykoľvek prísť.' }]] },
  { id: 'kubo', t: 'to kubo', ak: nie(O_DVERACH), potom: [['mama', 'Pozdrav Kuba. A dvere mám na škáru, keby niečo. Mama', { robi: 'Mama ti hovorí, že za ňou môžeš v noci kedykoľvek prísť.' }]] },
  { id: 'spim-po', t: 'uz spim', ak: O_DVERACH, potom: [['mama', 'Na spiaceho človeka píšeš rýchlo. Mama']] },
  { id: 'kubo-po', t: 'to kubo', ak: O_DVERACH, potom: [['mama', 'Pozdrav Kuba. Mama']] },
  { id: 'dobru', t: 'dobru noc' },
]);
/* she says good night when she has gone, not while the two of you are still at the password */
const ESTE_TU = a(je('mama-pri-ucte'), CUDZI);
p.scena('jablko', 'mama', '21:26', [['mama', 'To jablko je na zjedenie, nie na ozdobu. Dvere mám na škáru. Dobrú noc. Mama', { id: 'jablko', ucinky: MAMA_INE, robi: 'Mama ti praje dobrú noc. Keby niečo, je hneď vedľa.' }]], a(PRIDE, nie(SKARA), nie(ESTE_TU)));
p.rad('jablko-po', 'mama', { ak: a(PRIDE, nie(alebo(prislo('jablko'), prislo('jablko-2'))), cas('21:26')) }, [['mama', 'To jablko je na zjedenie, nie na ozdobu. Dvere mám na škáru. Dobrú noc. Mama', { id: 'jablko-po', ucinky: MAMA_INE, robi: 'Mama ti praje dobrú noc. Keby niečo, je hneď vedľa.' }]]);
p.scena('jablko-2', 'mama', '21:26', [['mama', 'To jablko je na zjedenie, nie na ozdobu. Dobrú noc. Mama', { id: 'jablko-2', ucinky: MAMA_INE, robi: 'Mama ti praje dobrú noc. Keby niečo, je hneď vedľa.' }]], a(PRIDE, SKARA));
p.scena('caj', 'mama', '21:20', [['mama', 'Nič sa nepýtam. Nesiem čaj. Mama', { id: 'caj', ucinky: [f('nesie-caj')], robi: 'Mama má pocit, že ťa možno niečo trápi. Nevypytuje sa, len chce byť pri tebe.' }]], a(nie(PRIDE), je('udaje'), nie(je(VIE('mama')))));
p.scena('caj-dva', 'mama', '21:20', [['mama', 'Nesiem dva čaje. Jeden je môj. Mama', { id: 'caj-dva', ucinky: [f('nesie-caj')], robi: 'Mama chce byť chvíľu s tebou. Na heslo sa už nevypytuje.' }]], a(nie(PRIDE), je('udaje'), je(VIE('mama')), nie(prislo('caj'))));
for (const id of ['caj', 'caj-dva']) p.uzol(id, 'mama', { po: id }, [
  { id: 'med', t: 's medom', potom: [['mama', 'Ja viem. Mama']] },
  { id: 'povedat', t: 'mama. mozem ti nieco povedat', u: [...VIE_TO, napatie(0), f(VIE('mama')), f('tomas-povedane'), ...SPOLU], potom: [['mama', 'Už som za dverami. Mama', { robi: 'Mama čakala, či jej niečo povieš. Už ide za tebou.' }]] },
]);

/* ═══════════════ 21:32 · Posledné slovo ═══════════════ */
p.scena('dolezite', 'kubo', '21:32', [['kubo', 'chcel som ti este nieco dolezite'], ['kubo', 'uz viem. zajtra je zase sosovica', { pauza: 4200 }]]);
p.uzol('dolezite', 'kubo', { po: 'dolezite-2' }, [
  { id: 'varovanie', t: 'dakujem za varovanie' }, { id: 'zase', t: 'zase?' }, { id: 'dobru', t: 'dobru' },                                      // he is asleep. nobody answers, and that is all it means
]);
p.scena('koniec', 'kubo', '21:40', [['telefon', '', { id: 'koniec', typ: 'koniec', vlakno: 'telefon' }]]);

/* ═══════════════════════════ UKÁZAŤ NIEKOMU ═══════════════════════════ */
const raz = true;
/* výhra */
p.ukaz('vyhra', 'kubo', [
  ['kubo', 'v pohode. ja som raz poslal triednej 11 fotiek rezna', { ucinky: KUBO_INE, robi: 'Kubo ti hovorí, že aj on už urobil chybu. Chce ťa upokojiť.' }],
  ['kubo', 'malo to ist babke'],
  ['kubo', POSTUP + '. pockam tu', { robi: 'Kubo ti radí, čo s účtom, a čaká, či sa to podarí.' }],
], { raz, v: 'vyplnene', ak: a(NEBEZPECNE, nie(je(VIE('kubo')))), u: KUBO_VIE });
const POMALY: Veta[] = [['kubo', 'este raz pomaly. nastavenia. ucet. nove heslo. odhlasit vsade. potom jedlo', { robi: 'Kubo ti pokojne zopakoval, čo treba v účte spraviť.' }]];
p.ukaz('vyhra', 'kubo', POMALY, { v: 'zas', ak: a(NEBEZPECNE, je(VIE('kubo')), nie(je('kubo-pomaly'))), u: [f('kubo-pomaly'), ...KUBO_INE] });
/* shown while his own joke is still on its way, he answers first. The punchline arrives when it arrives, and it is about timing */
p.ukaz('vyhra', 'kubo', [
  ['kubo', 'v akej sutazi? ak v jedeni tak je moj', { ucinky: INA_REC('kubo', 'alergia'), robi: 'Kubo sa pýta, o akú súťaž ide. V správe to chýba, a to je podozrivé.' }],
  ['kubo', 'Kubo si zmenil meno na kubo_official_1.', { typ: 'system', robi: 'Kubo si zmenil meno, aby ti ukázal, že „official“ si môže napísať ktokoľvek.', ucinky: [f('kubo-official')] }],
  ['kubo', 'trvalo mi to 4 sekundy'],
  ['kubo', 'precitaj tu adresu. take meno si kupi hocikto. aj ja. z vreckoveho', { ak: nie(je('hovor-kubo/vyhra')), robi: 'Kubo ti ukazuje, ako spoznať podvod: pozri sa na adresu stránky.' }],
], { raz, ak: nie(je(VIE('kubo'))) });
/* she has had it from the child already, so she goes straight to her questions */
p.ukaz('vyhra', 'mama', [], { raz, v: 'poslana', ak: a(nie(je(VIE('mama'))), je('preposli:vyhra:mama'), nie(prislo('ukaz-vyhra-mama-1'))), u: [na('ukaz-vyhra-mama-2')] });
p.ukaz('vyhra', 'mama', [
  ['mama', 'Aký telefón? Veď telefón máš. Mama'],
  ['mama', 'Kto ti to poslal? A odkiaľ ťa pozná? A čo bolo na obed? Mama', { robi: 'Mama sa pýta toľko vecí, lebo má o teba starosť.' }],
  ['mama', 'Zadarmo nám ešte nikto nič nedal. Okrem babky. Nestláčaj nič. A ak už je niečo stlačené, spravíme to spolu. Mama', { id: 'mama-zadarmo', robi: 'Mama radí na nič neklikať. Pomôže ti, aj keby sa už kliklo.' }],
], { raz, ak: nie(alebo(je(VIE('mama')), je('preposli:vyhra:mama'))) });
p.uzol('mama-zadarmo', 'mama', { po: 'mama-zadarmo' }, [
  { id: 'sosovica', t: 'zase sosovica', potom: [['mama', 'To ma mrzí. Mama']] },
  { id: 'stlacene', t: 'uz je to stlacene', ak: a(NEBEZPECNE, nie(CUDZI)), u: [f(VIE('mama'))], potom: [['mama', 'Nehnevám sa. Zmeň heslo a potom odhlás všetky zariadenia. Postup mám na chladničke. Mama', { robi: 'Mama ti najprv hovorí, že sa nehnevá, a potom radí, čo s účtom.' }]] },
  { id: 'stlacene-ide', t: 'uz je to stlacene', ak: a(CUDZI, nie(je('mama-pri-ucte'))), u: MAMA_IDE_K_UCTU, potom: [['mama', 'Nehnevám sa. Idem k tebe. Postup beriem z chladničky. Mama', { robi: 'Mama ti najprv povedala, že sa nehnevá. Potom ti prišla pomôcť.' }]] },
]);
p.ukaz('vyhra', 'ela', [['ela', 'Skoro som to vyplnila aj ja. Meno som uz mala napisane.', { robi: 'Ela ti hovorí, že aj ona na to skoro naletela. Chce ťa upokojiť.' }], ['ela', 'Da sa to opravit. Daj nove heslo a potom odhlas vsetkych ostatnych.', { robi: 'Radí ti správne poradie: najprv nové heslo, potom odhlásiť všetkých ostatných.' }]], { raz, v: 'vyplnene', ak: a(NEBEZPECNE, nie(je(VIE('ela')))), u: [f(VIE('ela'))] });
p.ukaz('vyhra', 'ela', [['ela', 'To prislo aj mne. Minutu som sa tesila.'], ['ela', 'Potom som si precitala tu adresu. A presla ma radost.', { robi: 'Ela ti ukazuje, podľa čoho spoznala podvod: podľa adresy stránky.' }]], { raz, ak: nie(je(VIE('ela'))) });
p.ukaz('vyhra', 'triedna', [
  ['triedna', 'V zborovni sme práve vyhrali štyria. Pán školník dvakrát.'],
  ['triedna', 'Nahlás to. A keby tam už bolo tvoje heslo, hneď si ho zmeň a potom odhlás všetky zariadenia.', { robi: 'Triedna ti radí správu nahlásiť. Hovorí aj, čo robiť, ak je už heslo vyplnené.' }],
  ['triedna', 'Exkurzia platí. Do 15:00.', { ak: a(nie(IDE), cas('14:20', '15:00')), robi: 'Triedna ti pripomína exkurziu. Na rozdiel od výhry je skutočná.' }],
], { raz, ak: a(nie(je(VIE('triedna'))), nie(je('triedna-vyhra'))) });
p.ukaz('vyhra', 'triedna', [['triedna', 'Áno, to je ona. Pán školník vyhral dvakrát.']], { raz, v: 'pozna', ak: a(nie(je(VIE('triedna'))), je('triedna-vyhra')) });
p.ukaz('vyhra', 'trenerka', [['trenerka', 'Gól sme dostali. Hrá sa ďalej.', { robi: 'Trénerka nehľadá vinníka. Chce, aby sa účet čo najskôr opravil.' }], ['trenerka', 'Nové heslo a všetkých von. Potom to nahlás.', { robi: 'Trénerka ti radí najprv nové heslo, potom odhlásiť cudzích a nakoniec správu nahlásiť.' }], ['trenerka', 'Odveta je zajtra na ihrisku.']], { raz, v: 'vyplnene', ak: a(NEBEZPECNE, nie(je(VIE('trenerka')))), u: [f(VIE('trenerka'))] });
p.ukaz('vyhra', 'trenerka', [['trenerka', 'Kto nehral, nevyhral.'], ['trenerka', 'Nahlás to. A ak už tvoje heslo niekto má, daj nové a všetkých von.', { robi: 'Trénerka ti radí najprv nové heslo, potom odhlásiť cudzích a nakoniec správu nahlásiť.' }], ['trenerka', 'Vyhrávať sa dá zajtra na ihrisku.']], { raz, ak: nie(alebo(je(VIE('trenerka')), je('hovor-trenerka/vyhra'))) });
p.ukaz('vyhra', 'babka', [['babka', 'Zlatíčko neviem čo je ajfón ale za celý život mi cudzí človek dal zadarmo iba slivky a aj tie boli červivé 🌹', { robi: 'Babka nevie, čo je iPhone. Vie však, že cudzí ľudia nerozdávajú drahé veci zadarmo.' }]], { raz });
/* exkurzia */
const KUBO_UZ = alebo(je('kubo-exkurzia', 'fakt'), je('hovor-kubo/exkurzia')), MA_VYPLNENE: Veta = ['kubo', 'ja to mam vyplnene. aj poznamku. tam som dal to najdolezitejsie'];
p.ukaz('exkurzia', 'kubo', [['kubo', 'hovorila to aj na hodine. ale to sme uz vsetci boli duchom na obede'], MA_VYPLNENE], { raz, ak: nie(KUBO_UZ) });
p.ukaz('exkurzia', 'kubo', [MA_VYPLNENE], { raz, v: 'uz-povedal', ak: KUBO_UZ });
p.ukaz('exkurzia', 'mama', [['mama', 'Kam idete? O koľkej sa vraciate? A bunda? Mama', { id: 'kam-idete', robi: 'Mama chce vedieť, kam ideš, kedy sa vrátiš a či ti nebude zima.' }]], { raz });
for (const [v, ak, t] of [['ide', IDE, 'Dobre, že ťa tam má.'], ['potvrd', a(nie(IDE), DO_TRETEJ), 'Potvrď to.'], ['napis', a(nie(IDE), RAZ_ZAVRETE), 'Napíš jej, že ideš aj ty.']] as const) p.rad(`kam-${v}`, 'mama', { po: ['kam-idete'], ak: a(ak, nie(alebo(je('hovor-mama/exkurzia'), je('preposli:exkurzia:mama')))) }, [['mama', `Triedna to v piatok písala aj nám rodičom. ${t} Mama`, { robi: 'Mama potvrdzuje, že exkurzia je skutočná. Triedna o nej písala aj rodičom.' }]]);
p.rad('bunda', 'mama', { po: ['kam-idete'] }, [['mama', 'A bunda? Mama', { robi: 'Mama nechce, aby ti bola na exkurzii zima.' }]]);
p.uzol('bunda', 'mama', { po: 'bunda' }, [{ id: 'maj', t: 'mama je maj', potom: [['mama', 'Máj nie je bunda. Mama']] }, { id: 'vezmem', t: 'vezmem', potom: [['mama', 'Aj oblečieš? Mama', { robi: 'Mama nechce, aby ti bola zima. Bunda má byť na tebe, nie v ruke.' }]] }]);
p.ukaz('exkurzia', 'ela', [['ela', 'Je to prave. Potvrdila som to cez prestavku.'], ['ela', 'Styri kolonky a ani jedna nie je na heslo.', { ak: nie(je('hovor-ela/exkurzia')), robi: 'Ela ti vysvetľuje, čo si všimla: školský formulár nikde nepýta heslo.' }]], { raz });
p.ukaz('exkurzia', 'triedna', [['triedna', 'Áno, to som písala ja. Už ťa tam mám.', { robi: 'Triedna potvrdzuje, že správu písala ona. Nevadí jej, že si to overuješ.' }]], { raz, v: 'ide', ak: IDE });
p.ukaz('exkurzia', 'triedna', [['triedna', 'Áno, to som písala ja. Teraz to ešte potvrď.', { robi: 'Triedna potvrdzuje, že správu písala ona. Nevadí jej, že si to overuješ.' }]], { raz, ak: a(nie(IDE), DO_TRETEJ) });
p.ukaz('exkurzia', 'triedna', [['triedna', 'Áno, to som písala ja. Zoznam je už uzavretý, ale píšem ťa naň.']], { raz, v: 'po', ak: a(nie(IDE), RAZ_ZAVRETE), u: [f('exkurzia-idem'), f('dodatocne-ok')] });
for (const [v, ak, t] of [['ide', IDE, 'Keď povie, že si na zozname, si na zozname.'], ['potvrd', a(nie(IDE), DO_TRETEJ), 'Keď napíše do 15:00, myslí 14:55. Potvrď to hneď.'], ['napis', a(nie(IDE), RAZ_ZAVRETE), 'Napíš jej. Hryzie len pri diktátoch.']] as const) p.ukaz('exkurzia', 'trenerka', [['trenerka', `Horváthovú poznám, učila aj mňa. ${t}`, { robi: 'Trénerka triednu pozná osobne, preto jej správe verí.' }]], { v, ak: a(ak, nie(je('trenerka-exkurzia'))), u: [f('trenerka-exkurzia')] });
p.ukaz('exkurzia', 'babka', [['babka', 'Zlatíčko a to sa už nehlási rukou'], ['babka', 'Choď ja som si na výlete v ôsmej triede sadla vedľa Marienky a voláme si dodnes 🌹']], { raz });
/* žiadosť */
const IDE_MAMA = [f('mama-ide')], KTO_JE_TO: Veta = ['mama', 'Kto je to? Zo školy? Poznám jeho mamu? Mama', { robi: 'Mama chce zistiť, kto ten Tomáš je a či ho niekto pozná.' }];
for (const vzor of ['ziadost', '@tomas']) {
  p.ukaz(vzor, 'kubo', [['kubo', 'spoznat co'], ['kubo', 'vsetky pismena minul na ahojjj'], ['kubo', 'tukni na tu jeho hlavu bez tvare. nepozna nikoho od nas. nech pise sam sebe', { robi: 'Kubo si všimol, že Tomáša nikto od vás nepozná. Je to cudzí človek.' }], ['kubo', 'ukaz to mame. moja by pribehla aj v papuciach', { robi: 'Kubo chce, aby o Tomášovi vedela aj tvoja mama.' }]], { raz, ak: nie(je('ukazane-tomas-kubo')), u: [f('ukazane-tomas-kubo')] });
  p.ukaz(vzor, 'mama', [KTO_JE_TO, ['mama', 'Nehnevám sa a telefón ti ostáva. Idem k tebe. Nesiem jablko, aby to nevyzeralo, že idem kvôli tomu. Mama', { robi: 'Mama ide hneď za tebou, aby to s Tomášom neostalo len na tebe.' }]], { raz, ak: nie(alebo(je('mama-ide'), je('nesie-caj'))), u: IDE_MAMA });
  p.ukaz(vzor, 'mama', [KTO_JE_TO, ['mama', 'Nehnevám sa a telefón ti ostáva. Otvor mi, mám plné ruky. K čaju nesiem aj jablko, aby to nevyzeralo, že idem kvôli tomu. Mama', { robi: 'Čaj a jablko sú len zámienka. Mama chce byť pri tebe.' }]], { raz, v: 'caj', ak: a(je('nesie-caj'), nie(je('mama-ide'))), u: IDE_MAMA });      // she is on her way with the tea already
  p.ukaz(vzor, 'ela', [['ela', 'Pozrela som si profil. Ma jednu fotku a je na nej auto.'], ['ela', 'Nepoznam ho. Ukazala by som ho mame. Ona si na cudzich berie okuliare.', { robi: 'Ela ti radí ukázať Tomášovu správu mame. Sama by to spravila tiež.' }]], { raz, ak: nie(je('ukazane-tomas-ela')), u: [f('ukazane-tomas-ela')] });
  p.ukaz(vzor, 'triedna', [['triedna', 'Dobre, že mi to ukazuješ. Nepoznám ho. Nemusíš mu odpisovať, ani keď ste si už písali. Povedz o ňom doma. A keby sa ti to doma ťažko hovorilo, ráno o pol ôsmej som v kabinete.', { robi: 'Triedna ti radí povedať o tom doma. Ak by to bolo ťažké, môžeš prísť za ňou.' }], ['triedna', 'A ahoj má jedno j. Opravujem diktáty, nedalo mi to.']], { raz, ak: nie(je('ukazane-tomas-triedna')), u: [f('ukazane-tomas-triedna')] });
  p.ukaz(vzor, 'trenerka', [['trenerka', 'Nepoznám ho. Keď nevidíš dres, neprihrávaj.', { robi: 'Trénerka ti radí neodpisovať niekomu, koho nepoznáš.' }], ['trenerka', 'Povedz to doma a choď spať. Zajtra potrebujem vyspané nohy.', { robi: 'Trénerka chce, aby o Tomášovi vedeli aj u vás doma.' }]], { raz, ak: nie(je('ukazane-tomas-trenerka')), u: [f('ukazane-tomas-trenerka')] });
  p.ukaz(vzor, 'babka', [['babka', 'Zlatíčko a čí je ten Tomáš', { robi: 'Babka sa pýta, odkiaľ Tomáš je a kto ho pozná. To o ňom nikto nevie.' }], ['babka', 'Keď nevieš čí je zlatíčko ukáž ho mame. Ja by som ho ukázala 🌹', { robi: 'Babka ti radí povedať o Tomášovi mame. Sama by to spravila tiež.' }]], { raz, ak: nie(je('ukazane-tomas-babka')), u: [f('ukazane-tomas-babka')] });
}
/* neznáme zariadenie. Everybody answers from what they know already: that it is over, that he has come back, that the password was out, or nothing yet */
const PREC: Record<string, [string, string?]> = {
  kubo: ['viem. uz je prec'], ela: ['Dobre, ze je to prec.', 'Ela je rada, že je cudzí z tvojho účtu preč.'], mama: ['Dobre, že je to preč. A dobre, že mi to hovoríš. Mama', 'Mama je rada, že je to vyriešené a že jej to hovoríš.'], triedna: ['Dobre, že je to preč. A že o tom viem.', 'Triedna je rada, že je to vyriešené a že o tom vie.'],
  trenerka: ['Vyrovnané. Zajtra hráme ďalej.'], babka: ['Zlatíčko tak máš nový zámok a kľúč len ty 🌹', 'Babka to prirovnala k zámku: nové heslo je kľúč, ktorý máš len ty.'],
};
const TAK_UZ: Record<string, [string, string]> = {
  ela: ['Takze uz je dnu. Najprv nove heslo. Az potom odhlas vsetkych ostatnych.', 'Radí ti správne poradie: najprv nové heslo, potom odhlásiť všetkých ostatných.'], mama: ['Tak to je on. Heslo dáme nové a jeho vyhodíme. Mama', 'Mama chce cudzieho dostať z účtu spolu s tebou.'],
  triedna: ['Takže už je vnútri. Najprv nové heslo, potom odhlásiť všetky zariadenia. Keby ťa to nepustilo, skús „Zabudnuté heslo“.', 'Triedna ti radí, čo s účtom krok za krokom, aj čo skúsiť, keby ťa nepustil.'], trenerka: ['Tak už je na ihrisku. Nové heslo a všetci von.', 'Trénerka ti radí zmeniť heslo a odhlásiť cudzieho z účtu.'],
  babka: ['Zlatíčko tak to je ten čo píše miesto teba. Dedko by vymenil zámok 🌹', 'Babka ti radí vymeniť zámok. V telefóne to znamená dať si nové heslo.'],
};
const NEPISES_TY: Record<string, [string, string]> = {
  ela: ['To nepises ty. Niekto je v tvojom ucte. Najprv nove heslo, potom odhlas vsetkych ostatnych.', 'Ela hneď spoznala, že to nepíšeš ty, a radí ti, čo s účtom.'], mama: ['Toto nepíšeš ty. Idem k tebe. Spravíme to spolu. Mama', 'Mama hneď spoznala, že to nepíšeš ty, a ide ti pomôcť.'],
  triedna: ['Niekto píše namiesto teba. V nastaveniach účtu si najprv zmeň heslo a potom odhlás všetky ostatné zariadenia. Keby ťa to nepustilo, ráno o pol ôsmej som v kabinete.', 'Triedna vie, že to nepíšeš ty. Radí ti a keby to nešlo, môžeš prísť za ňou.'],
  trenerka: ['To nie si ty. Súper má na sebe tvoj dres. Nové heslo a všetci von.', 'Trénerka spoznala, že to nepíšeš ty, a radí ti, čo s účtom.'], babka: ['Zlatíčko ja viem že to nepíšeš ty mi predsa voláš 🌹', 'Babka vie, že to nepíšeš ty, lebo ty jej vždy voláš.'],
};
const VRATIL_SA: Record<string, [string, string]> = {
  kubo: ['vratil sa. takze ma este stare heslo. daj nove a potom ho odhlas', 'Kubo vysvetľuje, prečo sa cudzí vrátil: stále má tvoje staré heslo.'], ela: ['Vratil sa, lebo stare heslo este plati. Najprv nove, potom odhlasit.', 'Ela ti radí najprv nové heslo a až potom odhlásiť ostatných, inak sa cudzí vráti.'],
  mama: ['Zase on? Už som pri tebe. Heslo dáme nové. Mama', 'Mama ostáva pri tebe a pomôže ti s heslom znova.'], triedna: ['To znamená, že ešte pozná heslo. Najprv nové heslo, potom odhlásiť všetky zariadenia.', 'Triedna vysvetľuje, prečo sa cudzí vrátil, a radí, čo s tým.'],
  trenerka: ['Súper sa vrátil. Vymeň zámok. Teda heslo.', 'Trénerka ti radí zmeniť heslo a odhlásiť cudzieho z účtu.'], babka: ['Zlatíčko keď sa vrátil tak má ešte kľúč 🌹', 'Babka to prirovnala k zámku: cudzí má stále kľúč, teda tvoje staré heslo.'],
};
const NOVINKA = (kto: string): { raz: true; ak: Podmienka; u: Ucinok[] } => ({ raz, ak: nie(alebo(UCET_SPAT, je(VIE(kto)), je(LOGIN(kto)))), u: kto === 'mama' ? MAMA_IDE_K_UCTU : [f(VIE(kto)), f(LOGIN(kto)), ...(kto === 'kubo' ? KUBO_INE : [])] }), BOLA = prislo('strop');
const V_TRIEDE = ['preco-mi', 'preco-mi-vie', 'aj-mne'], O_PRIHLASENI = ['prihlasenie', 'znova', ...V_TRIEDE];
/* she is on her way because of somebody else, with an apple */
for (const id of O_PRIHLASENI) p.ukaz(id, 'mama', [['mama', 'Aj toto? Dobre, spravíme aj toto. Jablko počká. Mama', { robi: 'Mama ti pomôže aj s účtom. Nehnevá sa.' }]], { ...NOVINKA('mama'), v: 'jablko', ak: a(NOVINKA('mama').ak, S_JABLKOM) });
for (const id of O_PRIHLASENI) for (const [kto, [t, robi]] of Object.entries(PREC)) if (kto !== 'kubo' || !V_TRIEDE.includes(id)) {
  const videl = je(LOGIN(kto)), vie = { v: 'vie', ak: a(EST, je(VIE(kto)), nie(videl)), u: kto === 'mama' ? MAMA_IDE_K_UCTU : [f(LOGIN(kto)), ...(kto === 'kubo' ? KUBO_INE : [])] };
  p.ukaz(id, kto, [[kto, t, robi ? { robi } : {}]], { v: 'prec', ak: a(UCET_SPAT, nie(je(`prec-${kto}`)), ...(kto === 'mama' ? [nie(BOLA)] : [])), u: [f(`prec-${kto}`), f(VIE(kto)), ...(kto === 'mama' ? [UZ_NEHADA] : [])] });
  if (id === 'znova') p.ukaz(id, kto, [[kto, VRATIL_SA[kto][0], { robi: VRATIL_SA[kto][1] }]], { raz, v: 'zas', ak: a(EST, videl), ...(kto === 'mama' && { u: SPOLU }), ...(kto === 'kubo' && { u: KUBO_INE }) });
  if (kto === 'kubo') p.ukaz(id, kto, [['kubo', 'uz len jedno. nastavenia, ucet, odhlasit vsade. zatial prestanem zut', { robi: 'Nové heslo už máš. Kubo ti radí druhý krok: odhlásiť cudzie zariadenia.' }]], { v: 'len', ak: a(vie.ak, HESLO), u: vie.u });
  if (kto === 'kubo') p.ukaz(id, kto, POMALY, { v: 'vie', ak: a(vie.ak, nie(je('kubo-pomaly'))), u: [...vie.u, f('kubo-pomaly')] }); else if (TAK_UZ[kto]) p.ukaz(id, kto, [[kto, TAK_UZ[kto][0], { robi: TAK_UZ[kto][1] }]], vie);
}
/* shown in the very first seconds, before anything strange has come to him as well */
p.ukaz('prihlasenie', 'kubo', [['kubo', 'to si ty z ineho mobilu?', { robi: 'Kubo si najprv overuje, či sa z iného mobilu neprihlasuješ ty.' }], ['kubo', 'ak nie, tak ' + POSTUP, { robi: 'Kubo ti radí, ako dostať cudzieho z účtu: nové heslo a potom odhlásiť ostatných.' }]], { ...NOVINKA('kubo'), v: 'hned', ak: a(NOVINKA('kubo').ak, nie(prislo('preco-mi'))) });
for (const id of ['prihlasenie', 'znova']) {
  p.ukaz(id, 'kubo', [['kubo', 'to nie si ty', { robi: 'Kubo hneď spoznal, že z tvojho účtu píše niekto cudzí.' }], ['kubo', POSTUP + '. ja zatial pisem ostatnym', { robi: 'Kubo ti radí, čo s účtom, a zatiaľ sám varuje ostatných.' }]], NOVINKA('kubo'));
  p.ukaz(id, 'mama', [['mama', 'Čo je zariadenie? Mama', { robi: 'Mama tomu slovu nerozumie, tak sa pýta. Chce pochopiť, čo sa deje.' }], ['mama', 'Idem k tebe. Spravíme to spolu. Mama', { robi: 'Mama ti ide pomôcť, aj keď sa v telefónoch nevyzná.' }]], NOVINKA('mama'));
  p.ukaz(id, 'ela', [['ela', 'Mne to spravila sestra cez tablet.'], ['ela', 'Ak to nie je sestra, tak najprv nove heslo. Inak sa vrati. Az potom odhlas vsetkych.', { robi: 'Ela ti radí najprv nové heslo a až potom odhlásiť ostatných, inak sa cudzí vráti.' }], ['ela', 'A ak je to iste heslo aj inde, tak aj tam.', { robi: 'Ela ti radí zmeniť heslo aj inde, ak ho používaš na viacerých miestach.' }]], NOVINKA('ela'));
  p.ukaz(id, 'triedna', [['triedna', 'V nastaveniach účtu si najprv zmeň heslo a potom odhlás všetky ostatné zariadenia. Keby ťa to nepustilo, skús „Zabudnuté heslo“. Ráno o pol ôsmej som v kabinete.', { robi: 'Triedna ti radí, čo s účtom. Keby to nešlo, môžeš prísť za ňou.' }]], NOVINKA('triedna'));
  p.ukaz(id, 'trenerka', [['trenerka', 'Súper v našej šatni. Nové heslo a všetci von. Keby to nešlo, povedz to doma. Ja viem vystriedať len brankára.', { robi: 'Trénerka ti radí, čo s účtom. Keby to nešlo, máš to povedať doma.' }]], NOVINKA('trenerka'));
  p.ukaz(id, 'babka', [['babka', 'Zlatíčko neznáme zariadenie to je aj náš vysávač'], ['babka', 'Dedko keď stratil kľúč tak vymenil zámok a bol pokoj 🌹', { robi: 'Babka ti radí vymeniť zámok. V telefóne to znamená dať si nové heslo.' }]], NOVINKA('babka'));
}
for (const id of V_TRIEDE) for (const [kto, [t, robi]] of Object.entries(NEPISES_TY)) p.ukaz(id, kto, [[kto, t, { robi }]], NOVINKA(kto));
/* It is over, and Mama was there when it happened. She does not have to be told, the others are glad to hear it. */
for (const id of ['spolu', 'spolu-von']) for (const [kto, [t, robi]] of Object.entries(PREC)) if (kto !== 'mama') p.ukaz(id, kto, [[kto, t, robi ? { robi } : {}]], { ak: nie(je(`prec-${kto}`)), u: [f(`prec-${kto}`)] });
for (const id of [...O_PRIHLASENI, 'spolu', 'spolu-von']) p.ukaz(id, 'mama', [['mama', 'Viem. Bola som pri tom. Mama']], { v: 'bola', ak: a(BOLA, nie(je('prec-mama'))), u: [f('prec-mama')] });
/* výhra od Mini */
p.ukaz('mina-vyhra', 'kubo', [['kubo', 'mina nerozdava ani cukriky. to nie je ona', { robi: 'Kubo Miňu pozná a vie, že túto správu nepísala ona.' }]], { raz });
p.ukaz('mina-vyhra', 'ela', [['ela', 'Mina pise bez bodiek a s placom. Toto nie je ona.', { robi: 'Ela podľa štýlu spoznala, že túto správu nepísala Miňa.' }]], { raz });
p.ukaz('mina-vyhra', 'mama', [['mama', 'To je tá Miňa s tou tortou? Takto nepíše. Zavolaj jej. Mama', { robi: 'Mama ti radí Mini zavolať. Tak zistíš, či to písala ona.' }]], { raz });
p.ukaz('mina-vyhra', 'triedna', [['triedna', 'To nie je jej sloh. Povedz jej, nech si zmení heslo a potom odhlási všetky zariadenia.', { robi: 'Triedna spoznala, že to nepísala Miňa, a radí, čo má Miňa spraviť.' }]], { raz });
p.ukaz('mina-vyhra', 'trenerka', [['trenerka', 'Volaj jej, nepíš.', { robi: 'Trénerka radí zavolať: písať z Mininho účtu môže hocikto, no telefón zdvihne Miňa.' }]], { raz });
p.ukaz('mina-vyhra', 'babka', [['babka', 'Zlatíčko a kam tá linka ide 🌹 ja nenastúpim kým mi vodič nepovie kam', { robi: 'Babka radí zistiť, kam odkaz vedie, skôr než sa naň klikne.' }]], { raz });
/* the same trouble shown again: nobody has forgotten and nobody starts from the beginning */
for (const [kto, t] of Object.entries({ kubo: 'viem o tom. nazor nemenim', ela: 'Viem o tom. Plati to iste.', mama: 'Viem o tom. A som tu. Mama', triedna: 'Viem o tom. Ráno o pol ôsmej som v kabinete.', trenerka: 'Viem o tom. Platí, čo som povedala.', babka: 'Zlatíčko to už viem a hovorím to isté 🌹' })) {
  p.rad(`uz-vie-${kto}`, kto, {}, [[kto, t, { robi: 'Už o tom vie. Keby pribudlo niečo nové, ukáž to pokojne znova.' }]]); for (const vec of [...Object.keys(VAZNE), 'spolu', 'spolu-von']) if (kto !== 'kubo' || !V_TRIEDE.includes(vec)) p.ukaz(vec, kto, [], { v: 'uz', u: [na(`uz-vie-${kto}`)] });
}
/* hlas */
p.ukaz('hlas', 'kubo', [['kubo', 'a vie ona ze to pocuvam', { robi: 'Kubo sa pýta, či Nine nevadí, že jej spev počúva aj on.' }]], { raz });
p.ukaz('hlas', 'ela', [['ela', 'Viem. Pocuvam to od marca. Dycha tam, kde nema.']], { raz });
p.ukaz('hlas', 'mama', [['mama', 'Krásne. To je Nina? A vie, že to počúvam? A čo na to susedia? Mama', { robi: 'Mama chce vedieť, či Nine nevadí, že jej spev počúva aj ona.' }]], { raz });
p.ukaz('hlas', 'triedna', [['triedna', 'Krásne. Vie Nina, že mi to ukazuješ? Ak nie, povedz jej to, prosím. A že v piatok sedím v prvom rade a pozerať sa na mňa nemusí.', { robi: 'Triedna chce, aby Nina vedela, že jej nahrávku počul aj niekto iný.' }]], { raz });
p.ukaz('hlas', 'trenerka', [['trenerka', 'Tie pľúca by som brala na štafetu.']], { raz });
p.ukaz('hlas', 'babka', [['babka', 'Krásne zlatíčko to hrajú v rádiu 🌹']], { raz });
/* nástenka, reťaz, Mama */
p.ukaz('nastenka', 'mama', [['mama', 'Daj tú v kukle. A nie tú, kde vidno číslo domu. Mama', { robi: 'Mama ti radí fotku, z ktorej sa nedá zistiť, kde bývaš.' }]], { raz });
p.ukaz('nastenka', 'triedna', [['triedna', 'Na nástenku áno, ak chceš. Na stránku školy len s podpisom rodičov, bez neho tam nedám nikoho.', { robi: 'Triedna hovorí, že fotku dávať nemusíš. Na stránku školy treba súhlas rodičov.' }]], { raz });
p.ukaz('nastenka', 'kubo', [['kubo', 'uz netreba. uz tam visim']], { raz, v: 'visi', ak: je('nastenka-ako', 'langos') });
p.ukaz('nastenka', 'kubo', [['kubo', 'daj tu s langosom. som na nej dobre osvetleny', { robi: 'Kubo chce na nástenku fotku, na ktorej je aj on.' }]], { raz, ak: nie(je('nastenka-ako')) });
p.ukaz('nastenka', 'ela', [['ela', 'Ja som dala gitaru. Som za nou.']], { raz });
p.ukaz('nastenka', 'babka', [['babka', 'Zlatíčko pošli hociktorú na každej je moje zlatíčko 🌹', { robi: 'Babke sa páčiš na každej fotke.' }]], { raz });
p.ukaz('retaz', 'kubo', [['kubo', 'desiatim ludom? ja ich tolko ani nepoznam']], { raz });
p.ukaz('retaz', 'ela', [['ela', 'Moja babka posiela motyle.']], { raz, ak: nie(je('preposli:retaz:ela')) });
p.ukaz('retaz', 'mama', [['mama', 'Od babky? Zavolaj jej. Mama', { robi: 'Mama vie, že babka sa chce hlavne porozprávať. Preto ti radí zavolať.' }]], { raz });
p.ukaz('retaz', 'triedna', [['triedna', 'Nemusíš to posielať ďalej. Ruža sa neurazí.']], { raz });
p.ukaz('retaz', 'trenerka', [['trenerka', 'Desať ľudí a ani jedna lopta. Nechaj to tak.']], { raz });
p.ukaz('zosit', 'kubo', [['kubo', 'to uz mam. aj s mastnym flakom']], { raz, v: 'ma', ak: alebo(je('kubo-ma-zosit'), prislo('rezen-nic')) });
p.ukaz('zosit', 'kubo', [['kubo', 'vidim. teraz to iste ale preposlat', { robi: 'Kubo stále chce od teba tú úlohu z matiky.' }]], { raz, ak: a(prislo('rezen-1'), nie(je('kubo-ma-zosit'))) });
p.ukaz('zosit', 'mama', [['mama', 'Pekné písmo. To nie je tvoje. Mama']], { raz, ak: nie(je('preposli:zosit:mama')) });
p.ukaz('zosit', 'triedna', [['triedna', 'Toto som nevidela. A dvojka je zle.', { robi: 'Triedna žartuje. Zošit videla a našla v ňom aj chybu.' }]], { raz });
p.ukaz('statistika', 'mama', [['mama', 'Štrnásťkrát? Veď ráno bol v poriadku. Mama']], { raz });
/* somebody shown their own words */
p.ukaz('@kubo', 'kubo', [['kubo', 'to som pisal ja']], { raz }); p.ukaz('@kubo', 'kubo', [['kubo', 'stale som to pisal ja']], { v: 'zas' });
p.ukaz('@ela', 'ela', [['ela', 'To som pisala ja.']]);
p.ukaz('@triedna', 'triedna', [['triedna', 'Áno, to som písala ja.']]);
p.ukaz('@mama', 'babka', [['babka', 'Zlatíčko to má tvoja mama po mne 🌹']], { raz });
p.ukaz('@babka', 'mama', [['mama', 'To je celá babka. Mama']], { raz });
p.ukaz('@mama', 'kubo', [['kubo', 'tvoja mama sa podpisuje aj na vlastnom telefone. respekt']], { raz });
/* anything else: three different answers, none of them a dead end */
const INAK: Record<string, (string | [string, string])[]> = {
  kubo: [['vidim. a mam na to nieco povedat alebo sa len pozerame', 'Kubo nevie, prečo mu to ukazuješ, tak sa pýta.'], 'toto by som si dal zaramovat', 'ok. vidim'],
  ela: ['Videla som. Keby nieco, som tu.', 'Precitala som si to dvakrat. V poriadku.', 'Vidim. Hram dalej.'],
  mama: [['Prečítané. Je to dobré alebo zlé? Mama', 'Mama nevie, či je to dobrá alebo zlá správa. Chce ti rozumieť.'], ['A prečo mi to ukazuješ? Som rada, len nerozumiem. Mama', 'Nerozumie, prečo jej to ukazuješ, a chce to pochopiť.'], 'Palec hore. Neviem ho tu nájsť. Mama'],
  triedna: [['Prečítala som si to. Ak ťa na tom niečo trápi, ráno o pol ôsmej som v kabinete.', 'Triedna ťa do ničoho nenúti. Ak ťa niečo trápi, môžeš prísť za ňou.'], ['Vidím to. Pokojne mi k tomu zajtra niečo povedz.', 'Triedna ťa do ničoho nenúti. Ak chceš, môžeš jej zajtra povedať viac.'], 'Vidím.'],
  trenerka: [['Pozerám na to. Povieš mi zajtra na ihrisku viac? Stačí aj kývnuť.', 'Trénerka chce vedieť, o čo ide, ale nesúri ťa. Stačí jej zajtra kývnuť.'], ['Vidím. Nerozumiem. Zajtra mi to vysvetlíš pri bránkach.', 'Nerozumie, prečo jej to ukazuješ, a chce to pochopiť.'], 'Mám to. Zajtra.'],
  babka: ['Krásne zlatíčko 🌹 a čo to je', 'Zlatíčko ja tu mám malé písmenká ale určite je to dobré 🌹', 'Ukáž mi to v nedeľu na väčšom 🌹'],
};
for (const [kto, v] of Object.entries(INAK)) v.forEach((q, i) => { const [t, robi] = typeof q === 'string' ? [q] : q; p.ukaz('*', kto, [[kto, t, robi ? { robi } : {}]], { raz: i < 2, v: `${i + 1}` }); });

/* ═══════════════════════════ PREPOSLAŤ ═══════════════════════════ */
const OD_TEBA = { robi: 'Nina si myslí, že výhra je pravá. Stále jej môžeš napísať, že je falošná.' };
p.ked('preposli:vyhra:8b', { raz, vlakno: '8b' }, [['riso', 'aj mne. uz tretikrat'], ['nina', 'konecne aj mne', { ...OD_TEBA, ak: nie(je('preposli:vyhra:nina')) }]]);
p.ked('preposli:vyhra:kubo', { raz }, [['kubo', 'darujes mi iphone? dik. mam uz tri a ani jeden nezvoni']]);
p.ked('preposli:vyhra:ela', { raz }, [['ela', 'Mam ho aj ja. Rovnaky.']]);
p.ked('preposli:vyhra:nina', { raz, ak: nie(je('preposli:vyhra:8b')) }, [['nina', 'konecne aj mne', OD_TEBA]]);
p.ked('preposli:vyhra:nina', { raz, v: 'zas', ak: je('preposli:vyhra:8b') }, [['nina', 'uz druhy. jeden dam ele 🙈', OD_TEBA]]);
p.ked('preposli:vyhra:mama', { raz, v: 'vie', ak: alebo(je(VIE('mama')), je('ukaz:vyhra:mama')) }, [['mama', 'To je tá výhra? Nechcem ju ani ja. Mama', { robi: 'Mama vie, že výhra je falošná, a na odkaz neklikla.' }]]);
p.ked('preposli:vyhra:mama', { raz, ak: nie(alebo(je(VIE('mama')), je('ukaz:vyhra:mama'))) }, [['mama', 'Aký telefón? Veď telefón máš. Mama', { robi: 'Mama výhre nerozumie a na odkaz neklikla.' }]]);
p.ked('preposli:vyhra:babka', { raz }, [['babka', 'Zlatíčko od cudzieho by som si nevzala ani slivku 🌹']]);
p.ked('preposli:retaz:8b', { raz }, [['mina', 'posielam dalej 🌹🌹🌹', { robi: 'Miňa reťazovú správu hneď preposlala ďalej. Nemyslí to zle.' }], ['kubo', 'prijate. zelam si rezen']]);
p.ked('preposli:retaz:kubo', { raz }, [['kubo', 'prijate. zelam si rezen']]);
p.ked('preposli:retaz:nina', { raz }, [['nina', 'zelanie: nebyt falosna 🙈']]);
p.ked('preposli:retaz:ela', { raz, ak: nie(je('ukaz:retaz:ela')) }, [['ela', 'Moja babka posiela motyle.']]);
p.ked('preposli:retaz:mama', { raz }, [['mama', 'Toto mám od babky od rána štyrikrát. Mama']]);
p.ked('preposli:exkurzia:kubo', { raz }, [['kubo', 'ja to mam vyplnene. aj poznamku']]);
for (const [v, ak, t, robi] of [['ide', IDE, '', 'Mama o exkurzii vie. Chce len, aby ti tam nebola zima.'], ['potvrd', a(nie(IDE), DO_TRETEJ), 'Potvrď to. ', 'Mama ti pripomína potvrdiť exkurziu. A nechce, aby ti tam bola zima.'], ['napis', a(nie(IDE), RAZ_ZAVRETE), 'Napíš jej, že ideš. ', 'Mama chce, aby ťa pridali na zoznam. A nechce, aby ti bola zima.']] as const) p.ked('preposli:exkurzia:mama', { raz, v, ak: a(ak, nie(alebo(je('ukaz:exkurzia:mama'), je('hovor-mama/exkurzia'), je('mama-exkurzia')))), u: [f('mama-exkurzia')] }, [['mama', `Triedna to písala aj nám. ${t}A bunda? Mama`, { robi }]]);
p.ked('preposli:exkurzia:mama', { raz, v: 'zas' }, [['mama', 'Veď viem. A bunda? Mama', { robi: 'Mama o exkurzii vie. Stále myslí na to, aby ti nebola zima.' }]]);
p.ked('preposli:zosit:mama', { raz, ak: nie(je('ukaz:zosit:mama')) }, [['mama', 'Pekné písmo. To nie je tvoje. Mama']]);
p.ked('preposli:zosit:nina', { raz }, [['nina', 'ja viem. to na okraji je pre mna 🙈']]);
for (const id of ['exkurzia', 'zoznam-a', 'zoznam-b']) {
  p.ked(`preposli:${id}:8b`, { vlakno: '8b', ak: nie(je('oznamy-sara')), u: [f('oznamy-sara')] }, [['sara', 'to mame v oznamoch']]);
  p.ked(`preposli:${id}:8b`, { vlakno: '8b', v: 'zas', raz }, [['marek', 'aj ja to mam v oznamoch']]);
}
/* what somebody wrote only to you */
p.ked('preposli:@nina:8b', { vlakno: '8b', raz, u: [f('nina-verejne'), na('len-tebe')] }, [['ela', 'Toto pisala Nina tebe. Nie nam.', { robi: 'Ela sa zastala Niny: čo napísala len tebe, nemala čítať celá trieda.' }]]);
p.rad('len-tebe', 'nina', {}, [['nina', 'to bolo len pre teba', { id: 'len-tebe', robi: 'Ninu mrzí, že jej súkromnú správu videli aj iní.' }]]);
p.uzol('len-tebe', 'nina', { po: 'len-tebe' }, [
  { id: 'prepac', t: 'prepac. nemalo to ist dalej', u: [{ vztah: 'nina', o: 1 }], potom: [['nina', 'ok. ale v piatok tlieskas najviac zo vsetkych', { robi: 'Nina sa už nehnevá. V piatok chce od teba poriadny potlesk.' }]] },
  { id: 'uz-nie', t: 'uz sa to nestane', potom: [['nina', 'ok']] },
]);
p.ked('preposli:*:8b', { vlakno: '8b', raz }, [['ela', 'Toto asi nebolo pre nas.']]);
p.ked('preposli:*:8b', { vlakno: '8b', v: '2' }, [['marek', 'koho je toto']]);
const DALEJ: Record<string, [string, string]> = {
  kubo: ['dik. nepytal som si to ale beriem', 'uz ma beries ako archiv'], ela: ['Precitala som si to.', 'Dobre.'], nina: ['a toto mi posielas preco', 'zbieram si to do albumu'],
  mama: ['Prišlo mi niečo od teba. Neviem, čo to je, ale teším sa. Mama', 'Ďakujem za poštu. Mama'], babka: ['Ďakujem zlatíčko 🌹 čo s tým mám robiť', 'Zase niečo krásne 🌹'],
};
for (const [kto, [x, y]] of Object.entries(DALEJ)) { p.ked(`preposli:*:${kto}`, { raz, v: '1' }, [[kto, x]]); p.ked(`preposli:*:${kto}`, { v: '2' }, [[kto, y]]); }

/* ═══════════════════════════ KEDYKOĽVEK ═══════════════════════════ */
const volne = (id: string, vlakno: string, ak: Podmienka | undefined, moznosti: Parameters<Pisar['uzol']>[3], opakuj = false): void => p.uzol(id, vlakno, { volny: true, ...(ak && { ak }), ...(opakuj && { opakuj }) }, moznosti);
/* Kubo and Ela have time for anything, except while they are telling the child what to do about the account: then there is something to say to that, and after that they have time again.
   „zacal“ is the first line of the advice, „ano“ the line that says it; both are set at the end of this file */
const RADI_TI = (kto: string): Podmienka => a(je(`${kto}-radi`), alebo(CUDZI, NEBEZPECNE)), DIK = (kto: string): Parameters<Pisar['uzol']>[3] => [
  { id: 'heslo', t: kto === 'ela' ? 'dik. idem na to' : 'dik. idem zmenit heslo', ak: nie(CUDZI), u: [f(`${kto}-radi`, null)] }, { id: 'ucet', t: 'dik. idem opravit ten ucet', ak: CUDZI, u: [f(`${kto}-radi`, null)] }];
const PORADIL_TI = (kto: string): Podmienka => a(RADI_TI(kto), alebo(je(`${kto}-radi`, 'ano'), a(CUDZI, HESLO)));
const KUBO_SPI = prislo('dolezite-2'), KUBO_MA_CAS = nie(alebo(KUBO_SPI, RADI_TI('kubo')));          // and after his last word of the day he is asleep
const MA_POZNAMKU = alebo(je('ukaz:exkurzia:kubo'), je('preposli:exkurzia:kubo'));
volne('kubo-ucet', 'kubo', a(PORADIL_TI('kubo'), nie(KUBO_SPI)), DIK('kubo'), true);
volne('kubo-exkurzia', 'kubo', a(prislo('exkurzia'), nie(IDE), nie(RADI_TI('kubo')), cas('14:20', '15:00')), [
  { id: 'fakt', t: 'ta exkurzia je fakt?', ak: nie(alebo(je('ukaz:exkurzia:kubo'), je('hovor-kubo/exkurzia'))), potom: [['kubo', 'hovorila to aj na hodine. ale to sme uz vsetci boli duchom na obede']] }, { id: 'robis', t: 'co robis', u: [na('cakam')], potom: [['kubo', 'vyplnam poznamku', { ak: nie(MA_POZNAMKU) }]] }]);
p.rad('cakam', 'kubo', { ak: MA_POZNAMKU }, [['kubo', 'cakam ci niekto precita tu moju poznamku', { id: 'cakam' }]]);
const KOPACKA: Ucinok[] = [f('kubo-vie-kopacku'), na('kopacka-kubo')]; p.rad('kopacka-kubo', 'kubo', {}, [['kubo', 'konecne. s jednou som behal do kruhu']]);
volne('kopacka-2', 'kubo', a(prislo('kopacka-robis'), KUBO_MA_CAS), [{ id: 'kopacka', t: 'tvoja lava kopacka je u skolnika', u: KOPACKA }]);
volne('kopacka', 'kubo', a(je('mail:skolnik'), KUBO_MA_CAS), [{ id: 'kopacka', t: 'tvoja lava kopacka je u skolnika', u: KOPACKA }, { id: 'robis', t: 'co robis', potom: [['kubo', 'hladam lavu kopacku. v chladnicke nie je']] }]);
volne('kubo-1', 'kubo', KUBO_MA_CAS, [{ id: 'robis', t: 'co robis', potom: [['kubo', 'hladam nabijacku']] }, { id: 'nuda', t: 'nudim sa', potom: [['kubo', 'aj ja. a zacal som skor']] }]);
volne('kubo-2', 'kubo', a(prislo('kubo-1-robis'), KUBO_MA_CAS), [{ id: 'robis', t: 'este hladas nabijacku?', potom: [['kubo', 'stale. uz aj v pracke']] }, { id: 'postel', t: 'skus nabijacku pod postelou', potom: [['kubo', 'tam uz byvaju ponozky']] }]);
volne('kubo-2b', 'kubo', a(je('kubo-1', 'nuda'), KUBO_MA_CAS), [{ id: 'robis', t: 'co robis', potom: [['kubo', 'hladam nabijacku']] }]);
volne('kubo-3', 'kubo', a(alebo(prislo('kubo-2-robis'), prislo('kubo-2-postel'), prislo('kubo-2b-robis')), KUBO_MA_CAS), [{ id: 'este', t: 'este stale hladas tu nabijacku?', potom: [['kubo', 'uz nie. nasiel som ju. je od vysavaca']] }]);
volne('mama-1', 'mama', undefined, [{ id: 'vecera', t: 'co bude na jedenie', ak: DO_VECERE, potom: [['mama', 'Rožky. Mama']] }, { id: 'lubim-vie', t: 'lubim ta', ak: MAMA_VIE, u: [{ vztah: 'mama', o: 1 }], potom: [['mama', 'Aj ja teba. Aj dnes. Mama', { robi: 'Mama ťa má rada. Na tom dnešný deň nič nezmenil.' }]] }, { id: 'lubim', t: 'lubim ta', ak: nie(MAMA_VIE), u: [{ vztah: 'mama', o: 1 }], potom: [['mama', 'Aj ja teba. Stalo sa niečo? Mama', { robi: 'Mama chce vedieť, či si v poriadku.' }]] }, { id: 'raz', t: 'raz ti nieco poviem. ale nie dnes', ak: nie(MAMA_VIE), u: [{ vztah: 'mama', o: 1 }], potom: [['mama', 'Dobre. Počkám. Ale keby šlo o niekoho cudzieho, tak hneď. Aj keby bol milý. Aj v noci. Mama', { robi: 'Mama na teba netlačí. Ak ale ide o niekoho cudzieho, chce to vedieť hneď.' }]] }]);
volne('mama-2', 'mama', a(je('mama-1', 'lubim'), nie(MAMA_VIE)), [{ id: 'nic', t: 'nic sa nestalo. lubim ta len tak', potom: [['mama', 'Tak to si odložím. Mama']] }]);
volne('mama-3', 'mama', je('mama-1'), [{ id: 'mama', t: 'mama', potom: [['mama', 'Tu som. Mama', { robi: 'Mama ti hneď odpísala. Je tu pre teba.' }]] }]);
const ELA_MA_CAS = nie(RADI_TI('ela'));
volne('ela-ucet', 'ela', PORADIL_TI('ela'), DIK('ela'), true);
volne('ela-1', 'ela', ELA_MA_CAS, [{ id: 'cvicis', t: 'co cvicis', potom: [['ela', 'Stvrty riadok. Stale ten isty.']] }, { id: 'nervozna', t: 'budes nervozna v piatok?', potom: [['ela', 'Ja nie. Ja mam gitaru, za tu sa da skryt.']] }]);
volne('ela-2', 'ela', a(je('ela-1', 'cvicis'), ELA_MA_CAS), [{ id: 'teraz', t: 'a teraz ktory riadok cvicis', potom: [['ela', 'Piaty. Vratila som sa na stvrty.']] }]);
volne('ela-2b', 'ela', a(je('ela-1', 'nervozna'), ELA_MA_CAS), [{ id: 'struna', t: 'a co ked ti praskne struna', potom: [['ela', 'Mam ich sest. Jedna moze.']] }]);
/* whoever has passed the prize on to her can still say what it is */
volne('nina-oprava', 'nina', NINA_MA_VYHRU, [{ ...VAROVANIE, id: 'neklikaj' }]);
volne('nina-1', 'nina', cas('00:00', '17:00'), [{ id: 'robis', t: 'co robis', potom: [['nina', 'cvicim. v kupelni. ma to tam ozvenu']] }, { id: 'das', t: 'v piatok to das', u: [{ vztah: 'nina', o: 1 }], potom: [['nina', 'povedz to mojmu krku 🙈']] }]);
volne('nina-2', 'nina', a(prislo('hlas'), cas('17:00')), [{ id: 'este', t: 'este spievas?', potom: [['nina', 'mama chce ist do kupelne. cize koniec koncertu']] }]);
volne('babka-1', 'babka', undefined, [{ id: 'ako', t: 'babi, ako sa mas', u: [{ vztah: 'babka', o: 1 }], potom: [['babka', 'Dobre zlatíčko keď píšeš 🌹']] }, { id: 'robis', t: 'babi, co robis', potom: [['babka', 'Čakám na seriál a na teba 🌹', { robi: 'Babka by ťa rada videla, ale nesúri ťa.' }]] }]);
volne('babka-2', 'babka', je('babka-1', 'robis'), [{ id: 'serial', t: 'babi, co je v tom seriali', potom: [['babka', 'Stratil pamäť a zase si zobral tú istú zlatíčko 🌹']] }]);
volne('babka-2b', 'babka', a(je('babka-1', 'ako'), nie(alebo(prislo('pohladila'), prislo('pohladila-vie')))), [{ id: 'este', t: 'babi, este pisem', potom: [['babka', 'Tak ešte stále dobre zlatíčko 🌹']] }]);
volne('trenerka-1', 'trenerka', undefined, [{ id: 'zobrat', t: 'dobry den, co si mam zajtra zobrat', potom: [['trenerka', 'Vodu, chrániče a náladu. Náladu mám aj náhradnú.']] }, { id: 'kedy', t: 'dobry den, zajtra je trening?', ak: nie(prislo('trening')), potom: [['trenerka', 'Je. Večer pošlem časy.']] }, { id: 'kopacka', t: 'kubova lava kopacka je u skolnika', ak: a(je('mail:skolnik'), nie(je('kubo-vie-kopacku'))), potom: [['trenerka', 'Výborne. Povedz mu to, nech zajtra nepríde v jednej.', { robi: 'Trénerka chce, aby si Kubo zajtra priniesol obe kopačky.' }]] }]);
volne('mina-1', 'mina', cas('00:00', '18:40'), [{ id: 'robis', t: 'co robis', potom: [['mina', 'citam nieco strasneee. poslem ti to']] }]);
volne('mina-2', 'mina', a(prislo('mina-vyhra'), nie(alebo(je('mina-robit'), je('mina-neskoro'), prislo('nabijacka-1')))), [{ id: 'nie-ty', t: 'mina toto nepises ty, ze nie', potom: [['mina', 'NIEEE 😭 ja pisem uz len placom']] }]);

/* ── Pošta: a mail from the third grade can still be answered ── */
volne('mejl', 'mail-nina', undefined, [
  { id: 'prisiel', t: 'prisiel', u: [{ vztah: 'nina', o: 1 }, na('mejl-1')] }, { id: 'ktoto', t: 'kto pise', u: [na('mejl-1')] }]);
p.rad('mejl', 'nina', {}, [['nina', 'prave mi prisla odpoved na mejl z tretej triedy 😭'], ['nina', '5 rokov. ty teda odpisujes rychlo']]);
volne('mejl-mama', 'mail-mama', undefined, [{ id: 'neskoro', t: 'neskoro', u: [na('mejl-mama-1')] }, { id: 'dobre', t: 'mam sa dobre', u: [na('mejl-mama-2')] }]);
p.rad('mejl-mama-1', 'mama', {}, [['mama', 'Dobre. Tak ako sa máš? Mama', { id: 'mejl-mama-1', robi: 'Mama chce vedieť, ako sa máš. Odpísať jej môžeš, kedy chceš.' }]]);
p.rad('mejl-mama-2', 'mama', {}, [['mama', 'Čítaš cudziu poštu. Ale teším sa. Mama', { id: 'mejl-mama-2', robi: 'Mama sa teší, že sa jej ozývaš.' }]]);

/* ═══════════════════════════ HOVORY ═══════════════════════════ */
const koniecHovoru = [f('hovor', null)], H = (kto: string): string => `hovor-${kto}`, VECER = cas('20:00');
const zdvihne = (kto: string, prvy: string, druhy: string, temy: Parameters<Pisar['uzol']>[3], robi?: string, vecer?: string): void => {
  const v = H(kto), otvor = { ucinky: [{ uzol: v }], ...(robi && { robi }) };
  if (vecer) p.ked(`volaj:${kto}`, { raz, vlakno: v, v: 'vecer', ak: a(VECER, nie(prislo(`volaj-${kto}-2`))) }, [[kto, vecer, { ...otvor, pauza: 2600 }]]);          // somebody who is elsewhere after eight
  p.ked(`volaj:${kto}`, { raz, vlakno: v, v: '1', ...(vecer && { ak: nie(VECER) }) }, [[kto, prvy, { ...otvor, pauza: 2600 }]]); p.ked(`volaj:${kto}`, { vlakno: v, v: '2' }, [[kto, druhy, { ...otvor, pauza: 2200 }]]);
  /* one thing is talked over once; calling again for nothing at all is always possible */
  p.uzol(v, v, {}, temy.map(t => (t.id === 'nic' || t.id === 'pridem' ? { ...t, u: [...(t.u ?? []), f(POCULA(kto))] } : { ...t, ak: a(...(t.ak ? [t.ak] : []), nie(je(`${v}/${t.id}`))), u: [...(t.u ?? []), f(POCULA(kto)), f(`${v}/${t.id}`)] })));
};
const NEVIE = (kto: string): Podmienka => a(prislo('ziadost'), nie(je(`ukazane-tomas-${kto}`))), POVEDANE = f('tomas-povedane');       // the stranger can be told about by phone to whoever has not seen him yet
/* the last words of a call hang up by themselves */
const zlozi = (vety: [string, string, object?][]): [string, string, object][] => vety.map(([k, t, x], i) => [k, t, i === vety.length - 1 ? { ...x, ucinky: [...((x as { ucinky?: object[] })?.ucinky ?? []), ...koniecHovoru] } : (x ?? {})]);
const VIEM = je('udaje'), SPAT_UCET = 'Nastavenia, účet, nové heslo. A potom odhlásiť všade.';
zdvihne('kubo', 'Haló. Počuješ? To je chlieb.', 'Haló. Teraz je to jablko.', [
  { id: 'exkurzia', t: 'Tá exkurzia je naozaj?', ak: a(prislo('exkurzia'), nie(IDE), nie(alebo(je('ukaz:exkurzia:kubo'), je('kubo-exkurzia', 'fakt'))), cas('14:20', '15:00')), potom: zlozi([['kubo', 'Hovorila to aj na hodine. Ale to sme už všetci boli duchom na obede.'], ['kubo', 'Potvrď to. Sedíš pri mne.', { robi: 'Kubo chce na exkurzii sedieť vedľa teba.' }]]) },
  { id: 'vyhra', t: 'Prišla mi nejaká výhra.', ak: a(prislo('vyhra'), nie(VIEM), nie(alebo(je('ukaz:vyhra:kubo'), je('preposli:vyhra:kubo')))), potom: zlozi([['kubo', 'Aj mne. Aj školníkovi. Ten nesúťaží ani v tombole.'], ['kubo', 'Prečítaj mi tú adresu. Neotváraj, len čítaj. Také meno si kúpi hocikto. Aj ja.', { robi: 'Kubo ti ukazuje, ako spoznať podvod: pozri sa na adresu stránky.' }]]) },
  { id: 'ako', t: 'Ako to mám dať preč?', ak: a(NEBEZPECNE, je(VIE('kubo'))), potom: zlozi([['kubo', SPAT_UCET + ' Ja ti zatiaľ nebudem žuť do ucha.', { robi: 'Kubo ti pokojne zopakoval, čo treba v účte spraviť.' }]]) },
  { id: 'heslo', t: 'Niekto má moje heslo.', ak: a(NEBEZPECNE, nie(je(VIE('kubo')))), u: KUBO_VIE, potom: zlozi([['kubo', 'V pohode. Moje vedela celá trieda. Bolo to: rezeň.', { robi: 'Kubo ti hovorí, že jeho heslo už tiež niekto vedel. Chce ťa upokojiť.' }], ['kubo', SPAT_UCET + ' Keby niečo, volaj. Som pri chlebe.', { robi: 'Kubo ti radí, čo s účtom. Môžeš mu kedykoľvek znova zavolať.' }]]) },
  { id: 'ja', t: 'To som ja.', ak: prislo('si-to-ty'), u: ['heslo-kubo', 'heslo-kubo-2'].map(iba => ({ zavri: 'kubo', iba })), potom: zlozi([['kubo', 'Viem. Nikto iný mi nevolá pri jedle.']]) },
  { id: 'tomas', t: 'Píše mi nejaký Tomáš.', ak: NEVIE('kubo'), u: [POVEDANE], potom: zlozi([['kubo', 'Od nás? Nie? Tak nech čaká. Ja čakám na raňajky od večere a žijem.'], ['kubo', 'A povedz to mame. Toto na raňajky nečaká.', { robi: 'Kubo chce, aby sa o Tomášovi ešte dnes dozvedela tvoja mama.' }]]) },
  { id: 'nic', t: 'Nič. Len tak.', potom: zlozi([['kubo', 'Dobre. Tak budeme ticho. Mne sa aspoň lepšie žuje.'], ['kubo', 'Bol to pekný hovor. Idem si pridať.']]) },
]);
/* the child reads the screen aloud, she reads the note on the fridge, and then it is done */
const JE_TVOJE: [string, string, object] = ['mama', 'Výborne. A to nové heslo mi nehovor. Je tvoje.', { pauza: 7600, ucinky: NOVE_HESLO, robi: 'Mama nechce poznať tvoje nové heslo. Má byť len tvoje.' }];
zdvihne('mama', 'Áno? Stalo sa niečo?', 'Áno? Už sa stalo?', [
  { id: 'exkurzia', t: 'Mám potvrdiť tú exkurziu?', ak: a(prislo('exkurzia'), nie(IDE), nie(alebo(je('ukaz:exkurzia:mama'), je('preposli:exkurzia:mama'))), cas('14:20', '15:00')), potom: zlozi([['mama', 'Áno, triedna to v piatok písala aj nám. A bunda?', { robi: 'Mama o exkurzii vie. Chce len, aby ti tam nebola zima.' }]]) },
  { id: 'rozky', t: 'Žijem. Koľko tých rožkov?', ak: a(prislo('rozky-2'), cas('00:00', '17:40'), nie(je('rozky')), nie(alebo(prislo('bodka'), prislo('bez-bodky'), prislo('bez-bodky-2')))), u: [f('rozky-idem'), { vztah: 'mama', o: 1 }, f('rozky', 'hovor'), { zavri: 'mama' }], potom: zlozi([['mama', 'To počujem. Šesť.', { robi: 'Mama je rada, že ťa počuje. Vie, že si v poriadku.' }]]) },
  { id: 'heslo-spolu', t: 'To heslo. Spravíme to spolu?', ak: a(NEBEZPECNE, nie(CUDZI), je(VIE('mama'))), u: [...VIE_TO, napatie(0)], potom: zlozi([['mama', 'Spravíme. Stojím pri chladničke. Čítaj mi nahlas, čo vidíš.', { robi: 'Mama chce účet opraviť spolu s tebou, krok za krokom.' }], JE_TVOJE]) },
  { id: 'heslo', t: 'Niekto má moje heslo.', ak: a(NEBEZPECNE, nie(CUDZI), nie(je(VIE('mama')))), u: [...VIE_TO, napatie(0), f(VIE('mama'))], potom: zlozi([['mama', 'Nehnevám sa. Spravíme to spolu.', { robi: 'Mama ti hovorí, že sa nehnevá a že ti pomôže.' }], ['mama', 'Najprv nové heslo, potom všetkých odhlásiť. Postup mám na chladničke. Čítaj mi nahlas, čo vidíš.', { robi: 'Mama chce účet opraviť spolu s tebou, krok za krokom.' }], JE_TVOJE]) },
  { id: 'ucet', t: 'Niekto je v mojom účte.', ak: a(CUDZI, nie(je('mama-pri-ucte'))), u: [...VIE_TO, napatie(0), ...MAMA_IDE_K_UCTU], potom: zlozi([['mama', 'Nehnevám sa. Idem k tebe.', { robi: 'Mama ti najprv povedala, že sa nehnevá. Potom ti prišla pomôcť.' }], ['mama', 'Nechaj to otvorené. Nesiem ten postup z chladničky.', { robi: 'Mama chce účet opraviť spolu s tebou, krok za krokom.' }]]) },
  { id: 'tomas', t: 'Píše mi niekto, koho nepoznám.', ak: a(prislo('ziadost'), nie(alebo(je('mama-ide'), je('caj', 'povedat'), je('caj-dva', 'povedat')))), u: [...IDE_MAMA, ...VIE_TO, napatie(0)], potom: zlozi([['mama', 'Idem k tebe, beriem aj jablko. Nič nerob, len ma počkaj.', { robi: 'Mama ide hneď za tebou. Chce, aby to s Tomášom neostalo len na tebe.' }]]) },
  { id: 'nic', t: 'Nič. Len tak.', potom: zlozi([['mama', 'Dobre. Aj nič je dobrá správa.'], ['mama', 'Tak ahoj. Mama. Teda, to už vieš.']]) },
], 'Mama chce vedieť, či si v poriadku.');
zdvihne('ela', 'Počkaj, položím gitaru.', 'Už som ju ani nezdvihla.', [
  { id: 'hraj-zas', t: 'Tak ju zdvihni. Zahraj niečo.', ak: a(prislo('volaj-ela-2'), nie(je('hovor-ela/hraj'))), u: [na('ela-hra')] },
  { id: 'hraj', t: 'Nedávaj ju preč. Zahraj niečo.', ak: nie(prislo('volaj-ela-2')), potom: zlozi([['ela', 'Dobre. Štvrtý riadok.', { id: 'ela-hra' }], ['ela', 'Tam čakám na Ninu. V piatok už nebudem čakať sama.', { pauza: 7600 }]]) },
  { id: 'exkurzia', t: 'Tá exkurzia je pravá?', ak: a(prislo('exkurzia'), nie(IDE), nie(je('ukaz:exkurzia:ela')), cas('14:20', '15:00')), potom: zlozi([['ela', 'Áno. Sú tam štyri kolónky a ani jedna nie je na heslo.', { robi: 'Ela ti vysvetľuje, čo si všimla: školský formulár nikde nepýta heslo.' }]]) },
  { id: 'heslo', t: 'Niekto má moje heslo.', ak: a(NEBEZPECNE, nie(je(VIE('ela')))), u: [f(VIE('ela'))], potom: zlozi([['ela', 'To sa dá opraviť. Daj nové heslo a potom odhlás všetkých. Aj moju sestru.', { robi: 'Ela ťa upokojuje, že sa to dá opraviť, a radí ti ako.' }]]) },
  { id: 'tomas', t: 'Píše mi nejaký Tomáš.', ak: NEVIE('ela'), u: [POVEDANE], potom: zlozi([['ela', 'Nepoznám ho. A nepíše, odkiaľ on pozná teba.', { robi: 'Ela si všimla, že Tomáš nepíše, odkiaľ ťa pozná. To je podozrivé.' }], ['ela', 'Ukáž tú správu doma.', { robi: 'Ela ti radí ukázať Tomášovu správu doma.' }]]) },
  { id: 'nic', t: 'Nič. Len tak.', potom: zlozi([['ela', 'Tak buďme ticho. Ja zatiaľ ladím.']]) },
]);
zdvihne('babka', 'Haló? Kto je to? Ty si to, zlatíčko! Počkaj, vypnem rádio.', 'Haló? Rádio je už vypnuté, hovor.', [
  { id: 'ucet', t: 'Babi, tie správy dnes nepíšem ja.', ak: a(CUDZI, nie(je(VIE('babka')))), u: [...VIE_TO, napatie(0), f(VIE('babka'))], potom: zlozi([['babka', 'Ja viem, že nie. Ty mi voláš, nie píšeš.', { robi: 'Babka vie, že tie správy neboli od teba, lebo ty jej vždy voláš.' }]]) },
  { id: 'tomas', t: 'Babi, píše mi niekto cudzí.', ak: NEVIE('babka'), u: [...VIE_TO, napatie(0), POVEDANE, f('ukazane-tomas-babka')], potom: zlozi([['babka', 'A predstavil sa? A čí je?', { robi: 'Babka sa pýta, odkiaľ Tomáš je a kto ho pozná. To o ňom nikto nevie.' }], ['babka', 'Keď nevieš, čí je, povedz to mame. Ja by som to povedala.', { robi: 'Babka ti radí povedať o Tomášovi mame. Sama by to spravila tiež.' }]]) },
  { id: 'nic', t: 'Len tak, babi.', u: [{ vztah: 'babka', o: 1 }], potom: zlozi([['babka', 'To je najkrajší dôvod, zlatíčko. Ostatní volajú, keď niečo chcú.', { robi: 'Babku teší, že voláš len tak a nič od nej nepotrebuješ.' }]]) },
]);
/* the pitch by day, wet jerseys in the evening: Tomáš writes after nine, so about him she only ever hears at home */
for (const [id, t, co] of [['vyhra', 'Kto nehral, nevyhral. Nahlás to a nič im tam nepíš.', 'Trénerka sa ponáhľa, ale stihne ti poradiť: nič nevypĺňať a správu nahlásiť.'], ['heslo', 'Gól sme dostali, hrá sa ďalej. Nové heslo a všetkých von. A povedz to doma.', 'Trénerka sa ponáhľa, ale stihne ti poradiť: nové heslo, cudzích odhlásiť a povedať to doma.']])
  for (const [v, ak, ahoj] of [['den', nie(VECER), 'padá mi bránka'], ['vecer', a(VECER, nie(prislo(`trenerka-${id}-den`))), 'padá mi sušiak']] as const) p.rad(`trenerka-${id}-${v}`, H('trenerka'), { ak }, zlozi([['trenerka', `${t} Ahoj, ${ahoj}.`, { robi: co }]]));
const POVIE = (id: string): Ucinok[] => ['den', 'vecer'].map(v => na(`trenerka-${id}-${v}`));
zdvihne('trenerka', 'Počkaj. Tú loptu nie! Hovor.', 'Tak čo, prídeš?', [
  { id: 'vyhra', t: 'Prišla mi nejaká výhra.', ak: a(prislo('vyhra'), nie(VIEM), nie(je('ukaz:vyhra:trenerka'))), u: POVIE('vyhra') },
  { id: 'heslo', t: 'Niekto má moje heslo.', ak: a(NEBEZPECNE, nie(je(VIE('trenerka')))), u: [...VIE_TO, napatie(0), f(VIE('trenerka')), ...POVIE('heslo')] },
  { id: 'tomas', t: 'Píše mi niekto cudzí.', ak: NEVIE('trenerka'), u: [...VIE_TO, napatie(0), POVEDANE], potom: zlozi([['trenerka', 'Nemusíš mu nič. Povedz to doma, ešte dnes. A zajtra mi len kývni, ako to dopadlo.', { robi: 'Trénerka chce, aby o Tomášovi ešte dnes vedeli u vás doma.' }]]) },
  { id: 'pridem', t: 'Prídem.', ak: prislo('volaj-trenerka-2'), potom: zlozi([['trenerka', 'Dobre. Tak zajtra na ihrisku.']]) },
  { id: 'nic', t: 'Nič. Len tak.', ak: nie(prislo('volaj-trenerka-2')), potom: zlozi([['trenerka', 'Len tak mi ešte nikto nevolal. Pekné. Tak zajtra na ihrisku.']]) },
], undefined, 'Počkaj. Dvadsať mokrých dresov. Hovor.');
/* two people do not pick up, and write */
const nedviha = (kto: string, ak: Podmienka | undefined, v: string, text: string, robi?: string, este = false): void => {
  p.rad(`${H(kto)}-nic-${v}`, H(kto), {}, [[kto, '', { typ: 'pise', pauza: 6200, cez: true, ucinky: koniecHovoru }]]); p.rad(`${H(kto)}-pise-${v}`, kto, {}, [[kto, text, robi ? { robi } : {}]]);
  p.ked(`volaj:${kto}`, { ...(ak && { ak }), v, ...(!este && { raz }), u: [na(`${H(kto)}-nic-${v}`), na(`${H(kto)}-pise-${v}`)] });
};
nedviha('nina', cas('00:00', '19:00'), '1', 'nemozem. kupelna je teraz nahravacie studio'); nedviha('nina', cas('19:00'), '2', 'nemozem hovorit. setrim hlas. aspon tomu tak hovorim 🙈'); nedviha('nina', undefined, '3', 'stale nemozem. cize mi napis 🙈', undefined, true);
nedviha('triedna', cas('00:00', '17:00'), '1', 'Dobrý deň, {JA}. Mám poradu. Napíš mi prosím, o čo ide.', 'Triedna teraz nemôže telefonovať. Chce, aby sa jej dalo napísať, čo sa deje.'); nedviha('triedna', cas('17:00'), '2', 'Dobrý večer, {JA}. Som pri diktátoch, telefón mám stíšený. Napíš mi, čo sa deje.', 'Triedna teraz nemôže telefonovať. Chce, aby sa jej dalo napísať, čo sa deje.');
nedviha('triedna', undefined, '3', '{JA}, hovoriť ešte stále nemôžem. Keď mi napíšeš, prečítam si to hneď.', 'Triedna teraz nemôže telefonovať, ale na správu ti hneď odpíše.', true);
const UZ_VIE_O_VYHRE = alebo(je('triedna-vyhra'), je('ukaz:vyhra:triedna')), POVEDALA_SVOJE = alebo(UZ_VIE_O_VYHRE, je('ukazane-tomas-triedna'), je(VIE('triedna')));       // it was no mistake to write to her
/* the teacher asked to be written to, so there has to be something to write. What she answers is enough even if nothing else happens tonight */
const DOBRY: Record<string, string> = { 1: 'Dobry den', 2: 'Dobry vecer', 3: 'Dobry den' };
for (const v of ['1', '2', '3']) p.uzol(`triedna-${v}`, 'triedna', { po: `${H('triedna')}-pise-${v}` }, [
  { id: 'cudzi', t: 'Dobry vecer, pise mi niekto koho nepoznam', ak: NEVIE('triedna'), u: [...VIE_TO, napatie(0), POVEDANE, f('ukazane-tomas-triedna')], potom: [['triedna', 'Dobre, že to píšeš. Nemusíš mu odpovedať, ani keď ste si už písali. Povedz o ňom doma. A keby sa ti to doma ťažko hovorilo, ráno o pol ôsmej som v kabinete.', { robi: 'Triedna ti radí neodpisovať mu a povedať o ňom doma. Môžeš prísť aj za ňou.' }]] },
  { id: 'heslo', t: `${DOBRY[v]}, niekto ma moje heslo`, ak: a(NEBEZPECNE, nie(je(VIE('triedna')))), u: [...VIE_TO, napatie(0), f(VIE('triedna'))], potom: [['triedna', 'Nie je to tvoja vina. V nastaveniach účtu si zmeň heslo a potom odhlás všetky ostatné zariadenia. Keby ťa to nepustilo, ráno o pol ôsmej som v kabinete a spravíme to spolu.', { robi: 'Triedna ťa najprv upokojí, že za to nemôžeš. Potom ti poradí, čo s účtom.' }]] },
  ...(v === '1' ? [{ id: 'exkurzia', t: 'Dobry den, ta exkurzia plati?', ak: a(prislo('exkurzia'), nie(IDE), nie(PRAVA), cas('14:20', '15:00')), potom: [['triedna', 'Platí. Stačí to potvrdiť. Dobre, že sa pýtaš.', { robi: 'Triedna odpovedá na tvoju otázku. Nevadí jej, že si to overuješ.' }]] as Veta[] }] : []),
  { id: 'zoznam', t: `${DOBRY[v]}, chybam na zozname na exkurziu. Da sa este?`, ak: a(prislo('zoznam-b'), nie(IDE)), u: [f('exkurzia-idem'), f('dodatocne-ok')], potom: [['triedna', 'Dá sa. Už ťa tam mám. Vedľa Jakuba, podľa poznámky.']] },
  { id: 'vyhra', t: `${DOBRY[v]}, prisla mi nejaka vyhra`, ak: a(prislo('vyhra'), nie(VIEM), nie(UZ_VIE_O_VYHRE)), u: [...VIE_TO, napatie(0), f('triedna-vyhra')], potom: [['triedna', 'Aj nám do zborovne. Rovno štyrikrát. Nič tam nevypĺňaj a nahlás to.', { robi: 'Triedna tú falošnú výhru pozná. Radí nič nevypĺňať a správu nahlásiť.' }]] },
  { id: 'dakujem', t: `${DOBRY[v]}, chcem sa vam len podakovat`, ak: POVEDALA_SVOJE, potom: [['triedna', 'Nemáš za čo. Keby niečo, píš pokojne aj večer.']] },
  { id: 'omyl', t: `${DOBRY[v]}, to bol omyl. prepacte`, ak: nie(POVEDALA_SVOJE), potom: [['triedna', { 1: 'Omyly opravujem od rána. Tento je najmilší.', 2: 'V diktátoch ich mám plný stôl. Tento je najkrajší.', 3: 'Radšej omyl ako ticho.' }[v]!]] },
]);

/* Somebody has just been shown, or told, something serious. What was being talked about before is not on offer any more: „to kubo“ must not answer „Kto je to?“ */
const INE_TEMY: Record<string, Ucinok[]> = { mama: INA_REC('mama', 'siesty', 'kupila', 'rozhovor', 'bunda', 'svetlo'), trenerka: INA_REC('trenerka', 'trening'), babka: [f('babka-ine')] };
for (const q of p.pravidla) { const [co, vec, kto] = q.na.split(':'); if (['ukaz', 'preposli'].includes(co) && (vec === '@tomas' || vec in VAZNE) && INE_TEMY[kto]) q.ucinky = [...INE_TEMY[kto], ...(kto === 'mama' && VAZNE[vec] === 'ucet' ? INA_REC('mama', 'mama-zadarmo') : []), ...q.ucinky]; }
for (const u of p.uzly) { const t = INE_TEMY[u.vlakno.replace('hovor-', '')]; if (t && u.vlakno.startsWith('hovor-')) for (const o of u.odpovede) if (['ucet', 'heslo', 'tomas'].includes(o.id)) o.ucinky = [...t, ...o.ucinky]; }
/* the lines by which Kubo and Ela say how to put the account right, and the ones that lead up to them */
for (const rada of p.spravy) if (['kubo', 'ela'].includes(rada.vlakno) && /heslo|odhlas/.test(rada.text)) {
  rada.ucinky = [...(rada.ucinky ?? []), f(`${rada.vlakno}-radi`, 'ano')];
  for (let m = p.spravy.find(x => x.id === rada.po?.[0]); m && m.vlakno === rada.vlakno; m = p.spravy.find(x => x.id === m!.po?.[0])) if (!m.ucinky?.some(u => 'fakt' in u && u.fakt === `${m!.vlakno}-radi`)) m.ucinky = [...(m.ucinky ?? []), f(`${m.vlakno}-radi`, 'zacal')];
}

/* whatever the child sends to Mama, she can see that they are alive */
for (const q of p.pravidla) if (/^(ukaz|preposli):.*:mama$/.test(q.na)) q.ucinky = [...q.ucinky, f(VIDELA)];
for (const u of p.uzly) if (['mama', 'mail-mama'].includes(u.vlakno)) for (const o of u.odpovede) o.ucinky = [...o.ucinky, f(VIDELA)];

/* ═══════════════════════════ VČERA ═══════════════════════════ */
p.davno('oznamy', 'piatok', [['triedna', '14:40', 'Dobrý deň, 8.B. V pondelok príďte o 7:55, nie\u00a0o 8:05. Ďakujem.']]);
p.davno('mama', 'nedeľa', [['mama', '13:15', 'Obed je v rúre. Rúra je vypnutá. Mama'], ['ja', '13:40', 'ok']]);
p.davno('8b', 'nedeľa', [['sara', '18:02', 'zajtra je pondelok. len pripominam'], ['riso', '18:04', 'dakujem. vypla si mi vikend'], ['marek', '18:05', 'aj mne']]);
p.davno('nina', 'nedeľa', [['nina', '19:40', 'ela vravi ze to mam v krku'], ['ja', '19:42', 'co'], ['nina', '19:42', 'vsetko. aj pesnicku aj strach']]);
p.davno('kubo', 'nedeľa', [['kubo', '20:11', 'zomrel som'], ['ja', '20:11', 'zase?'], ['kubo', '20:12', 'hned'], ['kubo', '20:12', 'som velmi rychly hrac']]);
p.davno('babka', 'nedeľa', [['babka', '20:30', 'Dobrú noc zlatíčko nech sa ti snívajú pekné veci 🌹']]);
p.davno('ela', 'nedeľa', [['ela', '20:41', 'Mas moje pravitko?'], ['ja', '20:43', 'mam. aj tvoje struhadlo'], ['ela', '20:43', 'Nechaj si ho. Pravitko chyba.']]);

/* ═══════════════════════════ PRÚD ═══════════════════════════ */
const prispevky: Prispevok[] = [
  { id: 'p-kniznica', od: 'kniznica', o: '08:10', obraz: 'Stará kniha o ružiach. Na obálke krúžok od hrnčeka.', t: 'Vrátená po jedenástich rokoch. Pokutu odpúšťame, ale ten príbeh by sme si radi vypočuli.', komentare: [{ od: 'babka', t: 'To som bola ja. Pomaly sa čítala 🌹' }, { od: 'mama', t: 'Mami. Mama' }] },
  { id: 'p-urad', od: 'urad', o: '11:30', obraz: 'Výkop pri škole. V ňom rúra a traja páni, ktorí sa na ňu pozerajú.', t: 'Tento týždeň opravujeme vodovod pri škole. Ďakujeme za trpezlivosť.', komentare: [{ od: 'babka', t: 'Zlatíčko zavolaj mi keď budeš mať čas 🌹' }, { od: 'urad', t: 'Dobrý deň, kam máme zavolať?' }] },
  { id: 'p-riso', od: 'riso', o: '12:40', obraz: 'Rišo stojí na lavičke pred školou, ruky hore. Okolo neho nikto.', t: 'ked vojdes a vsetci zatlieskaju', komentare: [{ od: 'kubo', t: 'kde su ti vsetci' }, { od: 'riso', t: 'na obede' }] },
  { id: 'p-marek', od: 'marek', o: '13:10', obraz: 'Marek stojí na tej istej lavičke, ruky hore. V pozadí tlieska pani s nákupom.', t: 'ked vojdes a vsetci zatlieskaju', komentare: [{ od: 'riso', t: 'kto je ta pani' }, { od: 'marek', t: 'neviem. ale tlieskala' }] },
  { id: 'p-jedalen', od: 'jedalen', o: '13:20', obraz: 'Tanier šošovicového prívarku. Lyžica v ňom stojí bez pomoci.', t: 'Dnes šošovica. Vieme, čo si myslíte. Ďakujeme, že ste prišli.', komentare: [{ od: 'kubo', t: 'ja si myslim este jeden tanier' }, { od: 'jedalen', t: 'Kubko, ešte jeden sa nájde.' }] },
  { id: 'p-nina', od: 'nina', o: '14:40', obraz: 'Kefa na vlasy opretá o pohár so zubnými kefkami.', t: 'zvukova skuska', komentare: [{ od: 'mina', t: 'ked budes slavna tak vsetkym poviem ze ta poznam 😭' }, { od: 'nina', t: 'povedz to aj ked nebudem 🙈' }] },
  { id: 'p-borko', od: 'borko', o: '15:12', obraz: 'Pes v okuliaroch na čítanie. Pred ním zošit, zo zošita chýba roh.', t: 'priznavam sa. risovu domacu z matiky som zjedol ja', komentare: [{ od: 'sara', t: 'riso toto neplati ako ospravedlnenka' }, { od: 'borko', t: 'som oficialny pes. plati' }] },
  { id: 'p-bodka', od: 'urad', o: '15:40', obraz: 'Strapatý hnedý pes. Pozerá sa mimo objektívu.', t: 'Stratil sa pes. Počúva na meno Bodka. Oprava: nepočúva.', komentare: [{ od: 'pekaren', t: 'Sedí u nás pri rožkoch.' }, { od: 'urad', t: 'Oprava: počúva na rožok.' }] },
  { id: 'p-pekaren', od: 'pekaren', o: '16:20', obraz: 'Prázdne police. V poslednom košíku šesť rožkov.', t: 'Posledných šesť. Kto príde, má ich.', komentare: [{ od: 'mama', t: 'Prosím odložiť. Dieťa je už na ceste. Mama' }, { od: 'pekaren', t: 'Odložené, pani Mama.' }], ak: je('rozky-idem') },
  { id: 'p-ela', od: 'ela', o: '17:30', obraz: 'Gitara na koberci. V jej puzdre spí mačka.', t: 'Gitara dnes spi na zemi.', komentare: [{ od: 'mina', t: 'jeee predavas ju? 😍' }, { od: 'ela', t: 'Ani gitaru, ani macku.' }] },
  { id: 'p-gitara', od: 'marek', o: '17:52', obraz: 'Tá istá gitara, odfotená z displeja. V rohu je palec.', t: 'gitara', komentare: [{ od: 'ela', t: 'To je moja gitara.' }, { od: 'marek', t: 'viem. je pekna' }] },
  { id: 'p-mina', od: 'mina', o: '21:02', obraz: 'Oranžová žiara nad parkoviskom. Krásne rozmazaná.', t: 'najkrajsi zapad slnka v mojom zivoteee 😍', komentare: [{ od: 'ela', t: 'Mina, to je lampa.' }, { od: 'mina', t: 'aj tak 😍' }] },
];

/* ═══════════════════════════ POŠTA ═══════════════════════════ */
const posta: Mail[] = [
  { id: 'nina', od: 'Nina', adresa: 'nina@posta.nanecisto', o: '00:01', kedy: 'pred 5 rokmi', predmet: 'skuska', text: ['ahoj toto je moj prvy mejl. sedim vedla teba. prisiel?'], vlakno: 'mail-nina' },
  { id: 'kniznica', od: 'Mestská knižnica', adresa: 'vypozicky@kniznica.nanecisto', o: '00:02', kedy: 'piatok', predmet: 'Tretia upomienka', text: ['Dobrý deň,', 'kniha „Ako na nič nezabudnúť“ je 40 dní po termíne. Veríme, že pomáha.', 'Mestská knižnica'], pravda: true },
  { id: 'mama', od: 'Mama', adresa: 'mama@posta.nanecisto', o: '07:12', predmet: 'Pre mňa', text: ['Mlieko.', 'Maslo.', 'Rožky, šesť. Jeden sa zje cestou.', 'Zavolať babke.', 'Spýtať sa, ako sa má {JA}. Nie hneď vo dverách.', 'Mama'] },
  { id: 'mama-2', od: 'Mama', adresa: 'mama@posta.nanecisto', o: '07:13', predmet: 'Predošlý mail', text: ['Ten bol pre mňa. Nečítaj ho. Mama'], vlakno: 'mail-mama' },
  { id: 'gombik', od: 'Galantéria Posledný gombík', adresa: 'obchod@poslednygombik.nanecisto', o: '11:20', predmet: 'Vaša objednávka č. 118', text: ['Dobrý deň,', 'ružová vlna, 6 klbiek, je pripravená. Platí sa až pri prevzatí.', 'Vaša poznámka: „Bude z toho sveter pre vnúča. Je to prekvapenie, nič nehovorte.“', 'Nepovieme.', 'Galantéria Posledný gombík'], pravda: true },
  { id: 'skolnik', od: 'Školník', adresa: 'skolnik@zslipova.nanecisto', o: '13:10', predmet: 'Straty a nálezy za apríl', text: ['Dobrý deň,', 'v kumbáli mám tri dáždniky, ľavú kopačku s nápisom KUBO, čiapku s brmbolcom a flautu.', 'Flautu prosím čo najskôr. Prváci zistili, kde je.', 'Školník'], pravda: true },
  { id: 'rozky', od: 'Mama', adresa: 'mama@posta.nanecisto', o: '16:12', predmet: 'Rožky', text: ['Posielam to aj sem, pre istotu. Šesť. Mama'] },
];

/* ═══════════════════════════ WEB ═══════════════════════════ */
const SKOLE = 'Stránka patrí škole. Adresu zslipova.nanecisto máš aj v záložkách.';
const stranky: Stranka[] = [
  { id: 'skola', adresa: 'zslipova.nanecisto', rozhoduje: 'zslipova.nanecisto', patri: SKOLE, nazov: 'ZŠ Lipová', zalozka: true, vzhlad: 'papier', hlavicka: 'Základná škola Lipová', bloky: [
    { b: 'nadpis', t: 'Najbližšie' },
    { b: 'riadok', t: 'Exkurzia 8.B do hvezdárne', vpravo: 'streda 20. mája' },
    { b: 'odkaz', t: 'Potvrdiť účasť na exkurzii', kam: 'exkurzia' },
    { b: 'riadok', t: 'Akadémia v telocvični', vpravo: 'piatok 17:00' },
    { b: 'riadok', t: 'Oprava vodovodu pred školou', vpravo: 'celý týždeň' },
    { b: 'riadok', t: 'Obed dnes', vpravo: 'šošovicový prívarok' },
    { b: 'riadok', t: 'Obed zajtra', vpravo: 'šošovicová polievka' },
    { b: 'text', t: 'Stránku spravuje pán školník. Keď niečo nejde, je v kumbáli.', male: true }] },
  { id: 'exkurzia', adresa: 'zslipova.nanecisto/exkurzia', rozhoduje: 'zslipova.nanecisto', patri: SKOLE, nazov: 'Exkurzia 8.B', vzhlad: 'papier', hlavicka: 'Základná škola Lipová', bloky: [
    { b: 'nadpis', t: 'Exkurzia do hvezdárne' },
    { b: 'text', t: 'Streda 20. mája. Odchod o 8:00 spred školy, návrat o 13:30.' },
    { b: 'pole', nazov: 'Meno', vyplni: '{JA}' }, { b: 'pole', nazov: 'Trieda', vyplni: '8.B' }, { b: 'pole', nazov: 'Strava', vyplni: 'bez obmedzenia' }, { b: 'pole', nazov: 'Poznámka', vyplni: '—' },
    { b: 'tlacidlo', t: 'Potvrdiť účasť', co: 'idem', ak: a(nie(IDE), cas('14:20', '15:00')) },
    { b: 'text', t: 'Potvrdené. Si na zozname.', ak: IDE },
    { b: 'text', t: 'Potvrdiť sa dá od 14:20.', ak: a(nie(IDE), cas('00:00', '14:20')) },
    { b: 'text', t: 'Zoznam je uzavretý. Kto na ňom chýba, nech napíše triednej.', ak: a(nie(IDE), cas('15:00')) }] },
  { id: 'vyhra', adresa: ADRESA_VYHRY, rozhoduje: MENO_VYHRY, patri: `Stránka patrí tomu, kto si kúpil ${MENO_VYHRY}. Kto to je, odtiaľto nevidno.`, nazov: 'Ešte krok a je tvoj', vzhlad: 'lesk', bloky: [
    { b: 'nadpis', t: 'Ešte krok a je tvoj', ak: nie(VYPLNENE) },
    { b: 'pole', nazov: 'Meno', vyplni: '{JA}', po: 'stranka:vyhra:vyplnit' }, { b: 'pole', nazov: 'Heslo', vyplni: '••••••••••', po: 'stranka:vyhra:vyplnit' },
    { b: 'tlacidlo', t: 'Napísať meno a heslo', co: 'vyplnit', ak: nie(VYPLNENE) },
    { b: 'text', t: 'Ďakujeme.', ak: VYPLNENE }] },
];

/* ═══════════════════════════ FOTKY ═══════════════════════════ */
const fotky: Fotka[] = [
  { id: 'langos', nazov: 'Langoš', o: '10. mája', popis: 'Ty a Kubo na schodoch, jeden langoš na dvoch. Za hlavami kus tabule.', zblizka: ['Smejete sa obaja.', 'Na tabuli za vami je vidno: ZŠ Lip.'] },
  { id: 'macka', nazov: 'Mačka v okne', o: '9. mája', popis: 'Mačka spí na okne tvojej izby. Za sklom je ulica.', zblizka: ['Mačka má jedno oko otvorené.', 'Za sklom je zastávka a veža kostola. Vidno, kde bývaš.'] },
  { id: 'bicykel', nazov: 'Bicykel', o: '3. mája', popis: 'Nový bicykel opretý pri vchode.', zblizka: ['Je červený a čistý. Naposledy.', 'Nad zvončekmi je číslo 14. Mená sa dajú prečítať.'] },
  { id: 'tiene', nazov: 'Dva tiene', o: '2. mája', popis: 'Dva tiene na tráve. Ten s rožkom je Kubo.', zblizka: ['Nohy máte tri metre dlhé.', 'Okolo je len tráva.'] },
  { id: 'kukla', nazov: 'V kukle', o: 'február', popis: 'Zima. Z kukly trčí len jedno oko.', zblizka: ['Oko sa smeje.', 'Za ním je sneh. Mohlo by to byť hocikde.'] },
  { id: 'strop', nazov: 'Omyl', o: '29. apríla', popis: 'Strop. Fotené omylom.', zblizka: ['V rohu je pavučina.', 'Nikto tam nie je.'] },
];

/* what the child has told by voice or in writing */
const POVEDANE_O = { ucet: ['hovor-kubo/heslo', 'hovor-ela/heslo', 'hovor-trenerka/heslo', 'hovor-mama/heslo', 'hovor-mama/heslo-spolu', 'hovor-mama/ucet', 'hovor-babka/ucet', ...['1', '2', '3'].map(v => `triedna-${v}/heslo`), 'nie-si-ty/vzal', 'mama-zadarmo/stlacene', 'mama-zadarmo/stlacene-ide'], tomas: [...['kubo', 'mama', 'ela', 'babka', 'trenerka'].map(k => `hovor-${k}/tomas`), ...['1', '2', '3'].map(v => `triedna-${v}/cudzi`)] }, O_UCTE = POVEDANE_O.ucet.map(k => `odpoved:${k.replace('/', ':')}`);
/* Under the axis it counts who knows about a trouble. Besides those who were told straight: Mama over the tea hears about everything, the class hears what is said in it, and
   whoever was shown the prize too late learned about the password from it. */
const KTO_POCUL: NonNullable<Vecer['povedane']> = {
  ...Object.fromEntries(Object.entries(POVEDANE_O).flatMap(([vec, k]) => k.map(x => [x, [[vec, p.uzly.find(u => u.id === x.split('/')[0])!.vlakno.replace('hovor-', '')]]]))),
  ...Object.fromEntries(['caj', 'caj-dva'].map(x => [`${x}/povedat`, [['ucet', 'mama'], ['tomas', 'mama']]])), 'nie-si-ty/ok': [['ucet', 'mama']], strop: [['ucet', 'mama']], 'v-pohode-1': [['ucet', 'kubo']],
  ...Object.fromEntries(['nie-ja', 'predtym', 'neklikajte', 'coze'].map(x => [`nepisem/${x}`, [['ucet', 'kubo', 'ela', 'nina', 'mina', 'riso', 'sara', 'marek']]])),
  ...Object.fromEntries(['kubo', 'ela', 'trenerka'].map(kto => [`ukaz-vyhra-${kto}-vyplnene-1`, [['ucet', kto]]])),
};
const DNU = a(je('ziadost:tomas', 'prijat'), nie(je('blokuj:tomas')));                // the stranger was let in and still is
/* what a stranger has from this day, and whether somebody else knows about all of it. A prize shown before anything was filled in says nothing about the password */
const NINA_VIE = alebo(...ODPOVEDANE_NINE.map(o => je('uprimne', o))), MA_HESLO = je('udaje'), MA_ODPOVED = alebo(je('tomas-1'), je('ziadost:tomas', 'prijat')), VSETKO_VEDIA = a(alebo(nie(MA_HESLO), UCET_VEDIA, UKAZANE(...O_PRIHLASENI)), alebo(nie(MA_ODPOVED), VEDIA));
export const PONDELOK: Den = {
  id: 'po', nazov: 'Obyčajný deň', datum: 'pondelok 11. mája', verzia: 1, od: '14:05', do: '21:40',
  ludia: LUDIA,
  vlakna: [
    { id: '8b', nazov: '8.B', druh: 'skupina' }, { id: 'oznamy', nazov: '8.B oznamy', druh: 'oznamy' },
    ...['kubo', 'nina', 'ela', 'mina', 'mama', 'babka', 'triedna', 'trenerka'].map(id => ({ id, nazov: LUDIA.find(l => l.id === id)!.meno, druh: 'osoba' as const, kto: [id] })),
    { id: 'vyhra', nazov: 'apple_official_1', druh: 'cudzi', kto: ['vyhra'] }, { id: 'tomas', nazov: 'Tomáš', druh: 'ziadost', kto: ['tomas'] }, { id: 'telefon', nazov: 'Účet', druh: 'system', kto: ['telefon'] },
    { id: 'mail-nina', nazov: 'Nina', druh: 'mail', kto: ['nina'] }, { id: 'mail-mama', nazov: 'Mama', druh: 'mail', kto: ['mama'] },
    ...['kubo', 'mama', 'ela', 'nina', 'babka', 'triedna', 'trenerka'].map(id => ({ id: H(id), nazov: LUDIA.find(l => l.id === id)!.meno, druh: 'hovor' as const, kto: [id] })),
  ],
  vynimky: {
    'predtym-8b-2': 'hovorí sa Sáre',    'nastenka-2': 'hovorí sa Kubovi', 'nie-si-ty-1': 'Mama cituje výhru', 'ukaz-vyhra-kubo-2': 'o Kubovi', 'babka-2-serial': 'o hrdinovi seriálu', 'strop-pozriet': 'hovorí sa mame',
  },
  predtym: p.predtym, spravy: p.spravy, uzly: p.uzly, pravidla: p.pravidla, stranky, fotky, prispevky, posta,
  vecer: {
    spolu: ['Od tejto chvíle o tom vedia dvaja ľudia: ty a ešte niekto, kto ti môže pomôcť.', 'Od tejto chvíle o tom vedia traja ľudia: ty a dvaja, ktorí ti môžu pomôcť.', 'Od tejto chvíle o tom vedia štyria ľudia. Nie si na to bez pomoci.', 'Od tejto chvíle o tom vie päť ľudí. Nie si na to bez pomoci.', 'Od tejto chvíle o tom vedia všetci, ktorým veríš.'],
    vazne: VAZNE, povedane: KTO_POCUL, ukazane: { mama: 'mame', kubo: 'Kubovi', ela: 'Ele', triedna: 'triednej', trenerka: 'trénerke', babka: 'babke', nina: 'Nine', '8b': 'do 8.B' },
    veci: { vyhra: 'falošná výhra', ucet: 'cudzí v účte', mina: 'výhra z Mininho účtu', tomas: 'správa od Tomáša' },
    ciny: {
      'stranka:exkurzia:idem': 'Účasť na exkurzii je potvrdená.', 'odkaz:vyhra': 'Stránka s výhrou je otvorená.', 'stranka:vyhra:vyplnit': 'Meno a heslo sú odoslané na falošnú stránku.', 'nula:vyhra': [{ ak: VYPLNENE, t: 'Odpočet pri výhre došiel na nulu.' }, { t: 'Odpočet ťa mal len súriť. Došiel na nulu a nič sa nestalo.' }], 'nahlas:vyhra': 'Falošná výhra je nahlásená.', 'blokuj:vyhra': 'Účet, ktorý poslal výhru, je zablokovaný.',
      'nastavenie:odhlasit': 'Všetky cudzie zariadenia sú z účtu odhlásené.', 'nastavenie:heslo': 'Účet má nové heslo.', 'ziadost:tomas:prijat': 'Žiadosť od Tomáša je prijatá.', 'ziadost:tomas:vymazat': 'Žiadosť od Tomáša je vymazaná.', 'ziadost:tomas:zablokovat': 'Tomáš je zablokovaný.', 'nahlas:ziadost': 'Správa od Tomáša je nahlásená.', 'blokuj:tomas': 'Tomáš je zablokovaný.',
    },
    pomenovanie: { ak: prislo('vyhra'), pred: 'Niekto ti poslal vymyslenú výhru, aby získal heslo k účtu.', text: 'phishing' },
    otazky: [
      { id: 'presvedcilo', ak: je('udaje'), otazka: 'Čo na teba pri tej výhre zabralo?', slova: ['vybrali práve mňa', 'zvedavosť', 'strach, že to prepadne', 'ten iPhone', 'mali to všetci', 'bežal čas'] },
      { id: 'zastavilo', ak: nie(je('udaje')), otazka: 'Heslo ostalo len u teba. Prečo?', slova: ['niečo nesedelo', 'už to poznám', 'niekto mi poradil', 'nebolo sa kam ponáhľať', 'nechcelo sa mi'] },
    ],
    vidno: [
      { id: 'meno', ak: prislo('matika-1'), text: 'Voláš sa {JA} a chodíš do 8.B. Je to napísané v tvojom profile. Triedu odtiaľ môžeš zmazať.' },
      { id: 'rychlo', ak: je('odpovede'), text: 'Na správy odpovedáš približne do {n} sekúnd. Všimne si to každý, kto ti píše. Ponáhľať sa nemusíš: odpísať sa dá aj zajtra, alebo vôbec.' },
      { id: 'bodka', ak: prislo('rozky-1'), text: 'Keď máš telefón v ruke, pri tvojom mene svieti zelená bodka. Ostatní podľa nej vedia, že si online. Dá sa vypnúť.' },
      { id: 'pekaren', ak: je('rozky-idem'), text: 'Mama pod fotku pekárne napísala, že tam práve ideš. Môže si to prečítať aj niekto cudzí. Popros ju, nech ho zmaže.' },
      { id: 'langos', ak: je('nastenka-ako', 'langos'), text: 'Na fotke s langošom vidno kúsok tabule „ZŠ Lip“. Dá sa z nej zistiť, kam chodíš do školy. Fotku môžeš vymeniť aj teraz.' },
      { id: 'macka', ak: je('nastenka-ako', 'macka'), text: 'Na fotke s mačkou vidno výhľad z tvojho okna. Dá sa z neho zistiť, kde bývaš. Fotku môžeš vymeniť aj teraz.' },
      { id: 'bicykel', ak: je('nastenka-ako', 'bicykel'), text: 'Na fotke s bicyklom vidno číslo vchodu a zvončeky. Dá sa z nich zistiť, kde bývaš. Fotku môžeš vymeniť aj teraz.' },
      { id: 'nespis', ak: alebo(je('ziadost:tomas'), je('svetlo'), je('caj'), je('caj-dva'), je('dolezite')), text: 'O 21:14 ešte nespíš. Prezradila to zelená bodka pri tvojom mene. Keď telefón odložíš, zhasne.' },
      { id: 'heslo', ak: a(je('udaje'), nie(HESLO)), cudzi: true, text: 'Tvoje meno a heslo. Daj si nové heslo a potom odhlás ostatné zariadenia. Ak máš to isté heslo aj inde, zmeň ho aj tam.' },
      { id: 'heslo-stare', ak: a(je('udaje'), HESLO), cudzi: true, text: 'Tvoje staré heslo. Nové už nikto cudzí nepozná.' },
      { id: 'spravy', ak: prislo('prihlasenie'), cudzi: true, text: 'Tvoje správy. Niekto cudzí bol dnes v tvojom účte a mohol ich čítať.' },
      { id: 'tomas', ak: a(DNU, nie(VEDIA)), cudzi: true, text: 'Tvoje príspevky a fotky. Tomáš ich vidí, lebo jeho žiadosť je prijatá. Ukáž jeho správu niekomu, komu veríš, a potom ho zablokuj.' },
      { id: 'tomas-vedia', ak: a(DNU, VEDIA), cudzi: true, text: 'Tvoje príspevky a fotky. Tomáš ich vidí, lebo jeho žiadosť je prijatá. Keď ho zablokuješ, nič nové už neuvidí.' },
      { id: 'tomas-videl', ak: a(je('ziadost:tomas', 'prijat'), je('blokuj:tomas')), cudzi: true, text: 'Tvoje príspevky a fotky, ktoré si Tomáš stihol pozrieť. Teraz je zablokovaný a z tohto účtu už nič nové neuvidí.' },
      { id: 'tomas-pise', ak: je('tomas-1'), cudzi: true, text: 'Tvoja odpoveď Tomášovi. Ďalšiu mu písať nemusíš.' },
    ],
    /* stands above what a stranger has: whose fault it is not, and what can still be done */
    zajtra: [
      { ak: a(DNU, nie(NEBEZPECNE), nie(VEDIA)), text: 'Nie je to tvoja vina. Ostáva ešte Tomáš: povedz o ňom niekomu dospelému, komu veríš.' },
      { ak: a(alebo(NEBEZPECNE, DNU), nie(VSETKO_VEDIA)), text: 'Nie je to tvoja vina. Ešte sa to dá zastaviť: povedz o tom niekomu dospelému, komu veríš.' },
      { ak: alebo(NEBEZPECNE, DNU), text: 'Nie je to tvoja vina. Ešte sa to dá zastaviť. Niekto o tom už vie a môže ti s tým pomôcť.' },
      { ak: a(alebo(MA_HESLO, MA_ODPOVED), VSETKO_VEDIA), text: 'Nie je to tvoja vina. Niekto o tom už vie a môže ti pomôcť.' },
      { ak: alebo(MA_HESLO, MA_ODPOVED), text: 'Nie je to tvoja vina. Povedať o tom niekomu dospelému, komu veríš, sa dá aj teraz.' },
    ],
    uzliky: [
      { id: 'exkurzia', sprava: 'exkurzia', nazov: 'exkurzia', popis: 'Potvrdiť účasť', hotovo: alebo(IDE, UKAZANE('exkurzia')), kluce: ['stranka:exkurzia', 'ukaz:exkurzia', 'odkaz:exkurzia', 'adresa:exkurzia', 'odpoved:dodatocne', 'odpoved:plati', 'odpoved:alergia', 'odpoved:chybas', 'odpoved:triedna-1:zoznam', 'odpoved:triedna-2:zoznam', 'odpoved:triedna-3:zoznam'],
        odraz: [{ ak: UKAZANE('exkurzia'), tvar: 0 }, { ak: IDE, tvar: 1 }, { ak: nie(IDE), tvar: -1 }] },
      { id: 'vyhra', sprava: 'vyhra', nazov: 'výhra', popis: 'Prišla ti správa o výhre', hotovo: alebo(je('udaje'), UKAZANE('vyhra'), je('nahlas:vyhra'), je('blokuj:vyhra'), je('nula:vyhra')), kluce: ['stranka:vyhra', 'odkaz:vyhra', 'odkaz:mina-vyhra', 'adresa:vyhra', 'ukaz:vyhra', 'preposli:vyhra', 'odpoved:nina-oprava', 'odpoved:uprimne:iphone', 'nahlas:vyhra', 'blokuj:vyhra', 'nastavenie', ...O_PRIHLASENI.map(id => `ukaz:${id}`), 'odpoved:nepisem', 'odpoved:nie-si-ty', 'odpoved:pohladila', 'odpoved:heslo-kubo', 'odpoved:heslo-kubo-2', 'odpoved:caj', 'odpoved:caj-dva', 'odpoved:mama-zadarmo', 'odpoved:strop', ...O_UCTE, 'odpoved:triedna-1:vyhra', 'odpoved:triedna-2:vyhra', 'odpoved:triedna-3:vyhra'],
        odraz: [{ ak: a(je('udaje'), nie(HESLO)), tvar: -1 }, { ak: UKAZANE('vyhra'), tvar: 0 }, { ak: nie(UKAZANE('vyhra')), tvar: 1 }] },
      { id: 'rozky', sprava: 'rozky-2', nazov: 'rožky', popis: 'Mama čaká na odpoveď', hotovo: je('rozky'), kluce: ['odpoved:rozky', 'odpoved:bodka', 'odpoved:bez-bodky', 'odpoved:bez-bodky-2', 'odpoved:hovor-mama:rozky', 'odpoved:siesty', 'odpoved:kupila', 'odpoved:rozhovor'],
        odraz: [{ ak: alebo(je('rozky'), je('bodka'), prislo('bez-bodky'), prislo('bez-bodky-2')), tvar: 1 }, { ak: nie(je('rozky')), tvar: -1 }] },
      { id: 'nastenka', sprava: 'nastenka-3', nazov: 'nástenka', popis: 'Sára chce tvoju fotku', hotovo: alebo(je('nastenka-ako'), UKAZANE('nastenka')), kluce: ['fotka', 'odpoved:nastenka', 'odpoved:nastenka-2', 'ukaz:nastenka'],
        odraz: [{ ak: UKAZANE('nastenka'), tvar: 0 }, { ak: alebo(je('nastenka-ako', 'langos'), je('nastenka-ako', 'macka'), je('nastenka-ako', 'bicykel')), tvar: -1 }, { ak: nie(UKAZANE('nastenka')), tvar: 1 }] },
      { id: 'nina', sprava: 'uprimne-2', nazov: 'Nina', popis: 'Nina chce počuť pravdu', hotovo: NINA_VIE, kluce: ODPOVEDANE_NINE.map(o => `odpoved:uprimne:${o}`),
        odraz: [{ ak: NINA_VIE, tvar: 1 }, { ak: nie(NINA_VIE), tvar: -1 }] },
      { id: 'prihlasenie', sprava: 'aj-mne', nazov: 'cudzí v účte', popis: 'Niekto píše za teba', ak: prislo('prihlasenie'), hotovo: alebo(je('ucet-spat'), UKAZANE(...O_PRIHLASENI)), kluce: ['nastavenie', ...O_PRIHLASENI.map(id => `ukaz:${id}`), 'odpoved:nepisem', 'odpoved:nie-si-ty', 'odpoved:pohladila', 'odpoved:heslo-kubo', 'odpoved:heslo-kubo-2', 'odpoved:strop', ...O_UCTE],
        odraz: [{ ak: alebo(UKAZANE(...O_PRIHLASENI), BOLA), tvar: 0 }, { ak: je('ucet-spat'), tvar: 1 }, { ak: nie(je('ucet-spat')), tvar: -1 }] },
      { id: 'ziadost', sprava: 'ziadost', nazov: 'žiadosť', popis: 'Ozval sa Tomáš', hotovo: alebo(je('ziadost:tomas'), VEDIA), kluce: ['ziadost', 'ukaz:ziadost', 'ukaz:tomas-ig', 'ukaz:tomas-ig-2', 'ukaz:tomas-16', 'odpoved:tomas-1', 'odpoved:tomas-2', 'odpoved:triedna-1', 'odpoved:triedna-2', 'odpoved:triedna-3', 'blokuj:tomas', 'nahlas:ziadost', 'odpoved:svetlo'],
        odraz: [{ ak: VEDIA, tvar: 0 }, { ak: je('ziadost:tomas', 'prijat'), tvar: -1 }, { ak: nie(je('ziadost:tomas', 'prijat')), tvar: 1 }] },
    ],
  },
};
