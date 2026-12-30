/* Runs in the build. One problem in the text and nothing is built. */
import { skontroluj } from '../jadro/kontrola.ts';
import { PONDELOK } from '../pribeh/pondelok.ts';

let zle = 0;
for (const den of [PONDELOK]) {
  const chyby = skontroluj(den); zle += chyby.length;
  console.log(`${den.nazov}: ${den.spravy.length} správ, ${den.uzly.length} uzlov, ${den.pravidla.length} pravidiel, ${chyby.length ? `${chyby.length} chýb` : 'v poriadku'}`);
  for (const c of chyby) console.log('  ✗ ' + c);
}
process.exit(zle ? 1 : 0);
