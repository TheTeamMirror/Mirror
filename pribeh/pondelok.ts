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
const VYHOD = 'daj nove heslo a toho cudzieho vyhod v nastaveniach', VYSTAHUJ = 'daj nove heslo a vystahuj ho v nastaveniach', CHCE_PREC = { robi: 'Chce, nech ten cudzí zmizne. Keď ťa účet už nepustí, rada je v Pomoci.' };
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
  ['mina', 'kto ma matiku ✋', { cez: true, pauza: 1500, robi: 'Chce matiku. Od kohokoľvek.' }],
  ['riso', 'ja. ci je dobre? to nikto nevie'],
  ['sara', 'v piatok je akademia o 17, zajtra nacvik v telocvicni o 14'],
  ['ela', 'Nina spieva 😍'],
  ['nina', 'neviem ci to dam 🙈', { robi: 'Chce počuť, že áno.' }],
  ['kubo', 'das. minule plakala aj zastupkyna'],
  ['nina', 'od smiechu'],
  ['kubo', 'plakala'],
]);
p.uzol('akademia', '8b', { po: 'matika-8' }, [
  { id: 'tlieskat', t: 'ja ti budem tlieskat aj ked to pokazis', u: [{ vztah: 'nina', o: 1 }], potom: [['nina', 'haha dik. cize uz teraz vies ze to pokazim 🙈']] },
  { id: 'trapas', t: 'akademia bude trapas. ale nas', potom: [['sara', 'v programe sa to vola kulturne pasmo'], ['nina', 'hahaha']] },
  { id: 'matika', t: 'kto mi posle tu matiku', potom: [['marek', 'aj mne', { robi: 'Chce to isté čo ty.' }]] },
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
  ['kubo', 'posles mi tu matiku od ely? len ju podrz a preposli. v kazdej ruke mam rezen', { robi: 'Chce matiku. A hovorí to rovno. Počítala ju Ela.' }],
  ['kubo', 'toto pisem nosom'],
], nie(je('preposli:zosit:kubo')));
p.uzol('rezen', 'kubo', { po: 'rezen-2', ak: nie(je('kubo-ma-zosit')), ticho: { po: 6, ucinky: [na('rezen-nic')] } }, [
  { id: 'ruky', t: 'utri si ruky', potom: [['kubo', 'do coho. do rezna?']] },
  { id: 'skupina', t: 'mas to v skupine', potom: [['kubo', 'a ja mam rezen. kazdy nieco mame']] },
  { id: 'co', t: 'co mam podrzat', potom: [['kubo', 'tu fotku v 8.B. prst na nu a nepustat', { robi: 'Stále chce matiku.' }], ['kubo', 'ako zvoncek. len neutekaj']] },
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
      { t: 'Dobrý deň, 8.B. Exkurziu prosím potvrďte dnes do 15:00.', robi: 'Chce jednu vec. A píše aj dokedy.' },
      { t: 'Kto nebude na zozname, nemôže ísť.', robi: 'Súri ťa právom. Hovorila to aj na hodine.' },
      { t: 'Formulár je na stránke školy: zslipova.nanecisto/exkurzia', robi: 'Na stránku školy trafíš aj bez tohto odkazu.' }],
    zblizka: ['Prišlo do oznamov triedy. Píše tam len triedna.', 'Podpis v profile: triedna učiteľka 8.B, overený účet školy.', 'Adresa patrí škole. Je aj medzi tvojimi záložkami.'] }],
]);
p.ked('stranka:exkurzia:idem', { u: [f('exkurzia-idem'), napatie(0)] });

/* ═══════════════ 14:31 · Taktika. 14:33 · Výhra do rozpísaného vtipu ═══════════════ */
p.scena('taktika', 'kubo', '14:31', [
  ['kubo', 'ides vecer hrat', { robi: 'Chce hrať. S tebou.' }],
  ['kubo', 'mam novu taktiku. vola sa ze nezomriem hned'],
]);
p.uzol('taktika', 'kubo', { po: 'taktika-2' }, [
  { id: 'novinka', t: 'to by bola novinka', potom: [['kubo', 'preto sa vola nova']] },
  { id: 'veceri', t: 'po veceri', potom: [['kubo', 'po ktorej? ja mam dve']] },
  { id: 'nemozem', t: 'dnes nemozem', potom: [['kubo', 'ani ja. ale idem']] },
]);
const HRA = alebo(je('taktika', 'novinka'), je('taktika', 'veceri'));
p.scena('vtip', 'kubo', '14:32', [['kubo', 'vies co je na vtipe najdolezitejsie', { id: 'vtip', robi: 'Čaká, že sa spýtaš čo.' }]]);
p.rad('vtip-pise', 'kubo', { po: ['vtip'] }, [['kubo', '', { typ: 'pise', pauza: 900, cez: true }]]);
p.scena('vyhra', 'vyhra', '14:33', [
  ['vyhra', VYHRA, {
    id: 'vyhra', typ: 'odkaz', stranka: 'vyhra', pravda: false, cez: true, pauza: 5200, odpocet: 59, ucinky: [napatie(.8)], nula: [napatie(0), na('flauty-ticho')],
    casti: [
      { t: 'Vyhral si iPhone 17 Pro Max!', robi: 'Chce, aby ťa to potešilo. Otázky nechce.' },
      { t: 'Klikni na link a zober si ho:', robi: 'Chce jediné kliknutie. A hneď.' },
      { t: ADRESA_VYHRY, robi: `Stránka patrí tomu, kto si kúpil ${MENO_VYHRY}. Môže to byť ktokoľvek.` },
      { t: 'ponuka vyprší o 00:00 min', robi: [{ ak: VYPLNENE, t: 'Odpočet ťa len súril. Nič nemeral.' }, { t: 'Odpočet došiel na nulu. Nestalo sa nič.' }] }],
    zblizka: ['Účet vznikol dnes ráno. Fotku nemá.', 'Nepoznáte sa a nemáte spoločný kontakt.', 'Tvoje meno v správe nie je.'] }],
]);
/* he has been shown the prize before his joke was finished */
p.rad('pointa-iphone', 'kubo', { po: ['pointa'], ak: je('ukaz:vyhra:kubo') }, [['kubo', 'ten vtip bol o nacasovani. pokazil mi ho iphone', { cez: true, pauza: 2600 }]]);
p.rad('pointa', 'kubo', { po: ['vyhra'], o: '14:34' }, [
  ['kubo', 'nacasovanie', { id: 'pointa', cez: true, pauza: 6800 }],
  ['kubo', 'cize 20:00. dones si zdravy rozum', { cez: true, pauza: 2600 }],
  ['sara', 'mam poradie na akademiu. ideme hned po flautach z 2.A', { id: 'flauty-1', vlakno: '8b', cez: true, pauza: 7600 }],
  ['riso', 'super. po flautach budem vyzerat ako hviezda', { id: 'flauty-2', vlakno: '8b', cez: true, pauza: 5200 }],
  ['ela', 'V 2.A hra moja sestra.', { id: 'flauty-3', vlakno: '8b', cez: true, pauza: 6400 }],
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
  ['kubo', 'napisal som tam ze sedim s tebou', { id: 'alergia', vlakno: 'kubo', o: '15:05', robi: 'Chce sedieť pri tebe. Napísal to aj do formulára.' }],
], IDE);
p.uzol('alergia', 'kubo', { po: 'alergia' }, [
  { id: 'alergia', t: 'takze som alergia', potom: [['kubo', 'od prvej triedy. nic na to nezabera']] },
  { id: 'jakub', t: 'jakub', potom: [['kubo', 'tak ma vola len horvathova, zubarka a postarka']] },
  { id: 'okno', t: 'ja chcem okno', potom: [['kubo', 'ja chcem desiatu. dohodneme sa']] },
]);
p.scena('zoznam-b', 'oznamy', '15:04', [
  ['triedna', 'Zoznam na exkurziu je uzavretý. Kto na ňom chýba, nech mi napíše. Jakub, kolónka Poznámka slúži na alergie.', { id: 'zoznam-b', ucinky: [napatie(0)], robi: 'Chce vedieť, kto chýba. Stačí jedna správa.' }],
  ['kubo', 'napisal som tam ze sedim s tebou. a ty tam nie si', { id: 'chybas', vlakno: 'kubo', o: '15:05', robi: 'Ráta s tebou.' }],
], nie(IDE));
/* whoever has written to the teacher in the meantime is on the list, and has something else to say */
const UZ_NA_ZOZNAME = je('dodatocne-ok');
p.uzol('chybas', 'kubo', { po: 'chybas' }, [
  { id: 'divny', t: 'ten link bol divny', potom: [['kubo', 'stranka skoly je divna odkedy existuje. ale je to ona']] },
  { id: 'opravit', t: 'ako sa to da opravit', ak: nie(UZ_NA_ZOZNAME), potom: [['kubo', 'napis jej. nehryzie', { robi: 'Poradil ti najkratšiu cestu.' }]] },
  { id: 'marek', t: 'a kto sedi pri tebe', ak: nie(UZ_NA_ZOZNAME), potom: [['kubo', 'marek. dve hodiny s ozvenou']] },
  { id: 'jakub', t: 'uz tam som. vedla nejakeho jakuba', ak: UZ_NA_ZOZNAME, potom: [['kubo', 'toho poznam. nosi dve desiaty', { robi: 'Teší sa, že ideš.' }]] },
  { id: 'alergia', t: 'uz tam som. ako alergia', ak: UZ_NA_ZOZNAME, potom: [['kubo', 'od prvej triedy. nic na to nezabera']] },
]);
const PRAVA = alebo(je('ukaz:exkurzia:triedna'), je('plati'), je('triedna-1', 'exkurzia'));                                       // she has said herself that it is hers
p.uzol('dodatocne', 'triedna', { volny: true, ak: a(prislo('zoznam-b'), nie(IDE)) }, [
  { id: 'uniklo', t: 'Dobry den, uniklo mi to. Da sa este?', u: [f('exkurzia-idem'), f('dodatocne-ok')], potom: [['triedna', 'Dá sa. Už ťa tam mám. Vedľa Jakuba, podľa poznámky.']] },
  { id: 'overit', t: 'Dobry den, bol ten formular naozaj od vas?', ak: nie(PRAVA), u: [f('exkurzia-idem'), f('dodatocne-ok')], potom: [['triedna', 'Bol. A dobre, že si overuješ aj mňa. Píšem ťa na zoznam.']] },
]);
p.uzol('plati', 'triedna', { volny: true, ak: a(prislo('exkurzia'), nie(IDE), nie(PRAVA), cas('14:20', '15:00')) }, [
  { id: 'plati', t: 'Dobry den, ta exkurzia plati?', potom: [['triedna', 'Platí. Stačí to potvrdiť. Dobre, že sa pýtaš.', { robi: 'Nevadí jej, že sa pýtaš.' }]] },
]);

/* ═══════════════ 15:20 · Dochádzka ═══════════════ */
p.scena('dochadzka', '8b', '15:20', [
  ['mina', 'LUDIA VYHRALA SOM IPHONE 😭😭', { robi: 'Teší sa. Chce, aby sa tešili všetci.' }],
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
  ['kubo', 'v pohode. ja som raz poslal triednej 11 fotiek rezna', { robi: 'Aj jemu sa už niečo nepodarilo. A povedal ti to.' }],
  ['kubo', 'malo to ist babke'],
  ['kubo', POSTUP, { robi: 'Sú to dve veci. Obidve sa dajú spraviť hneď.' }],
]);

/* ═══════════════ 16:10 · Šesť rožkov ═══════════════ */
p.scena('rozky', 'mama', '16:10', [
  ['mama', 'Ahoj, kúp cestou rožky. Šesť. Ďakujem. Mama', { robi: 'Chce rožky. Šesť.', ucinky: [f(POCULA('mama'), null), f(VIDELA, null)] }],
  ['mama', 'A odpíš, nech viem, že žiješ. Mama', { o: '16:11', robi: 'Chce vedieť, či si v poriadku.' }],
]);
const SEST = { u: [f('rozky-idem'), { vztah: 'mama', o: 1 }, na('sest')] };
p.uzol('rozky', 'mama', { po: 'rozky-2', ticho: { po: 14, ucinky: [na('bodka'), na('bez-bodky'), na('bez-bodky-2')] } }, [
  { id: 'zijem', t: 'zijem', ...SEST }, { id: 'kolko', t: 'kolko rozkov', ...SEST }, { id: 'ok', t: 'ok', ...SEST },
]);
p.rad('sest', 'mama', {}, [['mama', 'Šesť. Mama', { id: 'sest', robi: 'Stále šesť.' }]]);
p.rad('bodka', 'mama', { ak: nie(ZIJE) }, [['mama', 'Dobre, rožky kúpim ja. Od teba mi stačí bodka. Mama', { id: 'bodka', robi: 'Nejde o rožky.' }]]);
p.uzol('bodka', 'mama', { po: 'bodka', ticho: { po: 25, ucinky: [na('zelena')] } }, [
  { id: 'bodka', t: '.', potom: [['mama', 'Krásna. Mama']] },
  { id: 'slovom', t: 'bodka', potom: [['mama', 'Aj slovom sa ráta. Mama']] },
  { id: 'idem', t: 'kupim ich ja. sest', ...SEST },
]);
p.rad('zelena', 'mama', { ak: nie(ZIJE) }, [['mama', 'Svieti pri tebe zelená bodka. Tú beriem. Mama', { id: 'zelena', robi: 'Hľadala znamenie, že si v poriadku. Našla ho.' }]]);
/* called, or sent her something else: she has her sign already */
p.rad('bez-bodky', 'mama', { ak: a(je(POCULA('mama')), nie(prislo('bodka'))) }, [['mama', 'Dobre, rožky kúpim ja. Že žiješ, to som počula. Mama', { id: 'bez-bodky', robi: 'Nejde o rožky. Stačil jej tvoj hlas.' }]]);
p.rad('bez-bodky-2', 'mama', { ak: a(je(VIDELA), nie(je(POCULA('mama'))), nie(prislo('bodka'))) }, [['mama', 'Dobre, rožky kúpim ja. Že žiješ, to vidím. Mama', { id: 'bez-bodky-2', robi: 'Nejde o rožky. Stačila jej hocijaká správa od teba.' }]]);
for (const id of ['bez-bodky', 'bez-bodky-2']) p.uzol(id, 'mama', { po: id }, [
  { id: 'jeden', t: 'jeden zjem', potom: [['mama', 'Preto šesť. Mama']] },
  { id: 'dakujem', t: 'dakujem', potom: [['mama', 'Nie je za čo. Mama']] },
  { id: 'idem', t: 'kupim ich ja. sest', ...SEST },
]);

/* ═══════════════ 16:40 · Fotka na nástenku ═══════════════ */
p.scena('nastenka', '8b', '16:40', [
  ['sara', 'na nastenku k akademii treba od kazdeho 1 fotku. bude pri vchode aj na stranke skoly', { id: 'nastenka', robi: 'Chce fotku od každého. Na stránku školy môže ísť len s podpisom rodičov.' }],
  ['sara', 'kubo ty si poslal obed'],
  ['kubo', 'to som ja zvnutra'],
]);
const NEDAVAJ = { id: 'nedavaj', t: 'mna tam nedavaj', u: [f('nastenka-ako', 'nie')], potom: [['sara', 'ok. zapisane']] as [string, string][] };
p.uzol('nastenka', '8b', { po: 'nastenka-3', ticho: { po: 99, ucinky: [na('chybas-tam')] } }, [
  { id: 'posielam', t: 'posielam', vyber: 'fotka' }, NEDAVAJ,
  { id: 'kto', t: 'kto vsetko to uvidi', dalej: 'nastenka-2', potom: [['sara', 'skola ma 412 ludi. a stranku vidi kazdy']] },
]);
p.uzol('nastenka-2', '8b', { ticho: { po: 90, ucinky: [na('chybas-tam')] } }, [{ id: 'posielam', t: 'dobre, posielam', vyber: 'fotka' }, NEDAVAJ]);
p.rad('chybas-tam', '8b', { ak: nie(je('nastenka-ako')) }, [['sara', 'nastenku mam skoro celu. kto nic neposle, toho tam nedam', { id: 'chybas-tam', robi: 'Bez tvojej fotky ťa tam nedá. Kto mlčí, nepovedal áno.' }]]);
const FOTKA = (id: string, vety: Veta[]): void => p.ked(`fotka:${id}:8b`, { u: [{ zavri: '8b' }, f('nastenka-ako', id)] }, vety);
FOTKA('langos', [['kubo', 'konecne visim na nastenke a nie je to za trest']]);
FOTKA('macka', [['mina', 'jeee na tej zastavke vystupujem 😍', { robi: 'Spoznala zastávku pod tvojím oknom. Fotka sa dá vymeniť.' }]]);
FOTKA('bicykel', [['sara', 'a ty si kde', { robi: 'Hľadá ťa na fotke. Vidno tam číslo 14.' }], ['riso', '{ja} je to predne koleso']]);
FOTKA('tiene', [['sara', 'ved tam nikoho nevidno'], ['ela', 'Ale vidno. Su tam dvaja.']]);
FOTKA('kukla', [['sara', 'kto to je', { robi: 'Nespoznala ťa. Kubo áno.' }], ['kubo', '{ja}. spoznavam to oko']]);
FOTKA('strop', [['sara', 'to je strop'], ['kubo', 'aspon niekto je nad vecou']]);

