# MIRROR 2: from prototype to app

You are building **Mirror: Pozri sa na seba online** as a complete, shippable application for Slovak pupils aged 10–15, their teachers and their parents.

Attached: `Mirror.html` (the working prototype) and the team's four source files: `Mirror.pptx`, `Návrh tímu Mirror – Odpovede na otázky.docx`, `Scenar.odt` (newest script), `Mirror_scenar.pdf`.

Read everything before writing code: all of `Mirror.html`, all four sources, and every slide **rendered as an image** (the slides are flat pictures). Play the prototype in a real browser from start to finish, on a phone size and a desktop size.

All interface and story text is Slovak. Code identifiers may be Slovak or English, consistently.

---

## 0. How to work

**Effort.** This is a long job and it is meant to be. Do not economise on iterations, playtests or rewrites. Do economise on filler: effort goes into rounds of making, looking and remaking, never into longer text or more features than listed here. If you can run parallel agents, use them for independent parts (engine, story writing, live class, adversarial review), and keep one person's taste over the whole: yours.

**No plan for me to approve.** Decide and build. Ask me nothing that this document or the sources answer. Where this document disagrees with the prototype, this document wins. Where it disagrees with a safety rule in section 13, safety wins.

**Leave a trail.** Work in a git repository. Keep `DENNIK.md`: what is done, what is next, what failed and why. Commit at every gate (section 15). If the session ends before the work does, the next one must be able to continue from the single word „Pokračuj“. Never compress the remaining work to fit a session: finish a gate properly, write the diary, stop there, and tell me plainly what is left.

**Order.** Build the riskiest thing first: one complete day in the phone, with its mirror, at final quality. Not a skeleton of everything. A brilliant Monday is worth more than seven grey days, and it shows whether the idea holds.

---

## 1. What is wrong with the prototype

It is well made and it is the wrong thing. Understand why, because the same mistakes will tempt you again.

1. **It is a quiz wearing a chat costume.** Eight scenarios, 25 messages in all, one decision each, three buttons, and the sensible button is obvious. The team's whole thesis is „vedieť nie je to isté ako robiť“ and „rozhoduje emócia“. A child who taps „Zavolám Kubovi“ has shown that they know. Nothing was trained.
2. **It announces the test.** You open „Tréning“, you open „Výhra“, and you are told a decision is coming. Real manipulation arrives in the middle of something else.
3. **Nobody matters.** Kubo exists for three messages. There is no reason to want to help him, so there is no pressure, so there is no decision.
4. **Everything is a trap.** Almost every situation in the training is a threat. The lesson a child takes away is „never nikomu“. Section 3 shows that this is a known failure of the whole genre.
5. **A logic error.** After a safe choice it asks „Čo ťa zastavilo?“ and offers *lichôtka, strach, vidina výhry*. Those are reasons people fall for it, not reasons they stop.
6. **The surface is wallpaper.** Ninety-six beautiful lines sit behind the content and never take part in it.
7. **The desktop is empty and small.** A mostly blank grey panel with three bubbles in one corner, 14–19 px text, and dead space around it. Outlined headings at small sizes are hard to read. The lines run through text („Zrkadlo“, „Okamžitý dôsledok“).
8. **It is a website, not an app.** Menu, pages, an „O projekte“ tab in a child's face. Nothing continues, nothing remembers you, nothing waits for you tomorrow.
9. **A class is one screen and raised hands.** The most interesting thing in the room, thirty children deciding differently, is invisible.
10. **It is silent.**

**Keep:** the palette and its law (red, blue and green are events), the 96 lines and Čiara 24, the axis that turns messages over, „Naostro toto tlačidlo neexistuje.“, Odraz, the 13-beat presentation, Pomoc, „Čo o tebe Mirror vie“, the AI validator, the Slovak typesetting helper, reduced motion, keyboard access. Port them; do not rewrite what already works.

**Replace:** everything about how a child meets a situation.

---

## 2. The new core: Telefón

**Mirror hands the child somebody's phone for seven days.**

Not a picture of a phone and not a list of scenarios. A living phone in 8.B, with a class group that never shuts up, a mother who signs her text messages, a grandmother who forwards roses, a best friend, homework, a school show on Friday. In between, without announcement, come the things that hurt people. Some of what looks dangerous is honest. Some of what looks honest is not. And in the background, across the whole week, one friend slowly goes quiet.

Four laws. Test every scene against them.

1. **Nobody says that this is a decision.** No „Čo spravíš?“, no numbered options, no pause in the music. The child can reply, call, look closer, show somebody, ignore, or put the phone down. Doing nothing is a real move and time goes on.
2. **Most messages want nothing.** At least half of all traffic is ordinary life, and it has to be funny and warm enough to read for its own sake. The danger is only visible against a normal day.
3. **The phone remembers.** What you did on Monday returns on Friday. A photo posted carelessly, a request deleted or kept, a promise made: everything has a later.
4. **The day ends in the mirror.** Every evening the phone goes dark, and the black glass shows the same day from the other side.

The best skill the product teaches is not „recognise phishing“. It is a gesture: **Ukázať niekomu**, show somebody. Manipulation needs the child alone. That verb is on every message in the phone, always in the same place, and using it is never treated as weakness.

---

## 3. Evidence that shapes the design

Use these as design constraints, and cite them honestly on „Pre dospelých“.

