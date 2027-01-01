# Pre toho, kto bude pokračovať

Začnite týmito tromi súbormi: zadanie [Mirror_prompt_2_full_app.md](Mirror_prompt_2_full_app.md), prototyp [Mirror.html](Mirror.html) a [DENNIK.md](DENNIK.md), v ktorom je napísané, čo je hotové, čo je ďalej a čo sa nepodarilo.

## Príkazy

| Príkaz | Čo spraví |
| --- | --- |
| `npm run dev` | vývojový server na http://127.0.0.1:5188 |
| `npm run typy` | kontrola typov |
| `npm run kontrola` | prečíta príbeh a nahlási slepé uličky, rod hráča, skutočné firmy a čísla |
| `npm test` | testy jadra, dirigenta, čiar a toho, či si ľudia v príbehu pamätajú, čo už vedia |
| `npm run pokrytie` | to isté a jadro musí byť pokryté na 100 % |
| `npm run boti` | desaťtisíc náhodných dní aj s tým, čo sa stane po 21:40, každý dvadsiaty ešte raz od každého uzlíka, tri povahy a vety, na ktoré náhoda nenatrafí. Veta, ku ktorej nevedie nič, je chyba |
| `npm run build` | postaví `dist/`. Pri chybe v príbehu, odkaze von alebo priveľkom súbore odmietne |
| `npm run prehliadac` | hrá hotové `dist/` v Chrome, Firefoxe a WebKite. Za `--` sa dá napísať časť názvu skúšky. Keď počítač robí aj niečo iné, pridajte `NARAZ=2` (v PowerShelli `$env:NARAZ=2`): trvá to dlhšie, ale čo zlyhá, naozaj zlyhalo |
| `npm run vsetko` | všetko naraz |

Firefox a WebKit na skúšky sa inštalujú raz:

```powershell
$env:PLAYWRIGHT_BROWSERS_PATH='0'; npx playwright install firefox webkit
```

Deň nahlas, riadok po riadku, prečíta toto. Namiesto `ticho` môže byť `vela` alebo číslo náhodného dňa:

```powershell
node testy/citaj.ts ticho
```

## Čo je kde

```
jadro/      stroj príbehu: čistý, deterministický, bez obrazovky
pribeh/     pondelok ako údaje: ľudia, správy, odpovede, večer
hladina/    čiary na vode, zvuk
app/        telefón, večer, rám so Simuláciou a Pomocou; v app/kto.ts doplňte, kto za Mirrorom stojí, a to isté na začiatok README.md
testy/      testy jadra, dirigenta, pamäti príbehu a čiar, boti, vedené dni, skúšky v prehliadači
nastroje/   zostavenie; v nastroje/kolo/ je fotenie, hranie a čitatelia
```

Mená v kóde sú po slovensky, poznámky po anglicky. Žiadna knižnica sa do stránky neposiela.

