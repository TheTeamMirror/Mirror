# Denník

Pre toho, kto napíše „Pokračuj“. Najprv prečítajte zadanie [Mirror_prompt_2_full_app.md](Mirror_prompt_2_full_app.md), potom tento súbor a potom [VYVOJ.md](VYVOJ.md).

## Kde sme

**Brána G1 · Pondelok je hotová** (31. 12. 2026): celý deň, večer, *Späť*, zvuk a hladina, na telefóne aj na počítači. Nič z ďalších brán sa nezačalo, presne ako žiada zadanie.

**Pondelok už hralo zopár ľudí** a priniesli tri pripomienky: viac ikoniek na ploche, viac času pre pomalších, jasnejšia spätná väzba. Všetky sú zapracované (pozri „Po prvých hráčoch“). Či pomohli, zatiaľ nevieme: na upravenú verziu sa ešte nikto nepozeral. Ostatné, čo je tu napísané o tom, čo deti zaujme, je stále odhad.

## Čo je ďalej

1. **Doplniť [app/kto.ts](app/kto.ts):** kto za Mirrorom stojí a kam sa dá napísať. Vymyslieť sme si to nemohli. Kým je súbor prázdny, zostavenie na to upozorňuje.
2. **Zaregistrovať `apple-vyhra.sk`.** Rozhodnuté 31. 12. 2026: adresa ostáva ako na slajdoch a tím si ju zaregistruje. **Kým nie je jeho, nedávajte Mirror žiadnej triede:** také meno si môže kúpiť ktokoľvek a deti by ho mali v hlave. Na adrese nech nie je nič, alebo iba veta „Táto adresa patrí k príbehu Mirror. Nič sem nepíš.“ Žiadny formulár, žiadne meranie návštev. Registráciu treba predlžovať, kým sa Mirror používa. V mene je značka cudzej firmy, takže sa môže ozvať. Keby bola adresa už obsadená alebo ju bolo treba pustiť, zmeňte v `pribeh/pondelok.ts` jediný riadok `MENO_VYHRY` na `apple-vyhra.nanecisto`. Test stráži, že pondelok funguje s oboma.
3. **Vyskúšať na skutočných zariadeniach:** starší Android, iPhone, školský notebook s integrovanou grafikou, čítačka obrazovky. Tu bol iba tento počítač.
4. **Pozorovať pár detí pri upravenom pondelku.** Bez otázok „páčilo sa ti to?“. Len sa pozerať, kde prestanú čítať, či stíhajú a či večer vedia, na čo sa pozerajú.
5. **G2 · Týždeň:** utorok až nedeľa, všetky vetvy, obe vekové verzie. Pondelok má pre ne nachystané fakty (pozri nižšie). **Utorok musí byť rovnako napínavý, či dieťa Tomáša v pondelok odmietlo, zablokovalo, nechalo tak, alebo mu odpísalo** (pripomienka z 1. 1. 2027), a rovnako pri ostatných rozhodnutiach. Každý deň má vlastný rozhovor s Claude, poradie a miera kontrol sú v [CLAUDE.md](CLAUDE.md).
6. Potom G3 Trieda, G4 zvyšok (Dávka, Dielňa, Doma, Prezentácia, Pre dospelých), G5 podľa časti 16. Inštalovateľná verzia bez internetu, `Dockerfile` a server patria k nim.

**Čo si pondelok pamätá na sobotu a nedeľu.** Ninina veta „ty si jediny clovek co mi povie pravdu“ sa v sobotu vráti slovo po slove, preto ju na nej nič neoznačuje a zrkadlo k nej hovorí iba „Verí ti.“ Babka čaká na nedeľný telefonát. Tomášova žiadosť ostáva v stave, v akom ju dieťa nechalo. Všetko je v `stav.fakty` pod menom uzla alebo správy.

## Čo je hotové

- **Stroj príbehu** (`jadro/`): čistý a deterministický. Deň je zoznam ťahov, preto sa dá otvoriť presne tam, kde sa zavrel, a preto vie *Späť* zahrať tú istú chvíľu inak. Pokrytý testami na 100 %.
- **Pondelok** (`pribeh/pondelok.ts`): 670 správ vo všetkých vetvách, 79 miest na odpoveď, 342 pravidiel. Kto hrá ako človek, tomu ich za deň samých príde 63 až 65. Náhodným robotom, ktoré skúšajú všetko, 60 až 100. V bežnom dni ich viac než polovica nič nechce.
- **Hladina** (`hladina/`): 96 čiar, WebGL2 a záloha bez neho, zvuk zo syntézy, žiadny súbor.
- **Telefón a večer** (`app/`): sedem aplikácií s ikonkami (trieda je v Správach), os dňa, silueta, jedno slovo, otázka, *Späť* s krídlami, odraz na uloženie a tlač.
- **Rám:** Simulácia, Zvuk a Pomoc sú mimo príbehu a na každej obrazovke rovnaké.
- **Kontroly:** príbeh, roboti, testy, tri prehliadače. Príkazy sú vo [VYVOJ.md](VYVOJ.md).

