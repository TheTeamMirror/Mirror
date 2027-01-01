# Mirror: start here

Mirror hands a child (10–15) a fictional classmate's phone for a day; in the evening the screen becomes a mirror and shows what each message wanted. Slovak app, TypeScript + Vite, no libraries in the page. Talk to the user in English unless they switch; everything inside the app, the README and the diary is Slovak.

**State:** gate G1 (Monday) is finished and committed. A few people have played it and their three notes are worked in (1 Jan 2027: icons, pace, feedback; `DENNIK.md`, „Po prvých hráčoch“); a second round the same day gave the home screen calm lines and took away replies that had gone stale, a third keeps the lines out of the phone. Nobody has played the new version yet. Nothing else of the season exists yet.
**„Pokračuj“ means:** do the next unticked chat in the plan below, then tick it, update `DENNIK.md` and commit.

## Plan: one chat, one piece

A single endless chat is what made G1 expensive. End the chat when its piece is committed.

- [x] The first players' notes on Monday are worked in (1 Jan 2027).
- [ ] Before G2, by people: watch a few children play the new Monday; fill in `app/kto.ts` and the two blank lines at the top of `README.md`; register `apple-vyhra.sk`. If the user brings notes from the children, fix Monday first. If not, ask once, then go on.
- [ ] 1. The app carries more than one day (day files, save, moving to the next day, validator, bots, build), then **Tuesday**. The user's wish (1 Jan 2027): it must be equally interesting, tense and fascinating whatever the child did on Monday, e.g. whether they declined, blocked, ignored or answered Tomáš. Carry the tension by the rest of the day (Kubo's account, the class); Tomáš still fades by Tuesday and never works on the player (brief 7, 13)
- [ ] 2. Wednesday
- [ ] 3. Thursday (from here, the calm line and the way to skip a day: brief 13.5)
- [ ] 4. Friday
- [ ] 5. Saturday (brief 13.3 and 13.6 before writing a word)
- [ ] 6. Sunday
- [ ] 7. Closing G2: callbacks across the week, both age versions, one full round with all readers
- [ ] 8. G3 Trieda (server, rooms)
- [ ] 9. G4: Dávka, Dielňa, Doma, Prezentácia, Pre dospelých
- [ ] 10. G5: everything in section 16 of the brief, PWA, Dockerfile

Ideas beyond the brief are in `DENNIK.md`, „Nápady na neskôr“. Do not build them unasked.

**GitHub:** the project is at https://github.com/TheTeamMirror/Mirror (public), branch `mirror`; teammates push there too. Start every chat with `git pull --ff-only`. **Every push to `mirror` publishes** https://theteammirror.github.io/Mirror/ when types, validator, tests and build pass (`.github/workflows/pages.yml`), so push only finished work and only when the user says so. No names of team members, school or private e-mails in files. Until `apple-vyhra.sk` is registered, remind the user not to give the website to children.

## Read this much, not more

1. `DENNIK.md`: sections „Kde sme“, „Čo je ďalej“, „Kde sme sa odchýlili“, „Čo čitatelia chceli inak“, „Pravidlá, ktoré sa osvedčili“. The rest when something breaks.
2. `VYVOJ.md`: all of it before touching code or story.
3. `Mirror_prompt_2_full_app.md` is the spec. Read by line range: 4 whole app 74–94 · 5 phone 95–124 · 6 engine 125–149 · 7 season 150–197 · 8 writing 198–301 · 9 evening 302–315 · 10–12 other modes 316–350 · **13 safety 351–366, always** · 14 look and sound 367–395 · 15 build and gates 396–433 · 16 done means 434–450.
4. `pribeh/pondelok.ts` is 120 kB. Look at its first 120 lines for the form and grep the rest.

`Mirror.html` and the .pptx/.odt/.docx/.pdf are the team's sources: read only what the current day needs, never change them. They and `node_modules` are not in git, so a move to another computer means copying the whole folder.

## What outranks what

Brief section 13 (safety) over everything, then the user, then the brief, then the prototype. Never: anything sexual, a player who is groomed or extorted, a technique for manipulating a child, a real input for a name or password, a request to the network, a score, „Nesprávne“, blame, a gendered player, a claim that Mirror is proven.

## How much checking

The user asked for economy (31 Dec 2026). For each day:
- while writing: `npm run typy`, `npm run kontrola`, `npm test`
- before the commit, once: `npm run pokrytie`, `npm run boti`, `npm run build`, `npm run prehliadac` (all of it is `npm run vsetko`). Run nothing else heavy next to the browser tests, and do not build during them.
- one round: read the day aloud (`node testy/citaj.ts ticho`), play it once, look at the contact sheets, and at most three readers: the bored thirteen-year-old, the child to whom it is happening, the one who wants to misuse it. All seven only when closing a gate.
- Fix what a child would notice or what is unsafe. Leave matters of taste.

A new test must first be seen to fail on the old code. A test that fails one time in thirty has usually found something real, but try it without Playwright before blaming the browser.

Tools for a round are in `nastroje/kolo/` (see its README). `platne.ts` there lists what may arrive while a reply is still on offer: read it for every new day. They were written for Monday and need the new day's moments added.

## Habits of this repo

Slovak identifiers, English comments, Slovak commit messages. A `//` comment goes on its own line or at the very end of one: lines here are long and a comment in the middle swallows the code after it. Commit locally at every finished piece; never push unless asked. Stop servers you started.
