#!/bin/bash
# test kareleri: kare.sh <çalışma klasörü> <önek> t1 t2 ...
B=${BOLUM:-1}; [ $B = 1 ] && Z= || Z=$B
D=$(cd "$(dirname "$0")" && pwd); cd "$1"; shift; NODE_PATH=$PWD/node_modules npx esbuild "$D/bolum$B.js" --bundle --minify --charset=utf8 --outfile=dz.js --log-level=warning && node "$D/html.js" "$D/zaman$Z.json" && node dzkare.js "$@" | grep -vE '^[0-9.]+ [0-9]+$'