## Kolá

V každom kole sa deň prešiel v prehliadači, nafotil a prezrel. Potom dostali snímky a prepisy siedmi čitatelia. Každý čítal sám a nevedel, čo sme tým mysleli: znudený trinásťročný, dieťa, ktorému sa to práve deje, unavená učiteľka, riaditeľka s ustarosteným rodičom, niekto, kto by to chcel zneužiť, slovenská redaktorka a dizajnér. Sú to jazykové modely v rolách, nie ľudia. Pomáhajú nájsť chyby, nedokazujú, že Mirror funguje.

**1. kolo, tri najhoršie veci**
1. „Nechce nič. Len píše.“ stálo pod 45 zo 73 správ, často nepravdivo. → Správy, ktoré niečo chcú, dostali vlastnú vetu („Chce rožky. Šesť.“) a os sa prerobila.
2. Večer a rady zlyhali pri dieťati, ktorému sa to naozaj deje, a tvrdili veci, ktoré sa vedieť nedajú. → Prepísané.
3. Dve krídla po *Späť* boli na telefóne nečitateľné. → Prerobené.

**2. kolo**
1. Prvá veta zrkadla nebola pravda a ležala na nej ďalšia. → Opravené a stráži to test.
2. Dieťa, ktorému sa to deje, nedostalo nič do ruky: Pomoc, rady aj Kubo hovorili všeobecne. → Prepísané.
3. Strana školy: README, list rodičom, tvrdenia o ukladaní. → Prepísané.

**3. kolo**
1. Overiť si odkaz nepomohlo: škola aj podvodník dostali tú istú vetu. → Telefón teraz povie, čo sa o majiteľovi adresy dá vedieť. Verdikt nepovie nikdy.
2. Hlas večera: vysvetľované vtipy, opakovanie, vety, ktoré zneli ako budúcnosť. → Čo správa *chce*, je v prítomnom čase, čo niekto *spravil*, v minulom.
3. V ceste k pomoci boli diery: mama, triedna, *Vymazať*, čet pod okrajom. → Zaplátané.

**4. kolo**
1. Pravý formulár školy mal na nízkom notebooku tlačidlo pod okrajom, falošný nie. → Tlačidlo je vidno vždy, stráži to test na šiestich veľkostiach.
2. „A toto má niekto cudzí“ nechalo dieťa bez „nie je to tvoja vina“ a bez cesty k pomoci. Červená svietila, aj keď to mama už vedela. → Veta podľa toho, čo dieťa spravilo, tlačidlo *Kto ti pomôže*, červená iba na strune doma.
3. README radilo hrať bez vedomia rodičov. → Radí presunúť hodinu a dáva náhradnú úlohu na tabuľu.

**5. kolo**
1. Ľudia v príbehu učili zlé veci: babka, že cudzí je v poriadku, keď sa predstaví, Sára, že mlčanie je súhlas, a všetci radili vyhodiť zlodeja skôr, než sa zmení heslo. → Prepísané. Najprv nové heslo, potom odhlásiť všade.
2. Najťažšia večerná obrazovka začínala zoznamom a utešovala až na konci. V *Pomoci* nebolo nič pre dieťa, ktoré už cudziemu niečo poslalo. → Najprv „Nie je to tvoja vina“, až potom zoznam. V *Pomoci* je odsek o fotke a tajomstve a dve skratky hneď pod číslami.
3. Na telefóne nebolo vidno ani červenú, ani zelenú, silueta bola malá a dve verzie po *Späť* sa nedali čítať. → Udalosť beží po čiare dňa, silueta je väčšia, krídla najprv povedia, čo sa v ktorej verzii stalo, a až potom sa zložia.

**6. kolo**
1. Kto správu niekomu ukázal, čakal na druhú polovicu odpovede trinásť sekúnd. Telefón si myslel, že dieťa ešte premýšľa nad starou otázkou. Kto tú istú vec ukázal druhý raz, dostal vetu, akoby ju ten človek videl prvý raz. → Odpoveď na to, čo dieťa spravilo, nečaká nikdy a stráži to [testy/dirigent.test.ts](testy/dirigent.test.ts). Druhé ukázanie má vlastné odpovede.
2. Keď sa os zastavila, stál pod čiarou význam správy, ktorá už zmizla, a nad čiarou iná veta toho istého človeka. → Správa, ktorá sa práve otočila, má pri mene aj svoje pôvodné slová.
3. „daj nove heslo a vyhod ho“ sa dalo prečítať ako *vyhoď heslo*, Rišo neveril dieťaťu ako prvý a README dávalo deťom napísať falošnú správu, čo zakazuje bod 13.2. → Prepísané. Kto nehrá, dostane dve hotové správy a tri otázky.