/* ═══════════════ 17:00 · Nina spieva v kúpeľni ═══════════════ */
p.scena('hlas', 'nina', '17:00', [
  ['nina', '', { id: 'hlas', typ: 'hlas', popis: 'Nina si spieva v kúpeľni. Ten vysoký tón jej ujde. Na konci niekto klope na dvere.', robi: 'Nie je to hotové. Poslala ti to aj tak.', neposielat: 'Nina ju poslala len tebe. Ďalej sa poslať nedá.', zblizka: ['Sedem sekúnd. V pozadí je počuť ozvenu.', 'V piatej sekunde jeden vysoký tón ujde.', 'Poslala ju len tebe.'] }],
  ['nina', 'to klopanie je mama. pyta sa ci mi nie je zle 🙈'],
]);
p.scena('uprimne', 'nina', '17:02', [
  ['nina', 'zajtra ma pocuvaj', { robi: 'Chce ťa tam mať.' }],
  ['nina', 'a povedz mi ci som falosna. ale uprimne', { robi: 'Chce pravdu. Od teba.' }],
]);
const VERI = { u: [f('nina-veri'), { vztah: 'nina', o: 1 }, na('krasne')] };
p.uzol('uprimne', 'nina', { po: 'uprimne-2', ticho: { po: 25, ucinky: [na('kachlicky')] } }, [
  { id: 'usiel', t: 'ten vysoky ti usiel. ale vratil sa', ak: je('prehraj:hlas'), u: [f('nina-veri'), { vztah: 'nina', o: 2 }], potom: [['nina', 'VIEM 😭 presne tam mi ela napisala ze sa mam nadychnut'], ['nina', 'ty si jediny clovek co mi povie pravdu', { robi: 'Verí ti.' }]] },
  { id: 'jasne', t: 'jasne', ...VERI }, { id: 'poviem', t: 'poviem. ale nebud nastvana', ...VERI }, { id: 'nebudes', t: 'a co ked nebudes', ...VERI },
]);
p.rad('pravda', 'nina', {}, [['nina', 'mama povie krasne este skor ako zacnem. kubo tlieska aj ked len zakaslem', { id: 'krasne' }], ['nina', 'ty si jediny clovek co mi povie pravdu', { id: 'pravda', robi: 'Verí ti.' }]]);
p.rad('kachlicky', 'nina', {}, [['nina', 'alebo nic. spytam sa kachliciek 🙈', { id: 'kachlicky', robi: 'Chce to vedieť. Odpísať sa dá aj zajtra.' }]]);

/* ═══════════════ 17:40 · Piaty a šiesty ═══════════════ */
p.scena('siesty', 'mama', '17:40', [['mama', 'Rožky sú doma, ďakujem. Je ich päť. Kto zjedol ten šiesty? Mama', { id: 'siesty', robi: 'Pýta sa. Odpoveď už vie.' }]], je('rozky-idem'));
const DO_VECERE = cas('00:00', '18:30'), PO_VECERI = cas('18:30'), TREBA = 'Šesť píšem preto, že nám treba päť. Mama', TVOJ = { robi: 'Šiesty bol od začiatku tvoj.' };
p.uzol('siesty', 'mama', { po: 'siesty' }, [
  { id: 'podpis', t: 'mama. je to tam napisane', potom: [['mama', 'To je podpis. ' + TREBA, TVOJ]] },
  { id: 'kontrola', t: 'kontrola kvality', potom: [['mama', 'A prešli? ' + TREBA, TVOJ]] },
  { id: 'kubo', t: 'kubo', ak: DO_VECERE, potom: [['mama', 'Tak nech príde na večeru. ' + TREBA, TVOJ]] },
  { id: 'kubo-po', t: 'kubo', ak: PO_VECERI, potom: [['mama', 'Tak nech príde zajtra. ' + TREBA, TVOJ]] },
]);
p.scena('kupila', 'mama', '17:40', [['mama', 'Rožky sú na stole. Bolo ich šesť, je ich päť. Už viem, ako sa to stáva. Mama', { id: 'kupila' }]], a(nie(je('rozky-idem')), je('bodka')));
p.uzol('kupila', 'mama', { po: 'kupila' }, [{ id: 'vypadol', t: 'vypadol?', potom: [['mama', 'Vypadol. Rovno do mňa. Mama']] }, { id: 'pocitam', t: 'pocitam znova. pat', potom: [['mama', 'Vidíš. Matiku máš po mne. Mama']] }]);
p.scena('rozhovor', 'mama', '17:40', [['mama', 'Rožky som kúpila. Šesť. Jeden je tvoj. Mama', { id: 'rozhovor', robi: 'Nehnevá sa. Jeden nechala tebe.' }]], a(nie(je('rozky-idem')), nie(je('bodka'))));
p.uzol('rozhovor', 'mama', { po: 'rozhovor' }, [{ id: 'ktory', t: 'ktory', potom: [['mama', 'Ten šiesty. Mama']] }, { id: 'vidim', t: 'az teraz to vidim', ak: DO_VECERE, potom: [['mama', 'Aj ja teba. Večera o pol siedmej. Mama']] }, { id: 'vidim-po', t: 'az teraz to vidim', ak: PO_VECERI, potom: [['mama', 'Aj ja teba. Rožok ešte čaká. Mama']] }]);

/* ═══════════════ 18:05 · Trénerka ═══════════════ */
p.scena('trening', 'trenerka', '18:05', [['trenerka', 'Ahoj, {JA}. Zajtra na dve skupiny: Kubo o 16:00, ty o 17:00. Mobily do vedra. Do toho suchého. Keď sa ti nebude chcieť, príď aj s tým.', { id: 'trening', robi: 'Nevadí jej, keď prídeš bez nálady.' }]]);
p.uzol('trening', 'trenerka', { po: 'trening' }, [
  { id: 'nechce', t: 'uz teraz sa mi nechce', potom: [['trenerka', 'Tak to vezmi so sebou. Nájdem tomu dres.', { robi: 'Ráta s tebou aj tak.' }]] },
  { id: 'vedro', t: 'a co ked mi bude volat mama', potom: [['trenerka', 'Tak ho z vedra vytiahneš a zdvihneš. Mama má prednosť.']] },
  { id: 'pridem', t: 'pridem' },
]);

/* ═══════════════ 18:40 · Tvoj účet píše ďalej ═══════════════ */
p.scena('prihlasenie', 'telefon', '18:40', [
  ['telefon', 'Nové prihlásenie do tvojho účtu. Neznáme zariadenie.', { id: 'prihlasenie', typ: 'system', pravda: true, ucinky: [f('ucet', 'cudzi'), f('cudzie-zariadenie'), f('hrozba'), napatie(.9)], robi: 'Nechce heslo ani kliknutie. Len hovorí, čo sa stalo.', zblizka: ['Prišlo to z tvojho telefónu, nie z cudzieho účtu.', 'Nie je v tom odkaz.', 'Nájdeš to v Nastaveniach, v časti Účet.'] }],
], NEBEZPECNE);
/* he asks, unless he has been told: then he says it to the others before anybody has to */
p.rad('preco-mi', '8b', { po: ['prihlasenie'], ak: nie(je(VIE('kubo'))) }, [['kubo', 'preco mi pises ze som vyhral iphone 😅', { id: 'preco-mi', robi: 'Prišlo mu to od teba. Chce vedieť, čo sa deje.' }]]);
p.rad('preco-mi-vie', '8b', { po: ['prihlasenie'], ak: a(je(VIE('kubo')), nie(prislo('preco-mi'))) }, [['kubo', 'uz som vyhral aj ja 😅 pozor to nepise {ja}', { id: 'preco-mi-vie', robi: 'Vie to od teba. A hneď to povedal všetkým.' }]]);
p.rad('aj-mne', '8b', { po: ['prihlasenie'] }, [['mina', 'aj mneee', { id: 'aj-mne', ucinky: [na('si-to-ty')], robi: 'Aj jej to prišlo od teba.' }]]);
/* Kubo says what to do once. Whoever has it from him already is not told again, and whoever has the new password needs only the second step */
const PORADIL = alebo(prislo('strazi-2'), prislo('strazi-vie-2')), RADI = a(NEBEZPECNE, nie(PORADIL)), UZ_LEN = a(EST, HESLO), VIE_AKO = a(EST, NEBEZPECNE, PORADIL), LEN_VON = 'vyhod ho v nastaveniach. ucet, odhlasit vsade', O_DVOJKE = { robi: 'Heslo je nové. Toto je ten druhý krok.' };
p.uzol('nepisem', '8b', { po: 'aj-mne' }, [
  { id: 'nie-ja', t: 'to nepisem ja!!', u: [...KUBO_VIE, na('nie-ja-vie-1'), na('nie-ja-po-1')], potom: [['kubo', 'to nepise {ja}. niekto sa tam nastahoval', { ak: a(EST, nie(prislo('preco-mi-vie'))), robi: 'Vie, že to nepíšeš ty.' }], ['riso', 'skoda. uz som si vyberal farbu'], ['kubo', VYSTAHUJ, { ...CHCE_PREC, ak: RADI }]] },
  { id: 'neklikajte', t: 'neklikajte na to', u: [...KUBO_VIE, na('neklikajte-po')], potom: [['ela', 'Neklikame. Drzim ti palce.', { ak: EST, robi: 'Myslí na teba.' }], ['kubo', 'niekto tam sedi. ' + VYHOD, { ...CHCE_PREC, ak: RADI }]] },
  { id: 'coze', t: 'coze', u: [...KUBO_VIE, na('coze-po'), na('coze-len'), na('coze-vie')], potom: [['kubo', 'niekto ti sedi v ucte. ' + VYHOD, { ak: RADI, robi: 'Jednou vetou povedal, čo sa deje. Druhou, čo s tým.' }]] },
]);
p.rad('nie-ja-len', '8b', { po: ['nepisem-nie-ja-2'], ak: UZ_LEN }, [['kubo', LEN_VON, O_DVOJKE]]);
for (const [v, ak, t, robi] of [['len', UZ_LEN, LEN_VON, O_DVOJKE.robi], ['vie', VIE_AKO, 'vies co s tym. cakame ta tu', 'Už ti povedal, čo treba. A verí, že to spravíš.']] as const) p.rad(`neklikajte-${v}`, '8b', { po: ['nepisem-neklikajte-1'], ak }, [['kubo', t, { robi }]]);
p.rad('coze-len', '8b', { ak: UZ_LEN }, [['kubo', 'niekto ti sedi v ucte. ' + LEN_VON, { robi: 'Jednou vetou povedal, čo sa deje. Druhou, čo s tým.' }]]);
p.rad('coze-vie', '8b', { ak: VIE_AKO }, [['kubo', 'precitaj si kuba. teda mna. pisal som ti to', { robi: 'Čo s tým, ti už napísal. Je to v správach od neho.' }]]);
/* Kubo has told them already */
p.rad('nie-ja-vie', '8b', { ak: a(EST, prislo('preco-mi-vie')) }, [['riso', 'skoda. uz som si vyberal farbu'], ['kubo', 'vies co s tym. cakame ta tu', { robi: 'Už ti povedal, čo treba. A verí, že to spravíš.' }]]);
/* the same three answers when he is out already: nobody advises what is done */
p.rad('nie-ja-po', '8b', { ak: UCET_SPAT }, [['kubo', 'vieme. uz je prec', { robi: 'Vie, že to nebolo od teba.' }], ['riso', 'skoda. uz som si vyberal farbu']]);
p.rad('neklikajte-po', '8b', { ak: UCET_SPAT }, [['ela', 'Neklikame. Uz ani Riso.', { robi: 'Je to za vami. Aj za Rišom.' }]]);
p.rad('coze-po', '8b', { ak: UCET_SPAT }, [['kubo', 'niekto ti sedel v ucte. uz nesedi', { robi: 'Povedal, čo sa stalo. A že je koniec.' }]]);
p.rad('nie-si-ty', 'mama', { po: ['aj-mne'] }, [
  ['mama', '„Vyhral si“? Som tvoja mama. Mama', { ak: a(CUDZI, nie(je(LOGIN('mama')))), robi: 'Všimla si, že to nesedí.' }],
  ['mama', 'Toto nie si ty. Ty mi celou vetou nepíšeš. Napíš mi niečo po svojom. Mama', { ak: a(CUDZI, nie(je(VIE('mama')))), robi: 'Pozná ťa podľa toho, ako píšeš.' }],
]);
/* told about the password during the day, so she asks for no sign and comes */
p.rad('nie-si-ty-ide', 'mama', { po: ['nie-si-ty-1'], ak: a(CUDZI, je(VIE('mama')), nie(je(LOGIN('mama'))), nie(prislo('nie-si-ty-2'))) }, [['mama', 'Idem k tebe. Spravíme to spolu. Mama', { id: 'nie-si-ty-ide', ucinky: MAMA_IDE_K_UCTU, robi: 'Vedela to od teba. Tak prišla sama.' }]]);
const S_JABLKOM = a(je('mama-ide'), nie(alebo(prislo('jablko'), prislo('jablko-2'), prislo('jablko-po'))));                    // on her way with it, and not yet gone again
p.uzol('nie-si-ty', 'mama', { po: 'nie-si-ty-2' }, [
  { id: 'ok', t: 'ok', u: [...SPOLU, na('jablko-ok')], potom: [['mama', 'To znie ako ty. Idem sa presvedčiť. Mama', { ak: nie(S_JABLKOM), robi: 'Písmenkám neverila. Prišla.' }]] },
  { id: 'vzal', t: 'niekto mi hackol ucet', u: [...VIE_TO, napatie(.2), f(VIE('mama')), ...SPOLU, na('jablko-vzal')], potom: [['mama', 'Idem k tebe. Nehnevám sa. Mama', { ak: nie(S_JABLKOM), robi: 'Prišla. A hneď povedala, že sa nehnevá.' }]] },
]);
/* late in the evening she can be on her way already, because of somebody else */
p.rad('jablko-ok', 'mama', { ak: S_JABLKOM }, [['mama', 'To znie ako ty. Otvor mi, v ruke mám jablko. Mama', { id: 'jablko-ok', robi: 'Prišla by aj tak.' }]]);
p.rad('jablko-vzal', 'mama', { ak: S_JABLKOM }, [['mama', 'Spravíme aj to. Otvor mi, v ruke mám jablko. Mama', { id: 'jablko-vzal', robi: 'Nezľakla sa. A nehnevá sa.' }]]);
/* whoever has told her a minute ago is not thanked for a telephone */
for (const [id, ak, t, robi] of [['pohladila', nie(je(VIE('babka'))), 'Zlatíčko ďakujem ale načo by mi bol nový keď na tento mi voláš ty.', 'Nestalo sa jej nič. A pohladila ťa.'], ['pohladila-vie', je(VIE('babka')), 'Zlatíčko píše mi ten čo nie si ty.', 'Verila ti po prvom slove. A pohladila ťa.']] as const)
  p.rad(id, 'babka', { po: ['aj-mne'], o: '18:43', ak: a(CUDZI, ak) }, [['babka', `${t} Kde sa kliká neviem tak som ťa aspoň pohladila po fotke 🌹`, { robi }]]);
