#!/bin/sh
# Films a Korean screen while somebody drags on it: sh app/ko/film.sh start DEVICE NAME light|dark words..., then stop
cd "$(dirname "$0")/../.."; mkdir -p tmp/ko
if [ "$1" = stop ]; then sleep 2; kill -INT $(cat tmp/ko/pid); sleep 2; exit; fi
U=$2; N=$3; xcrun simctl ui "$U" appearance $4; shift 4
sh bar.sh "$U"; [ $# = 0 ] || xcrun simctl launch --terminate-running-process "$U" example.ko.files "$@" >/dev/null; sleep 5
nohup xcrun simctl io "$U" recordVideo --codec h264 --force "shots/ko/$N.mov" >/dev/null 2>&1 & echo $! > tmp/ko/pid; sleep 2