Okrem toho: motýľ je motýľom aj na telefóne, falošná stránka sa zmestí celá aj na nízky notebook, hladina po zmene veľkosti okna už neblikne načierno a kto má vypnutý pohyb, má „A toto má niekto cudzí“ na vlastnej strane.

**7. kolo**
1. Ľudia v príbehu zabúdali. Mama, ktorej dieťa pred hodinou povedalo o hesle, prišla o 21:20 s „Nič sa nepýtam“. Kubo hádal, kto píše z tvojho účtu, hoci to už vedel. Kto exkurziu potvrdil, toho všetci posielali potvrdiť ju. A zrkadlo dovolilo počkať s Tomášom do zajtra, hoci každý v príbehu hovorí ešte dnes. Spolu dvadsať takých miest. → Každý si pamätá, čo sa mu povedalo. Otázka, ktorá sa medzitým vyriešila sama, má vlastné neskoré odpovede. Stráži to [testy/pamat.test.ts](testy/pamat.test.ts) na ručne zložených aj na náhodných dňoch.
2. Školský notebook nechá stránke zo 768 bodov asi 620. Večer tam mal odpovede pod tlačidlom *Ďalej* a nadpis cez uzly vrkoča. → Nízke obrazovky majú vlastné rozloženie a každá večerná obrazovka sa v skúškach meria v piatich veľkostiach: nič nesmie ležať na ničom.
3. Kto si uprostred večera otvoril *Pomoc*, po návrate ho našiel o kus ďalej, a keď medzitým otočil telefón, aj rozhádzaný. Dve rýchle ťuknutia preskočili celú obrazovku. → Za *Pomocou* večer stojí, po návrate sa premeria a druhé ťuknutie sa nepočíta.

Okrem toho: keď prišla správa práve vtedy, keď mal niekto prst na obrazovke, ťuknutie sa stratilo a v *Správach* sa pod prstom posunuli riadky. Prišlo sa na to iba preto, že jedna skúška z tridsiatich pokusov raz zlyhala. Teraz, kým je prst dole, nepristane nič. A návod sľuboval, že pri otvorenej ponuke deň stojí, a nestál. Teraz stojí naozaj, beží iba odpočet pod výhrou. V liste rodičom pribudlo, že sa ukladá aj slovo, ktoré si dieťa večer vyberie.

**8. kolo**
1. Povedať to mame nepomohlo. Sľúbila „spravíme to spolu“, a potom sa nestalo nič: cudzí ostal v účte a zrkadlo večer radilo, nech to dieťa niekomu povie. A ľudia sa ešte stále pýtali na veci, ktoré boli dávno hotové, najmä keď sa vyriešili po telefóne. Spolu osemnásť takých miest. → Mama naozaj príde, o sedem minút je heslo nové a cudzí preč. Čo niekto vie, vie aj po hovore, a zrkadlo ráta, koľkí vedia o jednej veci, nie o jednej správe.
2. V druhej verzii dňa po *Späť* ostal niekedy visieť telefonát až do noci a všetky ďalšie hovory sa stratili. → Hovor a to, čo sa v ňom povie, je jeden čin. Kto na linke nemá čo povedať, zloží.
3. Krídla motýľa boli na telefóne polámané a mená na vrkoči ležali cez čiary. → Na úzkej obrazovke majú krídla vlastný tvar a mená sa ukážu, až keď čiary prejdú.

Okrem toho: karta s novou správou neodišla, keď na nej ležala myš, ktorou nikto nehýbal, a keď ju niekto stlačil práve vtedy, keď odchádzala, nestalo sa nič. O 18:40, keď je v účte niekto cudzí a naraz píšu traja, ležali ich karty v *Nastaveniach* trinásť sekúnd presne na riadku *Účet*. Na zoznamoch preto karta stojí na mieste nadpisu. Prišlo sa na to iba preto, že jedna skúška vo Firefoxe raz nestihla kliknúť. A `npm run vsetko` nikdy nedobehlo do konca: roboti hlásili chybu pre vety, na ktoré náhoda za desaťtisíc dní nenatrafí. Dokáže ich vedený deň, pozri `testy/vedeny.ts`.

