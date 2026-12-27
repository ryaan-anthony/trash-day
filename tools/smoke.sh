#!/bin/bash
# Installs the APK on a running emulator, plays for a moment and saves screenshots to shots/.
set -u; P=com.trashday.game; mkdir -p shots
adb install -r TrashDay.apk || exit 1
adb shell settings put system accelerometer_rotation 0; adb shell settings put system user_rotation 0
adb shell settings put secure immersive_mode_confirmations confirmed
start() { adb shell am start -W -n $P/.MainActivity; }
snap() { adb exec-out screencap -p > shots/$1.png; }
adb logcat -c; start; sleep 30; snap 1-garage
read -r W H < <(python3 -c "from PIL import Image; print(*Image.open('shots/1-garage.png').size)"); echo "screen $W x $H"
tap() { adb shell input tap $((W*$1/1000)) $((H*$2/1000)); }
tap 880 480; sleep 10; snap 2-map      # the green arrow
tap 325 840; sleep 14; snap 3-street   # the street next to the garage
tap 490 745; sleep 10; snap 4-bin      # the nearest bin
adb shell input keyevent BACK; sleep 3
adb shell dumpsys activity activities | grep -m1 -i resumed | grep -q $P && echo 'one Back press keeps the game open' || { echo 'FAIL: one Back press left the game'; exit 1; }
adb shell input keyevent HOME; sleep 3; start; sleep 8; snap 5-resumed
adb logcat -d > shots/logcat.txt; PID=$(adb shell pidof $P | tr -d '\r'); [ -n "$PID" ] || { echo "FAIL: the app is not running"; exit 1; }
grep -E "FATAL EXCEPTION|Uncaught|CONSOLE" shots/logcat.txt | head -20
if grep -E "^[0-9-]+ [0-9:.]+ +$PID " shots/logcat.txt | grep -E "FATAL EXCEPTION|Uncaught"; then echo "FAIL: error in the game"; exit 1; fi
adb shell am force-stop $P; sleep 2; start; sleep 25; snap 6-reopened   # the day was saved: it opens on the map
python3 tools/check_shots.py