- **Deň je zoznam ťahov.** Stroj dostane deň, meno a ťahy a vždy z nich vyjde to isté. Preto sa ukladá len zoznam, preto sa deň otvorí presne tam, kde sa zavrel, a preto vie *Späť* zahrať tú istú chvíľu inak. Do jadra nepatrí náhoda ani skutočný čas.
- **Kedy čo príde, rozhoduje `app/dirigent.ts`.** Jadro vie poradie a hodinu v príbehu, dirigent vie, či dieťa práve číta, píše alebo rozmýšľa. Nový rozhovor počká na chvíľu pokoja, ale nie donekonečna: komu sa ruky nezastavia, k tomu príde po dvadsiatich sekundách, a kým má niečo neprečítané, až po tridsiatich piatich. Čas, keď je otvorená Pomoc alebo skrytá karta prehliadača, sa do čítania neráta. Kým má pred sebou otázku, ostatní počkajú. Čas na čítanie sa ráta z dĺžky správy (`CITA`) a násobí sa tým, ako rýchlo dieťa dnes odpovedá (`tempo`): kto odpisuje pomaly, má na všetko viac času. Rozhovor, na ktorý sa nikto nepozerá, po troch správach stíchne a počká. Kým má otvorenú ponuku alebo stránku s tlačidlom, nepríde vôbec nič nové, ani uprostred rozhovoru; bežia iba sekundy podvodníka. Kým je prst na obrazovke, nepristane nič, ani odpoveď, inak by sa ťuknutie stratilo v riadku, ktorý sa pod ním vymenil. Odpoveď na to, čo práve spravilo alebo ukázalo, nečaká nikdy. Stráži to `testy/dirigent.test.ts`.
- **Kam pristane karta so správou,** určuje obrazovka: v rozhovore a na stránke webu stojí pod hlavičkou, na každom zozname na mieste nadpisu (`data-karty` v `app/telefon/telefon.ts`). Riadok, po ktorý dieťa prišlo, nesmie zakryť nikdy, lebo o 18:40 naraz píšu traja a dieťa hľadá *Účet*. A karta, na ktorej je prst alebo po ktorú práve prišla myš, sa nevymení za inú. Karta má svoje miesto a nič ju z neho nepohne: keď tá nad ňou odíde, ostane po nej medzera (`uvolni`), a kto píše ďalej v tom istom rozhovore, píše na to isté miesto. Strážia to skúšky „karta nezavadzia“ a „karta drží miesto“.
- **Rozhovor sa otvorí tam, kde sa prestalo čítať:** pri čiare „Nové“, nie na konci. Na koniec vedie tlačidlo so šípkou, ktoré povie, koľko správ je nižšie. Kto práve niekomu niečo ukázal, vidí to, čo ukázal.
- **Zelená znamená jediné: niekto ďalší už o tom vie.** Preto ju vždy sprevádzajú slová na čiare dňa („Vie o tom aj Mama.“, `povieKto` v `app/telefon/telefon.ts`). Iný význam jej nedávajte.
- **Čo sa nezmenilo, nevyrábajte znova.** Z riadka, ktorý zmizne a vznikne odznova, vypadne klávesnica aj čítačka obrazovky. Obrazovka, ktorá sa mení sama, preto kreslí cez `zivy(kde)` v `app/dom.ts` a jej riadky majú `data-k`. Kľúč musí povedať všetko, od čoho závisí, čo riadok po ťuknutí spraví. Keď sa riadky presunú tesne predtým, ako prst dopadne, ťuknutie patrí tomu, kto tam bol, keď sa prst vydal na cestu.
- **Dve rýchle ťuknutia na to isté miesto sú jedno** (`dvaSuJeden` v `app/dom.ts`). Kto zo zvyku klikne dvakrát, trafil by druhým niečo, čo ešte nevidel. Platí to všade okrem klávesnice, skúšky preto medzi dvoma ťuknutiami chvíľu čakajú.
- **Tlačidlo späť na skutočnom telefóne** (`app/navrat.ts`) robí to, čo krížik v hlavičke. Každé ťuknutie si pripraví zásobu krokov v histórii prehliadača a návrat jeden z nich minie. Kto pridá niečo, čo sa dá zavrieť, nech to povie v `nazad()`: majú ju rám, telefón, večer aj scéna večera. Z plochy a z prvej obrazovky večera vedie von hneď, nikoho nedržíme.
- **O 21:40 sa nič nové nezačne, ale nikto nezmizne.** Čo bolo naplánované, odpadne, a komu dieťa ešte niečo ukáže alebo zavolá, ten odpovie a dopovie. Deň sa zavrie, až keď je telefón položený.
- **Kto naozaj príde ďalej,** povie `dalsie(den, stav)`, nie prvé miesto v rade. V rade stoja aj vety, ktorých podmienka už neplatí, a ticho po otázkach, na ktoré sa medzitým odpovedalo. Na tie nikto nečaká a nikto pri nich „nepíše“.
- **Časovače večera patria hladine,** nie prehliadaču: `p.potom(ms, f)` stojí, kým je otvorená *Pomoc* alebo *Simulácia* a kým je karta na pozadí. S obyčajným `setTimeout` by večer za *Pomocou* bežal ďalej. Zvuk má na to isté `vPozadi()`: zamknutý telefón nesmie hučať z vrecka.
- **Scéna večera** vracia prvok a to, čo je na tlačidle. `este()` povie, že má ešte jednu vlastnú stranu, `rozmer()` ju premeria po otočení telefónu a po návrate z *Pomoci*. Ďalšie ťuknutie sa tretinu sekundy po každej zmene nepočíta, skúšky preto musia počkať tiež.
- **Nízke obrazovky:** notebook 1366 × 768 nechá stránke asi 620 bodov, telefón naležato 390. Kto niečo pridá do večera, nech spustí `npm run prehliadac -- "večer sa"`: zmeria, či nič neleží na ničom.
- **Čiary majú dva zápisy.** `hladina/tvary.ts` je čitateľný, `hladina/rychle.ts` ten istý počíta po stĺpcoch, aby stíhal 60 obrázkov za sekundu. Keď meníte jeden, zmeňte aj druhý. Test ich porovnáva.
- **Javisko hovorí čiaram, čo je na obrazovke,** cez objekt `JAVISKO` v `hladina/tvary.ts`. Podľa neho sa čiary vyhnú písmu.
- **Na ploche čiary nič nenesú.** Na počítači obtekajú telefón rovnako ako v rozhovore, na malej obrazovke sú tichým pozadím za ikonami (`tapeta`). Na strunách (`struny`) visia iba slová: štyri mená na začiatku a slová večernej otázky.
- **Do telefónu nesmie čiara vojsť.** `J.telefon.r` musí byť rovnaký ako `--r` v `telefon.css`. Čo čiary tlačí (vlnka správy, ruka, napätie), to pri okraji slabne (`okolo` v `hladina2.ts`, to isté v shaderi). Na malej obrazovke má Čiara 24 svoj pás medzi názvami ikon a lištou (`J.pod`, `J.podS`).
- WebKit pre Windows, v ktorom beží časť skúšok, nevie 3D. Naklonený telefón v ňom nesedí s čiarami, v Safari áno.
- **Bez WebGL** kreslí `hladina/hladina2d.ts`. Vynúti sa adresou s `?2d` na konci.
- Vo vývojovej verzii je v konzole `M`: `M.t` je telefón, `M.v` večer, `M.t.d.stoji = true` zastaví deň.

