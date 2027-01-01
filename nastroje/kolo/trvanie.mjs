// How long is Monday for a child who reads? As trvanie.mjs, but the day is cut into four parts that run side by side and add up.
import { spusti, doMomentu, ulozene } from './h.mjs'; const [, , povaha = 'cita', N = '14'] = process.argv;
const H = ['', 'nastenka', 'mina-vyhra', ''], b = await spusti(), T0 = Date.now(), chyby = [];
const zrychli = () => { const p0 = performance.now.bind(performance), st = window.setTimeout, si = window.setInterval, ra = window.requestAnimationFrame; let N = 1, r0 = p0(), v0 = r0; performance.now = () => v0 + (p0() - r0) * N; window.__N = n => { v0 = performance.now(); r0 = p0(); N = n; };
  window.setTimeout = (f, ms = 0, ...a) => { let t = performance.now() + ms; const o = { id: 0 }; const tik = () => { const z = t - performance.now(); if (z <= .5) f(...a); else o.id = st(tik, Math.min(30, Math.max(1, z / N))); }; o.id = st(tik, Math.min(30, ms / N)); const id = ++window.__c; window.__m.set(id, o); return id; }; window.__c = 1e6; window.__m = new Map(); const ct = window.clearTimeout; window.clearTimeout = id => { const o = window.__m.get(id); if (o) { ct(o.id); window.__m.delete(id); o.id = -1; } else ct(id); };
  window.setInterval = (f, ms = 0, ...a) => { let t = performance.now() + ms; return si(() => { let k = 0; while (performance.now() >= t && k++ < 6) { f(...a); t += ms; } if (performance.now() >= t) t = performance.now() + ms; }, 4); }; window.requestAnimationFrame = f => ra(() => f(performance.now())); };
const cast = async (od, po, i) => {
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }), s = await c.newPage(); s.setDefaultTimeout(8000); s.on('pageerror', e => chyby.push(e.message)); s.on('crash', () => chyby.push(`strana ${i} spadla`)); await s.addInitScript(zrychli);
  await s.addInitScript(t => { if (!sessionStorage.getItem('uz')) { localStorage.setItem('mirror2', t); sessionStorage.setItem('uz', '1'); } }, ulozene(od ? doMomentu(od).vstupy : [], { a: 'plocha' })); await s.goto('http://127.0.0.1:5188/?2d', { timeout: 20000 }); await s.waitForFunction(() => window.M?.t);
  const r = await s.evaluate(async ([N, povaha, po]) => {
    window.__N(N); const T = () => performance.now(), spi = ms => new Promise(r => setTimeout(r, ms)), t0 = T(); let cita = 0, pisal = 0; const od = window.M.t.h.stav.cas;
    const slov = t => t.split(/\s+/).filter(Boolean).length, slovSek = povaha === 'cita' ? 2.6 : 4.2, odpovie = povaha === 'cita' ? .7 : .35;
    while (window.M.t && !window.M.t.h.stav.koniec && !(po && window.M.t.h.stav.zaznam.some(z => z.id === po)) && T() - t0 < 6e5) {
      const t = window.M.t, st = t.h.stav, nove = t.h.den.vlakna.find(v => v.druh !== 'hovor' && v.druh !== 'mail' && st.zaznam.some(z => z.vlakno === v.id && !z.videne));
      if (nove) { await spi(900); const n = st.zaznam.filter(z => z.vlakno === nove.id && !z.videne); t.kVlaknu(nove.id); const ms = 700 + n.reduce((s, z) => s + slov(t.h.text(z)), 0) / slovSek * 1000; cita += ms; await spi(ms); continue; }
      const v = t.obraz?.vlakno, u = v && st.uzly[v]; if (u && !t.__uz?.has(u)) { (t.__uz ??= new Set()).add(u); if (Math.random() < odpovie) { await spi(1400); const b = document.querySelector('.pole .napis'); if (b) { b.click(); await spi(2600); const o = [...document.querySelectorAll('.moznosti button')]; if (o.length) { o[Math.floor(Math.random() * o.length)].click(); pisal++; } } } }
      await spi(400);
    }
    return { minut: (T() - t0) / 60000, cita: cita / 60000, pisal, od, po: window.M.t?.h.stav.cas ?? null };
  }, [Number(N), povaha, po]).catch(e => ({ chyba: e.message.split('\n')[0] })); await c.close(); return r;
};
const r = await Promise.race([Promise.all(H.slice(0, -1).map((od, i) => cast(od, H[i + 1], i))), new Promise(ok => setTimeout(() => ok(null), 58000))]);
if (!r) console.log('nestihlo sa za 58 s'); else { const h = m => m == null ? 'koniec' : `${Math.floor(m / 60)}:${String(Math.floor(m % 60)).padStart(2, '0')}`; console.log(povaha, r.map(x => x.chyba ?? `${h(x.od)}–${h(x.po)} ${x.minut.toFixed(1)} min`).join(' · ')); console.log(`spolu ${r.reduce((s, x) => s + (x.minut ?? NaN), 0).toFixed(1)} min, z toho čítanie ${r.reduce((s, x) => s + (x.cita ?? 0), 0).toFixed(1)}, ${r.reduce((s, x) => s + (x.pisal ?? 0), 0)} odpovedí · meranie ${((Date.now() - T0) / 1000).toFixed(0)} s`, chyby.length ? chyby : ''); }
await b.close();
process.exit(0);
