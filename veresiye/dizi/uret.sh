#!/bin/bash
# 1. bölümü üretir. Kullanım: uret.sh <çalışma klasörü> (node_modules: three, esbuild, @fontsource/{montserrat,playfair-display,caveat})
# PARCA="a:b c:d" verilirse yalnız o kare aralıklarını yeniden çizer (150'lik dilimler halinde).
B=${BOLUM:-1}; [ $B = 1 ] && Z= || Z=$B
D=$(cd "$(dirname "$0")" && pwd); cd "$1" || exit 1; mkdir -p pr
NODE_PATH=$PWD/node_modules npx esbuild "$D/bolum$B.js" --bundle --minify --charset=utf8 --outfile=dz.js --log-level=warning && node "$D/html.js" "$D/zaman$Z.json"
N=$(python3 -c "import json;print(round(json.load(open('$D/zaman$Z.json'))['sure']*30))")
L=${PARCA:-$(for ((i=0;i<N;i+=150)); do echo $((i/150)); done)}
echo $L | tr ' ' '\n' | xargs -P 4 -I{} sh -c 'a=$(({}*150)); b=$((a+150)); [ $b -gt '$N' ] && b='$N'; node "'$D'/render.js" $a $b pr/$(printf %03d {}).mp4 && echo bitti {}'