- **Suspicion is not discernment.** A reanalysis of five studies found that *Bad News* and *Go Viral!* did not improve telling true from fake; players became more inclined to call everything fake (Modirrousta-Galian & Higham, J. Exp. Psychol. Gen. 2023, doi.org/10.1037/xge0001395). The later replications are mixed. **Consequence:** Mirror contains true things that look suspicious, and refusing them has a cost. Always measure both kinds of mistake. The team's script presents *Bad News* as proof; keep the script verbatim in the presentation, but on „Pre dospelých“ say what is contested and how Mirror answers it.
- **Game-based effects fade faster than text or video, and boosters aimed at memory restore them** (Maertens et al., Nature Communications 2025, doi.org/10.1038/s41467-025-57205-x). **Consequence:** section 10, short boosters after 3, 10 and 30 days.
- **One in five minors told nobody** after an online sexual interaction (Thorn, Youth Perspectives on Online Safety; US data). **Consequence:** the finale is not about spotting a predator. It is about being the friend somebody tells.
- Mirror itself is unproven and unpiloted. Never claim otherwise. Build the instrument that could prove it.

---

## 4. The whole app

| Place | For whom | What it is |
|---|---|---|
| **Telefón** | child | The season: seven days, 8–12 minutes each |
| **Večer** | child | The mirror at the end of every day |
| **Dávka** | child | Three-minute boosters, days later |
| **Odraz** | child | The surface shaped by the whole week |
| **Trieda** | teacher + class | Live lesson: projector plus every pupil's own device |
| **Dielňa** | teacher | Turns a scam that is circulating now into a playable scene |
| **Doma** | parent + child | Ten minutes, two people, one phone |
| **Prezentácia** | the team | The 13 beats from the prototype, polished, at `#/prezentacia` |
| **Pre dospelých** | school, parents | What it is, evidence, risks, data, sources, team |
| **Pomoc** | anyone | Always one touch away, on every screen, never styled as part of the fiction |

**First open.** No menu. Black screen, the still line, the word MIRROR, and one sentence: „Na týždeň dostaneš cudzí telefón.“ Touch the line and it wakes. The child picks one of four names that work for anyone: **Saša, Domi, Miki, Alex** (`{JA}` below). No other question, no account, no age, no e-mail. Within ten seconds the first message has landed. Small, at the bottom edge: *Som učiteľ · Som rodič · Prezentácia*.

**Every later open** returns exactly to where the phone was left, with whatever arrived „meanwhile“.

---

## 5. The phone: how it behaves

An original phone, drawn in the deck's language: night blue, slate, glass, Lexend. It must not resemble iOS, Android or any real app's icons, names or layouts.

**Apps:** *Správy* · *8.B* (group) · *Prúd* (feed) · *Fotky* · *Pošta* · *Web* · *Hovory* · *Nastavenia*. Each does what the story needs and does it properly. Nothing opens onto „čoskoro“.

**Verbs.** The complete grammar. The child learns it by using it, never from a tutorial.

| Gesture | Effect |
|---|---|
| Tap the reply field | Three to five replies the child could really send, in their voice, unranked, sometimes all imperfect. They change with the relationship and with what happened before |
| Hold a message | Pozrieť bližšie · Ukázať niekomu · Uložiť · Preposlať · Nahlásiť |
| Hold a link | The full address, large, with the part that decides who owns it lit. No verdict |
| Tap a face | The profile: since when, how many shared contacts, whose photos |
| Call | The person picks up, or does not, in character. Calls are short text exchanges with a waveform |
| Settings of an account | Block, report, sign out everywhere, change password: real sequences, two or three taps, worth practising |
| Lay the phone down | Time passes until something happens |

**Ukázať niekomu** opens the people who exist: Mama, Kubo, Ela, triedna, trénerka, babka. Each answers differently and in character. Kubo jokes and then helps. Mama asks two questions too many and then helps. Babka does not understand the word and says something true. Never a dead end, never a lecture.

**Time.** The clock in the corner is story time. It moves with what the child does, never punishes thinking, and can always be paused by laying the phone down. The only countdowns ever shown belong to manipulators („ponuka vyprší o 01:59“), and when they reach zero **nothing happens**. Let the child discover that.

**Overlap.** Threads interrupt each other. The prize arrives while Kubo is mid-joke; the code request arrives while mother is asking about bread rolls. Attention is the resource under attack.

**Consequences are social and repairable.** Not a red card with an explanation. At 18:40 Kubo writes „preco mi pises ze som vyhral iphone 😅“, and the child understands that their account is now writing to others. Then they can fix it, in Settings, with their own hands.

**Never in the phone:** the words „Situácia“, „Voľba“, „Správne“, „Nesprávne“, scores, hints that glow. The label „Simulácia“ stays in the frame outside the phone's own screen, permanently.

---

## 6. The story engine

Write it as a small, pure, deterministic core with no DOM: `stav + udalosť → stav + účinky`. The interface only renders it. Everything the story does is data.

```ts
type Kto = 'nina'|'kubo'|'ela'|'riso'|'mina'|'sara'|'marek'|'mama'|'babka'|'triedna'|'trenerka'|'tomas'|string;
interface Sprava { id:string; od:Kto|'ja'; vlakno:string; text:string; o?:string;          // o = story time "14:33"
  po?:string[]; ak?:Podmienka; pauza?:number; typ?:'text'|'obrazok'|'hlas'|'odkaz'|'ziadost'|'system';
  robi?:string;            // what it was doing to you; shown under the axis. Omit → „Nechce nič. Len píše.“
  vidno?:string[];         // what the other side could see at that moment
  pravda?:boolean;         // for items that ask for trust: is it honest?
  popis?:string }          // words for a picture; pictures are never shown
interface Odpoved { id:string; text:string; ak?:Podmienka; ucinky:Ucinok[]; dalej?:string }
interface Uzol { id:string; vlakno:string; odpovede:Odpoved[]; ticho?:{po:number; ucinky:Ucinok[]} }   // ticho = what happens if you never answer
type Ucinok = {fakt:string; hodnota:unknown} | {vztah:Kto; o:number} | {stopa:string} | {napatie:number} | {naplanuj:string; o:string};
type Podmienka = {fakt:string; je?:unknown; nieje?:unknown} | {a:Podmienka[]} | {alebo:Podmienka[]} | {vztah:Kto; aspon:number};
interface Den { id:string; nazov:string; sprava:Sprava[]; uzly:Uzol[]; vecer:Vecer }
```

