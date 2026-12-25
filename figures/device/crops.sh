#!/bin/sh
# Cuts the pictures of the figures out of shots/ into img/. Numbers are pixels of the screenshots: 2 for each point on the iPad and the iPhone SE, 3 on the iPhone 18 Pro.
cd "$(dirname "$0")"; mkdir -p img; ROUND=702; SQUARE=470
cut() { ffmpeg -v error -y -i "shots/$1$l.png" -vf "$3" "img/$2$l.png"; }
# (outside its round corners a screenshot is black, which would leave dark dots on the edge, so the color of the screen goes below it)
still() { ffmpeg -v error -y -i "shots/$1$l.png" -filter_complex "[0]split=3[a][b][c];[a]crop=1:1:600:2250,scale=1206:2622:flags=neighbor,format=rgb24[g];[g][b]overlay=format=gbrp,format=rgba[v];[c]alphaextract[m];[v][m]alphamerge,scale=604:-1:flags=lanczos" "img/$1$l.png"; }
# (a film holds a frame only when something changes, so fps=30 fills the time between)
phone() { ffmpeg -v error -y -i "shots/$1$l.mov" -i shots/round-16.png -frames:v 1 -filter_complex "[0]fps=30,trim=start=$2,setpts=PTS-STARTPTS[v];[1]alphaextract[a];[v][a]alphamerge,scale=604:-1:flags=lanczos" "img/$3$l.png"; }
for l in "" -dark; do
  for n in panes-open panes-closed panes-three; do cut $n $n "crop=2420:1504:0:0,scale=1640:-2:flags=lanczos"; done
  cut window-full window-full "crop=2420:1280:0:0,scale=1640:-2:flags=lanczos"
  cut window-wide window-wide "crop=1535:1294:442:64,scale=1040:-2:flags=lanczos"
  cut window-narrow window-narrow "crop=748:1280:838:104"
  for g in 16 28; do cut round-$g round-$g "crop=1206:$ROUND:0:2622-$ROUND"; cut square-$g square-$g "crop=750:$SQUARE:0:1334-$SQUARE"; done
  for n in launch coming choice; do still first-$n; done # from still.sh
  for n in bar 21 28; do cut corner-$n corner-$n "crop=600:348:0:2274"; done
done
# the icon (for the dark film, set the icons of the Home Screen to dark first) and the bad launch, from the films; the times come from change-launch.py
icon() { ffmpeg -v error -y -i "shots/first$l.mov" -frames:v 1 -vf "fps=30,trim=start=$1,crop=300:300:$2" "img/icon$l.png"; }
l=; icon 2.8 592:841; phone splash 4.5 splash-white; phone splash 6.8 splash-logo; phone splash 8 splash-welcome
l=-dark; icon 2.75 867:839; phone splash 5 splash-white; phone splash 7.3 splash-logo; phone splash 8.3 splash-welcome