## Ako sa píše deň

Scéna je čas, vlákno a vety. Za vetou môže byť `robi`: jediná veta, ktorú k nej večer povie zrkadlo. Čo správa chcela, je v prítomnom čase („Mama chce, aby bolo doma šesť rožkov.“), čo niekto spravil, v minulom („Ela ti poradila, čo s tým.“). Kde `robi` chýba, zrkadlo povie „Nič od teba nechce, len píše.“

**Veta zrkadla sa číta sama.** Dieťa ju vidí hodinu po správe, ku ktorej patrí, a tú správu už má v hlave pomiešanú so štyridsiatimi inými. Preto v nej vždy stojí, **kto** a **čo**: nie „Chce ťa tam mať.“, ale „Nina chce, aby na nácviku bol niekto, komu verí.“ Skratka, ktorá sa páči autorovi, je pre dieťa hádanka. To isté platí pre vety *Čo o tebe vidno*, pre činy v dvoch verziách dňa („Falošná výhra je nahlásená.“, nie „Správa je nahlásená.“) a pre uzlíky: majú `nazov` aj `popis`, čo sa vtedy dialo. Najviac 120 znakov.

```ts
p.scena('uprimne', 'nina', '17:02', [
  ['nina', 'zajtra ma pocuvaj', { robi: 'Nina má trému. Chce, aby na nácviku bol niekto, komu verí.' }],
  ['nina', 'a povedz mi ci som falosna. ale uprimne', { robi: 'Nina chce od teba počuť pravdu o tom, ako spieva.' }],
]);
p.uzol('uprimne', 'nina', { po: 'uprimne-2', ticho: { po: 25, ucinky: [na('kachlicky')] } }, [
  { id: 'poviem', t: 'poviem. ale nebud nastvana', u: [f('nina-veri')] },
]);
p.ukaz('retaz', 'triedna', [['triedna', 'Nemusíš to posielať ďalej. Ruža sa neurazí.']], { raz: true });
```

`uzol` sú odpovede, `ticho` je to, čo sa stane, keď nikto neodpovie, a `ukaz` je to, čo povie človek, ktorému dieťa správu ukáže. Ostatné slová sú v `pribeh/pisanie.ts`, tvary v `jadro/typy.ts`.

