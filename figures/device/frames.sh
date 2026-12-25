#!/bin/sh
# Six moments of each film of the tab bar. The times belong to the films in shots/; change.py finds the moment of letting go.
cd "$(dirname "$0")"
take() { n=$1; look=$2; shift 2; i=1; for t in "$@"; do ffmpeg -v error -y -i "shots/$n$look.mov" -ss $t -frames:v 1 -vf "crop=1206:558:0:2064" "img/$n-$i$look.png"; i=$((i+1)); done; }
take tabs-system "" 1 2.3 3.4 4.65 4.92 6.3
take tabs-system -dark 1 2.9 4 5.25 5.52 7.4
take tabs-copy "" 1 3 4 5.3 5.63 5.82
take tabs-copy -dark 1 2.6 3.6 4.9 5.18 5.36
