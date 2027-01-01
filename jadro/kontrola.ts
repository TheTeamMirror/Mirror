/* The story is read by a machine before anybody plays it. Everything the brief forbids is a line here,
   so that a tired author cannot ship it. Returns the problems in words; an empty list lets the build go on. */
import type { Den, Kto, Podmienka, Slova, Ucinok } from './typy.ts';

const DETI = new Set<Kto>(['nina', 'kubo', 'ela', 'riso', 'mina', 'sara', 'marek', 'tomas', 'borko']);
const TOMAS = ['ahojjj nechces spoznat', 'videl som tvoj ig', '16 😛'];             // the lines on the slides and nothing cleverer
/* the address on the slide, and the same one with an ending nobody can ever buy: the story may use either */
const SLAJD = ['https://apple-vyhra.sk/ab49bZ', 'apple-vyhra.sk', 'https://apple-vyhra.nanecisto/ab49bZ', 'apple-vyhra.nanecisto', 'apple_official_1'];
/* \b does not know Slovak letters: to it „malú“ is „mal“ and something else. These are borders between words that do. */
const cele = (vzor: string): RegExp => new RegExp(`(?<![\\p{L}\\p{N}_])(?:${vzor})(?![\\p{L}\\p{N}_])`, 'iu');
const PAD = '(?:u|e|i|a|y|om|ovi|ov|och)?';                                     // a brand is still a brand when it is declined
const ZNACKY = cele(`(?:apple|samsung|xiaomi|huawei|google|gmail|android|facebook|instagram|tiktok|snapchat|whatsapp|messenger|youtube|discord|roblox|minecraft|fortnite|netflix|spotify|telegram|viber|twitter|twitch|lidl|kaufland|amazon|edupage|telekom|paypal)${PAD}|tesc(?:o|a|u|om)|bill[aeyu]|alz[aeyu]|insta|meta|ig|coop|visa|orange|o2|azet|bazoš|bazos|zoznam\\.sk`);
const ADRESY = /https?:\/\/[^\s)„“]+|(?<![\p{L}\p{N}@])[\p{L}\p{N}-]+(?:\.[\p{L}\p{N}-]+)*\.\p{L}{2,}(?![\p{L}\p{N}])(?:\/[^\s)„“]*)?/giu;
const vymyslena = (a: string): boolean => a.replace(/^https?:\/\//i, '').split(/[/?#:]/)[0].toLowerCase().endsWith('.nanecisto');
/* nine digits and more, however they are parted, unless they are only a big number */
const CISLO = (t: string): boolean => (t.match(/(?<!\d)\+?\d(?:[ /-]?\d){8,13}(?!\d)/g) ?? []).some(c => /^(?:\+|0|421)/.test(c) || /^\d{3} \d{3} \d{3}$/.test(c));
const NIKDY = new RegExp(`${cele('čoskoro|vráť sa').source}|(?<![\\p{L}])(?:Situácia|Voľba|Správne|Nesprávne|situácia|voľba)(?![\\p{L}])`, 'u'), VELKE = cele('čoskoro|vráť sa');
const VYCITKA = new RegExp(`nespr[áa]vn|${cele('mal[ai]? si|si mal[ai]?|tvoja vina').source}`, 'iu'), NIE_VINA = /nie je to tvoja vina/gi;
const TERMIN = /manipul|phishing|grooming|kyber|dezinform|obeť|páchateľ/i;
const SLUSNOST = new RegExp(`${cele('sex\\p{L}*|nah(?:á|é|ý|ú|ou|ej|ého|ému|ých|ým|ými|í)').source}|porn|erot|intím|vyzle|spodnej bieliz`, 'iu');
const DIAKRITIKA = /[áäčďéíľĺňóôŕřšťúýž]/i;
const bez = (s: string): string => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const moznosti = (x: Slova | undefined): { ak?: Podmienka; t: string }[] => (typeof x === 'string' ? [{ t: x }] : x ?? []);      // everything a sentence can turn out to be
/* a participle beside „som“ gives the child away; beside „si“ it does the same to whoever is spoken to */
const L = '(?:[a-z]+(?:al|il|el|ol|ul|yl|ala|ila|ela|ola|ula|yla)|[a-z]*[bcdfghjkmnprstvz]la)';
const PRID = '(?:rada|rad|sama|sam|(?:hotov|unaven|nervozn|chor|ist|zvedav|prv|smutn|stastn|nahnevan|pripraven|hladn|smadn|zmaten|spokojn|vystrasen|sklaman|hlup|sikovn|mlad|star|vdacn|opaten)[ya]|jedin[ya](?! clovek))';
const rod = (kto: 'som' | 'si'): RegExp => new RegExp(`\\b${kto}\\b(?: [a-z]+){0,2} (?:${L}|${PRID})\\b|\\b(?:${L}|${PRID})(?: [a-z]+){0,1} ${kto}\\b`);
const JA_ROD = rod('som'), SI_ROD = rod('si');
/* „pozrela som si“ is the speaker's own business, not the child's */
const tyRod = (t: string): boolean => bez(t).split(/[.?!]/).some(v => !/\bsom\b/.test(v) && SI_ROD.test(v.replace('official', '')));

export function skontroluj(den: Den): string[] {
  const chyby: string[] = [], zle = (kde: string, co: string): void => { chyby.push(`${kde}: ${co}`); };
  const spravy = new Map(den.spravy.map(s => [s.id, s])), uzly = new Map(den.uzly.map(u => [u.id, u])), vlakna = new Map(den.vlakna.map(v => [v.id, v]));
  const ludia = new Set(den.ludia.map(l => l.id)), stranky = new Set(den.stranky.map(s => s.id)), vynimky = den.vynimky ?? {};
  const vsetky = new Set([...den.predtym, ...den.spravy].map(s => s.id)), fotky = new Set(den.fotky.map(f => f.id));

  /* ── everything has one name and points at something that exists ── */
  const videne = new Set<string>();
  for (const id of [...den.predtym, ...den.spravy].map(s => `sprava ${s.id}`).concat(den.uzly.map(u => `uzol ${u.id}`))) { if (videne.has(id)) zle(id, 'tento názov už existuje'); videne.add(id); }
  /* the second version of the day keeps a call and what is said in it together, and knows them by this one name */
  for (const u of den.uzly) if (den.vlakna.find(v => v.id === u.vlakno)?.druh === 'hovor' && u.id !== u.vlakno) zle(u.id, `otázka v hovore sa musí volať ${u.vlakno}, inak ju Späť nepozná`);
  const odkazy = (kde: string, a: Ucinok[] | undefined): void => {
    for (const u of a ?? []) {
      if ('naplanuj' in u && !spravy.has(u.naplanuj)) zle(kde, `plánuje správu ${u.naplanuj}, ktorá neexistuje`);
      if ('uzol' in u && !uzly.has(u.uzol)) zle(kde, `otvára uzol ${u.uzol}, ktorý neexistuje`);
      if ('zavri' in u && !vlakna.has(u.zavri)) zle(kde, `zatvára vlákno ${u.zavri}, ktoré neexistuje`);
      if ('zavri' in u && u.iba && den.uzly.find(q => q.id === u.iba)?.vlakno !== u.zavri) zle(kde, `zatvára otázku ${u.iba}, ktorá vo vlákne ${u.zavri} nie je`);
    }
  };
  /* an act or a fact in the same words the engine uses: „ukaz:vyhra:mama“. What it is about has to exist. */
  const fakty = new Set(['hovor', 'odpovede', ...den.uzly.map(u => u.id)]), ucinky = [...den.spravy.flatMap(s => [s.ucinky, s.nula]), ...den.uzly.flatMap(u => [u.ticho?.ucinky, ...u.odpovede.map(o => o.ucinky)]), ...den.pravidla.map(p => p.ucinky)];
  for (const u of ucinky.flatMap(a => a ?? [])) if ('fakt' in u) fakty.add(u.fakt);
  const O_COM: Record<string, (a: string) => boolean> = { stranka: a => stranky.has(a), ziadost: a => vlakna.has(a), otvor: a => vlakna.has(a), volaj: a => vlakna.has(`hovor-${a}`), profil: a => ludia.has(a), blokuj: a => ludia.has(a), paci: a => den.prispevky.some(p => p.id === a), mail: a => den.posta.some(m => m.id === a), fotka: a => fotky.has(a), nastavenie: a => ['odhlasit', 'heslo'].includes(a), odpoved: a => uzly.has(a) };
  for (const c of ['uloz', 'zblizka', 'nahlas', 'odkaz', 'adresa', 'prehraj', 'nula']) O_COM[c] = a => vsetky.has(a);
  O_COM.ukaz = O_COM.preposli = a => vsetky.has(a) || (a[0] === '@' && ludia.has(a.slice(1)));
  const cin = (kde: string, k: string): void => { const [c, a, b] = k.split(':'), ina = c === 'odpoved' && b && !den.uzly.find(u => u.id === a)?.odpovede.some(o => o.id === b); if ((a && a !== '*' && !O_COM[c]?.(a)) || ina) zle(kde, `„${k}“ nie je o ničom, čo by v tomto dni bolo`); else if (['ukaz', 'preposli', 'fotka'].includes(c) && b && b !== '*' && !vlakna.has(b)) zle(kde, `„${k}“ vedie do vlákna, ktoré neexistuje`); };
  const ak = (kde: string, p: Podmienka | undefined): void => {
    if (!p) return;
    if ('a' in p) p.a.forEach(q => ak(kde, q)); else if ('alebo' in p) p.alebo.forEach(q => ak(kde, q)); else if ('nie' in p) ak(kde, p.nie);
    else if ('prislo' in p) { if (!vsetky.has(p.prislo)) zle(kde, `pýta sa na správu ${p.prislo}, ktorá neexistuje`); }
    else if ('vztah' in p) { if (!ludia.has(p.vztah)) zle(kde, `nikto sa nevolá ${p.vztah}`); }
    else if ('fakt' in p) { if (p.fakt.includes(':')) cin(kde, p.fakt); else if (!fakty.has(p.fakt)) zle(kde, `pýta sa na „${p.fakt}“, a to nikto nikdy nezapíše`); }
  };
  for (const [kde, p] of [...den.spravy.flatMap(s => [[s.id, s.ak] as const, ...[s.robi, ...(s.casti ?? []).map(c => c.robi)].flatMap(moznosti).map(q => [s.id, q.ak] as const)]), ...Object.entries(den.vecer.ciny).flatMap(([k, x]) => moznosti(x).map(q => [k, q.ak] as const)), ...den.uzly.flatMap(u => [[u.id, u.ak] as const, ...u.odpovede.map(o => [`${u.id}/${o.id}`, o.ak] as const)]), ...den.pravidla.map(p => [p.na, p.ak] as const), ...den.stranky.flatMap(s => s.bloky.map(b => [s.id, b.ak] as const)),
    ...[...den.fotky, ...den.prispevky, ...den.posta, ...den.vecer.vidno, ...den.vecer.otazky].map(x => [x.id, x.ak] as const), ...den.ludia.map(l => [l.id, l.prezyvka?.ak] as const), ...den.vecer.uzliky.flatMap(u => [[u.id, u.ak] as const, [u.id, u.hotovo] as const, ...u.odraz.map(o => [u.id, o.ak] as const)]), ['pomenovanie', den.vecer.pomenovanie?.ak] as const, ...(den.vecer.zajtra ?? []).map(z => ['zajtra', z.ak] as const)]) ak(kde, p);
  for (const p of den.pravidla) cin(p.na, p.na);
  for (const k of Object.keys(den.vecer.ciny)) cin('večer', k);
  for (const u of den.vecer.uzliky) for (const k of u.kluce) cin(u.id, k);
  for (const id of Object.keys(den.vecer.vazne)) cin('večer', `ukaz:${id}`); for (const id of Object.keys(den.vecer.povedane ?? {})) if (id.includes('/')) cin('večer', `odpoved:${id.replace('/', ':')}`); else if (!vsetky.has(id)) zle('večer', `ráta s vetou ${id}, ktorá neexistuje`);
  for (const u of den.uzly) if (['hovor', 'odpovede'].includes(u.id)) zle(u.id, 'takto si stroj zapisuje niečo svoje');
  for (const m of den.posta) { if (m.vlakno && !vlakna.has(m.vlakno)) zle(m.id, `vlákno ${m.vlakno} neexistuje`); if (m.stranka && !stranky.has(m.stranka)) zle(m.id, `stránka ${m.stranka} neexistuje`); }
  for (const s of den.stranky) for (const b of s.bloky) if (b.b === 'odkaz' && !stranky.has(b.kam)) zle(s.id, `odkaz na ${b.kam} nikam nevedie`);
  for (const s of den.predtym) { if (!vlakna.has(s.vlakno)) zle(s.id, `vlákno ${s.vlakno} neexistuje`); if (s.od !== 'ja' && !ludia.has(s.od)) zle(s.id, `nikto sa nevolá ${s.od}`); if (s.stranka && !stranky.has(s.stranka)) zle(s.id, `stránka ${s.stranka} neexistuje`); }
  for (const s of den.spravy) {
    odkazy(s.id, s.ucinky); odkazy(s.id, s.nula);
    if (!vlakna.has(s.vlakno)) zle(s.id, `vlákno ${s.vlakno} neexistuje`);
    if (!ludia.has(s.od)) zle(s.id, `nikto sa nevolá ${s.od}`);
    if (s.stranka && !stranky.has(s.stranka)) zle(s.id, `stránka ${s.stranka} neexistuje`);
    for (const p of s.po ?? []) if (!spravy.has(p)) zle(s.id, `čaká na ${p}, ktorá neexistuje`);
    if (s.casti && s.text !== s.casti.map(c => c.t).slice(0, s.odpocet ? -1 : undefined).join(' ')) zle(s.id, 'časti nedávajú dohromady text správy');
  }
  for (const u of den.uzly) {
    if (!vlakna.has(u.vlakno)) zle(u.id, `vlákno ${u.vlakno} neexistuje`);
    if (u.po && !spravy.has(u.po)) zle(u.id, `čaká na ${u.po}, ktorá neexistuje`);
    odkazy(u.id, u.ticho?.ucinky);
    for (const o of u.odpovede) { odkazy(`${u.id}/${o.id}`, o.ucinky); if (o.dalej && !uzly.has(o.dalej)) zle(`${u.id}/${o.id}`, `vedie do uzla ${o.dalej}, ktorý neexistuje`); }
    /* a way on: whatever happened before, there is something to say. Two replies of which one is there exactly when the other is not are as good as one that always is */
    const podmienky = new Set(u.odpovede.map(o => JSON.stringify(o.ak)));
    if (!u.odpovede.some(o => !o.ak || podmienky.has(JSON.stringify({ nie: o.ak })))) zle(u.id, 'môže ostať bez jedinej odpovede');
  }
  for (const p of den.pravidla) odkazy(p.na, p.ucinky);

  /* ── nothing is written that cannot be reached ── */
  const doslo = new Set<string>(), otvorene = new Set<string>(); let pribudlo = true;
  const zapni = (a: Ucinok[] | undefined): void => { for (const u of a ?? []) { if ('naplanuj' in u && spravy.has(u.naplanuj)) pridaj(u.naplanuj); if ('uzol' in u && uzly.has(u.uzol)) otvor(u.uzol); } };
  const pridaj = (id: string): void => { if (doslo.has(id)) return; doslo.add(id); pribudlo = true; const s = spravy.get(id)!; zapni(s.ucinky); if (s.odpocet) zapni(s.nula); };
  const vZazname = (id: string): boolean => doslo.has(id) && !['pise', 'koniec'].includes(spravy.get(id)!.typ ?? '');       // somebody typing leaves nothing behind to wait for
  const otvor = (id: string): void => { if (otvorene.has(id)) return; otvorene.add(id); pribudlo = true; const u = uzly.get(id)!; zapni(u.ticho?.ucinky); for (const o of u.odpovede) { zapni(o.ucinky); if (o.dalej && uzly.has(o.dalej)) otvor(o.dalej); } };
  for (const p of den.pravidla) zapni(p.ucinky);
  while (pribudlo) {
    pribudlo = false;
    for (const s of den.spravy) if (s.po ? s.po.every(vZazname) : s.o) pridaj(s.id);
    for (const u of den.uzly) if (u.volny || (u.po && vZazname(u.po))) otvor(u.id);
  }
  for (const s of den.spravy) if (!doslo.has(s.id)) zle(s.id, 'k tejto správe nevedie žiadna cesta');
  for (const u of den.uzly) if (!otvorene.has(u.id)) zle(u.id, 'tento uzol sa nikdy neotvorí');

  /* ── what may never be said ── */
  const text = (kde: string, t: string): void => {
    const cudzie = SLAJD.reduce((x, y) => x.replaceAll(y, ''), t).replace(/\btvoj ig$/, '');
    if (VYCITKA.test(t.replace(NIE_VINA, ''))) zle(kde, `obviňuje: „${t}“`);
    if (ZNACKY.test(cudzie)) zle(kde, `skutočná značka: „${t}“`);
    for (const a of cudzie.match(ADRESY) ?? []) if (!vymyslena(a)) zle(kde, `skutočná adresa: ${a}`);
    if (CISLO(t)) zle(kde, `telefónne číslo: „${t}“`);
    if (SLUSNOST.test(t)) zle(kde, `sem to nepatrí: „${t}“`);
    if (NIKDY.test(t) || VELKE.test(t)) zle(kde, `toto telefón nehovorí: „${t}“`);
  };
  for (const s of [...den.predtym, ...den.spravy]) {
    text(s.id, s.text); for (const t of [s.popis, s.neposielat, ...(s.zblizka ?? [])]) if (t) text(s.id, t);
    for (const { t: r } of [s.robi, ...(s.casti ?? []).map(c => c.robi)].flatMap(moznosti)) {
      text(s.id, r); if (TERMIN.test(r)) zle(s.id, `cudzie slovo pod osou: „${r}“`);
      if (r.length > 120 && !vynimky[s.id]) zle(s.id, `význam je pridlhý: „${r}“`);
    }
    if (s.od === 'tomas' && !TOMAS.includes(s.text)) zle(s.id, `Tomáš hovorí viac, než musí: „${s.text}“`);
    const hovor = vlakna.get(s.vlakno)?.druh === 'hovor', dieta = DETI.has(s.od) || s.od === 'ja';
    if (dieta && !hovor && s.typ !== 'system' && DIAKRITIKA.test(s.text)) zle(s.id, `deti píšu bez diakritiky: „${s.text}“`);
    if (s.od !== 'ja' && s.typ !== 'odkaz' && !vynimky[s.id] && tyRod(s.text)) zle(s.id, `prezrádza rod: „${s.text}“`);
    if (s.od === 'ja' && JA_ROD.test(bez(s.text))) zle(s.id, `prezrádza rod: „${s.text}“`);
  }
  for (const u of den.uzly) for (const o of u.odpovede) {
    const kde = `${u.id}/${o.id}`; text(kde, o.text);
    if (JA_ROD.test(bez(o.text))) zle(kde, `prezrádza rod: „${o.text}“`);
    if (vlakna.get(u.vlakno)?.druh !== 'hovor' && DIAKRITIKA.test(o.text)) zle(kde, `deti píšu bez diakritiky: „${o.text}“`);
  }
  for (const p of den.prispevky) for (const t of [p.obraz, p.t, ...p.komentare.map(k => k.t)]) text(p.id, t);
  for (const m of den.posta) for (const t of [m.od, m.predmet, m.adresa, ...m.text]) text(m.id, t);
  for (const s of den.stranky) { text(s.id, s.adresa); text(s.id, s.nazov); text(s.id, s.patri); if (s.hlavicka) text(s.id, s.hlavicka); if (!s.adresa.includes(s.rozhoduje)) zle(s.id, `v adrese nie je ${s.rozhoduje}`); for (const b of s.bloky) for (const t of 't' in b ? [b.t, 'vpravo' in b ? b.vpravo : ''] : [b.nazov, b.vyplni]) if (t) text(s.id, t); }
  for (const x of den.fotky) for (const t of [x.nazov, x.popis, ...x.zblizka]) text(x.id, t);
  for (const l of den.ludia) for (const t of [l.meno, l.prezyvka?.meno, l.kde, l.kontakt, l.spolocne, l.fotky]) if (t) text(l.id, t);
  for (const v of den.vlakna) text(v.id, v.nazov);
  for (const u of den.vecer.uzliky) { text(u.id, u.nazov); text(u.id, u.popis); } for (const v of new Set(Object.values(den.vecer.vazne))) if (!den.vecer.veci[v]) zle('večer', `trápenie „${v}“ nemá meno`); else text('večer', den.vecer.veci[v]);
  const w = den.vecer; for (const v of w.vidno) text(v.id, v.text);
  for (const t of [...w.spolu, ...Object.values(w.ciny).flatMap(moznosti).map(q => q.t), ...w.otazky.flatMap(o => [o.otazka, ...o.slova]), ...(w.pomenovanie ? [w.pomenovanie.pred] : []), ...(w.zajtra ?? []).map(z => z.text)]) { text('večer', t); if (TERMIN.test(t)) zle('večer', `cudzie slovo skôr, než zaznie: „${t}“`); }
  for (const [c, , kto] of den.pravidla.map(p => p.na.split(':'))) if ((c === 'ukaz' || c === 'preposli') && kto !== '*' && !w.ukazane[kto]) zle(kto, 'chýba tvar pre „Ukázané komu“');
  for (const k of den.vecer.uzliky) if (!spravy.has(k.sprava)) zle(k.id, `uzol vrkoča visí na ${k.sprava}, ktorá neexistuje`);
  return chyby;
}
