# Boots a simulator in English
xcrun simctl boot "$1"; xcrun simctl bootstatus "$1" -b | tail -1
xcrun simctl spawn "$1" defaults read -g AppleLanguages | tr -d '\n'
xcrun simctl spawn "$1" defaults write -g AppleLanguages -array en-US; xcrun simctl spawn "$1" defaults write -g AppleLocale en_US
xcrun simctl shutdown "$1"; xcrun simctl boot "$1"; xcrun simctl bootstatus "$1" -b | tail -1
