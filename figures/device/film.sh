#!/bin/sh
# Films one screen while somebody drags on it: sh film.sh start DEVICE NAME light|dark words..., then sh film.sh stop
cd "$(dirname "$0")"; mkdir -p tmp
if [ "$1" = stop ]; then sleep 2; kill -INT $(cat tmp/pid); sleep 2; exit; fi
U=$2; N=$3; xcrun simctl ui "$U" appearance $4; shift 4
sh bar.sh "$U"; xcrun simctl launch --terminate-running-process "$U" example.files "$@" >/dev/null; sleep 4
nohup xcrun simctl io "$U" recordVideo --codec h264 --force "shots/$N.mov" >/dev/null 2>&1 & echo $! > tmp/pid; sleep 2
