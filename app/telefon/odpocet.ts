/* The only counters in the phone belong to manipulators. The seconds are real; what happens at zero is nothing. */
import { $ } from '../dom.ts';
import type { Telefon } from './telefon.ts';

export function nastavZostatok(t: Telefon, kde: HTMLElement): void {
  for (const e of kde.querySelectorAll<HTMLElement>('[data-odpocet]')) {
    const id = e.dataset.odpocet!, z = t.d.odpocty.get(id) ?? 0, s = Math.ceil(z / 1000), text = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`, b = $('b', e)!; if (b.textContent !== text) b.textContent = text;
  }
}
