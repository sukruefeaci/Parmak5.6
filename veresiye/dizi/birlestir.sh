#!/bin/bash
B=${BOLUM:-1}; [ $B = 1 ] && Z= || Z=$B
D=$(cd "$(dirname "$0")" && pwd); cd "$1" || exit 1; ls pr/*.mp4 | sed "s/.*/file '&'/" > l.txt
ffmpeg -y -loglevel error -f concat -i l.txt -i ses.wav -c:v libx264 -preset veryfast -crf 22 -pix_fmt yuv420p -af loudnorm=I=-15:TP=-1.5 -ar 44100 -c:a aac -b:a 192k -shortest -movflags +faststart "$D/bolum-$B.mp4"
