/* What is still on offer after the talk has moved on: for every place to answer, what stood before it, and what has come into the same
   conversation while its replies could still be picked. A reply that asks for something that is already there makes no sense.
   node nastroje/kolo/platne.ts [how many days] */
import { PONDELOK as D } from '../../pribeh/pondelok.ts';
import { krok, odpovedeUzla, uzolVlakna, zaciatok } from '../../jadro/stroj.ts';
import { nahodnyDen, povaha } from '../../testy/bot.ts';
import type { Stav, Udalost, Zapis } from '../../jadro/typy.ts';

const N = Number(process.argv[2] ?? 1500), text = (z: Zapis): string => {
  const m = D.spravy.find(s => s.id === z.id) ?? D.predtym.find(s => s.id === z.id), [u, o] = z.id.split('/');
  return z.druh === 'ja' ? `TY: ${D.uzly.find(x => x.id === u)?.odpovede.find(x => x.id === o)?.text}` : `${z.od === 'ja' ? `TY (${z.druh})` : z.od}: ${(m?.text || `[${m?.popis ?? z.id}]`).replaceAll('\n', ' ').slice(0, 130)}`;
};
/* what comes only because the child has shown or forwarded something is not the story moving on */
const VYZIADANE = new Set(D.pravidla.filter(p => /^(ukaz|preposli):/.test(p.na)).flatMap(p => (p.ucinky ?? []).flatMap(u => ('naplanuj' in u ? [u.naplanuj] : [])))); for (let n = -1; n !== VYZIADANE.size;) { n = VYZIADANE.size; for (const m of D.spravy) if (!m.o && m.po?.some(q => VYZIADANE.has(q))) VYZIADANE.add(m.id); }
const pred = new Map<string, string[]>(), po = new Map<string, Map<string, Set<string>>>(), kolko = new Map<string, number>();
function den(vstupy: Udalost[]): void {
  let s: Stav = zaciatok(D, 'Miki'); const od = new Map<string, number>();
  for (const e of vstupy) {
    s = krok(D, s, e).stav;
    for (const v of D.vlakna) {
      const u = uzolVlakna(D, s, v.id); if (!u) continue; const k = `${v.id}|${u.id}`, tu = s.zaznam.filter(z => z.vlakno === v.id);
      if (!od.has(k)) { od.set(k, s.zaznam.length); if (!pred.has(u.id)) pred.set(u.id, tu.slice(-5).map(text)); }
      const nove = tu.filter(z => z.n >= od.get(k)! && z.od !== 'ja' && !VYZIADANE.has(z.id)).map(z => `${z.id} · ${text(z)}`); if (!po.has(u.id)) po.set(u.id, new Map());
      for (const o of odpovedeUzla(u, s)) { const m = po.get(u.id)!; if (!m.has(o.id)) m.set(o.id, new Set()); for (const t of nove) { m.get(o.id)!.add(t); const q = `${u.id}/${o.id}/${t}`; kolko.set(q, (kolko.get(q) ?? 0) + 1); } }
    }
  }
}
den(povaha(D, () => []).vstupy); for (let i = 1; i <= N; i++) den(nahodnyDen(D, i).vstupy);
for (const u of D.uzly) {
  console.log(`\n## ${u.id} @${u.vlakno}${u.volny ? ' (voľný)' : ''}${pred.has(u.id) ? '' : ' (nestretnutý)'}`); for (const t of pred.get(u.id) ?? []) console.log(`   ${t}`);
  const vsetky = new Map<string, string[]>(); for (const o of u.odpovede) for (const t of po.get(u.id)?.get(o.id) ?? []) vsetky.set(t, [...(vsetky.get(t) ?? []), o.id]);
  for (const o of u.odpovede) console.log(`  → ${o.id}: „${o.text || `(${o.vyber})`}“${o.ak ? ' [má podmienku]' : ''}  ⇒ ${D.spravy.filter(s => s.id.startsWith(`${o.id === '' ? '' : `${u.id}-${o.id}`}`) && s.vlakno === u.vlakno).slice(0, 2).map(s => `${s.od}: ${s.text}`).join(' / ').slice(0, 170)}`);
  if (vsetky.size) console.log('   kým sa to dá poslať, v rozhovore môže pribudnúť:'); for (const [t, kto] of vsetky) console.log(`     + ${t}${kto.length < u.odpovede.length ? `   [len pri: ${kto.join(', ')}]` : ''}`);
}
