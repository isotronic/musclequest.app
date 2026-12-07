#!/usr/bin/env bash
# phone-media.sh: the phone loops for the redesign (plan 157 Task 2).
#
# Emulator maestro-34 with a local-stack release APK and the 2.2 store
# screenshot data (app repo docs/store-screenshots/README.md, "How the 2.2
# captures were made"); never with a local Android build running. Recordings
# go to /data/local/tmp: writing to /sdcard hung screenrecord in FUSE.
#
#   phone-media.sh demo-mode on|off        clean status bar (10:12, full signal)
#   phone-media.sh rec <name> <secs> <cmd> record the screen while <cmd> runs (taps)
#   phone-media.sh loop-log <out.mp4>      set screen pre-filled -> Complete set -> rest strip
#   phone-media.sh loop-pr <out.mp4> [y]   overview: expand Bench (y of its chevron) -> PR badge -> 1RM chart
#   phone-media.sh encode <work> <site>    trims, encodes and writes the site files (en and de)
#
# Taps are coordinates on the 1080x2280 maestro-34 screen; check them with a
# screenshot first (German text moves some of them).
set -euo pipefail
tap() { adb shell input swipe "$1" "$2" "$1" "$(($2 + 1))" 150; }

rec() { # rec <name> <secs> <cmd...>
  local n=$1 t=$2; shift 2
  local f=/data/local/tmp/$n.mp4
  adb shell rm -f "$f"
  timeout $((t + 10)) adb shell screenrecord --time-limit "$t" --bit-rate 12000000 "$f" &
  local p=$!
  sleep 1; bash -c "$*"; wait $p
  adb pull "$f" "$n.mp4" >/dev/null
}

case ${1:-} in
  demo-mode)
    if [ "$2" = off ]; then adb shell am broadcast -a com.android.systemui.demo -e command exit >/dev/null; exit; fi
    adb shell settings put global sysui_demo_allowed 1
    b() { adb shell am broadcast -a com.android.systemui.demo -e command "$@" >/dev/null; }
    b enter; b clock -e hhmm 1012; b battery -e level 100 -e plugged false
    b network -e wifi show -e level 4 -e fully true -e mobile show -e datatype none -e level 4
    b notifications -e visible false ;;
  rec) shift; rec "$@" ;;
  loop-log)
    # On the set screen of a working set (tap its chip first), values pre-filled.
    rec "${2%.mp4}" 11 "sleep 2; adb shell input swipe 540 2180 540 2181 150; sleep 8" ;;
  loop-pr)
    # On the workout overview after a PR set, the exercise collapsed. The chart
    # animation stalls screenrecord on this emulator: the encode step ends the
    # loop on a screenshot of the drawn chart (chart.png) when the take stops early.
    y=${3:-632}
    rec "${2%.mp4}" 14 "sleep 0.5; adb shell input swipe 800 $y 800 $((y + 1)) 150; sleep 3; adb shell \"am start -a android.intent.action.VIEW -d 'musclequest://exercise-info?exercise_id=11&tab=progress' -p com.isotronic.musclequest\" >/dev/null; sleep 9" ;;
  encode)
    W=$2; S=$3
    cd "$W"
    # <lang> <log.mp4> <log start> <log len> <pr.mp4> <pr len> <chart still or ->
    one() {
      local lang=$1 log=$2 ls=$3 ll=$4 pr=$5 pl=$6 still=$7
      local media=$S/public/media posters=$S/src/assets/media
      [ "$lang" = en ] || { media=$media/$lang; posters=$posters/$lang; }
      mkdir -p "$media" "$posters"
      local V="scale=600:-2:flags=lanczos,fps=30,format=yuv420p"
      # Logging a set.
      ffmpeg -nostdin -v error -y -ss "$ls" -t "$ll" -i "$log" -an -vf "fps=30,tpad=stop_mode=clone:stop_duration=2,trim=duration=$ll,setpts=PTS-STARTPTS,$V" -c:v libx264 -crf 10 -preset fast "tmp-log-$lang.mp4"
      # PR badge and the 1RM chart.
      if [ "$still" = - ]; then
        ffmpeg -nostdin -v error -y -t "$pl" -i "$pr" -an -vf "fps=30,tpad=stop_mode=clone:stop_duration=1.2,trim=duration=$(echo "$pl + 1.2" | bc),setpts=PTS-STARTPTS,$V" -c:v libx264 -crf 10 -preset fast "tmp-pr-$lang.mp4"
      else
        ffmpeg -nostdin -v error -y -t "$pl" -i "$pr" -loop 1 -t 3.4 -i "$still" -an -filter_complex \
          "[0:v]fps=30,tpad=stop_mode=clone:stop_duration=1,trim=duration=$pl,setpts=PTS-STARTPTS,$V[a];[1:v]fps=30,$V,setpts=PTS-STARTPTS[b];[a][b]xfade=transition=fade:duration=0.4:offset=$(echo "$pl - 0.4" | bc)" \
          -c:v libx264 -crf 10 -preset fast "tmp-pr-$lang.mp4"
      fi
      for n in log pr; do
        local base=$([ $n = log ] && echo log-set || echo pr-chart)
        ffmpeg -nostdin -v error -y -i "tmp-$n-$lang.mp4" -c:v libvpx-vp9 -b:v 0 -crf 40 -row-mt 1 -deadline good -cpu-used 1 -an "$media/$base.webm"
        ffmpeg -nostdin -v error -y -i "tmp-$n-$lang.mp4" -c:v libx264 -preset slow -crf 27 -profile:v high -pix_fmt yuv420p -movflags +faststart -an "$media/$base.mp4"
      done
      # Posters: the pre-filled set (1 s in) and the PR badge (3 s in), at the video's size.
      ffmpeg -nostdin -v error -y -ss 1.0 -i "tmp-log-$lang.mp4" -frames:v 1 -q:v 3 "$posters/log-set-poster.jpg"
      ffmpeg -nostdin -v error -y -ss 3.0 -i "tmp-pr-$lang.mp4" -frames:v 1 -q:v 3 "$posters/pr-chart-poster.jpg"
      # The recap share card, cut from the share screen, corners transparent.
      local card=recap-share-$lang.png
      convert "$card" -crop 990x1237+45+286 +repage \( +clone -alpha extract -fill black -colorize 100 -fill white -draw "roundrectangle 0,0,989,1236,44,44" \) -alpha off -compose CopyOpacity -composite -resize 800x "$posters/recap-share.webp"
    }
    one en log-en.mp4 0.3 9.0 pr-en.mp4 8.2 -
    one de log-de.mp4 0.3 9.0 pr-de.mp4 5.8 chart-de.png
    ls -la "$S/public/media" "$S/public/media/de" "$S/src/assets/media" "$S/src/assets/media/de" ;;
  *) sed -n 2,17p "$0"; exit 1 ;;
esac
