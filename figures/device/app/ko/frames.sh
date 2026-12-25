#!/bin/sh
# Six moments of each Korean film of the tab bar, counted back from the moment of letting go that change.py finds. The gesture always takes the same time.
cd "$(dirname "$0")/../.."; mkdir -p img/ko
for n in tabs-system tabs-copy; do for l in "" -dark; do
  r=$(python3 change.py shots/ko/$n$l.mov | sed 's/.*\[\([0-9.]*\).*/\1/'); i=1
  [ $n = tabs-system ] && at="-5 -3.8 -2.3 -0.4 0.06 1.2" || at="-4.3 -3.2 -2.1 -0.4 0.135 0.34"
  for t in $at; do s=$(echo "$r + $t" | bc); ffmpeg -v error -y -i shots/ko/$n$l.mov -vf "fps=60,tpad=stop_mode=clone:stop_duration=2,trim=start=$s,crop=1206:558:0:2064" -frames:v 1 img/ko/$n-$i$l.png; i=$((i+1)); done
done; done