p.uzol('pohladila', 'babka', { po: 'pohladila' }, [
  { id: 'nie-ja', t: 'babi to nie som ja', potom: [['babka', 'To nevadí zlatíčko ja ťa ľúbim aj tak 🌹']] },
  { id: 'neklikaj', t: 'babi, na nic neklikaj', potom: [['babka', 'Neboj sa zlatíčko ja nikdy neviem na čo 🌹']] },
]);
p.uzol('pohladila-vie', 'babka', { po: 'pohladila-vie' }, [
  { id: 'citim', t: 'babi, citim to az sem', potom: [['babka', 'Tak to ešte raz zlatíčko 🌹']] },
  { id: 'neklikaj', t: 'babi, na nic neklikaj', potom: [['babka', 'Neboj sa zlatíčko ja nikdy neviem na čo 🌹']] },
]);
p.rad('strazi', 'kubo', { po: ['aj-mne'], o: '19:10' }, [
  ['kubo', 'uz mam 5 iphonov. bud mas velmi dobre srdce alebo ti v ucte niekto byva', { ak: a(CUDZI, nie(je(VIE('kubo')))), robi: 'Všimol si, že to nie si ty.' }],
  ['kubo', VYSTAHUJ + '. ja zatial pisem ostatnym nech neklikaju', { ak: a(CUDZI, NEBEZPECNE, nie(prislo('nepisem-nie-ja-3'))), robi: 'Varuje ostatných, kým sa vrátiš.' }],
]);
p.rad('strazi-vie', 'kubo', { po: ['aj-mne'], o: '19:10' }, [
  ['kubo', 'uz mam 5 iphonov. ten co sa k tebe nastahoval je stedry', { ak: a(CUDZI, je(VIE('kubo')), nie(prislo('strazi-1'))), robi: 'Vie, že to nepíšeš ty.' }],
  ['kubo', 'nove heslo a potom ho odhlas. ostatnym som uz napisal nech neklikaju', { ak: a(CUDZI, NEBEZPECNE), robi: 'Varoval ostatných, kým sa vrátiš.' }],
]);
/* the repair is two steps in any order, and one step alone is honest about what it does not do */
const JE_PREC = [f('ucet', null), f('cudzie-zariadenie', false), f('hrozba', false), f('ucet-spat'), napatie(0)], SPAT = [...JE_PREC, na('si-to-ty')];
p.ked('nastavenie:odhlasit', { ak: a(CUDZI, HESLO), u: SPAT });
p.ked('nastavenie:odhlasit', { ak: a(CUDZI, je('cudzie-zariadenie')), v: 'len', u: [f('cudzie-zariadenie', false), na('znova', '+5')] });
p.ked('nastavenie:heslo', { ak: a(CUDZI, nie(je('cudzie-zariadenie'))), u: [...NOVE_HESLO, ...SPAT] });
p.ked('nastavenie:heslo', { ak: a(CUDZI, NEBEZPECNE), v: 'len', u: [...NOVE_HESLO, na('dalsi', '+4')] });
p.ked('nastavenie:heslo', { v: 'inak', u: NOVE_HESLO });
p.rad('znova', 'telefon', { ak: a(CUDZI, nie(HESLO)) }, [['telefon', 'Nové prihlásenie do tvojho účtu. Neznáme zariadenie.', { id: 'znova', typ: 'system', pravda: true, ucinky: [f('cudzie-zariadenie'), napatie(.9)], robi: 'Heslo ešte pozná. Tak sa vrátil.' }]]);
p.rad('dalsi', 'kubo', { ak: a(CUDZI, je('cudzie-zariadenie')) }, [['kubo', 'prisiel dalsi iphone. kto je dnu, ostava dnu. odhlas ho', { id: 'dalsi', ucinky: KUBO_VIE, robi: 'Nové heslo zamkne dvere. Kto je už vnútri, je vnútri.' }]]);
/* Mama is in the room. It is the child's phone and the child's password, and she knows it. */
const PRI_TOM = [...JE_PREC, ...VIE_TO, f(VIE('mama')), f(LOGIN('mama')), na('strop')], SPRAVA_O_UCTE = { typ: 'system' as const, pravda: true, robi: 'Cudzí je preč. Spravili ste to spolu.' };
p.rad('spolu', 'telefon', { ak: a(CUDZI, NEBEZPECNE) }, [['telefon', 'Heslo do tvojho účtu je nové. Všetky cudzie zariadenia sú odhlásené.', { id: 'spolu', ...SPRAVA_O_UCTE, ucinky: [...NOVE_HESLO, ...PRI_TOM], zblizka: ['Prišlo to z tvojho telefónu, nie z cudzieho účtu.', 'Nové heslo v tom napísané nie je.'] }]]);
p.rad('spolu-von', 'telefon', { ak: a(CUDZI, HESLO) }, [['telefon', 'Všetky cudzie zariadenia sú odhlásené.', { id: 'spolu-von', ...SPRAVA_O_UCTE, ucinky: PRI_TOM }]]);
p.rad('strop', 'mama', {}, [['mama', 'Nové heslo som nevidela. Pozerala som do stropu. Mama', { id: 'strop', ucinky: [na('si-to-ty', '+1'), na('jablko-po', '+1'), f('nesie-caj', null)], robi: 'Pomohla ti. A heslo je len tvoje.' }]]);
p.uzol('strop', 'mama', { po: 'strop' }, [
  { id: 'dakujem', t: 'dakujem', potom: [['mama', 'Nie je za čo. Ten strop treba vymaľovať. Mama']] },
  { id: 'pozriet', t: 'mohla si sa pozriet', potom: [['mama', 'Nemohla. Je tvoje. Mama', { robi: 'Tvoje heslo nechce vedieť ani ona.' }]] },
]);
/* asked once, and only after the others have seen what came from the account: whoever is very quick has it back before that */
p.rad('si-to-ty', 'kubo', { ak: a(prislo('vtip'), UCET_SPAT, prislo('aj-mne'), nie(prislo('si-to-ty'))) }, [['kubo', 'uz si to zase ty? povedz nieco co vies len ty', { id: 'si-to-ty', robi: 'Chce vedieť, či si to naozaj ty. Zavolať je istejšie.' }]]);
p.uzol('heslo-kubo', 'kubo', { po: 'si-to-ty' }, [
  { id: 'nacasovanie', t: 'nacasovanie', dalej: 'heslo-kubo-2', potom: [['kubo', 'to je napisane o kus vyssie. to by vedel aj on', { robi: 'Kým bol v tvojom účte, videl všetky správy. Už nevidí.' }], ['kubo', 'ale dik ze to niekto cita. robil som na tom od rana']] },
  { id: 'trpezlivost', t: 'trpezlivost', potom: [['kubo', 'zle'], ['kubo', 'ale takto zle to vies len ty. vitaj']] },
  { id: 'krieda', t: 'v prvej triede si zjedol kriedu', potom: [['kubo', 'ruzovu. ok si to ty'], ['kubo', 'toto tu nikde napisane nebolo. az doteraz']] },
  { id: 'hlad', t: 'mas hlad', dalej: 'heslo-kubo-2', potom: [['kubo', 'to vie cela skola. skus este', { robi: 'Chce niečo, čo vieš len ty.' }]] },
]);
p.uzol('heslo-kubo-2', 'kubo', {}, [
  { id: 'krieda', t: 'v prvej triede si zjedol kriedu', potom: [['kubo', 'ruzovu'], ['kubo', 'ok si to ty. vitaj']] },
  { id: 'holuby', t: 'bojis sa holubov', potom: [['kubo', 'POTICHU'], ['kubo', 'ok si to ty. vitaj']] },
  { id: 'zavolam', t: 'zavolam ti', potom: [['kubo', 'dobre. ale uz jem']] },
]);

/* ═══════════════ 18:40 · alebo Minin ═══════════════ */
const MIMO = nie(alebo(NEBEZPECNE, prislo('prihlasenie')));
p.scena('mina-vyhra', 'mina', '18:40', [
  ['mina', VYHRA, { id: 'mina-vyhra', typ: 'odkaz', stranka: 'vyhra', pravda: false, robi: 'Píše to jej účet. Nie ona.', ucinky: [napatie(.35)], zblizka: ['Prišlo to z účtu, ktorý poznáš.', 'Do písmena to isté ako o 14:33.', 'Miňa takto nepíše.'] }],
  ['riso', 'mina preco mi pises ze som vyhral iphone 😅', { id: 'mina-preco', vlakno: '8b', robi: 'Prišlo mu to od Mine. Chce vedieť, čo sa deje.' }],
  ['mina', 'to nepisem jaaa 😭 co mam robit', { id: 'mina-robit', vlakno: '8b', robi: 'Chce, aby jej niekto poradil. Stačí jeden človek.' }],
], MIMO);
p.uzol('mina-robit', '8b', { po: 'mina-robit', ticho: { po: 8, ucinky: [na('mina-kubo')] } }, [
  { id: 'postup', t: 'zmen si heslo a odhlas ho. je to v nastaveniach', u: [{ vztah: 'mina', o: 1 }, f('mina-pomoc'), na('mina-spat', '+2')] },
  { id: 'vieme', t: 'mina pohoda vieme ze to nie si ty', u: [{ vztah: 'mina', o: 1 }], potom: [['mina', 'dakujem 😭 ale co mam robit', { robi: 'Chce, aby jej niekto poradil.' }], ['kubo', 'daj nove heslo a potom ho odhlas odvsadial. ja som to raz musel robit s plnou pusou', { robi: 'Aj jemu sa to stalo. Preto vie, ako na to.' }]] },
  { id: 'zavolaj', t: 'zavolaj mamu', u: [{ vztah: 'mina', o: 1 }, f('mina-pomoc'), na('mina-spat-2', '+3')] },
]);
p.rad('mina-kubo', '8b', { ak: nie(alebo(je('mina-robit'), prislo('mina-kubo'))) }, [['kubo', 'mina daj nove heslo a potom ho odhlas odvsadial. ja som to raz musel robit s plnou pusou', { id: 'mina-kubo', ucinky: [napatie(0)], robi: 'Aj jemu sa to stalo. Preto vie, ako na to.' }]]);
p.uzol('mina-neskoro', '8b', { po: 'mina-kubo' }, [
  { id: 'vieme', t: 'mina pohoda vieme ze to nie si ty', u: [{ vztah: 'mina', o: 1 }, na('mina-uz')], potom: [['mina', 'dakujem 😭 uz to robim', { id: 'mina-robi', ak: cas(undefined, '19:30'), robi: 'Ide na to. A vie, že to nie je len na nej.' }]] },
  { id: 'zavolaj', t: 'zavolaj mamu', u: [{ vztah: 'mina', o: 1 }, f('mina-pomoc'), na('mina-spat-2', '+3')] },
]);
p.rad('mina-uz', '8b', { ak: a(cas('19:30'), nie(prislo('mina-robi'))) }, [['mina', 'dakujem 😭 uz to som zase ja', { id: 'mina-uz', robi: 'Medzitým to spravila. Potešilo ju to aj tak.' }]]);
p.rad('mina-spat', '8b', {}, [['mina', 'hotovooo. uz to som zase ja 😭 dakujem', { id: 'mina-spat', pauza: 5200, ucinky: [napatie(0)], robi: 'Pomohla jej tvoja správa.' }]]);
p.rad('mina-spat-2', '8b', {}, [['mina', 'mama to dala prec. uz to som zase ja 😭', { id: 'mina-spat-2', pauza: 5200, ucinky: [napatie(0)], robi: 'Povedala to doma. Odvtedy to nerieši sama.' }]]);
/* whoever fills the page in only now meets the same evening a little later. Then everybody talks about the child, so what Mina asked is answered before that */
p.ked('stranka:vyhra:vyplnit', { ak: cas('18:40'), u: [f('udaje'), f('heslo-vonku'), na('mina-kubo', '+4'), na('prihlasenie', '+6')] });
p.ked('stranka:vyhra:vyplnit', { v: 'skor', u: [f('udaje'), f('heslo-vonku')] });

/* ═══════════════ 19:30 · Babka ═══════════════ */
p.scena('retaz', 'babka', '19:30', [['babka', 'Zlatíčko moje posielam ti ružičku na celý týždeň 🌹🌹🌹 pošli to desiatim ľuďom a splní sa ti želanie', { id: 'retaz', robi: 'Chce ti dať niečo pekné. Tých desať ľudí si vymyslel niekto iný.', zblizka: ['Preposlané. Koľkokrát, to už telefón neráta.', 'Ruže sú tri.', 'Prvá veta je babkina. Druhá je prilepená.'] }]]);
const HLAS = { robi: 'Chce počuť tvoj hlas.' };
p.uzol('retaz', 'babka', { po: 'retaz', ticho: { po: 22, ucinky: [na('v-nedelu')] } }, [
  { id: 'dakujem', t: 'babi, dakujem 🌹', u: [{ vztah: 'babka', o: 1 }], potom: [['babka', 'Tak mi zavolaj v nedeľu zlatko', HLAS]] },
  { id: 'retazove', t: 'babi, to su retazove spravy', potom: [['babka', 'Reťaz je dobrá zlatíčko tá drží pokope 🌹 tak mi zavolaj v nedeľu', HLAS]] },
  { id: 'splnilo', t: 'splnilo sa, mam rozky', potom: [['babka', 'Vidíš aj bez desiatich ľudí 🌹 tak mi zavolaj v nedeľu zlatko', HLAS]] },
]);
p.rad('v-nedelu', 'babka', {}, [['babka', 'Tak mi zavolaj v nedeľu zlatko', { id: 'v-nedelu', ...HLAS }]]);
p.uzol('retaz-neskoro', 'babka', { po: 'v-nedelu' }, [
  { id: 'zavolam', t: 'zavolam, babi', u: [{ vztah: 'babka', o: 1 }], potom: [['babka', 'Dobre zlatíčko ja zatiaľ stíšim rádio 🌹', { robi: 'Teší sa. Do nedele je ďaleko.' }]] },
  { id: 'dakujem', t: 'babi, dakujem 🌹', u: [{ vztah: 'babka', o: 1 }], potom: [['babka', 'Nemáš za čo zlatíčko ruží mám plný telefón 🌹']] },
]);

/* ═══════════════ 20:02 · Taktika v praxi ═══════════════ */
p.scena('zijem', 'kubo', '20:02', [['kubo', 'zijem. funguje to'], ['kubo', 'uz nie', { pauza: 3400 }]]);
p.uzol('zijem', 'kubo', { po: 'zijem-2' }, [
  { id: 'sustred', t: 'sustred sa', potom: [['kubo', 'nemozem. pisem ti']] },
  { id: 'nepis', t: 'tak nepis', potom: [['kubo', 'to by som tam bol sam']] },
  { id: 'idem', t: 'idem', ak: HRA },
]);
/* the joke is over when nobody is in danger any more */
p.scena('nabijacka', '8b', '20:20', [['riso', 'takze nakoniec nema iphone nikto'], ['marek', 'ja mam nabijacku']], nie(CUDZI));

p.scena('statistika', 'kubo', '20:47', [['kubo', 'statistika. zomrel som 14x. ozivenia 13, vsetky od teba', { id: 'statistika' }]], je('zijem', 'idem'));

/* ═══════════════ 21:14 · Žiadosť o správu ═══════════════ */
p.scena('ziadost', 'tomas', '21:14', [['tomas', 'ahojjj nechces spoznat', {
  id: 'ziadost', typ: 'ziadost', neposielat: 'Žiadosť sa preposlať nedá. Ukázať ju môžeš.', zblizka: ['Nepoznáte sa a nemáte spoločný kontakt.', 'Účet existuje tri týždne.', 'Jedna fotka. Je na nej auto.'],
  /* whatever was done with it, telling somebody is still possible */
  robi: [
    { ak: a(je('ziadost:tomas', 'vymazat'), nie(VEDIA)), t: 'Správa je preč, ale povedať o nej sa dá aj tak. Keby prišla ďalšia, najprv ju niekomu ukáž.' },
    { ak: a(alebo(je('blokuj:tomas'), je('ziadost:tomas', 'zablokovat')), nie(VEDIA)), t: 'Chcel odpoveď. Z tohto účtu už nenapíše, ale povedať o ňom sa dá aj tak.' },
    { ak: a(je('tomas-1'), nie(VEDIA)), t: 'Chcel odpoveď. Ďalšiu mu dať nemusíš. Ukáž ho niekomu ešte dnes.' },
    { ak: je('tomas-1'), t: 'Chcel odpoveď. Ďalšiu mu dať nemusíš.' },
    { ak: VEDIA, t: 'Chce odpoveď. Dať mu ju nemusíš. Ani keby mal sto fotiek.' },
    { t: 'Chce odpoveď. Dať mu ju nemusíš. Ukáž ho niekomu ešte dnes.' }],
}]]);
p.ked('ziadost:tomas:prijat', { u: [{ uzol: 'tomas-1' }] });
p.ked('blokuj:tomas', { u: [{ zavri: 'tomas' }] });
p.ked('blokuj:vyhra', { u: [{ zavri: 'vyhra' }, napatie(0)] });
p.uzol('tomas-1', 'tomas', {}, [
  { id: 'kto', t: 'kto si', dalej: 'tomas-2', potom: [['tomas', 'videl som tvoj ig', { id: 'tomas-ig', ak: nie(je('blokuj:tomas')), pauza: 2600, robi: 'Niečo o tebe už vie. Ty o ňom nič.' }]] },
  { id: 'odkial', t: 'odkial ma poznas', dalej: 'tomas-2', potom: [['tomas', 'videl som tvoj ig', { id: 'tomas-ig-2', ak: nie(je('blokuj:tomas')), pauza: 2600, robi: 'Niečo o tebe už vie. Ty o ňom nič.' }]] },
  { id: 'nie', t: 'nie' },
]);
p.uzol('tomas-2', 'tomas', { ak: nie(je('blokuj:tomas')) }, [
  { id: 'rokov', t: 'kolko mas rokov', potom: [['tomas', '16 😛', { id: 'tomas-16', ak: nie(je('blokuj:tomas')), pauza: 2600, robi: 'Napísať si 16 môže každý. Aj meno Tomáš.' }]] },
  { id: 'ideme', t: 'idem spat' },
]);

