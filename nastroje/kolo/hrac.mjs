// I play the day myself, one step at a time, in a real Chrome at full speed. Between my steps the day stands, so thinking costs nothing.
// node hrac.mjs <WxH> <port>     then: curl --data-binary @step.js http://127.0.0.1:<port>/
import { createServer } from 'node:http'; import { spusti, strana, chyby, OUT as VON } from './h.mjs';
const [roz = '390x844', port = '5199'] = process.argv.slice(2), OUT = `${VON}hra-${roz}-`;
const b = await spusti(), s = await strana(b, roz, null, { stoji: false }); let n = 0;
const cakaj = ms => s.waitForTimeout(ms), foto = async nazov => { const p = `${OUT}${String(++n).padStart(2, '0')}-${nazov}.png`; await s.screenshot({ path: p }); return p; };
const tuk = async (co, ktory = 0) => { const l = typeof co === 'string' && !/^[.#\[]/.test(co) ? s.getByText(co, { exact: true }) : s.locator(co); const e = l.nth(ktory); if (s.context()._options?.hasTouch) await e.tap(); else await e.click(); };
const drz = async (co, ms = 650) => { const r = await (typeof co === 'string' && !/^[.#\[]/.test(co) ? s.getByText(co, { exact: true }).last() : s.locator(co).last()).boundingBox(); await s.mouse.move(r.x + Math.min(40, r.width / 2), r.y + r.height / 2); await s.mouse.down(); await cakaj(ms); await s.mouse.up(); };
const vidno = () => s.evaluate(() => { const v = []; for (const e of document.querySelectorAll('.ram, .telefon, .prvy, .vecer, .pomoc, .zaclona, body > *')) { const t = e.innerText?.replace(/\n+/g, ' | ').trim(); if (t && !v.some(x => x.includes(t))) v.push(t); } return v.join('\n').slice(0, 2600); });
const pusti = beh => s.evaluate(beh => { if (window.M?.t) window.M.t.d.stoji = !beh; }, beh).catch(() => {});
createServer((q, r) => { let t = ''; q.on('data', d => t += d); q.on('end', async () => {
  try { await pusti(true); const f = new (Object.getPrototypeOf(async function () {}).constructor)('s', 'cakaj', 'foto', 'tuk', 'drz', 'vidno', t), v = await f(s, cakaj, foto, tuk, drz, vidno); await pusti(false); r.end(JSON.stringify({ v, chyby: chyby.splice(0) }, null, 1) + '\n'); }
  catch (e) { await pusti(false); r.end('CHYBA ' + e.message.split('\n').slice(0, 3).join(' ') + '\n'); } }); }).listen(+port, '127.0.0.1', () => console.log('hrám na', port));