- **Dve možnosti tej istej odpovede** nepatria pod seba. Ďalšia veta v rade čaká, kým predošlá naozaj príde, takže keď tej prvej nesedí podmienka, nepríde ani druhá a dieťa počuje ticho. Naplánujte ich vedľa seba cez `na(…)`, ako to má trénerka (`POVIE`).
- **Keď veta zrkadla závisí od toho, čo dieťa spravilo,** je `robi` zoznam: `[{ ak: podmienka, t: 'veta' }, { t: 'inak táto' }]`. Platí prvá, ktorej podmienka sedí večer.
- **Pravidlá sa hľadajú v poradí, v akom sú napísané,** a platí prvé, ktoré sedí. S `raz` sa použije iba raz, preto pod ním stojí ďalšie na druhý pokus. Kto dostane tú istú vážnu správu znova, odpovie spoločnou vetou `uz-vie-…`.
- **Kto sa o hesle dozvedel,** má fakt `vie-<meno>`, kto videl cudzie prihlásenie, `login-<meno>`, kto s dieťaťom telefonoval, `pocula-<meno>`. Nová vetva, v ktorej to dieťa niekomu povie, ich musí nastaviť, inak sa ten človek o hodinu spýta znova. Deň, v ktorom sa to stane, pridajte do `testy/pamat.test.ts`.
- **Keď mama povie, že to spravíte spolu, naozaj príde.** Vety, po ktorých ide k dieťaťu, nastavia `mama-pri-ucte` a o sedem minút, najneskôr o 21:39, je heslo nové a cudzí preč (`spolu`, `spolu-von`; čas sa píše `+7|21:39`). Nová vetva, v ktorej mama niečo sľúbi, to musí aj splniť.
- **Hovor a to, čo sa v ňom povie, je jeden čin.** *Späť* ich berie alebo necháva spolu. Preto sa vlákno hovoru aj otázka v ňom volajú `hovor-<meno>`.
- **Odpoveď starne.** Miesto na odpoveď ostáva otvorené, kým dieťa neodpovie alebo sa v rozhovore neotvorí ďalšie, niekedy aj hodiny. Keď medzitým niekto pošle matiku, „kto mi posle tu matiku“ už nedáva zmysel. Preto má taká odpoveď podmienku (`ak: nie(prislo('zosit'))`) alebo ju nová téma zavrie (`INA_REC`), a voľná odpoveď povie celá, o čom je: nie „este stale?“, ale „este stale hladas tu nabijacku?“. Čo všetko mohlo pribudnúť, kým je odpoveď v ponuke, vypíše `node nastroje/kolo/platne.ts`. Prečítajte to pri každom novom dni a zmeny dopíšte do `testy/platne.test.ts`. Keď dieťa niekomu ukáže niečo vážne, staršie reči s ním zavrie `INE_TEMY` a radu od kamaráta stráži fakt `<meno>-radi`.
- **Otázka, ktorá sa medzitým vyriešila inak,** sa zavrie cez `{ zavri: vlakno, iba: otazka }`. Bez `iba` sa zavrie čokoľvek, čo je v tom vlákne otvorené.
- **Veta, na ktorú náhoda za desaťtisíc dní nenatrafí,** potrebuje dôkaz, že sa k nej dá dostať: deň zložený rukou v `testy/vedeny.ts`, v zozname `ZRIEDKA`.
- **Koľkí o tom vedia,** ráta zrkadlo z dvoch zoznamov vo `vecer`. `vazne` hovorí, ktorá správa patrí ku ktorému trápeniu (`vyhra`, `ucet`, `mina`, `tomas`), takže kto ju videl, vie o ňom. `povedane` sú slová: odpoveď, ktorou to dieťa niekomu povedalo, alebo veta, z ktorej vidno, že to ten človek už vie. Kto pridá odpoveď, v ktorej sa niečo prezradí, dopíše ju tam. Ukázať niekomu fotku langoša je pekné, ale na osi po tom nič neostane.
- **Stránka na webe** má `patri` (čo sa z telefónu dá vedieť o majiteľovi, nikdy nie verdikt), `rozhoduje` (časť adresy, ktorá sa rozsvieti) a `vzhlad`: `papier` je škola, `lesk` je ten druhý.
- **Adresa falošnej výhry** je na jednom mieste, v `MENO_VYHRY` na začiatku `pribeh/pondelok.ts`. Zadanie chce `apple-vyhra.sk`, lebo je na slajdoch. Také meno si však môže kúpiť hocikto, preto si ho tím zaregistruje (pozri [DENNIK.md](DENNIK.md), Čo je ďalej). Keby to nešlo, zmeňte ho na tom jednom riadku na `apple-vyhra.nanecisto`. Všetko ostatné sa prispôsobí a test to stráži.

Nový deň je nový súbor vedľa `pribeh/pondelok.ts`. Treba ho pridať do `nastroje/zostav.ts`, `testy/kontrola-pribehu.ts`, `testy/boti.ts` a `app/main.ts`. Pondelok je zatiaľ jediný, preto je v nich napísaný priamo.

## Čo sa nesmie pokaziť

- Časť 13 zadania má prednosť pred všetkým ostatným.
- `npm run kontrola` pozná slová, nie zmysel. Každý deň si prečítajte nahlas od začiatku do konca.
- Aspoň polovica správ nechce nič. Stráži to test aj boti.
- Veta zrkadla musí byť pravdivá pre každého, kto si ju môže prečítať, aj pre toho, kto spravil opak.
- Dieťa v telefóne nemá rod: nič, čo píše alebo počuje, neprezradí, či je chlapec alebo dievča.
- Pomoc je na každej obrazovke rovnaká. Čísla overte pri každom vydaní na stránkach tých, ktorým patria.
