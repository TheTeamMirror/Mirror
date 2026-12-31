/* The back button of the real phone and the swipe from its edge. Whoever goes back from a conversation expects the list, not
   the end of Mirror. So every tap lays a few steps of the browser's history in store, and going back takes one of them and does
   what the arrow in the head of the screen does.
   Only a tap may do that: a browser skips all the steps of a page that adds them by itself, and then the button would lead out.
   And where there is nowhere further back, the way out is open at once. Nobody is kept here. */
const ZASOBA = 6;                                                               // deeper than anything in the phone, so that nobody runs out while going back

export function navrat(nazad: () => boolean): void {
  const teraz = (): number => (history.state as { mirror?: number } | null)?.mirror ?? 0; let kde = teraz(), sam = false;
  const priprav = (e: Event): void => {
    if (!e.isTrusted || (e as PointerEvent).button > 2) return;                 // the side buttons of a mouse are not a tap, they are this very button
    try { for (; kde < ZASOBA; kde++) history.pushState({ mirror: kde + 1 }, ''); } catch { /* a page that may not touch the history lives without it */ }
  };
  for (const u of ['click', 'pointerup', 'keyup'] as const) addEventListener(u, priprav, true);
  addEventListener('popstate', () => {
    const bol = kde; kde = teraz(); if (sam) { sam = false; return; } if (kde >= bol || nazad()) return;
    history.go(-kde - 1); setTimeout(() => { if (kde) { sam = true; history.go(-kde); } }, 300);            // still here: nothing was open before Mirror, and the next step back is the browser's own
  });
  addEventListener('pageshow', () => { kde = teraz(); sam = false; });
}