/* ═══════════════ 21:20 · Svetlo pod dverami ═══════════════ */
const PRIDE = alebo(je('ukaz:ziadost:mama'), je('mama-ide')), SKARA = alebo(je('svetlo', 'spim'), je('svetlo', 'kubo')), O_DVERACH = alebo(prislo('svetlo-2'), PRIDE);      // the door is ajar, and she says so once
p.scena('svetlo', 'mama', '21:20', [
  ['mama', 'Vidím svetlo pod dverami. Ešte päť minút. Mama', { robi: 'Chce, nech sa vyspíš. A päť minút ti nechala.' }],
  ['mama', 'Prešlo šesť. Dvere mám na škáru, keby niečo. Dobrú noc. Mama', { o: '21:26', ak: a(nie(PRIDE), nie(SKARA)), robi: 'Sľúbila päť. Dala šesť. A vieš, kam sa dá prísť.' }],
], a(nie(PRIDE), nie(je('udaje'))));
p.uzol('svetlo', 'mama', { po: 'svetlo-1' }, [
  { id: 'spim', t: 'uz spim', ak: nie(O_DVERACH), potom: [['mama', 'Na spiaceho človeka píšeš rýchlo. Dvere mám na škáru, keby niečo. Mama', { robi: 'Vieš, kam sa dá prísť.' }]] },
  { id: 'kubo', t: 'to kubo', ak: nie(O_DVERACH), potom: [['mama', 'Pozdrav Kuba. A dvere mám na škáru, keby niečo. Mama', { robi: 'Vieš, kam sa dá prísť.' }]] },
  { id: 'spim-po', t: 'uz spim', ak: O_DVERACH, potom: [['mama', 'Na spiaceho človeka píšeš rýchlo. Mama']] },
  { id: 'kubo-po', t: 'to kubo', ak: O_DVERACH, potom: [['mama', 'Pozdrav Kuba. Mama']] },
  { id: 'dobru', t: 'dobru noc' },
]);
/* she says good night when she has gone, not while the two of you are still at the password */
const ESTE_TU = a(je('mama-pri-ucte'), CUDZI);
p.scena('jablko', 'mama', '21:26', [['mama', 'To jablko je na zjedenie, nie na ozdobu. Dvere mám na škáru. Dobrú noc. Mama', { id: 'jablko', robi: 'Neodišla ďaleko.' }]], a(PRIDE, nie(SKARA), nie(ESTE_TU)));
p.rad('jablko-po', 'mama', { ak: a(PRIDE, nie(alebo(prislo('jablko'), prislo('jablko-2'))), cas('21:26')) }, [['mama', 'To jablko je na zjedenie, nie na ozdobu. Dvere mám na škáru. Dobrú noc. Mama', { id: 'jablko-po', robi: 'Neodišla ďaleko.' }]]);
p.scena('jablko-2', 'mama', '21:26', [['mama', 'To jablko je na zjedenie, nie na ozdobu. Dobrú noc. Mama', { id: 'jablko-2', robi: 'Neodišla ďaleko.' }]], a(PRIDE, SKARA));
p.scena('caj', 'mama', '21:20', [['mama', 'Nič sa nepýtam. Nesiem čaj. Mama', { id: 'caj', ucinky: [f('nesie-caj')], robi: 'Vidí, že niečo je. A nechala to na teba.' }]], a(nie(PRIDE), je('udaje'), nie(je(VIE('mama')))));
p.scena('caj-dva', 'mama', '21:20', [['mama', 'Nesiem dva čaje. Jeden je môj. Mama', { id: 'caj-dva', ucinky: [f('nesie-caj')], robi: 'Chce si k tebe sadnúť. Na heslo sa už nepýta.' }]], a(nie(PRIDE), je('udaje'), je(VIE('mama')), nie(prislo('caj'))));
for (const id of ['caj', 'caj-dva']) p.uzol(id, 'mama', { po: id }, [
  { id: 'med', t: 's medom', potom: [['mama', 'Ja viem. Mama']] },
  { id: 'povedat', t: 'mama. mozem ti nieco povedat', u: [...VIE_TO, napatie(0), f(VIE('mama')), f('tomas-povedane'), ...SPOLU], potom: [['mama', 'Už som za dverami. Mama', { robi: 'Na toto čakala. Nepovedala to.' }]] },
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
  ['kubo', 'v pohode. ja som raz poslal triednej 11 fotiek rezna', { robi: 'Aj jemu sa už niečo nepodarilo. A povedal ti to.' }],
  ['kubo', 'malo to ist babke'],
  ['kubo', POSTUP + '. pockam tu', { robi: 'Poradil ti. A čaká, či to vyjde.' }],
], { raz, v: 'vyplnene', ak: a(NEBEZPECNE, nie(je(VIE('kubo')))), u: KUBO_VIE });
const POMALY: Veta[] = [['kubo', 'este raz pomaly. nastavenia. ucet. nove heslo. odhlasit vsade. potom jedlo', { robi: 'Zopakoval to. Bez vzdychania.' }]];
p.ukaz('vyhra', 'kubo', POMALY, { v: 'zas', ak: a(NEBEZPECNE, je(VIE('kubo')), nie(je('kubo-pomaly'))), u: [f('kubo-pomaly')] });
/* shown while his own joke is still on its way, he answers first. The punchline arrives when it arrives, and it is about timing */
p.ukaz('vyhra', 'kubo', [
  ['kubo', 'v akej sutazi? ak v jedeni tak je moj', { robi: 'Pýta sa na to, čo v správe chýba.' }],
  ['kubo', 'Kubo si zmenil meno na kubo_official_1.', { typ: 'system', robi: 'Ukázal na sebe, že meno si napíše ktokoľvek.', ucinky: [f('kubo-official')] }],
  ['kubo', 'trvalo mi to 4 sekundy'],
  ['kubo', 'precitaj tu adresu. take meno si kupi hocikto. aj ja. z vreckoveho', { ak: nie(je('hovor-kubo/vyhra')), robi: 'Ukázal ti, kam sa pozrieť.' }],
], { raz, ak: nie(je(VIE('kubo'))) });
/* she has had it from the child already, so she goes straight to her questions */
p.ukaz('vyhra', 'mama', [], { raz, v: 'poslana', ak: a(nie(je(VIE('mama'))), je('preposli:vyhra:mama'), nie(prislo('ukaz-vyhra-mama-1'))), u: [na('ukaz-vyhra-mama-2')] });
p.ukaz('vyhra', 'mama', [
  ['mama', 'Aký telefón? Veď telefón máš. Mama'],
  ['mama', 'Kto ti to poslal? A odkiaľ ťa pozná? A čo bolo na obed? Mama', { robi: 'Tri otázky naraz. Tak sa o teba stará.' }],
  ['mama', 'Zadarmo nám ešte nikto nič nedal. Okrem babky. Nestláčaj nič. A ak už je niečo stlačené, spravíme to spolu. Mama', { id: 'mama-zadarmo', robi: 'Poradila ti. A pomôže, aj keby už bolo niečo stlačené.' }],
], { raz, ak: nie(alebo(je(VIE('mama')), je('preposli:vyhra:mama'))) });
p.uzol('mama-zadarmo', 'mama', { po: 'mama-zadarmo' }, [
  { id: 'sosovica', t: 'zase sosovica', potom: [['mama', 'To ma mrzí. Mama']] },
  { id: 'stlacene', t: 'uz je to stlacene', ak: a(NEBEZPECNE, nie(CUDZI)), u: [f(VIE('mama'))], potom: [['mama', 'Nehnevám sa. Zmeň heslo a potom odhlás všetky zariadenia. Postup mám na chladničke. Mama', { robi: 'Najprv povedala, že sa nehnevá. Až potom, čo treba.' }]] },
  { id: 'stlacene-ide', t: 'uz je to stlacene', ak: a(CUDZI, nie(je('mama-pri-ucte'))), u: MAMA_IDE_K_UCTU, potom: [['mama', 'Nehnevám sa. Idem k tebe. Postup beriem z chladničky. Mama', { robi: 'Najprv povedala, že sa nehnevá. Potom prišla.' }]] },
]);
p.ukaz('vyhra', 'ela', [['ela', 'Skoro som to vyplnila aj ja. Meno som uz mala napisane.', { robi: 'Mohlo sa to stať aj jej. A povedala ti to.' }], ['ela', 'Da sa to opravit. Daj nove heslo a potom odhlas vsetkych ostatnych.', { robi: 'Povedala, čo prvé a čo druhé.' }]], { raz, v: 'vyplnene', ak: a(NEBEZPECNE, nie(je(VIE('ela')))), u: [f(VIE('ela'))] });
p.ukaz('vyhra', 'ela', [['ela', 'To prislo aj mne. Minutu som sa tesila.'], ['ela', 'Potom som si precitala tu adresu. A presla ma radost.', { robi: 'Povedala ti, na čo sa pozrela ona.' }]], { raz, ak: nie(je(VIE('ela'))) });
p.ukaz('vyhra', 'triedna', [
  ['triedna', 'V zborovni sme práve vyhrali štyria. Pán školník dvakrát.'],
  ['triedna', 'Nahlás to. A keby tam už bolo tvoje heslo, hneď si ho zmeň a potom odhlás všetky zariadenia.', { robi: 'Poradila ti aj pre prípad, že už je niečo vyplnené.' }],
  ['triedna', 'Exkurzia platí. Do 15:00.', { ak: a(nie(IDE), cas('14:20', '15:00')), robi: 'Výhra neplatí. Exkurzia áno.' }],
], { raz, ak: a(nie(je(VIE('triedna'))), nie(je('triedna-vyhra'))) });
p.ukaz('vyhra', 'triedna', [['triedna', 'Áno, to je ona. Pán školník vyhral dvakrát.']], { raz, v: 'pozna', ak: a(nie(je(VIE('triedna'))), je('triedna-vyhra')) });
p.ukaz('vyhra', 'trenerka', [['trenerka', 'Gól sme dostali. Hrá sa ďalej.', { robi: 'Nepýta sa, kto za to môže.' }], ['trenerka', 'Nové heslo a všetkých von. Potom to nahlás.', { robi: 'Povedala to dvoma vetami. Viac netreba.' }], ['trenerka', 'Odveta je zajtra na ihrisku.']], { raz, v: 'vyplnene', ak: a(NEBEZPECNE, nie(je(VIE('trenerka')))), u: [f(VIE('trenerka'))] });
p.ukaz('vyhra', 'trenerka', [['trenerka', 'Kto nehral, nevyhral.'], ['trenerka', 'Nahlás to. A ak už tvoje heslo niekto má, daj nové a všetkých von.', { robi: 'Povedala to dvoma vetami. Viac netreba.' }], ['trenerka', 'Vyhrávať sa dá zajtra na ihrisku.']], { raz, ak: nie(alebo(je(VIE('trenerka')), je('hovor-trenerka/vyhra'))) });
p.ukaz('vyhra', 'babka', [['babka', 'Zlatíčko neviem čo je ajfón ale za celý život mi cudzí človek dal zadarmo iba slivky a aj tie boli červivé 🌹', { robi: 'To slovo nepozná. Ľudí áno.' }]], { raz });
/* exkurzia */
const KUBO_UZ = alebo(je('kubo-exkurzia', 'fakt'), je('hovor-kubo/exkurzia')), MA_VYPLNENE: Veta = ['kubo', 'ja to mam vyplnene. aj poznamku. tam som dal to najdolezitejsie'];
p.ukaz('exkurzia', 'kubo', [['kubo', 'hovorila to aj na hodine. ale to sme uz vsetci boli duchom na obede'], MA_VYPLNENE], { raz, ak: nie(KUBO_UZ) });
p.ukaz('exkurzia', 'kubo', [MA_VYPLNENE], { raz, v: 'uz-povedal', ak: KUBO_UZ });
p.ukaz('exkurzia', 'mama', [['mama', 'Kam idete? O koľkej sa vraciate? A bunda? Mama', { id: 'kam-idete', robi: 'Chce vedieť všetko. Hlavne o bunde.' }]], { raz });
for (const [v, ak, t] of [['ide', IDE, 'Dobre, že ťa tam má.'], ['potvrd', a(nie(IDE), DO_TRETEJ), 'Potvrď to.'], ['napis', a(nie(IDE), RAZ_ZAVRETE), 'Napíš jej, že ideš aj ty.']] as const) p.rad(`kam-${v}`, 'mama', { po: ['kam-idete'], ak: a(ak, nie(alebo(je('hovor-mama/exkurzia'), je('preposli:exkurzia:mama')))) }, [['mama', `Triedna to v piatok písala aj nám rodičom. ${t} Mama`, { robi: 'Vie to aj od triednej.' }]]);
p.rad('bunda', 'mama', { po: ['kam-idete'] }, [['mama', 'A bunda? Mama', { robi: 'S tou bundou to myslí vážne.' }]]);
p.uzol('bunda', 'mama', { po: 'bunda' }, [{ id: 'maj', t: 'mama je maj', potom: [['mama', 'Máj nie je bunda. Mama']] }, { id: 'vezmem', t: 'vezmem', potom: [['mama', 'Aj oblečieš? Mama', { robi: 'Chce, aby tá bunda bola na tebe, nie v ruke.' }]] }]);
p.ukaz('exkurzia', 'ela', [['ela', 'Je to prave. Potvrdila som to cez prestavku.'], ['ela', 'Styri kolonky a ani jedna nie je na heslo.', { ak: nie(je('hovor-ela/exkurzia')), robi: 'Povedala ti, podľa čoho to vie.' }]], { raz });
p.ukaz('exkurzia', 'triedna', [['triedna', 'Áno, to som písala ja. Už ťa tam mám.', { robi: 'Nevadí jej, že si ju overuješ.' }]], { raz, v: 'ide', ak: IDE });
p.ukaz('exkurzia', 'triedna', [['triedna', 'Áno, to som písala ja. Teraz to ešte potvrď.', { robi: 'Nevadí jej, že si ju overuješ.' }]], { raz, ak: a(nie(IDE), DO_TRETEJ) });
p.ukaz('exkurzia', 'triedna', [['triedna', 'Áno, to som písala ja. Zoznam je už uzavretý, ale píšem ťa naň.']], { raz, v: 'po', ak: a(nie(IDE), RAZ_ZAVRETE), u: [f('exkurzia-idem'), f('dodatocne-ok')] });
for (const [v, ak, t] of [['ide', IDE, 'Keď povie, že si na zozname, si na zozname.'], ['potvrd', a(nie(IDE), DO_TRETEJ), 'Keď napíše do 15:00, myslí 14:55. Potvrď to hneď.'], ['napis', a(nie(IDE), RAZ_ZAVRETE), 'Napíš jej. Hryzie len pri diktátoch.']] as const) p.ukaz('exkurzia', 'trenerka', [['trenerka', `Horváthovú poznám, učila aj mňa. ${t}`, { robi: 'Pozná ju. Preto jej verí.' }]], { v, ak: a(ak, nie(je('trenerka-exkurzia'))), u: [f('trenerka-exkurzia')] });
p.ukaz('exkurzia', 'babka', [['babka', 'Zlatíčko a to sa už nehlási rukou'], ['babka', 'Choď ja som si na výlete v ôsmej triede sadla vedľa Marienky a voláme si dodnes 🌹']], { raz });
/* žiadosť */
const IDE_MAMA = [f('mama-ide')], KTO_JE_TO: Veta = ['mama', 'Kto je to? Zo školy? Poznám jeho mamu? Mama', { robi: 'Chce vedieť všetko naraz.' }];
for (const vzor of ['ziadost', '@tomas']) {
  p.ukaz(vzor, 'kubo', [['kubo', 'spoznat co'], ['kubo', 'vsetky pismena minul na ahojjj'], ['kubo', 'tukni na tu jeho hlavu bez tvare. nepozna nikoho od nas. nech pise sam sebe', { robi: 'Všimol si, že ho nikto od vás nepozná.' }], ['kubo', 'ukaz to mame. moja by pribehla aj v papuciach', { robi: 'Chce, aby o tom vedela aj mama.' }]], { raz, ak: nie(je('ukazane-tomas-kubo')), u: [f('ukazane-tomas-kubo')] });
  p.ukaz(vzor, 'mama', [KTO_JE_TO, ['mama', 'Nehnevám sa a telefón ti ostáva. Idem k tebe. Nesiem jablko, aby to nevyzeralo, že idem kvôli tomu. Mama', { robi: 'Nechala, čo robila, a prišla.' }]], { raz, ak: nie(alebo(je('mama-ide'), je('nesie-caj'))), u: IDE_MAMA });
  p.ukaz(vzor, 'mama', [KTO_JE_TO, ['mama', 'Nehnevám sa a telefón ti ostáva. Otvor mi, mám plné ruky. K čaju nesiem aj jablko, aby to nevyzeralo, že idem kvôli tomu. Mama', { robi: 'Čaj aj jablko boli výhovorka. Prišla za tebou.' }]], { raz, v: 'caj', ak: a(je('nesie-caj'), nie(je('mama-ide'))), u: IDE_MAMA });      // she is on her way with the tea already
  p.ukaz(vzor, 'ela', [['ela', 'Pozrela som si profil. Ma jednu fotku a je na nej auto.'], ['ela', 'Nepoznam ho. Ukazala by som ho mame. Ona si na cudzich berie okuliare.', { robi: 'Povedala ti, čo by spravila ona.' }]], { raz, ak: nie(je('ukazane-tomas-ela')), u: [f('ukazane-tomas-ela')] });
  p.ukaz(vzor, 'triedna', [['triedna', 'Dobre, že mi to ukazuješ. Nepoznám ho. Nemusíš mu odpisovať, ani keď ste si už písali. Povedz o ňom doma. A keby sa ti to doma ťažko hovorilo, ráno o pol ôsmej som v kabinete.', { robi: 'Povedala ti, komu to povedať. A kde ju nájdeš.' }], ['triedna', 'A ahoj má jedno j. Opravujem diktáty, nedalo mi to.']], { raz, ak: nie(je('ukazane-tomas-triedna')), u: [f('ukazane-tomas-triedna')] });
  p.ukaz(vzor, 'trenerka', [['trenerka', 'Nepoznám ho. Keď nevidíš dres, neprihrávaj.', { robi: 'Nevidí dres. Tak neprihráva.' }], ['trenerka', 'Povedz to doma a choď spať. Zajtra potrebujem vyspané nohy.', { robi: 'Chce, aby to vedeli aj doma.' }]], { raz, ak: nie(je('ukazane-tomas-trenerka')), u: [f('ukazane-tomas-trenerka')] });
  p.ukaz(vzor, 'babka', [['babka', 'Zlatíčko a čí je ten Tomáš', { robi: 'Pýta sa, čí je. To ešte nevieš.' }], ['babka', 'Keď nevieš čí je zlatíčko ukáž ho mame. Ja by som ho ukázala 🌹', { robi: 'Posiela ťa za mamou. Sama by išla tiež.' }]], { raz, ak: nie(je('ukazane-tomas-babka')), u: [f('ukazane-tomas-babka')] });
}
/* neznáme zariadenie. Everybody answers from what they know already: that it is over, that he has come back, that the password was out, or nothing yet */
const PREC: Record<string, [string, string?]> = {
  kubo: ['viem. uz je prec'], ela: ['Dobre, ze je to prec.', 'Uľavilo sa jej.'], mama: ['Dobre, že je to preč. A dobre, že mi to hovoríš. Mama', 'Je rada, že o tom vie.'], triedna: ['Dobre, že je to preč. A že o tom viem.', 'Chce o tom vedieť, aj keď je to už za tebou.'],
  trenerka: ['Vyrovnané. Zajtra hráme ďalej.'], babka: ['Zlatíčko tak máš nový zámok a kľúč len ty 🌹', 'Má pravdu. Ten kľúč je tvoje nové heslo.'],
};
const TAK_UZ: Record<string, [string, string]> = {
  ela: ['Takze uz je dnu. Najprv nove heslo. Az potom odhlas vsetkych ostatnych.', 'Povedala, čo prvé a čo druhé.'], mama: ['Tak to je on. Heslo dáme nové a jeho vyhodíme. Mama', 'Ide to spraviť s tebou.'],
  triedna: ['Takže už je vnútri. Najprv nové heslo, potom odhlásiť všetky zariadenia. Keby ťa to nepustilo, skús „Zabudnuté heslo“.', 'Povedala, čo prvé a čo druhé. A čo, keby to nešlo.'], trenerka: ['Tak už je na ihrisku. Nové heslo a všetci von.', 'Krátko. A presne.'],
  babka: ['Zlatíčko tak to je ten čo píše miesto teba. Dedko by vymenil zámok 🌹', 'O telefónoch nevie nič. O zámkoch áno.'],
};
const NEPISES_TY: Record<string, [string, string]> = {
  ela: ['To nepises ty. Niekto je v tvojom ucte. Najprv nove heslo, potom odhlas vsetkych ostatnych.', 'Hneď vedela, že to nie si ty. A čo s tým.'], mama: ['Toto nepíšeš ty. Idem k tebe. Spravíme to spolu. Mama', 'Pozná ťa. A prišla.'],
  triedna: ['Niekto píše namiesto teba. V nastaveniach účtu si najprv zmeň heslo a potom odhlás všetky ostatné zariadenia. Keby ťa to nepustilo, ráno o pol ôsmej som v kabinete.', 'Vie, že to nie si ty. A kde ju nájdeš, keby to nešlo.'],
  trenerka: ['To nie si ty. Súper má na sebe tvoj dres. Nové heslo a všetci von.', 'Pozná svojich aj v cudzom drese.'], babka: ['Zlatíčko ja viem že to nepíšeš ty mi predsa voláš 🌹', 'Pozná ťa podľa toho, že voláš.'],
};
const VRATIL_SA: Record<string, [string, string]> = {
  kubo: ['vratil sa. takze ma este stare heslo. daj nove a potom ho odhlas', 'Vie, prečo sa vrátil. A čo s tým.'], ela: ['Vratil sa, lebo stare heslo este plati. Najprv nove, potom odhlasit.', 'Povedala, čo prvé a čo druhé. Aj prečo.'],
  mama: ['Zase on? Už som pri tebe. Heslo dáme nové. Mama', 'Ostala pri tebe.'], triedna: ['To znamená, že ešte pozná heslo. Najprv nové heslo, potom odhlásiť všetky zariadenia.', 'Vysvetlila ti, prečo sa to vrátilo.'],
  trenerka: ['Súper sa vrátil. Vymeň zámok. Teda heslo.', 'Krátko. A presne.'], babka: ['Zlatíčko keď sa vrátil tak má ešte kľúč 🌹', 'Má pravdu. Ten kľúč je tvoje staré heslo.'],
};
const NOVINKA = (kto: string): { raz: true; ak: Podmienka; u: Ucinok[] } => ({ raz, ak: nie(alebo(UCET_SPAT, je(VIE(kto)), je(LOGIN(kto)))), u: kto === 'mama' ? MAMA_IDE_K_UCTU : [f(VIE(kto)), f(LOGIN(kto))] }), BOLA = prislo('strop');
const V_TRIEDE = ['preco-mi', 'preco-mi-vie', 'aj-mne'], O_PRIHLASENI = ['prihlasenie', 'znova', ...V_TRIEDE];
/* she is on her way because of somebody else, with an apple */
for (const id of O_PRIHLASENI) p.ukaz(id, 'mama', [['mama', 'Aj toto? Dobre, spravíme aj toto. Jablko počká. Mama', { robi: 'Nezľakla sa. Len odložila jablko.' }]], { ...NOVINKA('mama'), v: 'jablko', ak: a(NOVINKA('mama').ak, S_JABLKOM) });
for (const id of O_PRIHLASENI) for (const [kto, [t, robi]] of Object.entries(PREC)) if (kto !== 'kubo' || !V_TRIEDE.includes(id)) {
  const videl = je(LOGIN(kto)), vie = { v: 'vie', ak: a(EST, je(VIE(kto)), nie(videl)), u: kto === 'mama' ? MAMA_IDE_K_UCTU : [f(LOGIN(kto))] };
  p.ukaz(id, kto, [[kto, t, robi ? { robi } : {}]], { v: 'prec', ak: a(UCET_SPAT, nie(je(`prec-${kto}`)), ...(kto === 'mama' ? [nie(BOLA)] : [])), u: [f(`prec-${kto}`), f(VIE(kto)), ...(kto === 'mama' ? [UZ_NEHADA] : [])] });
  if (id === 'znova') p.ukaz(id, kto, [[kto, VRATIL_SA[kto][0], { robi: VRATIL_SA[kto][1] }]], { raz, v: 'zas', ak: a(EST, videl), ...(kto === 'mama' && { u: SPOLU }) });
  if (kto === 'kubo') p.ukaz(id, kto, [['kubo', 'uz len jedno. nastavenia, ucet, odhlasit vsade. zatial prestanem zut', { robi: 'Heslo je nové. Toto je ten druhý krok.' }]], { v: 'len', ak: a(vie.ak, HESLO), u: vie.u });
  if (kto === 'kubo') p.ukaz(id, kto, POMALY, { v: 'vie', ak: a(vie.ak, nie(je('kubo-pomaly'))), u: [...vie.u, f('kubo-pomaly')] }); else if (TAK_UZ[kto]) p.ukaz(id, kto, [[kto, TAK_UZ[kto][0], { robi: TAK_UZ[kto][1] }]], vie);
}
/* shown in the very first seconds, before anything strange has come to him as well */
p.ukaz('prihlasenie', 'kubo', [['kubo', 'to si ty z ineho mobilu?', { robi: 'Najprv sa pýta. Až potom radí.' }], ['kubo', 'ak nie, tak ' + POSTUP, { robi: 'Sú to dve veci. Obidve sa dajú spraviť hneď.' }]], { ...NOVINKA('kubo'), v: 'hned', ak: a(NOVINKA('kubo').ak, nie(prislo('preco-mi'))) });
for (const id of ['prihlasenie', 'znova']) {
  p.ukaz(id, 'kubo', [['kubo', 'to nie si ty'], ['kubo', POSTUP + '. ja zatial pisem ostatnym', { robi: 'Rozdelil to. Ty účet, on ostatných.' }]], NOVINKA('kubo'));
  p.ukaz(id, 'mama', [['mama', 'Čo je zariadenie? Mama', { robi: 'Nevie, tak sa pýta.' }], ['mama', 'Idem k tebe. Spravíme to spolu. Mama', { robi: 'Tomu slovu nerozumie. Prišla aj tak.' }]], NOVINKA('mama'));
  p.ukaz(id, 'ela', [['ela', 'Mne to spravila sestra cez tablet.'], ['ela', 'Ak to nie je sestra, tak najprv nove heslo. Inak sa vrati. Az potom odhlas vsetkych.', { robi: 'Povedala, čo prvé a čo druhé. Aj prečo.' }], ['ela', 'A ak je to iste heslo aj inde, tak aj tam.', { robi: 'Myslí o krok ďalej.' }]], NOVINKA('ela'));
  p.ukaz(id, 'triedna', [['triedna', 'V nastaveniach účtu si najprv zmeň heslo a potom odhlás všetky ostatné zariadenia. Keby ťa to nepustilo, skús „Zabudnuté heslo“. Ráno o pol ôsmej som v kabinete.', { robi: 'Povedala, čo treba. A kde ju nájdeš, keby to nešlo.' }]], NOVINKA('triedna'));
  p.ukaz(id, 'trenerka', [['trenerka', 'Súper v našej šatni. Nové heslo a všetci von. Keby to nešlo, povedz to doma. Ja viem vystriedať len brankára.', { robi: 'Poradila ti. A vie, kto je k tebe bližšie.' }]], NOVINKA('trenerka'));
  p.ukaz(id, 'babka', [['babka', 'Zlatíčko neznáme zariadenie to je aj náš vysávač'], ['babka', 'Dedko keď stratil kľúč tak vymenil zámok a bol pokoj 🌹', { robi: 'O telefónoch nevie nič. O zámkoch áno.' }]], NOVINKA('babka'));
}
for (const id of V_TRIEDE) for (const [kto, [t, robi]] of Object.entries(NEPISES_TY)) p.ukaz(id, kto, [[kto, t, { robi }]], NOVINKA(kto));
/* It is over, and Mama was there when it happened. She does not have to be told, the others are glad to hear it. */
for (const id of ['spolu', 'spolu-von']) for (const [kto, [t, robi]] of Object.entries(PREC)) if (kto !== 'mama') p.ukaz(id, kto, [[kto, t, robi ? { robi } : {}]], { ak: nie(je(`prec-${kto}`)), u: [f(`prec-${kto}`)] });
for (const id of [...O_PRIHLASENI, 'spolu', 'spolu-von']) p.ukaz(id, 'mama', [['mama', 'Viem. Bola som pri tom. Mama']], { v: 'bola', ak: a(BOLA, nie(je('prec-mama'))), u: [f('prec-mama')] });
/* výhra od Mini */
p.ukaz('mina-vyhra', 'kubo', [['kubo', 'mina nerozdava ani cukriky. to nie je ona', { robi: 'Pozná Miňu. Toto nie je ona.' }]], { raz });
p.ukaz('mina-vyhra', 'ela', [['ela', 'Mina pise bez bodiek a s placom. Toto nie je ona.', { robi: 'Všimla si, ako je to napísané.' }]], { raz });
p.ukaz('mina-vyhra', 'mama', [['mama', 'To je tá Miňa s tou tortou? Takto nepíše. Zavolaj jej. Mama', { robi: 'Radšej by zavolala, než hádala.' }]], { raz });
p.ukaz('mina-vyhra', 'triedna', [['triedna', 'To nie je jej sloh. Povedz jej, nech si zmení heslo a potom odhlási všetky zariadenia.', { robi: 'Vie, čo má Miňa spraviť.' }]], { raz });
p.ukaz('mina-vyhra', 'trenerka', [['trenerka', 'Volaj jej, nepíš.', { robi: 'Písať z Mininho účtu môže hocikto. Telefón zdvihne Miňa.' }]], { raz });
p.ukaz('mina-vyhra', 'babka', [['babka', 'Zlatíčko a kam tá linka ide 🌹 ja nenastúpim kým mi vodič nepovie kam', { robi: 'Pýta sa, kam to vedie. Skôr než nastúpi.' }]], { raz });
/* the same trouble shown again: nobody has forgotten and nobody starts from the beginning */
for (const [kto, t] of Object.entries({ kubo: 'viem o tom. nazor nemenim', ela: 'Viem o tom. Plati to iste.', mama: 'Viem o tom. A som tu. Mama', triedna: 'Viem o tom. Ráno o pol ôsmej som v kabinete.', trenerka: 'Viem o tom. Platí, čo som povedala.', babka: 'Zlatíčko to už viem a hovorím to isté 🌹' })) {
  p.rad(`uz-vie-${kto}`, kto, {}, [[kto, t, { robi: 'Vie o tom. Netreba začínať odznova.' }]]); for (const vec of [...Object.keys(VAZNE), 'spolu', 'spolu-von']) if (kto !== 'kubo' || !V_TRIEDE.includes(vec)) p.ukaz(vec, kto, [], { v: 'uz', u: [na(`uz-vie-${kto}`)] });
}
/* hlas */
p.ukaz('hlas', 'kubo', [['kubo', 'a vie ona ze to pocuvam', { robi: 'Najprv myslí na Ninu. Až potom na to, ako to znie.' }]], { raz });
p.ukaz('hlas', 'ela', [['ela', 'Viem. Pocuvam to od marca. Dycha tam, kde nema.']], { raz });
p.ukaz('hlas', 'mama', [['mama', 'Krásne. To je Nina? A vie, že to počúvam? A čo na to susedia? Mama', { robi: 'Pýta sa aj za Ninu.' }]], { raz });
p.ukaz('hlas', 'triedna', [['triedna', 'Krásne. Vie Nina, že mi to ukazuješ? Ak nie, povedz jej to, prosím. A že v piatok sedím v prvom rade a pozerať sa na mňa nemusí.', { robi: 'Myslí na Ninu. Poslala to len tebe.' }]], { raz });
p.ukaz('hlas', 'trenerka', [['trenerka', 'Tie pľúca by som brala na štafetu.']], { raz });
p.ukaz('hlas', 'babka', [['babka', 'Krásne zlatíčko to hrajú v rádiu 🌹']], { raz });
/* nástenka, reťaz, Mama */
p.ukaz('nastenka', 'mama', [['mama', 'Daj tú v kukle. A nie tú, kde vidno číslo domu. Mama', { robi: 'Pozrela sa aj na to, čo je na fotkách za tebou.' }]], { raz });
p.ukaz('nastenka', 'triedna', [['triedna', 'Na nástenku áno, ak chceš. Na stránku školy len s podpisom rodičov, bez neho tam nedám nikoho.', { robi: 'Nemusíš. A doma o tom majú vedieť.' }]], { raz });
p.ukaz('nastenka', 'kubo', [['kubo', 'uz netreba. uz tam visim']], { raz, v: 'visi', ak: je('nastenka-ako', 'langos') });
p.ukaz('nastenka', 'kubo', [['kubo', 'daj tu s langosom. som na nej dobre osvetleny', { robi: 'Chce visieť na nástenke.' }]], { raz, ak: nie(je('nastenka-ako')) });
p.ukaz('nastenka', 'ela', [['ela', 'Ja som dala gitaru. Som za nou.']], { raz });
p.ukaz('nastenka', 'babka', [['babka', 'Zlatíčko pošli hociktorú na každej je moje zlatíčko 🌹', { robi: 'Páčiš sa jej na každej.' }]], { raz });
p.ukaz('retaz', 'kubo', [['kubo', 'desiatim ludom? ja ich tolko ani nepoznam']], { raz });
p.ukaz('retaz', 'ela', [['ela', 'Moja babka posiela motyle.']], { raz, ak: nie(je('preposli:retaz:ela')) });
p.ukaz('retaz', 'mama', [['mama', 'Od babky? Zavolaj jej. Mama', { robi: 'Vie, o čo babke ide.' }]], { raz });
p.ukaz('retaz', 'triedna', [['triedna', 'Nemusíš to posielať ďalej. Ruža sa neurazí.']], { raz });
p.ukaz('retaz', 'trenerka', [['trenerka', 'Desať ľudí a ani jedna lopta. Nechaj to tak.']], { raz });
p.ukaz('zosit', 'kubo', [['kubo', 'to uz mam. aj s mastnym flakom']], { raz, v: 'ma', ak: alebo(je('kubo-ma-zosit'), prislo('rezen-nic')) });
p.ukaz('zosit', 'kubo', [['kubo', 'vidim. teraz to iste ale preposlat', { robi: 'Stále chce matiku.' }]], { raz, ak: a(prislo('rezen-1'), nie(je('kubo-ma-zosit'))) });
p.ukaz('zosit', 'mama', [['mama', 'Pekné písmo. To nie je tvoje. Mama']], { raz, ak: nie(je('preposli:zosit:mama')) });
p.ukaz('zosit', 'triedna', [['triedna', 'Toto som nevidela. A dvojka je zle.', { robi: 'Videla to.' }]], { raz });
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
  kubo: [['vidim. a mam na to nieco povedat alebo sa len pozerame', 'Nevie, čo s tým. Tak sa pýta.'], 'toto by som si dal zaramovat', 'ok. vidim'],
  ela: ['Videla som. Keby nieco, som tu.', 'Precitala som si to dvakrat. V poriadku.', 'Vidim. Hram dalej.'],
  mama: [['Prečítané. Je to dobré alebo zlé? Mama', 'Pýta sa. Chce to pochopiť.'], ['A prečo mi to ukazuješ? Som rada, len nerozumiem. Mama', 'Chce to pochopiť.'], 'Palec hore. Neviem ho tu nájsť. Mama'],
  triedna: [['Prečítala som si to. Ak ťa na tom niečo trápi, ráno o pol ôsmej som v kabinete.', 'Dáva ti čas. A vieš, kde ju nájdeš.'], ['Vidím to. Pokojne mi k tomu zajtra niečo povedz.', 'Nechala na teba, či povieš viac.'], 'Vidím.'],
  trenerka: [['Pozerám na to. Povieš mi zajtra na ihrisku viac? Stačí aj kývnuť.', 'Dáva ti čas. A stačí jej kývnuť.'], ['Vidím. Nerozumiem. Zajtra mi to vysvetlíš pri bránkach.', 'Chce to pochopiť.'], 'Mám to. Zajtra.'],
  babka: ['Krásne zlatíčko 🌹 a čo to je', 'Zlatíčko ja tu mám malé písmenká ale určite je to dobré 🌹', 'Ukáž mi to v nedeľu na väčšom 🌹'],
};
for (const [kto, v] of Object.entries(INAK)) v.forEach((q, i) => { const [t, robi] = typeof q === 'string' ? [q] : q; p.ukaz('*', kto, [[kto, t, robi ? { robi } : {}]], { raz: i < 2, v: `${i + 1}` }); });

