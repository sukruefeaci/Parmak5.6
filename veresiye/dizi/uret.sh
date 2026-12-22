#!/bin/bash
# Açılış sahnesini üretir. Kullanım: uret.sh <çalışma klasörü> (içinde node_modules: three, esbuild, @fontsource/montserrat, @fontsource/playfair-display)
set -e; D=$(cd "$(dirname "$0")" && pwd); cd "$1"
(cd "$D" && python3 zaman.py >/dev/null && python3 ses.py "$1/ses.wav") &
NODE_PATH=$PWD/node_modules npx esbuild "$D/bolum1.js" --bundle --minify --charset=utf8 --outfile=dz.js --log-level=warning; node "$D/html.js" "$D/zaman.json"
N=${KARE:-810}; for i in 0 1 2 3; do node "$D/render.js" $((i*N/4)) $(((i+1)*N/4)) p$i.mp4 & done; wait
printf "file 'p%d.mp4'\n" 0 1 2 3 > l.txt
ffmpeg -y -loglevel error -f concat -i l.txt -i ses.wav -c:v libx264 -preset veryfast -crf 21 -pix_fmt yuv420p -af loudnorm=I=-15:TP=-1.5 -ar 44100 -c:a aac -b:a 192k -shortest -movflags +faststart "$D/bolum-1-acilis.mp4"