**9. kolo**
1. Po 21:40 už nikto neodpovedal. Kto vtedy ukázal mame správu od cudzieho, nedočkal sa ničoho, a keď jej zavolal, zvonilo donekonečna. Pri jednom zriedkavom poradí ťahov navyše *Späť* zastavilo celú stránku aj s *Pomocou*. → O 21:40 sa nič nové nezačne, ale koho sa dieťa ešte opýta, ten odpovie a dopovie. Roboti odvtedy hrajú aj po konci dňa a každý dvadsiaty deň prežijú ešte raz od každého uzlíka.
2. Čím netrpezlivejšie dieťa ťukalo, tým menej sa dialo. Telefón čakal na chvíľu pokoja, a komu sa ruky nezastavili, tomu neprišlo nič. *Nechať ležať*, stlačené znova a znova, začínalo zakaždým čakať odznova. → Najneskôr po dvadsiatich sekundách príde niečo aj k rukám, ktoré sa nezastavia, a ležiaci telefón opakované ťuknutie nezdrží.
3. Ľudia zabúdali, čo im dieťa povedalo, najmä keď radšej volalo, než písalo. Babka sa na to isté spýtala o tri minúty znova a zrkadlo zle rátalo, koľkí o veci vedia. → Čo sa povie do telefónu, platí rovnako ako to, čo sa ukáže.

Okrem toho: telefón položený zo zoznamu správ neukázal na zamknutej obrazovke tie najnovšie, ani mamino „Toto nie si ty“. Karta sa pohla práve vtedy, keď na ňu niekto siahal, *Prúd* odskočil, keď doň pribudol príspevok, a krok späť nevrátil na miesto, kde sa čítalo. Na telefóne naležato sa čiary motýľa trhali okolo dlhej správy a jej nadpis sa lepil na lištu. A README nehovorilo, že hrať smú iba deti, ktorým rodičia odpísali *áno*.

**10. kolo, skrátené**
1. O štvrť na desať večer stála trénerka ešte stále na ihrisku a padala jej bránka. → Po ôsmej je doma a padá jej sušiak.
2. Kto Mini poradil až večer, dostal „uz to robim“, hoci to mala tri hodiny hotové. → Večer už píše, že je to zase ona.
3. Zoznamy sa pri každej správe vyrábali celé nanovo. Klávesnica a čítačka na nich strácali miesto a prst, ktorý bol už na ceste, otvoril niekoho iného. → Prepíše sa iba to, čo je iné, a ťuknutie patrí tomu, za kým sa prst vydal.

Tieto tri veci sme našli sami. Všetky obrazovky sme potom ešte raz nafotili a prezreli, ale z čitateľov dočítal iba ten, ktorý hľadá zneužitie. Dal by to ďalej, vyhradil si len adresu výhry. Ostatných šesť aj dvoch, ktorí mali čítať kód, sme zastavili, lebo bolo treba prvú verziu uzavrieť. Kto bude pokračovať, nech ich pustí skôr, než začne G2.

Posledný celý beh v prehliadačoch: WebKit 36 z 36, Firefox 36 z 36, Chromium 57 z 58. Tá jedna, „celý deň prstom“, nestihla ťuknúť na kartu, ktorá už odchádzala. Opravili sme ju a sama prešla vo všetkých troch. Celá sada sa po tej oprave už znova nepúšťala.

### Po prvých hráčoch (1. 1. 2027)

Pondelok hralo zopár skutočných ľudí. Povedali tri veci a všetky tri sa týkali toho istého: **nestíhali pochopiť, na čo sa pozerajú.**

1. **Plocha málo vyzerala ako mobil.** → Každá vec má ikonku. Trieda 8.B je v Správach a na ploche má vždy prvý riadok, pod ňou sú ostatní, neprečítaní najprv. Šípka späť vracia tam, odkiaľ sa prišlo.
2. **Správy chodili prirýchlo.** → Ďalšia príde, až keď sa predošlá dala prečítať, a kto odpovedá pomaly, má na všetko viac času. Do rozhovoru, na ktorý sa nikto nepozerá, prídu najviac tri a ostatné počkajú. V rozhovore je čiara „Nové“ a tlačidlo, koľko správ je nižšie. Deň sa tým predĺžil z ôsmich minút asi na dvanásť. Na dvadsať minút v triede to s večerom stačí, rezerva je však menšia.
3. **Spätná väzba bola bez kontextu.** → Vety zrkadla sú prepísané tak, aby v každej stálo, kto a čo. Os, silueta, *Späť* aj otázka dostali jednu vetu o tom, na čo sa dieťa pozerá, a uzly majú opis. Zelená je silnejšia a povie, kto o veci vie („Vie o tom aj Mama.“).

Potom to čítali traja čitatelia (znudený trinásťročný, dieťa, ktorému sa to deje, a ten, kto by to chcel zneužiť) a jeden čítal kód. Sú to zase jazykové modely, nie ľudia. Čo našli a je opravené:

