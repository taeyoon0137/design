#!/bin/sh
# One screen in light and dark: sh shot.sh DEVICE NAME words for the app
D=$(cd "$(dirname "$0")"; pwd); U=$1; N=$2; shift 2
sh "$D/bar.sh" "$U"
for look in light dark; do
  xcrun simctl ui "$U" appearance $look
  xcrun simctl launch --terminate-running-process "$U" example.files "$@" >/dev/null; sleep 5
  xcrun simctl io "$U" screenshot --mask=${MASK:-ignored} "$D/shots/$N$([ $look = dark ] && echo -dark).png" 2>/dev/null
done
xcrun simctl ui "$U" appearance light
