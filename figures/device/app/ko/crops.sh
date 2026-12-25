#!/bin/sh
# Cuts the Korean pictures out of shots/ko into img/ko, like ../../crops.sh. Only the two windows were measured again, because they lay elsewhere.
cd "$(dirname "$0")/../.."; mkdir -p img/ko; S=shots/ko; I=img/ko
cut() { ffmpeg -v error -y -i "$S/$1$l.png" -vf "$2" "$I/$1$l.png"; }
still() { ffmpeg -v error -y -i "$S/$1$l.png" -filter_complex "[0]split=3[a][b][c];[a]crop=1:1:600:2250,scale=1206:2622:flags=neighbor,format=rgb24[g];[g][b]overlay=format=gbrp,format=rgba[v];[c]alphaextract[m];[v][m]alphamerge,scale=604:-1:flags=lanczos" "$I/$1$l.png"; }
icon() { ffmpeg -v error -y -i "$S/icon$l.mov" -frames:v 1 -vf "fps=30,trim=start=$1,crop=300:300:592:841" "$I/icon$l.png"; }
for l in "" -dark; do
  for n in open closed three; do cut panes-$n "crop=2420:1504:0:0,scale=1640:-2:flags=lanczos"; done
  cut window-full "crop=2420:1280:0:0,scale=1640:-2:flags=lanczos"
  cut window-wide "crop=1550:1288:438:64,scale=1040:-2:flags=lanczos"
  cut window-narrow "crop=750:1284:838:64"
  for g in 16 28; do cut round-$g "crop=1206:702:0:1920"; cut square-$g "crop=750:470:0:864"; done
  for n in avoid plain best; do cut contained-$n "crop=1206:2115:0:285,scale=760:1333:flags=lanczos"; done
  for n in avoid prefer; do cut cut-$n "crop=1206:1332:0:1290,scale=760:-2:flags=lanczos"; done
  for n in first-launch first-coming first-choice splash-white splash-logo splash-welcome; do still $n; done
  for n in bar 21 28; do cut corner-$n "crop=600:348:0:2274"; done
done
l=; icon 2.1; l=-dark; icon 9