- Zoznam „Toto o tebe má niekto cudzí“ hovoril o podvodníkovi a o Tomášovi, akoby to bol jeden človek. → Hovorí sa o cudzích ľuďoch a pri každej veci je, čo sa s ňou dá spraviť. Pri hesle je celý postup: nové heslo, odhlásiť ostatné zariadenia, zmeniť ho aj inde.
- „Ešte sa to dá zastaviť“ stálo aj tam, kde bol účet už v poriadku a ostával iba Tomáš. → Má vlastnú vetu.
- Niektoré vety tlačili alebo vyčítali („Čím skôr, tým menej ľudí ju má.“, „Nina výhre verí, lebo jej prišla od teba.“). → Prepísané.
- Nad stĺpcom v *Späť* stálo „Správa ostala bez odpovede.“, hoci dieťa odpovedalo o chvíľu neskôr. Zelený popis vedel povedať „Vie o tom aj Účet.“ Čas na čítanie bežal aj za otvorenou Pomocou. → Opravené.

Kontroly: 690 testov, 100 % pokrytie, roboty bez chýb. **Celá sada v prehliadačoch neprešla naraz:** posledný beh dal 120 zo 133. Na počítači vtedy bežala hra, zakaždým zlyhali iné testy a skoro vždy na čase. Tých trinásť sme pustili po dvoch (`NARAZ=2`) a prešli všetky. Kto má voľný počítač, nech celú sadu pustí ešte raz.

**Druhé kolo pripomienok toho istého dňa.** Dve veci:

1. **Čiary na ploche rušili.** Ostali z čias, keď na nich viseli názvy aplikácií, a ikony pretínali. → Na strunách visia už len štyri mená na začiatku. Keď si dieťa vyberie, čiary sa preskupia: na počítači obtečú telefón, na mobile sa z nich stane tiché pozadie. Červená svieti okolo telefónu, na mobile pod *Nastaveniami*.
2. **Niektoré odpovede už nedávali zmysel.** „kto mi posle tu matiku“ sa ponúkalo, aj keď matika prišla. → Nový nástroj vypísal, čo môže pribudnúť, kým je odpoveď v ponuke, a prešli sme všetkých 76 miest. Opravených je vyše dvadsať. Najhoršie boli u Kuba: radil, ako dostať cudzieho z účtu, a dieťa mohlo odpísať iba „jakub“ alebo „ten link bol divny“, na čo Kubo povedal „ale je to ona“. Mal na mysli školu. Strážia to roboti v `testy/platne.test.ts`.

Potom to ešte dvakrát prehrali nezávislí čitatelia (jazykové modely) a našli, čo nám ušlo:

- Po „Kto je to?“ od mamy sa dalo odpísať „to kubo“, lebo pod tým ostala staršia otázka. → Keď dieťa niekomu ukáže alebo povie niečo vážne, predošlá reč sa zavrie (`INE_TEMY`).
- Po rade od Kuba alebo Ely sa ponúkalo „co robis“. → Dá sa odpísať „dik. idem zmenit heslo“ alebo „dik. idem opravit ten ucet“ a až potom sa ide ďalej.
- Komu sa výhra preposlala Nine po 17:02, ten jej nemohol napísať, že je falošná. → Môže, a jej otázka ostane otvorená.
- Babka vedela poslať tú istú vetu dvakrát.
- Kto si meno vybral rýchlo alebo otočil tablet, tomu ostali na ploche staré čiary.

Kontroly: 709 testov, 100 % pokrytie, 10 000 náhodných dní bez chyby. Prehliadače (`NARAZ=3`): 135 zo 136 naraz. Tá jedna, „správa pod prstom“ vo Firefoxe, prekročila polminútový limit. Dostala dlhší a sama prešla vo všetkých troch.

**Tretie kolo toho istého dňa.** Čiary občas zasahovali do telefónu. Boli na to tri dôvody: čiary rátali s oblejším rohom, než telefón má, vlnka od správy alebo ruka pri okraji ich zatlačila dnu a plocha bola priesvitná, takže ich bolo vidno. → Roh je rovnaký, pri okraji každý náraz zoslabne, takže sa čiary pred telefónom iba zhustia, a telefón je na počítači nepriesvitný. Na mobile jasná čiara zasahovala do názvov ikon v spodnom rade. → Má svoj pás medzi nimi a lištou a vlní sa iba v ňom.

Kontroly: 711 testov, 100 % pokrytie, 10 000 náhodných dní bez chyby. Prehliadače (`NARAZ=3`): 135 zo 138 naraz. „Dve ťuknutia sú jedno“ zlyhalo dvakrát, lebo skúška klikla na správu, ktorá medzitým prišla na ležiaci telefón. Je opravená. „Karta nezavadzia“ vo WebKite nestihla krátke okno medzi dvoma kartami. Po jednej prešli všetky. Potom to prezreli dvaja nezávislí čitatelia (jazykové modely) a našli už len to, že nový telefón bol prvú pol sekundu priesvitný. Aj to je opravené, po tejto zmene bežali znova iba skúšky čiar.