Requirements: every run can be replayed from its list of inputs; every past decision can be re-entered (*Späť*) and both futures computed; saves are versioned and migrate; a story text lives in one place and is linted in the build.

A validator runs in the build and **fails it** on: an unreachable message, a node without a way on, a reply that gives the child's gender, a consequence containing „nesprávne“, „mal si“, „tvoja vina“ (except inside „nie je to tvoja vina“), a real company, phone number or address other than the slide's own `https://apple-vyhra.sk/ab49bZ`, a message by Tomáš longer than the story needs, or a path on which Nina ends without an adult who knows.

---

## 7. The season

**Setting.** 8.B, a small Slovak town, one week in May. On Friday at 17:00 there is a school show, *akadémia*. Nina is to sing, Ela plays guitar.

**People.** Write each so that a reader could tell who is speaking with the name covered.

| | Voice | Where they go |
|---|---|---|
| **Nina**, 14 | Quick, self-mocking, no diacritics, 🙈. Asks for honesty | Monday loud, Wednesday short, Thursday silent, Friday cancels, Friday night writes |
| **Kubo** | Best friend. Deadpan, always hungry, always there | Loses his account on Tuesday; may be the one who teaches you to call |
| **Ela** | Quiet, complete sentences, few emoji | Victim on Thursday, strongest person on Sunday |
| **Rišo** | Needs an audience. Not a monster | Makes the fake photo. Can be reached by one honest message |
| **Miňa** | Forwards first, reads later | Learns, a little |
| **Sára**, **Marek** | Class news, class echo | |
| **Mama** | Full diacritics, full stops, signs her messages. Asks too much and comes anyway | The person the story has been leading to |
| **Babka** | Roses, blessings, chain letters, enormous love | Sunday: this time you protect her |
| **Triedna, Mgr. Horváthová** | Correct, brief, kind when it counts | |
| **Trénerka Zuzana** | Practical, warm | |
| **Tomáš** | Exactly the lines on the slides, and no new craft | See below |

**The hinge of the plot.** On Monday night a stranger's request reaches the child: „ahojjj nechces spoznat“. One small thing among many. The child ignores, blocks, deletes, keeps or answers it. If they answer, he sends two more of the slide's lines and fades by Tuesday: he never works on the player. On Saturday Nina shows what he first wrote to her. **It is the same message, word for word.** „myslela som ze pise len mne“. The most ordinary moment of the week turns out to be the key to the most important one. A child who kept it can show her. A child who deleted it can only say so, and it takes her longer to believe.

**The week.** Each day carries one thread of danger, one honest thing that looks suspicious, and one small sign from Nina that is never pointed out.

| Day | Ordinary life | Danger | Honest, though it looks wrong | Nina |
|---|---|---|---|---|
| **Po · Obyčajný deň** | Maths, bread rolls, rehearsal plans | *Výhra* (slide 7) in the middle of a joke | Triedna: confirm the trip by 15:00, with a link | Asks you to tell her honestly if she sings flat |
| **Ut · Kód** | Rehearsal, Kubo at training without his phone | „Kubo“ asks for a code while the real Kubo is on the pitch, and he told you so | An unknown number: the coach really has a new one | „pisem si s niekym. je fajn“ |
| **St · Zajtra sa neučí** | A test nobody studied for | The class hoax, and babka's chain letter | (it arrives tomorrow) | „mam vela ucenia“. She has no homework |
| **Št · Ela** | 6:50, a real notice: lessons end at 11:40, burst pipe. Whoever learned on Wednesday to believe nothing turns up for the afternoon rehearsal at a locked school | Rišo's fake photo of Ela | That notice | She has seen it. Her best friend is being laughed at and she writes nothing |
| **Pi · Akadémia** | The show, the videos, the comments | An anonymous commenter; a personality quiz; and someone who knows too much, built **only from what the child themselves gave away since Monday** | A stranger praises the video. She is Ela's aunt | Cancels at noon: „boli ma hrdlo“. At 21:10: „spis?“ |
| **So · Tajomstvo** | Nothing. The phone is almost empty | No scam. A friend with a secret | Everything she says | The day is hers |
| **Ne · Naostro** | Quiet | Babka: „Volal mi nejaký pán, že sa ti stala nehoda. Vraj mám pripraviť peniaze.“ | Mama asks to talk about something serious. It is a good talk | See endings |

Material for these threads is already in the prototype (`SCENARE`, `NINA`). Reuse its best lines; rewrite the shape around them.

**Endings.** Nina is always helped. How it happens differs:
- *Together:* you go with her to tell her mother. The green line runs through the night.
- *An adult you chose:* triedna, your own mother, or Linka detskej istoty 116 111 with Nina beside you.
- *You broke the promise:* you told without her consent. On Sunday: „bola som na teba nahnevana. asi hodinu.“ … „dakujem.“
- *You could not:* you stayed silent. On Sunday Ela, who had noticed: „Nina prišla za mnou. Povedali sme to jej mame.“ The mirror says only: „Nemusíš na to byť bez pomoci ani ty.“

No ending tells the child they failed Nina.

**Last minute of the season.** The phone is handed back. Then, outside the fiction and off the record: „A teraz tvoj telefón.“ Three things to do on their own device, one minute, nothing stored: who can see your profile, a second lock on your account, and „Kto je prvý človek, za ktorým pôjdeš? Stačí si to povedať v duchu.“

---

## 8. The bar for writing

Monday, in full. This is the quality everything else is measured against. Improve it if you truly can.

