# Nástroje na kolo

Čím sa pondelok fotil, hral a dával čítať. Do aplikácie nejdú. Okrem prepisov potrebujú bežiaci `npm run dev` a nainštalovaný Chrome. Všetko, čo vyrobia, je v `nastroje/kolo/von/`, a to do repozitára nejde. Príkazy sú pre Git Bash, z priečinka projektu.

| Príkaz | Čo spraví |
| --- | --- |
| `sh nastroje/kolo/nafot.sh` | odfotí každú obrazovku na telefóne aj na počítači, asi tri minúty |
| `sh nastroje/kolo/harky.sh` | zloží z tých snímok hárky do `von/harky` (treba Python a ffmpeg) |
| `node nastroje/kolo/prepis.mjs <priečinok>` | prepíše sedem rôznych dní a všetky texty |
| `node nastroje/kolo/film.mjs 390x844` | natočí veľké chvíle dňa; za rozmer sa dá napísať meno scény zo zoznamu `SCENY` |
| `node nastroje/kolo/trvanie.mjs cita 14` | zmeria, ako dlho trvá deň |
| `node nastroje/kolo/platne.ts 800` | ku každému miestu na odpoveď vypíše, čo môže do rozhovoru pribudnúť, kým je odpoveď v ponuke. Prehliadač ani server nepotrebuje |
| `node nastroje/kolo/hrac.mjs 390x844` | otvorí okno, v ktorom sa hrá po krokoch cez `sh nastroje/kolo/hra.sh '<js>'` |

`citatelia.js` je skript pre nástroj Workflow v Claude Code: sedem čitateľov, každý v jednej roli. V `args` čaká `priecinok` (v ňom prepisy, `README.md` a hárky v podpriečinku `obrazky`) a `snimky` (priečinok s jednotlivými snímkami, teda `von`). Na jeden deň stačia traja z nich, ostatných v poli `CITATELIA` vynechajte.

Chvíle, ktoré sa fotia, sú v skriptoch napísané menami pondelkových správ. Nový deň potrebuje vlastné.