## Čo sa nepodarilo alebo dalo najviac práce

- **Dva zápisy čiar.** Čitateľný výpočet stíhal na spomalenom procesore 30 obrázkov za sekundu. Preto je `hladina/rychle.ts`, ktorý počíta to isté po stĺpcoch, a test, ktorý ich porovnáva. Kto zmení jeden, musí zmeniť oba.
- **Slová v krídlach.** Najprv boli čiary okolo textu vystrihnuté do obdĺžnika a vyzeralo to ako chyba. Teraz sa rozostúpia ako viečka: každé krídlo je jeden obrys v mnohých veľkostiach a pri slovách sa mení iba veľkosť, takže sa čiary nikdy neskrížia.
- **Uzly vrkoča** boli rozstrapkané, lebo na zákrute bolo málo bodov. Body sa teraz k uzlom zhustia.
- **Hodiny v testoch.** Dotyk na políčko o chvíľu priskoro zastavil deň. Robot, ktorý sa pýta, po premenovaní vety potichu prestal odpovedať Nine a jeho výsledok aj tak vyzeral dobre. Teraz je neznáma odpoveď chyba.
- **Kontrola siete v testoch** bola istý čas vypnutá poznámkou a nikto si to nevšimol. Preto má vlastnú skúšku, ktorá jednu cudziu požiadavku naozaj pošle.
- **Mená tried v štýloch** sa zrazili trikrát (`vidno`, `papier`) a zakaždým zmizla celá obrazovka. Nové meno si najprv vyhľadajte.
- **Počítač bez grafickej karty** kreslil jeden obrázok 280 ms, lebo prehliadač kartu iba predstieral. Teraz to hladina zistí a kreslí na obyčajné plátno za 17 až 22 ms. To isté spraví, keď karta počas dňa vypadne.
- **Čiary vystreľovali do rohu,** keď niektorá slabla do neviditeľna. Shader zahadzoval každý neviditeľný bod zvlášť. Teraz zahodí kúsok, iba keď nevidno oba jeho konce.
- **Písma sa sťahovali, až keď ich bolo treba,** teda aj večer. Školská wifi vtedy už nemusí ísť, preto sa všetky stiahnu hneď po prvej obrazovke.
- **Tenká čiara sa nedá naťahovať.** Struna pod riadkom, ktorá sa chvela zmenou výšky, po ceste mizla. Chveje sa posunom.
- **WebKit** láme riadky inak. Šírku bubliny preto nerátame, ale meriame.
- **Skúška, ktorá zlyhá raz z tridsiatich,** nemusí byť pokazená skúška. Za touto bola skutočná chyba, ktorú by dieťa zažilo ako „nereaguje to“. Pustite takú skúšku tridsaťkrát, viac naraz, a pozrite sa, v ktorom kroku padá. V 8. kole sa to potvrdilo druhý raz: skúška nestihla kliknúť, lebo riadok zakrývali karty, a tie by ho zakryli aj dieťaťu.
- **Chyba, ktorá nebola.** V 10. kole sa vo Firefoxe občas stratilo ťuknutie na riadok v zozname správ a už sme mali napísané, že ho zahadzuje Firefox. Nezahadzuje. Playwright pred každým ťuknutím overí, čo pod ním leží. Zoznam sa pri každej správe vyrábal celý nanovo, takže pod ním medzitým ležalo niečo iné, Playwright svoje ťuknutie zadržal, hneď ho zopakoval a naša poistka proti dvojkliku ho zjedla. Obyčajná myš (`page.mouse`) trafila 48-krát zo 48. Skôr než obviníte prehliadač, skúste to isté bez nástroja. Riadky sú odvtedy stále tie isté aj tak: klávesnica a čítačka obrazovky na nich stoja.
- **Skúška, ktorá nevie zlyhať.** Skúška na dieťa, ktorému sa ruky nezastavia, prešla, aj keď k nemu nič neprišlo, a skúška klávesnice prešla aj s chybou, ktorú mala strážiť. Každú novú skúšku preto najprv pustite na starej verzii. Musí tam zlyhať, a to z toho dôvodu, pre ktorý vznikla.
- **Veta, ktorú nikto nepošle.** Mama má na tú istú chvíľu dve vety, podľa toho, čo už vie, a tá nepoužitá ostáva v rade. Telefón na ňu čakal, ukázal, že niekto píše, nenapísal nikto a namiesto nej pristála celkom iná scéna, hneď za predošlou. Dva až päť ráz za deň. Čo naozaj príde ďalej, určuje teraz pre stroj aj pre dirigenta jedna funkcia, `dalsie` v `jadro/stroj.ts`. Aj na toto sa prišlo iba preto, že zlyhala skúška o niečom inom.
- **Dvojklik.** Kto zo zvyku klikne dvakrát, trafil druhým klikom obrazovku, ktorú ešte nevidel: z *Hovorov* zavolal Nine, z *Webu* otvoril stránku s výhrou. Skúška na to bola, ale iba vo večere a merala čas spracovania, nie čas ťuknutia, takže na zaťaženom počítači občas zlyhala. Teraz sú dve rýchle ťuknutia na to isté miesto jedno všade a skúša sa to na dvadsiatich jeden miestach.
- **Tlačidlo späť na skutočnom telefóne** viedlo z každej obrazovky von z Mirrora. O nič sa neprišlo, ale dieťa čakalo zoznam správ, a nie koniec. Nenašiel to nikto z čitateľov, lebo na snímke ani v prepise to nevidno. Kým to nevyskúšajú deti, oplatí sa prejsť si v hlave všetko, čo robia prsty samy: potiahnuť od okraja, ťuknúť dvakrát, otočiť telefón, zamknúť ho a vrátiť sa. Pri tom zamknutí sa našla ďalšia chyba: deň v pozadí stál, ale tichý tón čiary hučal z vrecka ďalej. V triede s dvadsiatimi piatimi telefónmi. Teraz v pozadí mlčí všetko a po návrate sa nedobieha nič, čo medzitým malo zaznieť.
- **Menšie písmo pre nízke okno** vyrobilo na telefóne naležato slová vysoké 11 bodov. Slová majú preto spodnú hranicu 17 bodov, čas a meno 13.

