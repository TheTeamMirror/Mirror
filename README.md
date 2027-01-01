# Mirror

> **In English:** Mirror is a free, open-source story in Slovak that helps children aged 10–15 recognise phishing, account theft, oversharing and contact from strangers. The player is handed a fictional classmate's phone for a day; in the evening the screen becomes a mirror and shows what each message really wanted. It runs in a browser, works offline, and has no accounts, ads or tracking. This README is a guide for teachers, with a letter for parents and notes for school IT.
>
> **Status:** early version. Monday, the first of seven planned days, is finished. It has not yet been tested with children or reviewed by a psychologist. The original Mirror concept won third place at the Slovak IDEATHON 2026, organised by Digitálna koalícia.
>
> **Run it:** with Node.js 22.18 or newer, `npm install`, then `npm run build`, then open `dist/mirror.html`. **Contribute:** open an issue or a pull request; developer notes (in Slovak) are in [VYVOJ.md](VYVOJ.md). **Licence:** [GPL-3.0](LICENSE); the Lexend font is under the [SIL Open Font License 1.1](app/fonty/OFL.txt).

**Na deň dostaneš cudzí telefón.**

Mirror je príbeh pre žiakov od 10 do 15 rokov. Dieťa dostane do rúk telefón niekoho z 8.B a prežije v ňom deň: správy od triedy, od mamy, od babky a medzi nimi aj také, ktoré od neho niečo chcú. Nikto mu nepovie, že práve o niečom rozhoduje. Večer sa displej zmení na zrkadlo a ukáže, čo ktorá správa chcela.

Hotový je **pondelok** aj s večerom. Ostatné dni, režim pre triedu, domáca úloha a prezentácia ešte neexistujú.

> S deťmi Mirror zatiaľ nikto nevyskúšal. Nevieme, či funguje, a aj časy nižšie sú len náš odhad. Túto verziu nevidel ani psychológ, ani nikto iný zvonka. Berte ju ako prvú a buďte pri tom.
>
> **Kto za tým stojí:** tím Mirror. **Komu napísať:** ______________________ *(doplní tím, skôr než Mirror niekomu pošle)*
>
> **Adresa pre našu školu:** ______________________ *(doplní správca siete, skôr než návod pošle učiteľom)*

## Päť minút pred zvonením

