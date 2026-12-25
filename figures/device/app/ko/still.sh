#!/bin/sh
# The moments of the launch in Korean: sh app/ko/still.sh DEVICE. Start at the Home Screen, or the status bar names the app from before.
# Then copy the tmp/ko/coming-* in which the symbol is about halfway to shots/ko/first-coming.png
cd "$(dirname "$0")/../.."; mkdir -p shots/ko tmp/ko; U=$1; A=example.ko.reading; sh bar.sh "$U"
take() { xcrun simctl io "$U" screenshot --mask=alpha "$1" 2>/dev/null; }
for l in "" -dark; do
  xcrun simctl ui "$U" appearance $([ "$l" ] && echo dark || echo light)
  for n in 0-white 1-logo 2-welcome; do xcrun simctl launch --terminate-running-process "$U" $A.splash ${n%-*} >/dev/null; sleep 5; take shots/ko/splash-${n#*-}$l.png; xcrun simctl terminate "$U" $A.splash; sleep 1; done
  xcrun simctl launch --terminate-running-process --wait-for-debugger "$U" $A >/dev/null; sleep 3; take shots/ko/first-launch$l.png
  xcrun simctl terminate "$U" $A; sleep 2; xcrun simctl launch "$U" $A slow >/dev/null; sleep 2
  for i in 1 2 3 4 5 6 7 8 9; do sleep 0.5; take tmp/ko/coming-$i$l.png; done
  xcrun simctl launch --terminate-running-process "$U" $A >/dev/null; sleep 5; take shots/ko/first-choice$l.png; xcrun simctl terminate "$U" $A; sleep 1
done
xcrun simctl ui "$U" appearance light
