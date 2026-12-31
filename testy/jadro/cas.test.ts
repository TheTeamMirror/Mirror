/* Story time is a plain number of minutes. These are the places where a small mistake would be seen on the clock. */
import { expect, test } from 'vitest';
import { hm, kedy, naHodiny } from '../../jadro/cas.ts';

test('hodina v texte sú minúty od polnoci', () => {
  expect(hm('00:00')).toBe(0); expect(hm('14:33')).toBe(873); expect(hm('24:00')).toBe(1440);
});
test('každá minúta dňa sa na hodinách ukáže tak, ako sa v príbehu píše', () => {
  for (let m = 0; m < 1440; m++) expect(hm(naHodiny(m))).toBe(m);
  expect(naHodiny(485)).toBe('08:05');
});
test('zlomky sú sekundy: hodiny nepreskočia, kým minúta naozaj neprejde', () => { expect(naHodiny(873.01)).toBe('14:33'); expect(naHodiny(873.99)).toBe('14:33'); });
test('desať činov po šesť sekúnd je na hodinách celá minúta, aj keď ich súčet je o vlások menší', () => {
  let t = 1026; for (let i = 0; i < 10; i++) t += .1;
  expect(t).toBeLessThan(1027); expect(naHodiny(t)).toBe('17:07');
});
test('po polnoci idú hodiny znova od nuly', () => { expect(naHodiny(1440)).toBe('00:00'); expect(naHodiny(1505)).toBe('01:05'); });

test('„+2“ je o dve minúty od teraz, „+0“ je hneď', () => { expect(kedy('+2', 480.3)).toBeCloseTo(482.3); expect(kedy('+0', 480.3)).toBe(480.3); });
test('hodina je tá hodina; keď už prešla, je to hneď a nikdy nie v minulosti', () => { expect(kedy('18:40', 900)).toBe(1120); expect(kedy('08:05', 900.5)).toBe(900.5); });
test('„+7|21:39“ je o sedem minút, najneskôr o 21:39, a potom už o minútu', () => { expect(kedy('+7|21:39', hm('20:00'))).toBe(hm('20:07')); expect(kedy('+7|21:39', hm('21:35'))).toBe(hm('21:39')); expect(kedy('+7|21:39', hm('21:45'))).toBe(hm('21:46')); });