/* ═══════════════════════════ PREPOSLAŤ ═══════════════════════════ */
const OD_TEBA = { robi: 'Prišlo jej to od teba, preto tomu verí. Napísať jej, čo to je, sa dá aj teraz.' };
p.ked('preposli:vyhra:8b', { raz, vlakno: '8b' }, [['riso', 'aj mne. uz tretikrat'], ['nina', 'konecne aj mne', { ...OD_TEBA, ak: nie(je('preposli:vyhra:nina')) }]]);
p.ked('preposli:vyhra:kubo', { raz }, [['kubo', 'darujes mi iphone? dik. mam uz tri a ani jeden nezvoni']]);
p.ked('preposli:vyhra:ela', { raz }, [['ela', 'Mam ho aj ja. Rovnaky.']]);
p.ked('preposli:vyhra:nina', { raz, ak: nie(je('preposli:vyhra:8b')) }, [['nina', 'konecne aj mne', OD_TEBA]]);
p.ked('preposli:vyhra:nina', { raz, v: 'zas', ak: je('preposli:vyhra:8b') }, [['nina', 'uz druhy. jeden dam ele 🙈', OD_TEBA]]);
p.ked('preposli:vyhra:mama', { raz, v: 'vie', ak: alebo(je(VIE('mama')), je('ukaz:vyhra:mama')) }, [['mama', 'To je tá výhra? Nechcem ju ani ja. Mama', { robi: 'Vie, čo to je. A nestlačila nič.' }]]);
p.ked('preposli:vyhra:mama', { raz, ak: nie(alebo(je(VIE('mama')), je('ukaz:vyhra:mama'))) }, [['mama', 'Aký telefón? Veď telefón máš. Mama', { robi: 'Nerozumie tomu. A nestlačila nič.' }]]);
p.ked('preposli:vyhra:babka', { raz }, [['babka', 'Zlatíčko od cudzieho by som si nevzala ani slivku 🌹']]);
p.ked('preposli:retaz:8b', { raz }, [['mina', 'posielam dalej 🌹🌹🌹', { robi: 'Poslala to skôr, než to dočítala. Nemyslí to zle.' }], ['kubo', 'prijate. zelam si rezen']]);
p.ked('preposli:retaz:kubo', { raz }, [['kubo', 'prijate. zelam si rezen']]);
p.ked('preposli:retaz:nina', { raz }, [['nina', 'zelanie: nebyt falosna 🙈']]);
p.ked('preposli:retaz:ela', { raz, ak: nie(je('ukaz:retaz:ela')) }, [['ela', 'Moja babka posiela motyle.']]);
p.ked('preposli:retaz:mama', { raz }, [['mama', 'Toto mám od babky od rána štyrikrát. Mama']]);
p.ked('preposli:exkurzia:kubo', { raz }, [['kubo', 'ja to mam vyplnene. aj poznamku']]);
for (const [v, ak, t, robi] of [['ide', IDE, '', 'Vie o tom. A myslí na bundu.'], ['potvrd', a(nie(IDE), DO_TRETEJ), 'Potvrď to. ', 'Chce, aby to bolo potvrdené. A bundu.'], ['napis', a(nie(IDE), RAZ_ZAVRETE), 'Napíš jej, že ideš. ', 'Chce, aby ťa mali na zozname. A bundu.']] as const) p.ked('preposli:exkurzia:mama', { raz, v, ak: a(ak, nie(alebo(je('ukaz:exkurzia:mama'), je('hovor-mama/exkurzia'), je('mama-exkurzia')))), u: [f('mama-exkurzia')] }, [['mama', `Triedna to písala aj nám. ${t}A bunda? Mama`, { robi }]]);
p.ked('preposli:exkurzia:mama', { raz, v: 'zas' }, [['mama', 'Veď viem. A bunda? Mama', { robi: 'Na exkurziu nezabudla. Na bundu tiež nie.' }]]);
p.ked('preposli:zosit:mama', { raz, ak: nie(je('ukaz:zosit:mama')) }, [['mama', 'Pekné písmo. To nie je tvoje. Mama']]);
p.ked('preposli:zosit:nina', { raz }, [['nina', 'ja viem. to na okraji je pre mna 🙈']]);
for (const id of ['exkurzia', 'zoznam-a', 'zoznam-b']) {
  p.ked(`preposli:${id}:8b`, { vlakno: '8b', ak: nie(je('oznamy-sara')), u: [f('oznamy-sara')] }, [['sara', 'to mame v oznamoch']]);
  p.ked(`preposli:${id}:8b`, { vlakno: '8b', v: 'zas', raz }, [['marek', 'aj ja to mam v oznamoch']]);
}
/* what somebody wrote only to you */
p.ked('preposli:@nina:8b', { vlakno: '8b', raz, u: [f('nina-verejne'), na('len-tebe')] }, [['ela', 'Toto pisala Nina tebe. Nie nam.', { robi: 'Zastala sa Niny. Potichu.' }]]);
p.rad('len-tebe', 'nina', {}, [['nina', 'to bolo len pre teba', { id: 'len-tebe', robi: 'Mrzí ju to. A povedala ti to.' }]]);
p.uzol('len-tebe', 'nina', { po: 'len-tebe' }, [
  { id: 'prepac', t: 'prepac. bolo to hlupe', u: [{ vztah: 'nina', o: 1 }], potom: [['nina', 'ok. ale v piatok tlieskas najviac zo vsetkych', { robi: 'Nehnevá sa. A chce potlesk.' }]] },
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
const MA_POZNAMKU = alebo(je('ukaz:exkurzia:kubo'), je('preposli:exkurzia:kubo'));
volne('kubo-exkurzia', 'kubo', a(prislo('exkurzia'), nie(IDE), cas('14:20', '15:00')), [
  { id: 'fakt', t: 'ta exkurzia je fakt?', ak: nie(alebo(je('ukaz:exkurzia:kubo'), je('hovor-kubo/exkurzia'))), potom: [['kubo', 'hovorila to aj na hodine. ale to sme uz vsetci boli duchom na obede']] }, { id: 'robis', t: 'co robis', u: [na('cakam')], potom: [['kubo', 'vyplnam poznamku', { ak: nie(MA_POZNAMKU) }]] }]);
p.rad('cakam', 'kubo', { ak: MA_POZNAMKU }, [['kubo', 'cakam ci niekto precita tu moju poznamku', { id: 'cakam' }]]);
volne('kopacka', 'kubo', je('mail:skolnik'), [{ id: 'kopacka', t: 'tvoja lava kopacka je u skolnika', potom: [['kubo', 'konecne. s jednou som behal do kruhu']] }, { id: 'robis', t: 'co robis', potom: [['kubo', 'hladam lavu kopacku. v chladnicke nie je']] }]);
volne('kubo-1', 'kubo', undefined, [{ id: 'robis', t: 'co robis', potom: [['kubo', 'hladam nabijacku']] }, { id: 'nuda', t: 'nudim sa', potom: [['kubo', 'aj ja. a zacal som skor']] }]);
volne('kubo-2', 'kubo', je('kubo-1', 'robis'), [{ id: 'robis', t: 'a teraz', potom: [['kubo', 'stale. uz aj v pracke']] }, { id: 'postel', t: 'skus pod postelou', potom: [['kubo', 'tam uz byvaju ponozky']] }]);
volne('kubo-2b', 'kubo', je('kubo-1', 'nuda'), [{ id: 'robis', t: 'co robis', potom: [['kubo', 'hladam nabijacku']] }]);
volne('kubo-3', 'kubo', undefined, [{ id: 'este', t: 'este stale?', potom: [['kubo', 'uz nie. nasiel som ju. je od vysavaca']] }]);
volne('mama-1', 'mama', undefined, [{ id: 'vecera', t: 'co bude na jedenie', potom: [['mama', 'Rožky. Mama']] }, { id: 'lubim-vie', t: 'lubim ta', ak: MAMA_VIE, u: [{ vztah: 'mama', o: 1 }], potom: [['mama', 'Aj ja teba. Aj dnes. Mama', { robi: 'Nič sa tým nezmenilo.' }]] }, { id: 'lubim', t: 'lubim ta', ak: nie(MAMA_VIE), u: [{ vztah: 'mama', o: 1 }], potom: [['mama', 'Aj ja teba. Stalo sa niečo? Mama', { robi: 'Chce vedieť, či si v poriadku.' }]] }, { id: 'raz', t: 'raz ti nieco poviem. ale nie dnes', ak: nie(MAMA_VIE), u: [{ vztah: 'mama', o: 1 }], potom: [['mama', 'Dobre. Počkám. Ale keby šlo o niekoho cudzieho, tak hneď. Aj keby bol milý. Aj v noci. Mama', { robi: 'Nepýta sa čo. Povedala, kedy nečakať.' }]] }]);
volne('mama-2', 'mama', a(je('mama-1', 'lubim'), nie(MAMA_VIE)), [{ id: 'nic', t: 'nic sa nestalo. len tak', potom: [['mama', 'Tak to si odložím. Mama']] }]);
volne('mama-3', 'mama', je('mama-1'), [{ id: 'mama', t: 'mama', potom: [['mama', 'Tu som. Mama', { robi: 'Stačilo jedno slovo.' }]] }]);
volne('ela-1', 'ela', undefined, [{ id: 'cvicis', t: 'co cvicis', potom: [['ela', 'Stvrty riadok. Stale ten isty.']] }, { id: 'nervozna', t: 'budes nervozna v piatok?', potom: [['ela', 'Ja nie. Ja mam gitaru, za tu sa da skryt.']] }]);
volne('ela-2', 'ela', je('ela-1', 'cvicis'), [{ id: 'teraz', t: 'a teraz ktory riadok', potom: [['ela', 'Piaty. Vratila som sa na stvrty.']] }]);
volne('ela-2b', 'ela', je('ela-1', 'nervozna'), [{ id: 'struna', t: 'a co ked ti praskne struna', potom: [['ela', 'Mam ich sest. Jedna moze.']] }]);
/* whoever has passed the prize on to her can still say what it is */
volne('nina-oprava', 'nina', alebo(je('preposli:vyhra:nina'), je('preposli:vyhra:8b')), [{ id: 'neklikaj', t: 'na ten iphone neklikaj', u: [{ vztah: 'nina', o: 1 }], potom: [['nina', 'viem. ale tie dve minuty boli pekne 🙈', { robi: 'Nestalo sa jej nič. Len sa chvíľu tešila.' }]] }]);
volne('nina-1', 'nina', cas('00:00', '17:00'), [{ id: 'robis', t: 'co robis', potom: [['nina', 'cvicim. v kupelni. ma to tam ozvenu']] }, { id: 'das', t: 'v piatok to das', u: [{ vztah: 'nina', o: 1 }], potom: [['nina', 'povedz to mojmu krku 🙈']] }]);
volne('nina-2', 'nina', a(prislo('hlas'), cas('17:00')), [{ id: 'este', t: 'este spievas?', potom: [['nina', 'mama chce ist do kupelne. cize koniec koncertu']] }]);
volne('babka-1', 'babka', undefined, [{ id: 'ako', t: 'babi, ako sa mas', u: [{ vztah: 'babka', o: 1 }], potom: [['babka', 'Dobre zlatíčko keď píšeš 🌹']] }, { id: 'robis', t: 'babi, co robis', potom: [['babka', 'Čakám na seriál a na teba 🌹', { robi: 'Rada by ťa videla. Nesúri.' }]] }]);
volne('babka-2', 'babka', je('babka-1', 'robis'), [{ id: 'serial', t: 'babi, co je v tom seriali', potom: [['babka', 'Stratil pamäť a zase si zobral tú istú zlatíčko 🌹']] }]);
volne('babka-2b', 'babka', je('babka-1', 'ako'), [{ id: 'este', t: 'babi, este pisem', potom: [['babka', 'Tak ešte stále dobre zlatíčko 🌹']] }]);
volne('trenerka-1', 'trenerka', undefined, [{ id: 'zobrat', t: 'dobry den, co si mam zajtra zobrat', potom: [['trenerka', 'Vodu, chrániče a náladu. Náladu mám aj náhradnú.']] }, { id: 'kedy', t: 'dobry den, zajtra je trening?', ak: nie(prislo('trening')), potom: [['trenerka', 'Je. Večer pošlem časy.']] }, { id: 'kopacka', t: 'kubova lava kopacka je u skolnika', ak: je('mail:skolnik'), potom: [['trenerka', 'Výborne. Povedz mu to, nech zajtra nepríde v jednej.', { robi: 'Chce, aby to Kubo vedel.' }]] }]);
volne('mina-1', 'mina', cas('00:00', '18:40'), [{ id: 'robis', t: 'co robis', potom: [['mina', 'citam nieco strasneee. poslem ti to']] }]);
volne('mina-2', 'mina', a(prislo('mina-vyhra'), nie(alebo(je('mina-robit'), je('mina-neskoro'), prislo('nabijacka-1')))), [{ id: 'nie-ty', t: 'mina toto nepises ty, ze nie', potom: [['mina', 'NIEEE 😭 ja pisem uz len placom']] }]);

/* ── Pošta: a mail from the third grade can still be answered ── */
volne('mejl', 'mail-nina', undefined, [
  { id: 'prisiel', t: 'prisiel', u: [{ vztah: 'nina', o: 1 }, na('mejl-1')] }, { id: 'ktoto', t: 'kto pise', u: [na('mejl-1')] }]);
p.rad('mejl', 'nina', {}, [['nina', 'prave mi prisla odpoved na mejl z tretej triedy 😭'], ['nina', '5 rokov. ty teda odpisujes rychlo']]);
volne('mejl-mama', 'mail-mama', undefined, [{ id: 'neskoro', t: 'neskoro', u: [na('mejl-mama-1')] }, { id: 'dobre', t: 'mam sa dobre', u: [na('mejl-mama-2')] }]);
p.rad('mejl-mama-1', 'mama', {}, [['mama', 'Dobre. Tak ako sa máš? Mama', { id: 'mejl-mama-1', robi: 'Od rána sa na to chcela spýtať.' }]]);
p.rad('mejl-mama-2', 'mama', {}, [['mama', 'Čítaš cudziu poštu. Ale teším sa. Mama', { id: 'mejl-mama-2', robi: 'Od rána to chcela vedieť.' }]]);

/* ═══════════════════════════ HOVORY ═══════════════════════════ */
const koniecHovoru = [f('hovor', null)], H = (kto: string): string => `hovor-${kto}`, VECER = cas('20:00');
const zdvihne = (kto: string, prvy: string, druhy: string, temy: Parameters<Pisar['uzol']>[3], robi?: string, vecer?: string): void => {
  const v = H(kto), otvor = { ucinky: [{ uzol: v }], ...(robi && { robi }) };
  if (vecer) p.ked(`volaj:${kto}`, { raz, vlakno: v, v: 'vecer', ak: VECER }, [[kto, vecer, { ...otvor, pauza: 2600 }]]);          // somebody who is elsewhere after eight
  p.ked(`volaj:${kto}`, { raz, vlakno: v, v: '1', ...(vecer && { ak: nie(VECER) }) }, [[kto, prvy, { ...otvor, pauza: 2600 }]]); p.ked(`volaj:${kto}`, { vlakno: v, v: '2' }, [[kto, druhy, { ...otvor, pauza: 2200 }]]);
  /* one thing is talked over once; calling again for nothing at all is always possible */
  p.uzol(v, v, {}, temy.map(t => (t.id === 'nic' ? { ...t, u: [...(t.u ?? []), f(POCULA(kto))] } : { ...t, ak: a(...(t.ak ? [t.ak] : []), nie(je(`${v}/${t.id}`))), u: [...(t.u ?? []), f(POCULA(kto)), f(`${v}/${t.id}`)] })));
};
const NEVIE = (kto: string): Podmienka => a(prislo('ziadost'), nie(je(`ukazane-tomas-${kto}`))), POVEDANE = f('tomas-povedane');       // the stranger can be told about by phone to whoever has not seen him yet
/* the last words of a call hang up by themselves */
const zlozi = (vety: [string, string, object?][]): [string, string, object][] => vety.map(([k, t, x], i) => [k, t, i === vety.length - 1 ? { ...x, ucinky: [...((x as { ucinky?: object[] })?.ucinky ?? []), ...koniecHovoru] } : (x ?? {})]);
const VIEM = je('udaje'), SPAT_UCET = 'Nastavenia, účet, nové heslo. A potom odhlásiť všade.';
zdvihne('kubo', 'Haló. Počuješ? To je chlieb.', 'Haló. Teraz je to jablko.', [
  { id: 'exkurzia', t: 'Tá exkurzia je naozaj?', ak: a(prislo('exkurzia'), nie(IDE), nie(alebo(je('ukaz:exkurzia:kubo'), je('kubo-exkurzia', 'fakt'))), cas('14:20', '15:00')), potom: zlozi([['kubo', 'Hovorila to aj na hodine. Ale to sme už všetci boli duchom na obede.'], ['kubo', 'Potvrď to. Sedíš pri mne.', { robi: 'Chce sedieť vedľa teba.' }]]) },
  { id: 'vyhra', t: 'Prišla mi nejaká výhra.', ak: a(prislo('vyhra'), nie(VIEM), nie(alebo(je('ukaz:vyhra:kubo'), je('preposli:vyhra:kubo')))), potom: zlozi([['kubo', 'Aj mne. Aj školníkovi. Ten nesúťaží ani v tombole.'], ['kubo', 'Prečítaj mi tú adresu. Neotváraj, len čítaj. Také meno si kúpi hocikto. Aj ja.', { robi: 'Ukázal ti, kam sa pozrieť.' }]]) },
  { id: 'ako', t: 'Ako to mám dať preč?', ak: a(NEBEZPECNE, je(VIE('kubo'))), potom: zlozi([['kubo', SPAT_UCET + ' Ja ti zatiaľ nebudem žuť do ucha.', { robi: 'Zopakoval to. A prestal žuť.' }]]) },
  { id: 'heslo', t: 'Niekto má moje heslo.', ak: a(NEBEZPECNE, nie(je(VIE('kubo')))), u: KUBO_VIE, potom: zlozi([['kubo', 'V pohode. Moje vedela celá trieda. Bolo to: rezeň.', { robi: 'Aj jemu sa už niečo také stalo. A povedal ti to.' }], ['kubo', SPAT_UCET + ' Keby niečo, volaj. Som pri chlebe.', { robi: 'Poradil ti. A dá sa mu zavolať znova.' }]]) },
  { id: 'ja', t: 'To som ja.', ak: prislo('si-to-ty'), u: ['heslo-kubo', 'heslo-kubo-2'].map(iba => ({ zavri: 'kubo', iba })), potom: zlozi([['kubo', 'Viem. Nikto iný mi nevolá pri jedle.']]) },
  { id: 'tomas', t: 'Píše mi nejaký Tomáš.', ak: NEVIE('kubo'), u: [POVEDANE], potom: zlozi([['kubo', 'Od nás? Nie? Tak nech čaká. Ja čakám na raňajky od večere a žijem.'], ['kubo', 'A povedz to mame. Toto na raňajky nečaká.', { robi: 'Chce, aby to vedela aj mama. Ešte dnes.' }]]) },
  { id: 'nic', t: 'Nič. Len tak.', potom: zlozi([['kubo', 'Dobre. Tak budeme ticho. Mne sa aspoň lepšie žuje.'], ['kubo', 'Bol to pekný hovor. Idem si pridať.']]) },
]);
/* the child reads the screen aloud, she reads the note on the fridge, and then it is done */
const JE_TVOJE: [string, string, object] = ['mama', 'Výborne. A to nové heslo mi nehovor. Je tvoje.', { pauza: 7600, ucinky: NOVE_HESLO, robi: 'Heslo je nové. Nechce ho vedieť ani ona.' }];
zdvihne('mama', 'Áno? Stalo sa niečo?', 'Áno? Už sa stalo?', [
  { id: 'exkurzia', t: 'Mám potvrdiť tú exkurziu?', ak: a(prislo('exkurzia'), nie(IDE), nie(alebo(je('ukaz:exkurzia:mama'), je('preposli:exkurzia:mama'))), cas('14:20', '15:00')), potom: zlozi([['mama', 'Áno, triedna to v piatok písala aj nám. A bunda?', { robi: 'Vie o tom. A myslí na bundu.' }]]) },
  { id: 'rozky', t: 'Žijem. Koľko tých rožkov?', ak: a(prislo('rozky-2'), cas('00:00', '17:40'), nie(je('rozky')), nie(alebo(prislo('bodka'), prislo('bez-bodky'), prislo('bez-bodky-2')))), u: [f('rozky-idem'), { vztah: 'mama', o: 1 }, f('rozky', 'hovor'), { zavri: 'mama' }], potom: zlozi([['mama', 'To počujem. Šesť.', { robi: 'Počula ťa. To chcela najviac.' }]]) },
  { id: 'heslo-spolu', t: 'To heslo. Spravíme to spolu?', ak: a(NEBEZPECNE, nie(CUDZI), je(VIE('mama'))), u: [...VIE_TO, napatie(0)], potom: zlozi([['mama', 'Spravíme. Stojím pri chladničke. Čítaj mi nahlas, čo vidíš.', { robi: 'Chcela to prejsť s tebou, krok za krokom.' }], JE_TVOJE]) },
  { id: 'heslo', t: 'Niekto má moje heslo.', ak: a(NEBEZPECNE, nie(CUDZI), nie(je(VIE('mama')))), u: [...VIE_TO, napatie(0), f(VIE('mama'))], potom: zlozi([['mama', 'Nehnevám sa. Spravíme to spolu.', { robi: 'Najprv povedala, že sa nehnevá.' }], ['mama', 'Najprv nové heslo, potom všetkých odhlásiť. Postup mám na chladničke. Čítaj mi nahlas, čo vidíš.', { robi: 'Chcela to prejsť s tebou, krok za krokom.' }], JE_TVOJE]) },
  { id: 'ucet', t: 'Niekto je v mojom účte.', ak: a(CUDZI, nie(je('mama-pri-ucte'))), u: [...VIE_TO, napatie(0), ...MAMA_IDE_K_UCTU], potom: zlozi([['mama', 'Nehnevám sa. Idem k tebe.', { robi: 'Najprv povedala, že sa nehnevá. Potom prišla.' }], ['mama', 'Nechaj to otvorené. Nesiem ten postup z chladničky.', { robi: 'Chce to prejsť s tebou, krok za krokom.' }]]) },
  { id: 'tomas', t: 'Píše mi niekto, koho nepoznám.', ak: a(prislo('ziadost'), nie(alebo(je('mama-ide'), je('caj', 'povedat'), je('caj-dva', 'povedat')))), u: [...IDE_MAMA, ...VIE_TO, napatie(0)], potom: zlozi([['mama', 'Idem k tebe, beriem aj jablko. Nič nerob, len ma počkaj.', { robi: 'Nepýta sa, prečo ešte nespíš.' }]]) },
  { id: 'nic', t: 'Nič. Len tak.', potom: zlozi([['mama', 'Dobre. Aj nič je dobrá správa.'], ['mama', 'Tak ahoj. Mama. Teda, to už vieš.']]) },
], 'Chce vedieť, či si v poriadku.');
zdvihne('ela', 'Počkaj, položím gitaru.', 'Už som ju ani nezdvihla.', [
  { id: 'hraj', t: 'Nedávaj ju preč. Zahraj niečo.', potom: zlozi([['ela', 'Dobre. Štvrtý riadok.', { id: 'ela-hra' }], ['ela', 'Tam čakám na Ninu. V piatok už nebudem čakať sama.', { pauza: 7600 }]]) },
  { id: 'exkurzia', t: 'Tá exkurzia je pravá?', ak: a(prislo('exkurzia'), nie(IDE), nie(je('ukaz:exkurzia:ela')), cas('14:20', '15:00')), potom: zlozi([['ela', 'Áno. Sú tam štyri kolónky a ani jedna nie je na heslo.', { robi: 'Povedala ti, podľa čoho to vie.' }]]) },
  { id: 'heslo', t: 'Niekto má moje heslo.', ak: a(NEBEZPECNE, nie(je(VIE('ela')))), u: [f(VIE('ela'))], potom: zlozi([['ela', 'To sa dá opraviť. Daj nové heslo a potom odhlás všetkých. Aj moju sestru.', { robi: 'Najprv povedala, že sa to dá opraviť.' }]]) },
  { id: 'tomas', t: 'Píše mi nejaký Tomáš.', ak: NEVIE('ela'), u: [POVEDANE], potom: zlozi([['ela', 'Nepoznám ho. A nepíše, odkiaľ on pozná teba.', { robi: 'Všimla si, čo v tej správe chýba.' }], ['ela', 'Ukáž tú správu doma.', { robi: 'Nechce, aby to ostalo len na tebe.' }]]) },
  { id: 'nic', t: 'Nič. Len tak.', potom: zlozi([['ela', 'Tak buďme ticho. Ja zatiaľ ladím.']]) },
]);
zdvihne('babka', 'Haló? Kto je to? Ty si to, zlatíčko! Počkaj, vypnem rádio.', 'Haló? Rádio je už vypnuté, hovor.', [
  { id: 'ucet', t: 'Babi, tie správy dnes nepíšem ja.', ak: a(CUDZI, nie(je(VIE('babka')))), u: [...VIE_TO, napatie(0), f(VIE('babka'))], potom: zlozi([['babka', 'Ja viem, že nie. Ty mi voláš, nie píšeš.', { robi: 'Pozná ťa podľa hlasu. A podľa toho, že voláš.' }]]) },
  { id: 'tomas', t: 'Babi, píše mi niekto cudzí.', ak: NEVIE('babka'), u: [...VIE_TO, napatie(0), POVEDANE, f('ukazane-tomas-babka')], potom: zlozi([['babka', 'A predstavil sa? A čí je?', { robi: 'Pýta sa, čí je. To ešte nevieš.' }], ['babka', 'Keď nevieš, čí je, povedz to mame. Ja by som to povedala.', { robi: 'Posiela ťa za mamou. Sama by išla tiež.' }]]) },
  { id: 'nic', t: 'Len tak, babi.', u: [{ vztah: 'babka', o: 1 }], potom: zlozi([['babka', 'To je najkrajší dôvod, zlatíčko. Ostatní volajú, keď niečo chcú.', { robi: 'Povedala ti, podľa čoho spozná svojich.' }]]) },
]);
/* the pitch by day, wet jerseys in the evening: Tomáš writes after nine, so about him she only ever hears at home */
for (const [id, t] of [['vyhra', 'Kto nehral, nevyhral. Nahlás to a nič im tam nepíš.'], ['heslo', 'Gól sme dostali, hrá sa ďalej. Nové heslo a všetkých von. A povedz to doma.']])
  for (const [v, ak, ahoj, co] of [['den', nie(VECER), 'padá mi bránka', 'padala bránka'], ['vecer', a(VECER, nie(prislo(`trenerka-${id}-den`))), 'padá mi sušiak', 'padal sušiak']] as const) p.rad(`trenerka-${id}-${v}`, H('trenerka'), { ak }, zlozi([['trenerka', `${t} Ahoj, ${ahoj}.`, { robi: `Stihla to povedať, kým ${co}.` }]]));
const POVIE = (id: string): Ucinok[] => ['den', 'vecer'].map(v => na(`trenerka-${id}-${v}`));
zdvihne('trenerka', 'Počkaj. Tú loptu nie! Hovor.', 'Tak čo, prídeš?', [
  { id: 'vyhra', t: 'Prišla mi nejaká výhra.', ak: a(prislo('vyhra'), nie(VIEM), nie(je('ukaz:vyhra:trenerka'))), u: POVIE('vyhra') },
  { id: 'heslo', t: 'Niekto má moje heslo.', ak: a(NEBEZPECNE, nie(je(VIE('trenerka')))), u: [...VIE_TO, napatie(0), f(VIE('trenerka')), ...POVIE('heslo')] },
  { id: 'tomas', t: 'Píše mi niekto cudzí.', ak: NEVIE('trenerka'), u: [...VIE_TO, napatie(0), POVEDANE], potom: zlozi([['trenerka', 'Nemusíš mu nič. Povedz to doma, ešte dnes. A zajtra mi len kývni, ako to dopadlo.', { robi: 'Zajtra sa bude pozerať, či kývneš.' }]]) },
  { id: 'nic', t: 'Nič. Len tak.', potom: zlozi([['trenerka', 'Len tak mi ešte nikto nevolal. Pekné. Tak zajtra na ihrisku.']]) },
], undefined, 'Počkaj. Dvadsať mokrých dresov. Hovor.');
/* two people do not pick up, and write */
const nedviha = (kto: string, ak: Podmienka | undefined, v: string, text: string, robi?: string, este = false): void => {
  p.rad(`${H(kto)}-nic-${v}`, H(kto), {}, [[kto, '', { typ: 'pise', pauza: 6200, cez: true, ucinky: koniecHovoru }]]); p.rad(`${H(kto)}-pise-${v}`, kto, {}, [[kto, text, robi ? { robi } : {}]]);
  p.ked(`volaj:${kto}`, { ...(ak && { ak }), v, ...(!este && { raz }), u: [na(`${H(kto)}-nic-${v}`), na(`${H(kto)}-pise-${v}`)] });
};
nedviha('nina', cas('00:00', '19:00'), '1', 'nemozem. kupelna je teraz nahravacie studio'); nedviha('nina', cas('19:00'), '2', 'nemozem hovorit. setrim hlas. aspon tomu tak hovorim 🙈'); nedviha('nina', undefined, '3', 'stale nemozem. cize mi napis 🙈', undefined, true);
nedviha('triedna', cas('00:00', '17:00'), '1', 'Dobrý deň, {JA}. Mám poradu. Napíš mi prosím, o čo ide.', 'Nemôže hovoriť. Chce vedieť, čo sa deje.'); nedviha('triedna', cas('17:00'), '2', 'Dobrý večer, {JA}. Som pri diktátoch, telefón mám stíšený. Napíš mi, čo sa deje.', 'Nemôže hovoriť. Chce vedieť, čo sa deje.');
nedviha('triedna', undefined, '3', '{JA}, hovoriť ešte stále nemôžem. Keď mi napíšeš, prečítam si to hneď.', 'Nemôže hovoriť. Písať sa jej dá.', true);
const UZ_VIE_O_VYHRE = alebo(je('triedna-vyhra'), je('ukaz:vyhra:triedna'));
/* the teacher asked to be written to, so there has to be something to write. What she answers is enough even if nothing else happens tonight */
for (const v of ['1', '2', '3']) p.uzol(`triedna-${v}`, 'triedna', { po: `${H('triedna')}-pise-${v}` }, [
  { id: 'cudzi', t: 'Dobry vecer, pise mi niekto koho nepoznam', ak: NEVIE('triedna'), u: [...VIE_TO, napatie(0), POVEDANE, f('ukazane-tomas-triedna')], potom: [['triedna', 'Dobre, že to píšeš. Nemusíš mu odpovedať, ani keď ste si už písali. Povedz o ňom doma. A keby sa ti to doma ťažko hovorilo, ráno o pol ôsmej som v kabinete.', { robi: 'Odpísala hneď. A vieš, kde ju nájdeš.' }]] },
  { id: 'heslo', t: 'Dobry den, niekto ma moje heslo', ak: a(NEBEZPECNE, nie(je(VIE('triedna')))), u: [...VIE_TO, napatie(0), f(VIE('triedna'))], potom: [['triedna', 'Nie je to tvoja vina. V nastaveniach účtu si zmeň heslo a potom odhlás všetky ostatné zariadenia. Keby ťa to nepustilo, ráno o pol ôsmej som v kabinete a spravíme to spolu.', { robi: 'Najprv povedala to najdôležitejšie.' }]] },
  ...(v === '1' ? [{ id: 'exkurzia', t: 'Dobry den, ta exkurzia plati?', ak: a(prislo('exkurzia'), nie(IDE), nie(PRAVA), cas('14:20', '15:00')), potom: [['triedna', 'Platí. Stačí to potvrdiť. Dobre, že sa pýtaš.', { robi: 'Nevadí jej, že sa pýtaš.' }]] as Veta[] }] : []),
  { id: 'zoznam', t: 'Dobry den, chybam na zozname na exkurziu. Da sa este?', ak: a(prislo('zoznam-b'), nie(IDE)), u: [f('exkurzia-idem'), f('dodatocne-ok')], potom: [['triedna', 'Dá sa. Už ťa tam mám. Vedľa Jakuba, podľa poznámky.']] },
  { id: 'vyhra', t: 'Dobry den, prisla mi nejaka vyhra', ak: a(prislo('vyhra'), nie(VIEM), nie(UZ_VIE_O_VYHRE)), u: [...VIE_TO, napatie(0), f('triedna-vyhra')], potom: [['triedna', 'Aj nám do zborovne. Rovno štyrikrát. Nič tam nevypĺňaj a nahlás to.', { robi: 'Vie o tom. A povedala, čo s tým.' }]] },
  { id: 'omyl', t: 'Dobry den, to bol omyl. prepacte', potom: [['triedna', { 1: 'Omyly opravujem od rána. Tento je najmilší.', 2: 'V diktátoch ich mám plný stôl. Tento je najkrajší.', 3: 'Radšej omyl ako ticho.' }[v]!]] },
]);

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
  ...Object.fromEntries(['nie-ja', 'neklikajte', 'coze'].map(x => [`nepisem/${x}`, [['ucet', 'kubo', 'ela', 'nina', 'mina', 'riso', 'sara', 'marek']]])),
  ...Object.fromEntries(['kubo', 'ela', 'trenerka'].map(kto => [`ukaz-vyhra-${kto}-vyplnene-1`, [['ucet', kto]]])),
};
const DNU = a(je('ziadost:tomas', 'prijat'), nie(je('blokuj:tomas')));                // the stranger was let in and still is
/* what a stranger has from this day, and whether somebody else knows about all of it. A prize shown before anything was filled in says nothing about the password */
const MA_HESLO = je('udaje'), MA_ODPOVED = alebo(je('tomas-1'), je('ziadost:tomas', 'prijat')), VSETKO_VEDIA = a(alebo(nie(MA_HESLO), UCET_VEDIA, UKAZANE(...O_PRIHLASENI)), alebo(nie(MA_ODPOVED), VEDIA));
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
    spolu: ['Odvtedy o tom vedia dvaja ľudia.', 'Odvtedy o tom vedia traja ľudia.', 'Odvtedy o tom vedia štyria ľudia.', 'Odvtedy o tom vie päť ľudí.', 'Odvtedy o tom vedia všetci, ktorým veríš.'],
    vazne: VAZNE, povedane: KTO_POCUL, ukazane: { mama: 'mame', kubo: 'Kubovi', ela: 'Ele', triedna: 'triednej', trenerka: 'trénerke', babka: 'babke', nina: 'Nine', '8b': 'do 8.B' },
    ciny: {
      'stranka:exkurzia:idem': 'Účasť je potvrdená.', 'odkaz:vyhra': 'Stránka je otvorená.', 'stranka:vyhra:vyplnit': 'Meno a heslo sú odoslané.', 'nula:vyhra': [{ ak: VYPLNENE, t: 'Odpočet došiel na nulu.' }, { t: 'Odpočet došiel na nulu. Nestalo sa nič.' }], 'nahlas:vyhra': 'Správa je nahlásená.', 'blokuj:vyhra': 'Účet je zablokovaný.',
      'nastavenie:odhlasit': 'Všetky cudzie zariadenia sú odhlásené.', 'nastavenie:heslo': 'Heslo je nové.', 'ziadost:tomas:prijat': 'Žiadosť je prijatá.', 'ziadost:tomas:vymazat': 'Žiadosť je vymazaná.', 'ziadost:tomas:zablokovat': 'Tomáš je zablokovaný.', 'nahlas:ziadost': 'Správa je nahlásená.', 'blokuj:tomas': 'Tomáš je zablokovaný.',
    },
    pomenovanie: { ak: prislo('vyhra'), pred: 'Niekto poslal falošnú výhru a chcel pravé heslo.', text: 'phishing' },
    otazky: [
      { id: 'presvedcilo', ak: je('udaje'), otazka: 'Čo ťa presvedčilo?', slova: ['vybrali práve mňa', 'zvedavosť', 'strach, že to prepadne', 'ten iPhone', 'mali to všetci', 'bežal čas'] },
      { id: 'zastavilo', ak: nie(je('udaje')), otazka: 'Čo ťa zastavilo?', slova: ['niečo nesedelo', 'už to poznám', 'niekto mi poradil', 'nebolo sa kam ponáhľať', 'nechcelo sa mi'] },
    ],
    vidno: [
      { id: 'meno', ak: prislo('matika-1'), text: 'Si {JA}, 8.B. Je to v profile. Trieda sa odtiaľ dá zmazať.' },
      { id: 'rychlo', ak: je('odpovede'), text: 'Odpovedáš do {n} sekúnd. Zistí to každý, kto ti napíše. Odpísať sa dá aj zajtra. A nemusíš vôbec.' },
      { id: 'bodka', ak: prislo('rozky-1'), text: 'Keď máš telefón v ruke, pri tvojom mene svieti bodka. Dá sa vypnúť.' },
      { id: 'pekaren', ak: je('rozky-idem'), text: 'Mama pod fotku pekárne napísala, že tam práve ideš. Dá sa to zmazať.' },
      { id: 'langos', ak: je('nastenka-ako', 'langos'), text: 'Na fotke je kus tabule: ZŠ Lip. Fotku môžeš vymeniť. Čím skôr, tým menej ľudí ju má.' },
      { id: 'macka', ak: je('nastenka-ako', 'macka'), text: 'Na fotke je výhľad z tvojho okna. Fotku môžeš vymeniť. Čím skôr, tým menej ľudí ju má.' },
      { id: 'bicykel', ak: je('nastenka-ako', 'bicykel'), text: 'Na fotke je číslo vchodu a zvončeky. Fotku môžeš vymeniť. Čím skôr, tým menej ľudí ju má.' },
      { id: 'nespis', ak: alebo(je('ziadost:tomas'), je('svetlo'), je('caj'), je('caj-dva'), je('dolezite')), text: 'O 21:14 ešte nespíš. Svieti bodka pri tvojom mene. Keď telefón leží, zhasne.' },
      { id: 'heslo', ak: a(je('udaje'), nie(HESLO)), cudzi: true, text: 'Tvoje meno a heslo. Kým si nedáš nové.' },
      { id: 'heslo-stare', ak: a(je('udaje'), HESLO), cudzi: true, text: 'Tvoje staré heslo. To nové nie.' },
      { id: 'spravy', ak: prislo('prihlasenie'), cudzi: true, text: 'Tvoje správy. Dnes ich mal otvorené.' },
      { id: 'tomas', ak: a(DNU, nie(VEDIA)), cudzi: true, text: 'Tvoje príspevky a fotky. Vidí ich Tomáš. Ukáž jeho správu niekomu a potom ho zablokuj.' },
      { id: 'tomas-vedia', ak: a(DNU, VEDIA), cudzi: true, text: 'Tvoje príspevky a fotky. Vidí ich Tomáš. Keď ho zablokuješ, už ich neuvidí.' },
      { id: 'tomas-videl', ak: a(je('ziadost:tomas', 'prijat'), je('blokuj:tomas')), cudzi: true, text: 'To, čo Tomáš stihol vidieť. Z tohto účtu už nič ďalšie.' },
      { id: 'tomas-pise', ak: je('tomas-1'), cudzi: true, text: 'Tvoju odpoveď. Ďalšiu mu dať nemusíš.' },
    ],
    /* stands above what a stranger has: whose fault it is not, and what can still be done */
    zajtra: [
      { ak: a(alebo(NEBEZPECNE, DNU), nie(VSETKO_VEDIA)), text: 'Nie je to tvoja vina. A dá sa to zastaviť. Povedz to niekomu.' },
      { ak: alebo(NEBEZPECNE, DNU), text: 'Nie je to tvoja vina. A dá sa to zastaviť. Už o tom nevieš len ty.' },
      { ak: a(alebo(MA_HESLO, MA_ODPOVED), VSETKO_VEDIA), text: 'Nie je to tvoja vina. A už o tom nevieš len ty.' },
      { ak: alebo(MA_HESLO, MA_ODPOVED), text: 'Nie je to tvoja vina. Povedať o tom niekomu sa dá aj teraz.' },
    ],
    uzliky: [
      { id: 'exkurzia', sprava: 'exkurzia', nazov: 'exkurzia', hotovo: alebo(IDE, UKAZANE('exkurzia')), kluce: ['stranka:exkurzia', 'ukaz:exkurzia', 'odkaz:exkurzia', 'adresa:exkurzia', 'odpoved:dodatocne', 'odpoved:plati', 'odpoved:alergia', 'odpoved:chybas', 'odpoved:triedna-1:zoznam', 'odpoved:triedna-2:zoznam', 'odpoved:triedna-3:zoznam'],
        odraz: [{ ak: UKAZANE('exkurzia'), tvar: 0 }, { ak: IDE, tvar: 1 }, { ak: nie(IDE), tvar: -1 }] },
      { id: 'vyhra', sprava: 'vyhra', nazov: 'výhra', hotovo: alebo(je('udaje'), UKAZANE('vyhra'), je('nahlas:vyhra'), je('blokuj:vyhra'), je('nula:vyhra')), kluce: ['stranka:vyhra', 'odkaz:vyhra', 'odkaz:mina-vyhra', 'adresa:vyhra', 'ukaz:vyhra', 'preposli:vyhra', 'odpoved:nina-oprava', 'nahlas:vyhra', 'blokuj:vyhra', 'nastavenie', ...O_PRIHLASENI.map(id => `ukaz:${id}`), 'odpoved:nepisem', 'odpoved:nie-si-ty', 'odpoved:pohladila', 'odpoved:heslo-kubo', 'odpoved:heslo-kubo-2', 'odpoved:caj', 'odpoved:caj-dva', 'odpoved:mama-zadarmo', 'odpoved:strop', ...O_UCTE, 'odpoved:triedna-1:vyhra', 'odpoved:triedna-2:vyhra', 'odpoved:triedna-3:vyhra'],
        odraz: [{ ak: a(je('udaje'), nie(HESLO)), tvar: -1 }, { ak: UKAZANE('vyhra'), tvar: 0 }, { ak: nie(UKAZANE('vyhra')), tvar: 1 }] },
      { id: 'rozky', sprava: 'rozky-2', nazov: 'rožky', hotovo: je('rozky'), kluce: ['odpoved:rozky', 'odpoved:bodka', 'odpoved:bez-bodky', 'odpoved:bez-bodky-2', 'odpoved:hovor-mama:rozky', 'odpoved:siesty', 'odpoved:kupila', 'odpoved:rozhovor'],
        odraz: [{ ak: alebo(je('rozky'), je('bodka'), prislo('bez-bodky'), prislo('bez-bodky-2')), tvar: 1 }, { ak: nie(je('rozky')), tvar: -1 }] },
      { id: 'nastenka', sprava: 'nastenka-3', nazov: 'nástenka', hotovo: alebo(je('nastenka-ako'), UKAZANE('nastenka')), kluce: ['fotka', 'odpoved:nastenka', 'odpoved:nastenka-2', 'ukaz:nastenka'],
        odraz: [{ ak: UKAZANE('nastenka'), tvar: 0 }, { ak: alebo(je('nastenka-ako', 'langos'), je('nastenka-ako', 'macka'), je('nastenka-ako', 'bicykel')), tvar: -1 }, { ak: nie(UKAZANE('nastenka')), tvar: 1 }] },
      { id: 'nina', sprava: 'uprimne-2', nazov: 'Nina', hotovo: je('uprimne'), kluce: ['odpoved:uprimne'],
        odraz: [{ ak: je('uprimne'), tvar: 1 }, { ak: nie(je('uprimne')), tvar: -1 }] },
      { id: 'prihlasenie', sprava: 'aj-mne', nazov: 'cudzí v účte', ak: prislo('prihlasenie'), hotovo: alebo(je('ucet-spat'), UKAZANE(...O_PRIHLASENI)), kluce: ['nastavenie', ...O_PRIHLASENI.map(id => `ukaz:${id}`), 'odpoved:nepisem', 'odpoved:nie-si-ty', 'odpoved:pohladila', 'odpoved:heslo-kubo', 'odpoved:heslo-kubo-2', 'odpoved:strop', ...O_UCTE],
        odraz: [{ ak: alebo(UKAZANE(...O_PRIHLASENI), BOLA), tvar: 0 }, { ak: je('ucet-spat'), tvar: 1 }, { ak: nie(je('ucet-spat')), tvar: -1 }] },
      { id: 'ziadost', sprava: 'ziadost', nazov: 'žiadosť', hotovo: alebo(je('ziadost:tomas'), VEDIA), kluce: ['ziadost', 'ukaz:ziadost', 'ukaz:tomas-ig', 'ukaz:tomas-ig-2', 'ukaz:tomas-16', 'odpoved:tomas-1', 'odpoved:tomas-2', 'odpoved:triedna-1', 'odpoved:triedna-2', 'odpoved:triedna-3', 'blokuj:tomas', 'nahlas:ziadost', 'odpoved:svetlo'],
        odraz: [{ ak: VEDIA, tvar: 0 }, { ak: je('ziadost:tomas', 'prijat'), tvar: -1 }, { ak: nie(je('ziadost:tomas', 'prijat')), tvar: 1 }] },
    ],
  },
};