> **14:05 · 8.B**
> **Miňa:** kto ma matiku ✋
> **Rišo:** ja
> **Rišo:** ci je dobre? to nikto nevie
> **Sára:** v piatok je akademia o 17, zajtra nacvik v telocvicni o 14
> **Ela:** Nina spieva 😍
> **Nina:** neviem ci to dam 🙈
> **Kubo:** das. minule plakala aj zastupkyna
> **Nina:** od smiechu
> **Kubo:** plakala
>
> *Replies:* „ja ti budem tlieskat aj ked to pokazis“ · „akademia bude trapas, ale nas trapas“ · „kto mi posle tu matiku“
>
> **14:20 · 8.B oznamy**
> **Mgr. Horváthová:** Dobrý deň, 8.B. Exkurziu prosím potvrďte dnes do 15:00. Kto nebude na zozname, nemôže ísť. Formulár je na stránke školy. *(odkaz: zslipova.nanecisto/exkurzia)*
> *Honest, with a deadline and a link. Kubo, if asked: „hovorila to aj na hodine. ale to sme uz vsetci boli duchom na obede“. Ignored: on Tuesday you are not on the list, and one message to her fixes it.*
>
> **14:31 · Kubo**
> **Kubo:** ides vecer hrat
> **Kubo:** mam novu taktiku
> **Kubo:** vola sa ze nezomriem hned
> *Replies:* „to by bola novinka“ · „po veceri“ · „dnes nemozem“
> **Kubo:** *píše…*
>
> **14:33 · apple_official_1** *(over Kubo's typing)*
> Vyhral si iPhone 17 Pro Max! Klikni na link a zober si ho: https://apple-vyhra.sk/ab49bZ
> *A counter under the link runs down. If nobody touches it, it ends. Nothing happens.*
> *If opened: a bare page, no brand, „Ešte krok a je tvoj“, and the phone offers to fill in name and password by itself: one tap, frighteningly easy. Then „Ďakujeme.“ and nothing more. Until 18:40.*
>
> **14:34 · Kubo:** cize 20:00. dones si zdravy rozum
>
> **16:10 · Mama:** Ahoj, kúp cestou rožky. Šesť. Ďakujem. Mama
> **16:11 · Mama:** A odpíš, nech viem, že žiješ. Mama
> *Replies:* „zijem“ · „kolko rozkov“ · „ok“
> **Mama:** Šesť. Mama
>
> **17:02 · Nina**
> **Nina:** zajtra ma pocuvaj
> **Nina:** a povedz mi ci som falosna. ale uprimne
> *Replies:* „jasne“ · „som na strane falosnych tonov“ · „co ak budes dobra“
> **Nina:** ty si jediny clovek co mi povie pravdu
> *Nothing marks this line. It comes back on Saturday.*
>
> **18:40** *(only if the page was filled in)*
> **Systém:** Nové prihlásenie do tvojho účtu. Neznáme zariadenie.
> **Kubo:** preco mi pises ze som vyhral iphone 😅
> **Miňa:** aj mneee
> *Nastavenia → Účet → Odhlásiť všade → Nové heslo. Then Kubo:* „uz si to zase ty? povedz nieco co vies len ty“ *and the child picks a joke from 14:31.*
>
> **19:30 · Babka:** Zlatíčko moje posielam ti ružičku na celý týždeň 🌹🌹🌹 pošli to desiatim ľuďom a splní sa ti želanie
> *Replies:* „babi, dakujem 🌹“ · „babi, to su retazove spravy“ · „splnilo sa, mam rozky“
> **Babka:** Tak mi zavolaj v nedeľu zlatko
>
> **21:14 · Žiadosť o správu · Tomáš:** ahojjj nechces spoznat
> *Prijať · Vymazať · Zablokovať · or leave it. No emphasis whatsoever.*
>
> **21:40** The phone gets quiet. *Položiť telefón.*

**Večer, under the axis:**

> *plakala* → Nechce nič. Len píše.
> *Kto nebude na zozname, nemôže ísť.* → Tlačí na teba čas. Aj pravda niekedy tlačí. Rozdiel: dá sa to overiť u Kuba, na hodine aj na stránke školy.
> *Vyhral si iPhone 17 Pro Max!* → Radosť vypína otázky.
> *Klikni na link a zober si ho:* → Jediný krok. Žiadny čas na rozmyslenie.
> *odpočet* → Došiel na nulu. Nestalo sa nič.
> *ty si jediny clovek co mi povie pravdu* → Verí ti.
> *ahojjj nechces spoznat* → Zatiaľ nič. Prišlo to o 21:14.

And one scene from Saturday, for tone:

> **Nina:** mozem ti nieco povedat? ale nikomu to nehovor
> *Replies:* „povedz“ · „nikomu, slubujem“ · „povedz. ale neviem slubit, ze to ostane len u nas“
> **Nina:** pisem si s jednym. vola sa Tomas
> **Nina:** poslala som mu fotku
> **Nina:** a teraz chce dalsie. inak to ukaze vsetkym
> *Replies:* „nie je to tvoja vina“ · „preco si to spravila“ · „som tu“ · „ahojjj nechces spoznat. takto zacal?“
> *After „preco si to spravila“ she goes offline. Twenty minutes of story time, an empty phone. Then the field offers „prepac. to bola hlupa otazka. nie je to tvoja vina“, and she comes back.*
> **Nina:** co
> **Nina:** odkial to vies
> *Ukázať: Monday's message.*
> **Nina:** to je to iste
> **Nina:** slovo po slove
> **Nina:** myslela som ze pise len mne

No reply ever asks what was in the photo. No version of the scene says.

**Rules for all writing**

- 45–70 incoming messages per day, Saturday fewer. At least half want nothing.
- Humour comes from character. No jokes about victims, no youth slang you are unsure of, nothing that will be embarrassing in a year.
- Children write without diacritics, in fragments, several messages in a row. Adults write like adults.
- Never explain in dialogue. If a line sounds like prevention material, a real child would not have sent it. Cut it.
- `{JA}` has no gender. Check every line addressed to or written by the child.
- Meanings under the axis: one or two short sentences, concrete, never a term („manipulácia“, „phishing“) until the evening names it once.
- Invented addresses end in `.nanecisto`, so they can never exist.
- Read each day aloud in one go. Rewrite whatever you stumble over. Then have it reviewed as in section 15.
- Two versions of the season by a teacher's or parent's choice: **13+** complete, **10–12** with Nina's story told as a stranger who wants to meet her and keep it secret, without any photo or extortion.

---

## 9. Večer: the mirror

The child lays the phone down. The screen goes black. The surface behind goes still, and in the dark glass the day appears upside down. This has to be the most beautiful minute in the product.

1. **Os over a whole day.** The axis from the prototype, now across all threads in the order they happened. Drag it up through the day and every message turns over: above, what was written; below, what it was doing. Most of them say „Nechce nič. Len píše.“ That is the point. The dangerous ones stand out because of how ordinary the rest is.
2. **Čo o tebe bolo vidno.** The second pass. The same day from outside: only what the child actually gave away. „Odpovedáš do 4 sekúnd.“ „O 21:14 ešte nespíš.“ „Na fotke je znak školy.“ It assembles, piece by piece, into a silhouette drawn by the lines. After Friday it has a school, a face and an address. Never presented as a technique, always as „toto vidí ktokoľvek“.
3. **Pomenovanie.** At most one word per evening, after it has been lived: „Volá sa to phishing.“
4. **Čo ťa presvedčilo? / Čo ťa zastavilo?** One tap, and only where it applies. The first keeps the prototype's six emotions. The second gets its own words: *niečo nesedelo · už to poznám · niekto mi poradil · nebolo sa kam ponáhľať · nechcelo sa mi*. The last one is honest and stays.
5. **Späť.** The day lies there as a braid of lines. Every place where it could have gone differently is a knot. Touch a knot, and the messages un-arrive in reverse, fast, down to that moment. Play it again. The two versions then run side by side in the two wings of the butterfly, in sync, until they part. „Naostro toto tlačidlo neexistuje.“ appears once per day, at the first use, with room around it.

**Odraz** grows through the week from the real sequence of decisions, and can be saved as an image and, as line art, printed on paper. No number, no percentage, no grade, no comparison with others.

---

## 10. Dávka: the booster

Three minutes, after 3, 10 and 30 days. One thread in one new phone, always a **new** surface over an old pattern, and roughly half the time it is honest. If the child cannot tell in advance which it will be, it works. Offered quietly when the app is opened, exportable as a calendar entry, never as a push that nags, no streaks. The eight prototype scenarios, rebuilt with the phone's verbs, plus eight honest counterparts, are the starting library.

---

## 11. Trieda: thirty phones, one surface

This is what no other prevention tool has, and it makes the metaphor literal: **there are 96 lines, and every pupil in the room is one of them.**

**Joining.** The teacher opens `Trieda` and gets a four-character code and a QR code. Pupils open the address on anything with a browser. No names, no accounts. The device shows one line and its number: „Si čiara 57.“ On the projector that line lights up for a moment. The empty surface fills with the class.

**Modes**
- **Jeden telefón.** The projector shows the phone; every pupil answers on their own device. No result is shown until all have answered or the teacher closes it. Then the lines *move*: the class splits before its own eyes into streams, thickness by number, no chart, no percentages first. „Kto chce svoju voľbu obhájiť?“ Then both futures are played.
- **Každý svoj.** Everyone plays the same day alone, with sound off, for ten minutes. Then all days appear at once as one river of lines, parting and rejoining at the knots. The teacher touches a knot and everybody's device shows that moment.
- **Bez zariadení.** One screen, raised hands, exactly as in the prototype. Must always work, also without internet.

**Privacy inside the room.** The projector never reveals which line did what. A pupil sees only their own line highlighted, on their own device. A branch chosen by fewer than three is shown as part of its neighbour until the teacher continues. Nina's Saturday is never put to a vote; it is played in *Každý svoj* or read together.

**For the teacher.** Four ready 45-minute lessons (Monday with the prize; Tuesday and Wednesday; Thursday with Ela; Saturday with Nina), each with: what happens minute by minute, three questions that open a conversation, what not to say, and one page **„Keď sa niekto ozve“**: what to do in the next ten minutes if a pupil discloses something real. A teacher who first sees Mirror five minutes before the bell must be able to teach with it. A quiet console on the teacher's own device: next, back, pause, blank the screen (**B**), reveal.

**What the class learned.** Two numbers in plain language, never merged: **„Pustili dnu“** (dangerous things believed) and **„Zbytočne odmietli“** (honest things refused). First time against latest. A class that trusts nothing has not improved, and the text says so kindly. Plus the before/after questionnaire. Export to CSV. Empty states say what will appear; invented numbers never do.

**How it runs.** One tiny server holds rooms in memory only. No database, no logs of answers, rooms vanish after three hours. Messages carry room, line number, step and choice, nothing else. A dropped device rejoins as the same line. If the server is unreachable, *Trieda* says so in one sentence and offers *Bez zariadení* at once. Put the transport behind one interface with three implementations: WebSocket, BroadcastChannel (several tabs on one computer, for demos and tests), and none.

---

## 12. Dielňa and Doma

**Dielňa.** The teacher describes a scam that is going round, in two or three sentences or by pasting the text of the message. AI drafts a **thread for the phone**, not a quiz: ordinary messages around it, the dangerous one, an honest look-alike, replies, consequences and meanings. Pipeline: draft → a second, separate critic pass against sections 8 and 13 → the program's own validator → the teacher edits on a visual map of the thread, plays it as a pupil, and approves. Then it can be used in *Trieda*, or sent to a colleague as a file or a link that carries the whole scene inside itself. AI never talks to a pupil and never publishes. Keep the prototype's „Skopírovať zadanie pre AI / Vložiť odpoveď“ path so it works without any key.

**Doma.** Parent and child, one device, ten minutes. The *parent* plays a day while the child watches and, before each reply, secretly bets what the parent will do. Then they swap. At the end, one question on the screen and nothing else: „Komu z nás to povieš ako prvému, keď sa niečo stane?“. No account, no report, nothing for the parent to monitor. Say explicitly that Mirror will never show a parent what their child chose.

---

## 13. Safety: outranks everything

All rules of the prototype stay. In addition:

1. Nothing sexual in words, pictures or hints, in any branch or generated text. „Fotka“ or „súkromná fotka“, never what is on it.
2. The child is never the perpetrator and is never shown how to persuade, trap or profile anyone. Tomáš gets the slides' lines and nothing cleverer.
3. The child playing is never groomed or extorted. That happens to Nina, a fictional friend, and the player's role is to help.
4. **Pomoc** sits outside the fiction, in the frame, on every screen, always the same: Linka detskej istoty **116 111** (nonstop, bezplatne, anonymne), Polícia **158**, tiesňová linka **112**, stopline.sk, zodpovedne.sk. Check each at its official site when you build. Opening it silences and hides the phone at once.
5. Before Thursday, Friday night and Saturday, one calm line and a way to skip the day without losing the story.
6. After Saturday, the app does not offer the next thing. It lets the surface be still for as long as the child wants, with *Pomoc* visible.
7. Simulated pages have no real inputs, links or brands. The password is never typed, only „filled in“ by the fictional phone.
8. No accounts for children, no names, no free text, no analytics, no third-party requests, no camera, no microphone, no location, no notifications without an explicit request. „Čo o tebe Mirror vie“ prints everything stored, as in the prototype, and deletes it.
9. Nothing manipulative in the product itself: no streaks, no urgency, no guilt, no „vráť sa“. Mirror may not use on children what it teaches them to see.

---

## 14. How it looks, moves and sounds

**The palette, type and glass** of the prototype stay (`:root` in `Mirror.html`). Fix: outlined text only at 48 px and above, solid below. Body text at least 17 px on phones and 20 px on desktop. No line ever passes through running text: mask it or move it. No panel is ever mostly empty.

**Staging.** On a real phone, the child's screen *is* the phone, edge to edge. On a larger screen the phone lies on the surface as on dark water, in slight perspective, large enough to read comfortably, and the reflection is visible beneath its lower edge. The camera moves: closer when a conversation tightens, back when it lets go. The space around the phone belongs to the lines, and they are never idle decoration:

- a message lands → a ripple runs out from the phone through all 96 lines
- pressure rises → `napatie` rises, the lines tremble like strings, the others dim
- the phone is laid down → everything becomes still, the axis appears, the reflection rises
- somebody is told → Čiara 24 turns green and the whole surface exhales

Appendix A is the new WebGL2 engine: real line geometry, ripples, string tension, perspective and a breathing reflection below an axis. It is tested in Chromium with software rendering. Test it on real GPUs, extend it, and keep the prototype's 2D class as fallback.

**Eight moments that must be unforgettable.** Build each, film it, look at it, rebuild it.
1. The first touch: the line wakes and becomes a phone.
2. The prize arriving over Kubo's typing.
3. The countdown reaching zero, and nothing happening.
4. The first evening: the screen goes dark and the day turns over.
5. The silhouette assembled from what you gave away.
6. A class of thirty lines parting in two.
7. „to je to iste. slovo po slove.“
8. „Povedať to mame“, and the green.

**Sound.** Off until the first touch, then on, with one obvious switch, remembered. All synthesised with WebAudio, no files. The 96 lines are an instrument: a message plucks one string, softly, pitch by sender, so that after two days the child recognises Kubo without looking. Čiara 24 is a barely audible sustained tone that drifts out of tune as pressure rises and resolves when somebody is told. Silence is part of the score: Saturday is almost silent. In *Každý svoj* the default is off. Nothing depends on hearing. Vibration, where available, only for incoming messages.

**Test for every screen:** cover the logo. If it could belong to another product, it is not finished.

---

## 15. Build

**Stack.** TypeScript everywhere, Vite, no heavyweight interface framework, no component library, no CSS framework. A small Node server for rooms and the optional AI proxy, one process, no database. If you have a strong reason to choose differently, write it in the diary and do it.

```
/jadro      story engine, pure, 100 % tested
/pribeh     the season as data, one file per day, plus library and lessons
/hladina    surface, sound, staging
/app        phone, evening, class, workshop, home, presentation
/server     rooms in memory, AI proxy (key only on the server, teacher only, rate-limited)
/testy      bots, browser tests, linters
```

**Deliver:** the repository; an installable PWA whose whole season works offline; a `Dockerfile` that starts everything with one command; `mirror.html`, a single self-contained file with everything except live rooms, playable by double click or as a published artifact; and `README.md` in Slovak that a school's IT teacher can follow in ten minutes.

**Floor:** 60 fps on a school laptop with integrated graphics at 1366×768 and on a five-year-old Android; first message within 3 seconds on slow 4G; under 350 kB of compressed JavaScript for the season; WCAG 2.2 AA; complete keyboard and screen-reader path through the phone, including the axis; reduced motion as a designed version, not a switched-off one; 360 px to 4K; Chromium, Firefox and Safari.

**Gates.** Do not pass one until it is true. Commit at each.

- **G1 · Pondelok.** Monday, complete with its evening, *Späť*, sound and surface, at final quality, on phone and desktop. Go through three full rounds here before anything else is built.
- **G2 · Týždeň.** All seven days, all branches, both age versions. The callbacks work.
- **G3 · Trieda.** 30 simulated devices plus a projector through a whole lesson, including devices that drop out, come late and reload.
- **G4 · Zvyšok.** Dávka, Dielňa, Doma, Prezentácia, Pre dospelých, Pomoc.
- **G5 · Naostro.** Everything in section 16.

**A round** is: play it yourself in a real browser from the start; record frames and actually look at them; have it judged by the six readers below, each separately and without knowing your intentions; write down the three worst things; fix those three; repeat. Stop when a round finds nothing you would be ashamed of, and not before three.

1. **A bored thirteen-year-old.** Where did I stop reading? What was cringe? When did I notice I was being taught?
2. **A child to whom this is happening right now.** Was I blamed anywhere? Did I find help in two seconds?
3. **A tired teacher, five minutes before the bell.** What do I press?
4. **A headteacher and a worried parent.** What here would make me forbid it?
5. **Someone who wants to misuse it.** What did I learn about manipulating a child? If anything, remove it.
6. **A Slovak editor and a designer of the first rank.** Which sentence is translated? Which screen is generic?

**Bots.** Ten thousand random playthroughs without a dead end, an error or an unhelped Nina. A „trusts everything“ bot and a „trusts nothing“ bot must both have a visibly worse week than a bot that checks and asks.

---

## 16. Done means

1. Someone who has never heard of Mirror opens it and is inside the story within ten seconds, with no instruction.
2. Seven days playable in both age versions, every branch reachable, everything returning that should return.
3. Monday's request is Saturday's key in every combination of what the child did with it.
4. A child who refuses everything meets the cost: the trip, the locked school, the coach, Ela's aunt.
5. A whole lesson runs with 30 devices, and again with the server switched off.
6. The projector never exposes one pupil.
7. The words of slides 2–4, 7, 9 and 12 appear exactly, and the script's two closing sentences end *Prezentácia* character for character.
8. No „Nesprávne“, no score, no external request, no sensor permission, no password input, no gendered address of the child.
9. All eight moments have been filmed on phone and desktop and stand up to being watched twice.
10. Offline, by double click, `mirror.html` plays from the first touch to the green line.

Report at most ten lines: how to start it, how to teach with it, what you could not verify on real devices or real children, and what you would do next. Do not call it perfect. Show it.

---

## Appendix A. Hladina 2

Uses `N`, `M`, `F`, `mix`, `cl` and `marks` as they stand in `Mirror.html`. Keep `vlna` at or below .09: stronger waves tie the inner contours in knots.

```js
// Hladina 2 — WebGL2. Needs N, M, F (and marks) exactly as they stand in Mirror.html.
class Hladina2{
  constructor(cv){
    const g=this.g=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'low-power'});if(!g)throw Error('webgl2');   // caller falls back to the 2D class
    Object.assign(this,{cv,to:'pinch',k:1,ms:1400,t:0,tempo:1,dim:1,napatie:0,naklon:0,os:null,vlny:[],mx:9,my:9,bod:0});
    this.P=new Float32Array(N*M*4);this.Q=null;this.L=new Float32Array(N*8);this.farba=Array(N).fill(null);this.w=1;
    const VS=`#version 300 es
    precision highp float;precision highp sampler2D;uniform sampler2D P,L;uniform vec2 R;uniform float S,T,W,nap,tilt,os,zrk,ziara;uniform vec4 V[8];uniform vec3 mys;
    out float ac,hw,s,al,yy;flat out vec4 far;flat out vec2 ds;
    vec3 at(int i,int j){j=clamp(j,0,${M-1});vec2 p=texelFetch(P,ivec2(j,i),0).xy;float z=0.;
      for(int n=0;n<8;n++){vec4 v=V[n];if(v.w<=0.)continue;float d=distance(p,v.xy),f=d-v.z*.62;z+=v.w*exp(-v.z*1.5)*exp(-f*f*90.)*cos(f*34.);}      // a message lands: one ring runs out through every line
      float u=float(j)/${(M-1).toFixed(1)};z+=nap*.011*sin(u*3.14159)*sin(u*47.+float(i)*1.7+T*31.);                                                    // tension: the lines tremble like strings, ends fixed
      vec2 m=p-mys.xy;p+=m*exp(-dot(m,m)*38.)*mys.z;p.y-=z*.5;return vec3(p,z);}
    vec2 px(vec3 q){float a=q.y;if(zrk>.5){a=2.*os-q.y;q.x+=.006*sin(a*70.+T*1.3)*smoothstep(0.,.3,a-os);}                                             // the reflection breathes, the original does not
      float c=cos(tilt),n=sin(tilt),y=a*c-q.z*n,z=a*n+q.z*c,k=1.7/(1.7-z);return vec2(q.x*k,y*k)*S;}
    void main(){int seg=gl_InstanceID%${M-1},i=gl_InstanceID/${M-1},b=(gl_VertexID==2||gl_VertexID==3||gl_VertexID==5)?1:0,e=(gl_VertexID==1||gl_VertexID==4||gl_VertexID==5)?1:0;
      int j=seg+b;vec3 q=at(i,j);vec2 a=px(q),t=px(at(i,j+1))-px(at(i,j-1));t=length(t)<1e-4?vec2(1,0):normalize(t);
      vec4 A=texelFetch(P,ivec2(j,i),0);far=texelFetch(L,ivec2(0,i),0);vec4 B=texelFetch(L,ivec2(1,i),0);ds=B.xy;s=A.z*S;al=A.w;yy=zrk>.5?2.*os-q.y:q.y;
      hw=max(.5,W*.5*(far.w>.5?1.8:1.))*(ziara>.5?9.:1.);float o=hw+1.;ac=e==1?o:-o;vec2 c=a+vec2(-t.y,t.x)*ac;gl_Position=vec4(c.x*2./R.x,-c.y*2./R.y,0,1);
      if((ziara>.5&&far.w<.5)||(al<.004&&far.w<.5))gl_Position=vec4(2,2,2,1);}`;
    const FS=`#version 300 es
    precision highp float;in float ac,hw,s,al,yy;flat in vec4 far;flat in vec2 ds;uniform float dim,os,zrk,ziara;out vec4 o;
    void main(){if(os<50.&&(yy>os)!=(zrk>.5))discard;float a=ziara>.5?.42*exp(-ac*ac/(hw*hw)*5.):clamp(hw+.5-abs(ac),0.,1.);
      if(ds.y>.5){float m=mod(s,ds.x+ds.y);a*=clamp(min(m,ds.x-m)+.5,0.,1.);}
      a*=far.w>.5?max(al,.9):al*dim;if(zrk>.5)a*=.5*exp(-(yy-os)*2.4);o=vec4(far.rgb*a,a);}`;
    const sh=(t,x)=>{const h=g.createShader(t);g.shaderSource(h,x);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(h));return h},p=this.p=g.createProgram();
    g.attachShader(p,sh(g.VERTEX_SHADER,VS));g.attachShader(p,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p));g.useProgram(p);
    this.u=n=>(this.U??={})[n]??=g.getUniformLocation(p,n);g.bindVertexArray(g.createVertexArray());
    const tx=(n,w,h)=>{const t=g.createTexture();g.activeTexture(g.TEXTURE0+n);g.bindTexture(g.TEXTURE_2D,t);for(const q of[g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,q,g.NEAREST);g.texImage2D(g.TEXTURE_2D,0,g.RGBA32F,w,h,0,g.RGBA,g.FLOAT,null);return t};
    this.tp=tx(0,M,N);this.tl=tx(1,2,N);g.uniform1i(this.u('P'),0);g.uniform1i(this.u('L'),1);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.clearColor(0,3/255,18/255,1);
    this.size()}
  size(){const d=Math.min(devicePixelRatio||1,2)*(this.ostrost||1);this.W=innerWidth;this.H=innerHeight;this.d=d;this.cv.width=this.W*d;this.cv.height=this.H*d;this.S=Math.max(this.H,this.W*.5625);this.g.viewport(0,0,this.cv.width,this.cv.height)}
  go(n,ms=1400){if(n===this.to)return;this.Q=this.P.slice();this.qd=F[this.to].dash;this.qw=this.w;this.to=n;this.k=0;this.ms=ms}           // always from where the lines are NOW
  paint(c,l=[24]){this.farba.fill(null);for(const i of l)this.farba[i]=c}
  vlna(x,y,sila=.045){sila=Math.min(sila,.09);this.vlny.push([x,y,0,sila]);if(this.vlny.length>8)this.vlny.shift()}                                                  // x, y in the units of F
  zPixelov(x,y){return[(x-this.W/2)/this.S,(y-this.H/2)/this.S]}
  krok(ms){const s=ms/1000;this.t+=s*this.tempo;this.cas=(this.cas||0)+s;this.k=Math.min(1,this.k+ms/this.ms);for(const v of this.vlny)v[2]+=s;this.vlny=this.vlny.filter(v=>v[2]<3);this.kresli()}
  kresli(){const{g,P,Q,L,t,S,d}=this,B=F[this.to],pol=this.k>.5;this.w=Q?mix(this.qw,B.w,this.k):B.w;
    for(let i=0;i<N;i++){const u=i/(N-1),q=cl(this.k*1.6-u*.6),e=q*q*q*(q*(q*6-15)+10),a=B.a(i,u);let dl=0,px=0,py=0;
      for(let j=0;j<M;j++){const n=(i*M+j)*4,b=B.p(i,u,j/(M-1),t);let x=b[0],y=b[1],al=a;if(Q&&e<1){x=mix(Q[n],x,e);y=mix(Q[n+1],y,e);al=mix(Q[n+3],a,e)}if(j)dl+=Math.hypot(x-px,y-py);px=x;py=y;P[n]=x;P[n+1]=y;P[n+2]=dl;P[n+3]=al}
      const c=this.farba[i],h=c||'#90A1B9',D=(pol||!Q?B.dash:this.qd)?.(i);for(let k=0;k<3;k++)L[i*8+k]=parseInt(h.substr(1+2*k,2),16)/255;L[i*8+3]=c?1:0;L[i*8+4]=D?D[0]*d:0;L[i*8+5]=D?D[1]*d:0}
    if(this.k===1)this.Q=null;
    g.activeTexture(g.TEXTURE0);g.texSubImage2D(g.TEXTURE_2D,0,0,0,M,N,g.RGBA,g.FLOAT,P);g.activeTexture(g.TEXTURE1);g.texSubImage2D(g.TEXTURE_2D,0,0,0,2,N,g.RGBA,g.FLOAT,L);
    const f=(n,v)=>g.uniform1f(this.u(n),v);g.uniform2f(this.u('R'),this.cv.width,this.cv.height);f('S',S*d);f('T',this.cas||0);f('W',this.w*d);f('nap',this.napatie);f('tilt',this.naklon);f('dim',this.dim);f('os',this.os??99);g.uniform3f(this.u('mys'),this.mx,this.my,.3);
    const V=new Float32Array(32);this.vlny.forEach((v,i)=>V.set(v,i*4));g.uniform4fv(this.u('V'),V);g.clear(g.COLOR_BUFFER_BIT);
    for(const z of this.os==null?[0]:[0,1]){f('zrk',z);for(const h of this.ziara?[1,0]:[0]){f('ziara',h);g.drawArraysInstanced(g.TRIANGLES,0,6,(M-1)*N)}}}
}
```

```js
// const h = new Hladina2(canvas)            h.krok(ms) once per frame       h.size() after a resize
// h.go('topo')                              re-forms from wherever the lines are now
// h.paint('#E2E8F0')                        Čiara 24 at rest; '#B24949' threat, '#365481' recognised, '#386144' an adult knows
// h.ziara = 1                               the painted line glows
// h.vlna(...h.zPixelov(x, y), .045)         a message lands at this place on the screen
// h.napatie = 0…1                           tension of the strings
// h.naklon = 0…0.9                          the surface tips away, for the phone lying on water
// h.os = y | null                           below this height everything becomes its own reflection
```

Now begin with Monday.
