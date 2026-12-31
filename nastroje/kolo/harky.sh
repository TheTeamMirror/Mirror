# sh nastroje/kolo/harky.sh   contact sheets from the frames of the last nafot.sh, into von/harky (needs python and ffmpeg)
cd "$(dirname "$0")"; mkdir -p von; cd von
O=${1:-harky}; mkdir -p $O; cerstve(){ for f in "$@"; do [ "$f" -nt .znacka ] && echo "$f" || echo "STARE $f" >&2; done; }
skup(){ local meno=$1 sirka=$2 stlp=$3 po=$4; shift 4; local a=("$@") i=0 n=1; while [ $i -lt ${#a[@]} ]; do python ../list.py $O/$meno-$(printf %02d $n).png $sirka $stlp "${a[@]:$i:$po}" & i=$((i+po)); n=$((n+1)); done; wait; }
F=($(cerstve $(ls r-390-[1-5]*.png | grep -v "103-budi\|205-vyhra2\|213-nula2") 2>/dev/null)); skup telefon 400 6 6 "${F[@]}"
E=($(cerstve v-390-{os1,os2,os3,os4,os5,vidno1,vidno2,slovo,otazka1,otazka2,spat1,spat2,spat2b,spat3,spat4,spat5,spat6,spat7,spat8,spat9,spat10,odraz}.png)); skup vecer-telefon 400 6 6 "${E[@]}"
A=($(cerstve $(ls o-390-*.png) 2>/dev/null)); skup appky 400 6 6 "${A[@]}"
G=($(cerstve $(ls r-1366-[1-5]*.png | grep -v "103-budi\|205-vyhra2\|213-nula2") 2>/dev/null)); skup pocitac 960 3 9 "${G[@]}"
P=($(cerstve $(ls o-1366-*.png) 2>/dev/null)); skup pocitac-appky 960 3 9 "${P[@]}"
H=($(cerstve v-1366-{os1,os2,os3,os4,os5,vidno1,vidno2,slovo,otazka1,otazka2,spat1,spat2,spat2b,spat3,spat4,spat5,spat6,spat7,spat8,spat9,spat10,odraz,papier}.png)); skup vecer-pocitac 960 3 9 "${H[@]}"
I=($(cerstve i-390-{menu,adresa,komu,preposlat,nahlasit,profil,profil-nina,hovor,lezi,karty,karty-nast,karty-rozh}.png p-390-{os1,os3,vidno,vidnob}.png)); skup doplnky 400 6 6 "${I[@]}"
ls $O | wc -l
