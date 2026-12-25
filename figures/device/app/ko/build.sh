#!/bin/sh
# Builds a Korean app into the folder OUT: OUT=folder sh build.sh Files | Agenda | Pickup | Reading | Splash
set -e
cd "$(dirname "$0")"; D=$(cd ..; pwd); S=$1; [ "$1" = Splash ] && S=Reading; A="$OUT/$1.app"
mkdir -p "$A"; cp "$1.plist" "$A/Info.plist"
xcrun -sdk iphonesimulator swiftc -swift-version 5 -O -parse-as-library -target arm64-apple-ios27.0-simulator "$S.swift" -o "$A/$S"
if [ "$S" = Reading ]; then xcrun actool "$D/Reading.xcassets" --compile "$A" --platform iphonesimulator --minimum-deployment-target 27.0 --app-icon AppIcon --target-device iphone --output-partial-info-plist "$OUT/partial.plist" >/dev/null; fi
codesign -s - -f "$A" 2>/dev/null
