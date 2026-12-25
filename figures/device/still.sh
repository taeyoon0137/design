#!/bin/sh
# The three screens of the good launch, as screenshots, because a film changes the colors a little: sh still.sh DEVICE
# Go to the Home Screen first, or the status bar names the app from before. The middle one is taken during the slow start: keep the picture in which the symbol is about halfway.
cd "$(dirname "$0")"; mkdir -p tmp; U=$1; A=example.reading; sh bar.sh "$U"
take() { xcrun simctl io "$U" screenshot --mask=alpha "$1" 2>/dev/null; }
for l in "" -dark; do
  xcrun simctl ui "$U" appearance $([ "$l" ] && echo dark || echo light)
  xcrun simctl launch --terminate-running-process --wait-for-debugger "$U" $A >/dev/null; sleep 3; take shots/first-launch$l.png # the app waits, so the launch screen stays
  xcrun simctl terminate "$U" $A; sleep 2; xcrun simctl launch "$U" $A slow >/dev/null; sleep 2
  for i in 1 2 3 4 5 6 7 8 9; do sleep 0.5; take tmp/coming-$i$l.png; done
  xcrun simctl launch --terminate-running-process "$U" $A >/dev/null; sleep 5; take shots/first-choice$l.png
done
