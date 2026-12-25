#!/bin/sh
# Builds an app for the simulator, without a project: sh build.sh Files | Reading | Splash
set -e
cd "$(dirname "$0")"; D=$(pwd); S=$1; [ "$1" = Splash ] && S=Reading
rm -rf "$1.app"; mkdir "$1.app"; cp "$1.plist" "$1.app/Info.plist"
xcrun -sdk iphonesimulator swiftc -swift-version 5 -O -parse-as-library -target arm64-apple-ios27.0-simulator "$S.swift" -o "$1.app/$S"
if [ -d "$S.xcassets" ]; then xcrun actool "$D/$S.xcassets" --compile "$D/$1.app" --platform iphonesimulator --minimum-deployment-target 27.0 --app-icon AppIcon --target-device iphone --output-partial-info-plist "$D/partial.plist" >/dev/null; rm -f "$D/partial.plist"; fi # whole paths, because actool keeps the folder of whoever started it first
codesign -s - -f "$1.app" 2>/dev/null
