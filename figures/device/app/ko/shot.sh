#!/bin/sh
# One Korean screen in light and dark: sh app/ko/shot.sh DEVICE files|agenda|pickup NAME words for the app (MASK=alpha leaves the corners empty)
D=$(cd "$(dirname "$0")/../.."; pwd); U=$1; A=$2; N=$3; shift 3; mkdir -p "$D/shots/ko"
[ "$BAR" = own ] || sh "$D/bar.sh" "$U" # BAR=own: on the iPad, clock.m shows the time and date in Korean
for look in light dark; do
  xcrun simctl ui "$U" appearance $look
  xcrun simctl launch --terminate-running-process "$U" example.ko.$A "$@" >/dev/null; sleep ${WAIT:-8}
  xcrun simctl io "$U" screenshot --mask=${MASK:-ignored} "$D/shots/ko/$N$([ $look = dark ] && echo -dark).png" 2>/dev/null
done
xcrun simctl ui "$U" appearance light
