/* Story time: minutes since midnight, fractions are seconds. */
export const hm = (s: string): number => { const [h, m] = s.split(':'); return +h * 60 + +m; };
export const naHodiny = (min: number): string => {
  const m = Math.floor(min + 1e-6);
  return `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
};
/* "+2" is two minutes from now; "18:40" is that time, or now if it has already passed; "+7|21:39" is in seven minutes, but at 21:39 at the latest, and after that in the next minute */
export const kedy = (o: string, teraz: number): number => {
  const [a, b] = o.split('|'), t = a[0] === '+' ? teraz + +a.slice(1) : Math.max(teraz, hm(a)); return b ? Math.min(t, Math.max(teraz + 1, hm(b))) : t;
};
