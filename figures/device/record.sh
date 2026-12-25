#!/bin/sh
# Films whatever happens on a device until film.sh stop: sh record.sh DEVICE NAME light|dark
cd "$(dirname "$0")"; mkdir -p tmp; xcrun simctl ui "$1" appearance $3; sleep 2
nohup xcrun simctl io "$1" recordVideo --codec h264 --force "shots/$2.mov" >/dev/null 2>&1 & echo $! > tmp/pid; sleep 2