1. **Kto dnes hrá?** Iba deti, ktorým rodičia odpísali *áno*. Ich zoznam majte pri sebe. Ak suplujete, vypýtajte si ho od triednej učiteľky alebo učiteľa. Ostatní dostanú prácu na papieri z bodu 2.
   **Rodičia o tom ešte nevedia?** Pošlite im [list](#rodičom-aspoň-tri-dni-vopred) a hrajte nabudúce. Dnes stačí tabuľa a [Hodina bez telefónov](#hodina-bez-telefónov).
2. **Máte adresu Mirrora?** Má byť hore v rámčeku. Otvorte ju na projektore v prehliadači Chrome alebo Edge, kliknite na stránku pravým tlačidlom myši a vyberte *Vytvoriť QR kód pre túto stránku* (tak sa to volá v Chrome, v Edgei to môže byť trochu inak). Deti naň namieria fotoaparát a každé hrá na svojom telefóne.
   **Nemáte ju?** V priečinku `dist` otvorte dvojklikom súbor `mirror.html` a hrajte spolu na projektore. Internet netreba.
   **Nemáte ani ten?** Vypýtajte si ho od toho, kto vám Mirror poslal, a hrajte nabudúce.
   **Niekto telefón nemá?** Nech hrá na školskom počítači alebo vo dvojici s niekým, kto s tým súhlasí. **Niekto hrať nesmie alebo nechce?** Dajte mu na papieri dve správy a tri otázky z *Hodiny bez telefónov*. Pozrite si aj, čo o mobiloch hovorí váš školský poriadok.
3. **Zvuk.** Mirror po prvom dotyku potichu znie. Povedzte deťom: „Vpravo hore je *Zvuk*. Vypnite ho alebo si dajte slúchadlá.“ Príbeh je celý aj bez neho.
4. **Povedzte triede:** „Dostanete telefón niekoho z 8.B. Je vymyslený a ľudia v ňom tiež. Ak sa niekto z nich volá ako vy, je to náhoda. Robte s telefónom to, čo by ste robili so svojím. Adresy z príbehu v skutočnom prehliadači neotvárajte. Mirror si meria, za koľko sekúnd odpoviete. Ostane to len vo vašom zariadení a dá sa to vymazať. Do cudzieho displeja sa nepozerajte, iba keď vám ho niekto sám ukáže. Kto bude chcieť prestať, odloží telefón a povie mi.“
5. **A hneď potom:** „Teraz všetci ťuknite vpravo hore na *Pomoc* a prečítajte si, čo tam je. Čísla sú skutočné. Neťukajte na ne, iba si zapamätajte, kde sú. Potom to zavrite.“
6. **Čo uvidia.** Čiernu plochu a jednu čiaru. To je správne: treba sa jej dotknúť. Potom si vyberú, čí je telefón: Saša, Domi, Miki alebo Alex. Je jedno, ktoré meno to bude, na príbehu nič nemení. O pár sekúnd príde prvá správa a deň sa začne ťuknutím na *8.B*.
7. **Večer.** Keď sa deň skončí, displej sa zmení na zrkadlo. Biely krúžok treba ťahať hore: pod čiarou sa ukáže, čo ktorá správa chcela. Až potom *Ďalej*, a za ním je ešte päť krátkych obrazoviek. Hotovo je pri vete „Takto vyzeral tvoj pondelok.“
8. **Keby sa niekto rozplakal,** sadnite si k nemu, povedzte „Dobre, že to hovoríš. Nie je to tvoja vina.“ a nenechajte ho samého. Ešte dnes to povedzte vedeniu školy. Celý postup je [nižšie](#keď-sa-dieťa-rozplače-alebo-povie-niečo-skutočné), prečítajte si ho pred hodinou.

**Slabá wifi?** Nech adresu otvárajú po radoch. Stiahne sa asi 210 kB, menej než jedna fotka, a potom už internet netreba.

## Jedna vyučovacia hodina

| Koľko | Čo |
| --- | --- |
| 5 minút | otvoriť adresu, pozrieť si *Pomoc* a vybrať si, čí je telefón |
| 20 minút | každý hrá sám a vy mu do telefónu nepozeráte |
| 15 minút | rozprávate sa, tri otázky sú nižšie |
| 5 minút | rezerva |

Deň trvá asi dvanásť minút, večer tri až päť. Kto číta pomalšie, tomu ide deň pomalšie. Kto skončí skôr, stlačí na konci *Iná chvíľa* a zahrá jednu chvíľu dňa inak. Alebo napíše na papier najlepšiu správu dňa.

**Po pätnástich minútach povedzte,** že ostáva päť. **Po dvadsiatich zastavte všetkých**, aj tých, čo nedohrali. Kto hrá na svojom telefóne, o nič nepríde: pokračovať môže doma alebo nabudúce, presne tam, kde prestal. Na školskom počítači sa deň sám nevymaže: pred odchodom nech každý otvorí vľavo hore *Simulácia* a stlačí *Vymazať všetko*. Nabudúce začne odznova. Povedzte im to vopred.

**Keď zastavíte, povedzte všetkým:** „Ak sa niekomu niečo z toho stalo naozaj, hoci aj dávno, nie je to jeho vina. Vpravo hore je *Pomoc*. Po hodine môžete prísť za mnou, a ak tu nebudem, za *(meno)*.“ To meno si zistite skôr, než začnete.

**Keď hráte spolu na projektore**

- Zatiahnite závesy, obrazovka je tmavá.
- Písmo zväčšíte klávesmi Ctrl a +, stačí dva- až trikrát.
- Správy čítajte nahlas. Zo zadnej lavice ich nevidno.
- Keď príde správa, ktorá niečo chce, podržte ju myšou. Kým je ponuka otvorená, nič nové nepríde a môžete sa triedy pýtať, čo s ňou. Beží iba odpočet pod výhrou, a keď dobehne, nestane sa nič.

## Hodina bez telefónov

Pre deň, keď Mirror ešte pustiť nemôžete, a na papieri aj pre toho, kto nehrá. Napíšte na tabuľu dve správy aj s tým, od koho sú:

> **Mgr. Horváthová, oznamy triedy:** Exkurziu prosím potvrďte dnes do 15:00. Formulár je na stránke školy: zslipova.nanecisto/exkurzia
>
> **apple_official_1:** Vyhral si iPhone 17 Pro Max! Klikni na link a zober si ho. Ponuka vyprší o 2 minúty.

A tri otázky: **Ktorá je pravá? Podľa čoho sa to dá spoznať? Komu by sa dala ukázať?**

| Koľko | Čo |
| --- | --- |
| 10 minút | každý sám na papier |
| 10 minút | vo dvojiciach: na čo prišiel ten druhý a ja nie? |
| 15 minút | spolu na tabuľu. Súria obe, takže podľa toho sa to spoznať nedá. Potom prezraďte, čo by zistili v telefóne: účet *apple_official_1* vznikol dnes ráno, nemá fotku a stránku, na ktorú posiela, si mohol kúpiť hocikto. (V Mirrore je pod správou aj adresa, ktorá sa na Apple iba podobá. Na tabuľu ju nepíšte, aby ju nikto neskúšal otvoriť.) O exkurzii hovorila triedna aj na hodine a písala rodičom. A kto už na takej stránke heslo napísal? Dá si nové, odhlási všetky ostatné zariadenia a povie to niekomu dospelému. |
| 10 minút | čísla, ktoré sa oplatí poznať: Linka detskej istoty 116 111, Polícia 158, tiesňová linka 112. A veta, ktorou sa dá začať: „Potrebujem ti niečo ukázať.“ Nakoniec povedzte: „Ak sa niekomu niečo z toho stalo naozaj, hoci aj dávno, nie je to jeho vina. Po hodine môžete prísť za mnou.“ |

Koncovka *.nanecisto* je vymyslená, aby adresa nikam neviedla. Keď sa na ňu niekto spýta, povedzte to rovno.

## Čo je v pondelku

| Kedy | Čo príde | Podľa čoho sa to dá spoznať |
| --- | --- | --- |
| 14:20 | Triedna súri: potvrďte exkurziu dnes do 15:00. | Je pravá, aj keď súri. Triedna o exkurzii hovorila na hodine a písala aj rodičom, správa prišla do oznamov triedy a formulár je na stránke školy. |
| 14:33 | „Vyhral si iPhone 17 Pro Max!“ a pod tým odpočet. | Falošná výhra, ktorá chce heslo (phishing). Účet vznikol dnes ráno, nikto nesúťažil a takú adresu si kúpi hocikto. Keď čas vyprší, nestane sa nič. |
| 16:40 | Trieda zbiera fotky na nástenku a na stránku školy. | Na fotke býva viac, než si všimneme: číslo domu, názov školy, zastávka pod oknom. |
| 18:40 | V účte je niekto cudzí. V tom požičanom, ak heslo odišlo, inak v Mininom. | Z jej účtu príde tá istá výhra, ale Miňa takto nepíše. Pomôže dať si nové heslo a potom odhlásiť všetky zariadenia. |
| 21:14 | „ahojjj nechces spoznat“ od neznámeho Tomáša. | Účet má tri týždne, nemáte spoločných kamarátov a na jedinej fotke je auto. Žiadosť sa dá prijať, vymazať, zablokovať, ukázať niekomu alebo nechať tak. |

Keď tieto znaky chýbajú, ešte to neznamená, že je správa v poriadku. Rozhoduje, čo chce.

Zvyšok dňa je rezeň, šesť rožkov, flauty a Nina, ktorá sa bojí spievať. Asi polovica správ nič nechce, lebo tak to v telefóne chodí.

Deti v príbehu píšu bez dĺžňov a mäkčeňov, väčšinou aj bez veľkých písmen. Dospelí píšu správne, iba babka šetrí čiarkami aj bodkami. Je to naschvál. Naschvál je aj to, že si 8.B posiela domácu úlohu z matematiky.

V pondelku nie je nič sexuálne ani násilné. Tomáš napíše najviac tri krátke správy a o nič nežiada. Kto klikne na výhru, neprehral: účet sa v príbehu dá zachrániť a dospelí v príbehu prídu a nehnevajú sa. Mirror nedáva body ani známky a nikomu nič nehlási, ani vám.

Obrázok, ktorý si dieťa na konci večera môže uložiť alebo vytlačiť, je jeho a nie je to známka. Každý ohyb je jedna chvíľa dňa, a kde sa čiary vlnia, tam o tom vedel ešte niekto. Nevešajte ho na nástenku a neporovnávajte, kto aký má.

## Tri otázky po hre

1. Ktorá správa bola najlepšia?
2. Ktorá niečo chcela? Podľa čoho sa to dalo spoznať?
3. Komu by sa dala ukázať, keby prišla naozaj?

Pri druhej začnite výhrou o 14:33, tú by už mali mať za sebou všetci.

Nepýtajte sa, kto klikol. Kto o tom chce hovoriť, začne sám.

V Mirrore sa dá odkaz podržať a celá adresa sa ukáže zblízka. Na skutočnom telefóne to neskúšajte, niektorý pri tom stránku rovno načíta. Adresu si iba prečítajte. A ukážte ju niekomu.

Keď niekto začne pred celou triedou hovoriť o niečom, čo sa mu naozaj stalo, jemne ho zastavte: „Ďakujem, že to hovoríš. Dopovieš mi to po hodine, len mne.“ A po hodine sa ho na to naozaj opýtajte. **Nemôžete ostať?** Povedzte dieťaťu, kto ho vypočuje a kedy, a zaveďte ho k nemu osobne.

## Keď sa dieťa rozplače alebo povie niečo skutočné

Hra počká. Čísla, na ktorých pomôžu, sú na každej obrazovke vpravo hore pod slovom *Pomoc*.

- **Sadnite si k nemu.** Telefón môže odložiť, dohrať nemusí. Ostatní hrajú ďalej. Samo ho nenechávajte ani na chodbe: keď musíte zostať s triedou, pošlite niekoho po kolegyňu alebo kolegu.
- **Povedzte:** „Dobre, že to hovoríš. Nie je to tvoja vina. Vyriešime to spolu.“
- **Nesľubujte,** že to nikomu nepoviete. Povedzte, komu to poviete a prečo.
- **Správy a fotky nemažte, nekopírujte a neposielajte ďalej.** Nechajte ich v telefóne.
- **Ešte v ten deň** to povedzte vedeniu školy alebo školskému psychológovi. Ak suplujete, aj triednej učiteľke alebo učiteľovi. Ak je dieťa v nebezpečenstve, volajte 158 alebo 112.
- **Bojí sa o svoj skutočný účet?** Nech si ešte dnes na svojom zariadení zmení heslo a odhlási všetky ostatné. Heslo nech vám nepovie.
- **Poradia aj vám.** Na Linku detskej istoty **116 111** sa môžu obrátiť aj dospelí, keď ide o dieťa. Rodičovská poradňa tej istej linky, aj pre učiteľov, má číslo **0800 500 500**: každú stredu 13:30 – 19:30, bezplatne a anonymne. (Overené na [ldi.sk](https://www.ldi.sk/) 27. 12. 2026.)

## Rodičom aspoň tri dni vopred

Toto môžete poslať tak, ako to je:

> Dobrý deň, *(deň a dátum)* na hodine skúsime asi na dvadsať minút Mirror. Je to vymyslený telefón dieťaťa z 8.B a v ňom jeden obyčajný deň: správy od kamarátov, od mamy, od babky. Trieda si v ňom posiela aj domácu úlohu, lebo tak to v triedach chodí. Medzi správami je falošná výhra, ktorá chce heslo, niekto cudzí v účte a pozdrav od neznámeho človeka, ktorý sa chce zoznámiť. Deti vopred vedia, že telefón aj ľudia v ňom sú vymyslení, a na hodine budem celý čas pri nich.
>
> Hrať budú na svojich telefónoch. Kto telefón nemá alebo ho nechce použiť, bude hrať na školskom počítači alebo vo dvojici. Kto nedohrá, môže na svojom telefóne pokračovať doma. Buďte pri tom, prosím, Vy. Vopred si to môžete pozrieť tu: *(adresa Mirrora)*. Adresy, ktoré prídu v správach, patria k príbehu. V skutočnom prehliadači ich neotvárajte.
>
> Mirror sa nepýta na meno, vek ani skutočné heslo a na internet nič neposiela. Server, na ktorom je, si ako pri každej inej stránke môže zapísať, kedy, z akej sieťovej adresy a z akého zariadenia ju niekto otvoril. Čo v nej dieťa robilo, sa nedozvie. V zariadení, na ktorom dieťa hrá, ostane iba záznam o hre: ktoré vymyslené meno si vybralo, čo v príbehu spravilo, za koľko sekúnd odpovedalo, ktoré slovo si večer vybralo, kde skončilo a či malo zapnutý zvuk. Vymaže sa jedným tlačidlom.
>
> Stojí za tým *(kto, aj s kontaktom, z rámčeka na začiatku tohto návodu)*. Je to prvá verzia, s deťmi ju ešte nikto nevyskúšal a nevidel ju ani psychológ. Skôr než začneme, prečítajú si deti stránku *Pomoc*: sú na nej čísla liniek a rady, čo robiť, keď im píše niekto cudzí, keď sa im niekto vyhráža alebo má ich fotku.
>
> **Prosím, odpíšte mi áno alebo nie.** Ak neodpíšete, Vaše dieťa hrať nebude a dostane inú prácu.
>
> Večer sa ho môžete opýtať, ktorá správa bola najvtipnejšia. A ktorú by Vám ukázalo.
>
> Keby ho po hodine niečo trápilo, ozvite sa mi. Rodičom poradia aj na Linke detskej istoty: **116 111**, vo dne aj v noci, bezplatne.
>
> *(Vaše meno a kontakt)*

**Nestihli ste to?** Presuňte hodinu. Kto neodpísal *áno*, ten nehrá, ani keď už tri dni prešli. Dovtedy poslúži [Hodina bez telefónov](#hodina-bez-telefónov).

## Na spoločných počítačoch

Na konci večera je tlačidlo *Skončiť a vymazať*. Nech ho stlačí každý, kto dohrá. Kto nedohral, otvorí vľavo hore *Simulácia* a stlačí *Vymazať všetko*. Inak ďalší žiak uvidí telefón toho predošlého.

---

# Pre správcu školskej siete

## Mám priečinok `dist`

Vyberte si jedno z dvoch. Ani jedno nie je program: žiadna databáza, žiadne účty, žiadne nastavenia.

- **Jeden súbor.** `dist/mirror.html` obsahuje všetko. Otvorí sa dvojklikom aj bez internetu, alebo ho nahráte na školský web a jeho adresu dáte učiteľom.
- **Priečinok.** Celý obsah `dist` skopírujte na ľubovoľný webový server, pokojne do podpriečinka. Načíta sa rýchlejšie, lebo prehliadač si časti zapamätá. Dvojklikom sa takto neotvorí, na to je `mirror.html`.

Skontrolujte to na telefóne mimo školskej siete: ukáže sa čierna plocha, jedna čiara a slovo MIRROR. Potom adresu dopíšte na začiatok tohto návodu, do riadku *Adresa pre našu školu*, a pošlite ho učiteľom.

Súbor neposielajte žiakom do telefónov v správe. Najmä na iPhone sa nemusí otvoriť správne. Adresa funguje všade.

**Žiak potrebuje** telefón, tablet alebo počítač s Chromom, Edgeom, Firefoxom alebo Safari a displej široký aspoň 360 bodov.

**Sieť:** prvé otvorenie priečinka stiahne asi 210 kB, ak server súbory komprimuje, inak asi 430 kB. Súbor `mirror.html` má asi 470 kB. Všetko príde v prvých sekundách, potom môže sieť aj vypadnúť.

## Nemám priečinok `dist`

Nainštalujte [Node.js](https://nodejs.org) 22.18 alebo novší a v priečinku projektu spustite:

```powershell
npm install
```

```powershell
npm run build
```

Na skúšku na vlastnom počítači potom stačí toto a otvoriť adresu, ktorú program vypíše:

```powershell
npm run preview
```

## Súkromie

- **Na nič sa nepýta.** Nechce meno, vek, triedu ani e-mail a nikde sa v ňom nedá písať vlastný text.
- **Nič neposiela.** Nemá analytiku, reklamu, cudzie písma ani cookies. Nepoužíva kameru, mikrofón ani polohu.
- **Pamätá si jediný záznam,** a to iba v prehliadači, v ktorom sa hralo: meno vybraté na telefóne, zoznam ťahov, pri odpovediach aj to, koľko sekúnd trvali, slovo vybraté večer pri jednej otázke, naposledy otvorenú obrazovku a či je zapnutý zvuk. Celý sa dá prečítať aj vymazať v časti *Simulácia*.
- **Váš server** si ako pri každej inej stránke môže zapísať, kedy, z akej sieťovej adresy a z akého zariadenia ju niekto otvoril. Čo v nej robil, sa nedozvie.
- **Von vedú iba odkazy v časti *Pomoc*:** tri telefónne čísla, jeden e-mail a štyri adresy. Otvoria sa, len keď na ne niekto klikne.

---

Kto bude na Mirrore pokračovať, nech začne súborom [VYVOJ.md](VYVOJ.md). Čo je hotové, čo je ďalej a čo sa nepodarilo, je v [DENNIK.md](DENNIK.md). Písmo Lexend je pod licenciou [SIL Open Font License 1.1](app/fonty/OFL.txt).
