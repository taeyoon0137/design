# The clock of every figure: Wednesday, December 23, 12:40 PM in Seoul. The time goes alone: with other values, iOS shows the day of another year.
xcrun simctl status_bar "$1" clear
xcrun simctl status_bar "$1" override --wifiBars 3 --batteryState discharging --batteryLevel 100 --cellularBars 4
xcrun simctl status_bar "$1" override --time 2026-12-23T03:40:00.000Z