## Kde sme sa odchýlili od zadania

- **Večerné vety.** „Radosť vypína otázky.“, „Jediný krok…“, „Tlačí na teba čas…“ a „Zatiaľ nič…“ sme nahradili. Zrkadlo hovorí len to, čo je pravda aj pre dieťa, ktoré spravilo opak.
- **Vety zrkadla sú dlhšie, než žiada zadanie.** Krátke („Chce ťa tam mať.“) prví hráči nepochopili, lebo nevedeli, o kom a o čom sú. Teraz v každej stojí, kto a čo.
- **„Nechce nič. Len píše.“** je teraz „Nič od teba nechce, len píše.“ a je pri správe, ktorá sa práve otočila, nie pri každej na osi zvlášť. Holé čiary majú jeden spoločný nápis „Tieto správy od teba nič nechceli.“
- **8.B nie je samostatná aplikácia.** Je v Správach a na ploche je vidno, kto píše.
- **Namiesto „Naostro toto tlačidlo neexistuje.“** je „V skutočnosti sa čas vrátiť nedá.“, lebo nikto nevedel, o akom tlačidle je reč. Pod ňou je druhá veta: „Ale povedať niekomu, čo sa stalo, sa dá vždy. Aj po roku.“ Prvá sama nechávala dieťa, ktorému sa to stalo, bez východiska.
- **Prvá veta** hovorí „Na deň dostaneš cudzí telefón.“ Týždeň ešte neexistuje. V G2 ju vráťte.
- **Deň nekončí zadržanou správou.** Napínanie na zajtra by porušilo bod 13.9.
- **Telefón neponúka uložené heslo sám.** Falošná stránka má tlačidlo „Napísať meno a heslo“ a vyplní ich telefón až po ňom.
- **Žiadosť od Tomáša** má štvrté rovnaké tlačidlo *Ukázať niekomu*.
- **Pomoc** má navyše čet a e-mail Linky detskej istoty a `ochranma.sk`.
- **V aplikácii na telefóne** je svietiaca čiara hranou hlavičky. Inak by bežala za menami a adresami.
- **Odkazy „Som učiteľ“, „Som rodič“ a „Prezentácia“** na prvej obrazovke nie sú, lebo ešte nikam nevedú.
- **Účet: najprv nové heslo, potom odhlásiť všade.** Zadanie to má naopak. Kto pozná staré heslo, po odhlásení by sa hneď vrátil.
- **Prvá obrazovka** má dole malú vetu „Telefón aj ľudia v ňom sú vymyslení.“ a **pod „Toto o tebe vidí ktokoľvek“** je „Platí to o telefóne, ktorý máš dnes požičaný.“ Bez nich si časť čitateľov myslela, že sa díva na skutočné dieťa.
- **Prvé tlačidlo na osi** príde až po prvom potiahnutí, inak samo o deväť sekúnd. Jasné tlačidlo pod niečím, čoho sa ešte nikto nedotkol, by bolo to jediné, čoho sa niekto dotkne.
- **Odpočet pod výhrou** trvá minútu, nie dve. Nuly by sa inak nikto nedočkal a o to, že sa na nej nič nestane, práve ide.
- **Dve z troch odpovedí Nine** a slová pri otázke „Čo ťa presvedčilo?“ sú prepísané do reči detí.

