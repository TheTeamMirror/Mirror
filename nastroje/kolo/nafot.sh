# sh nastroje/kolo/nafot.sh   every screen of Monday, phone and desktop, into von/ (npm run dev has to be running; about 3 minutes)
cd "$(dirname "$0")"; mkdir -p von; cd von
touch .znacka
S=${1:-"390x844 1366x768"}; { for r in $S; do echo "strany.mjs $r"; for i in 1 2 3 4 5; do echo "cast.mjs $r $i"; done; echo "obrazovky.mjs $r"; echo "vecer.mjs $r"; echo "pokoj.mjs $r"; done; echo "ine.mjs 390x844"; } | xargs -P 4 -I{} sh -c 'node ../{} > "log-$(echo {} | tr " /" "--").txt" 2>&1 || echo "ZLE {}"'
grep -L "bez chýb" log-*.txt; echo hotovo
