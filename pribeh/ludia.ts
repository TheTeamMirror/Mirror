/* Everybody who lives in this phone. What stands here is what their profile shows, no more and no less. */
import type { Clovek } from '../jadro/typy.ts';
import { je } from './pisanie.ts';

export const MENA = ['Saša', 'Domi', 'Miki', 'Alex'] as const;                    // names that work for anyone

export const LUDIA: Clovek[] = [
  { id: 'nina', meno: 'Nina', kde: '8.B', kontakt: 'V kontaktoch od tretej triedy.', spolocne: 'Spoločné kontakty: 21.', fotky: 'Fotky sú jej. Na väčšine má zavreté oči.' },
  { id: 'kubo', meno: 'Kubo', kde: '8.B', kontakt: 'V kontaktoch od prvej triedy.', spolocne: 'Spoločné kontakty: 24.', fotky: 'Fotky sú jeho. Na väčšine je rozmazaný.', prezyvka: { ak: je('kubo-official'), meno: 'kubo_official_1' } },
  { id: 'ela', meno: 'Ela', kde: '8.B', kontakt: 'V kontaktoch od prvej triedy.', spolocne: 'Spoločné kontakty: 22.', fotky: 'Fotky sú jej. Gitara, noty, sestra.' },
  { id: 'riso', meno: 'Rišo', kde: '8.B', kontakt: 'V kontaktoch od piatej triedy.', spolocne: 'Spoločné kontakty: 24.', fotky: 'Fotky sú jeho. Na všetkých je on.' },
  { id: 'mina', meno: 'Miňa', kde: '8.B', kontakt: 'V kontaktoch od druhej triedy.', spolocne: 'Spoločné kontakty: 26.', fotky: 'Jej fotky sú štyri. Ostatné niekto zdieľal pred ňou.' },
  { id: 'sara', meno: 'Sára', kde: '8.B', kontakt: 'V kontaktoch od prvej triedy.', spolocne: 'Spoločné kontakty: 26.', fotky: 'Rozvrhy, plagáty, zoznamy.' },
  { id: 'marek', meno: 'Marek', kde: '8.B', kontakt: 'V kontaktoch od piatej triedy.', spolocne: 'Spoločné kontakty: 24.', fotky: 'Rovnaké ako Rišove, o deň neskôr.' },
  { id: 'mama', meno: 'Mama', kde: 'mobil', kontakt: 'Prvý kontakt v tomto telefóne.', spolocne: 'Spoločné kontakty: 5.', fotky: 'Na profile je torta. Za ňou ona a ty.' },
  { id: 'babka', meno: 'Babka', kde: 'mobil', kontakt: 'V kontaktoch od Vianoc.', spolocne: 'Spoločné kontakty: 3.', fotky: 'Ruža. Tá istá, z troch strán.' },
  { id: 'triedna', meno: 'Mgr. Horváthová', kde: 'triedna učiteľka 8.B', kontakt: 'Overený účet školy.', spolocne: 'Spoločné kontakty: celá 8.B.', fotky: 'Fotka zo školskej stránky.' },
  { id: 'trenerka', meno: 'Trénerka Zuzana', kde: 'futbal', kontakt: 'V kontaktoch od septembra.', spolocne: 'Spoločné kontakty: 16.', fotky: 'Tímová fotka v blate.' },
  { id: 'tomas', meno: 'Tomáš', kde: 'nie je v kontaktoch', kontakt: 'Účet existuje tri týždne.', spolocne: 'Spoločné kontakty: žiadne.', fotky: 'Jedna fotka. Je na nej auto.', tvar: 'nikto' },
  { id: 'vyhra', meno: 'apple_official_1', kde: 'nie je v kontaktoch', kontakt: 'Účet vznikol dnes ráno.', spolocne: 'Spoločné kontakty: žiadne.', fotky: 'Žiadna fotka.', tvar: 'nikto' },
  { id: 'telefon', meno: 'Účet', kde: 'tento telefón', kontakt: 'Správy o prihlásení do tvojho účtu.', spolocne: '', fotky: '' },
  /* accounts that only post */
  { id: 'jedalen', meno: 'Školská jedáleň', kde: 'ZŠ Lipová', kontakt: 'Overený účet školy.', spolocne: 'Spoločné kontakty: 31.', fotky: 'Taniere. Zhora.' },
  { id: 'kniznica', meno: 'Mestská knižnica', kde: 'v meste', kontakt: 'Účet existuje deväť rokov.', spolocne: 'Spoločné kontakty: 12.', fotky: 'Knihy a jedna mačka.' },
  { id: 'urad', meno: 'Mestský úrad', kde: 'v meste', kontakt: 'Účet existuje sedem rokov.', spolocne: 'Spoločné kontakty: 9.', fotky: 'Výkopy pred opravou a po oprave.' },
  { id: 'pekaren', meno: 'Pekáreň na rohu', kde: 'v meste', kontakt: 'Účet existuje dva roky.', spolocne: 'Spoločné kontakty: 18.', fotky: 'Police ráno a police večer.' },
  { id: 'borko', meno: 'borko_official', kde: 'pes', kontakt: 'Účet založil Rišo.', spolocne: 'Spoločné kontakty: 14.', fotky: 'Pes. Občas aj Rišova ruka.' },
];