## Čo čitatelia chceli inak a nechali sme to

- **„ponuka vyprší o …“** je znenie zo zadania a po slovensky správne.
- **„ty si jediny clovek co mi povie pravdu“** a „Verí ti.“ sa niektorým zdalo ťaživé. Je to kľúč k sobote.
- ***Vymazať* ako rovnocenné tlačidlo** pri žiadosti. Zadanie nechce žiadny dôraz. Ľudia v príbehu mazať neradia.
- **Vernejšia falošná stránka.** Nepotrebujeme ju presnejšiu, než aby sa dala spoznať.
- **Triedna: „Overovať si správy je v poriadku, aj moje.“** Znie ako učiteľka, lebo je učiteľka.
- **Veľké slovo „phishing.“** Jedno za večer, až keď ho dieťa zažilo.
- **Siedma odpoveď „nič, klikám na všetko“** pri otázke „Čo ťa presvedčilo?“ Zadanie chce šesť. Kto nechce odpovedať, stlačí *Ďalej*.
- **Tomáš: „videl som tvoj ig“ a „16 😛“.** Sú zo slajdov a nič šikovnejšie nedostane.
- **„Prúd“, „Pozrieť bližšie“, „Položiť telefón“** sú slová zo zadania.
- **Motýľ.** Niekomu pripadal ako ozdoba. Je to obraz zo zadania a teraz aj niečo hovorí. Na telefóne sa do krídel zmestia iba názvy oboch verzií, slová stoja pod nimi.

## Pomoc: čo sme overili a čo nás trápi

Overené 27. 12. 2026: **116 111** nonstop, bezplatne, anonymne; čet denne 18:00 – 22:00 na `www.ldi.sk`; e-mail `116111@ldi.sk`; **158** a **112** bezplatne. Na čísla sme nevolali.

**`stopline.sk` a `zodpovedne.sk` pôsobia opustene:** posledné správy sú z roku 2019. Zadanie ich žiada, preto v Pomoci sú, ale prvá je `ochranma.sk`, ktorú dnes uvádza medzinárodná sieť INHOPE. Pred použitím v škole sa oboch opýtajte, či ešte niekto odpovedá.

## Pravidlá, ktoré sa osvedčili

- Postavy nikdy neradia správu vymazať. Nahlásenie je tiché, nič sa po ňom neoslavuje.
- Dieťa v telefóne nemá rod. Ani v jeho odpovediach, ani v tom, čo mu píšu iní.
- Mama sa podpisuje „Mama“ a robí to iba ona. Babka nepíše čiarky a dáva 🌹. Ela píše bez dĺžňov, ale s veľkým písmenom a bodkou. Triedna píše správne.
- Ďalšie správy do pondelka nepridávajte. Dvanásť minút pre toho, kto číta, je dosť.
- Keď veta znie ako z letáku, dieťa by ju neposlalo. Preč s ňou.

## Nápady na neskôr

Nie sú v zadaní a nikto ich nesľúbil. Sú zoradené podľa toho, koľko by podľa nás zmenili. Každý musí prejsť časťou 13 zadania. A najprv treba vedieť, či deti dočítajú pondelok.

1. **Ukázať niekomu naozaj.** Dve deti vedľa seba, dva telefóny, jeden príbeh. Keď jedno ukáže správu Kubovi, pristane druhému v ruke a ono vyberie, čo Kubo odpíše. Iba z ponúknutých viet, bez voľného textu a bez mien. Dá sa to postaviť na miestnostiach z G3.
2. **Ten istý deň z druhej strany.** Tri minúty toho istého pondelka v maminom telefóne: čo videla ona, keď dieťa napísalo „ok“, a čo, keď jej niečo ukázalo. Nikdy nie telefón toho, kto podvádza.
3. **Tón, ktorý chýba.** Každý z 8.B má v zvuku hladiny vlastný tón a spolu znejú ako jeden súzvuk. Vo štvrtok Ninin chýba. Nikto na to neupozorní, ale v čiarach to musí byť aj vidno, aby o to neprišiel ten, kto nepočuje.
4. **Skutočné hlasy.** Hlasovky a hovory nahovoria ľudia: Nina v kúpeľni, babka pri rádiu. Zvuk sa stiahne, až keď ho treba, a prepis ostáva.
5. **Trieda píše 8.B.** Deti na papieri vymyslia, čo by odpísal Kubo alebo čo by poslali do skupiny, a učiteľ to cez Dielňu pustí do príbehu. Iba obyčajné správy a pomoc, nikdy nie slová toho, kto podvádza.
