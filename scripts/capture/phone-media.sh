#!/usr/bin/env bash
# phone-media.sh: the phone loops for the redesign (plan 157 Task 2).
# The loops land under unversioned names: rename them to the next version
# (log-set.v3.webm) and bump LOOP_VERSION in src/data/media.ts, since
# /media/* is cached for a year (plan 160).
#
# Emulator maestro-34 with a local-stack release APK and the 2.2 store
# screenshot data (app repo docs/store-screenshots/README.md, "How the 2.2
# captures were made"); never with a local Android build running. Start the
# emulator with -gpu host on a quiet machine (no Gradle, Playwright or other
# heavy work): under load screenrecord drops the frames of the 250 ms set
# slide. Recordings go to /data/local/tmp: writing to /sdcard hung
# screenrecord in FUSE.
#
#   phone-media.sh demo-mode on|off        clean status bar (10:12, full signal)
#   phone-media.sh rec <name> <secs> <cmd> record the screen while <cmd> runs (taps)
#   phone-media.sh loop-log <out.mp4>      set screen pre-filled -> Complete set -> next set slides in
#   phone-media.sh check <take.mp4>        frames that change in the take; the slide needs 8 or more
#   phone-media.sh loop-pr <out.webm> [y]  overview: expand Bench (y of its chevron) -> PR badge -> 1RM chart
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
    # On bench set 1 after the warm-ups, rest skipped, values pre-filled. The
    # next set must pre-fill other values or the slide moves between identical
    # pages: the capture data has last time's sets as 100 x 8, 102.5 x 6 and
    # 105 x 6 (completed_sets 1898 to 1900; the weight carries over from the
    # set just done, the reps come from last time, so set 2 shows 100 x 6).
    # Run `check` on the take and record again when the slide has too few frames.
    rec "${2%.mp4}" 11 "sleep 2; adb shell input swipe 540 2180 540 2181 150; sleep 8" ;;
  check)
    # Frames whose picture changes (scene score above 0.003): a smooth slide
    # gives 10 to 15 within about 250 ms, a stalled take 3 to 5.
    ffmpeg -nostdin -i "$2" -vf "scale=270:-2,select='gt(scene,0.003)',showinfo" -f null - 2>&1 |
      grep -o 'pts_time:[0-9.]*' | cut -d: -f2 | tr '\n' ' '; echo ;;
  loop-pr)
    # On the workout overview after a PR set, the exercise collapsed. The chart
    # animation stalls screenrecord on this emulator, so this take uses the
    # emulator's own recorder (host side, 24 fps, WebM), which keeps recording
    # through it.
    y=${3:-632}; out=$(realpath -m "${2%.webm}.webm")
    rm -f "$out"
    adb emu screenrecord start --time-limit 14 --bit-rate 20000000 "$out" >/dev/null
    sleep 0.5; adb shell input swipe 800 "$y" 800 $((y + 1)) 150; sleep 3
    adb shell "am start -a android.intent.action.VIEW -d 'musclequest://exercise-info?exercise_id=11&tab=progress' -p com.isotronic.musclequest" >/dev/null
    sleep 9; adb emu screenrecord stop >/dev/null; sleep 3 ;;
  encode)
    W=$2; S=$3
    cd "$W"
    # <lang> <log.mp4> <log start> <log len> <pr take> <pr len> <chart still or -> [drop a b]
    # drop: seconds of the loop (after the start trim) whose take frames are
    # left out; each take caught the next set's page drawn for 4 to 10 ms
    # in place before it slid in (blank image), a flash in the loop.
    one() {
      local lang=$1 log=$2 ls=$3 ll=$4 pr=$5 pl=$6 still=$7 drop=""
      [ -n "${8:-}" ] && drop="select='not(between(t,$8,$9))',"
      local media=$S/public/media posters=$S/src/assets/media
      [ "$lang" = en ] || { media=$media/$lang; posters=$posters/$lang; }
      mkdir -p "$media" "$posters"
      local V="scale=600:-2:flags=lanczos,fps=30,format=yuv420p"
      # Logging a set at 60 fps: the set slide lasts about 200 ms, 5 frames at 30.
      ffmpeg -nostdin -v error -y -ss "$ls" -t "$ll" -i "$log" -an -vf "${drop}fps=60,tpad=stop_mode=clone:stop_duration=2,trim=duration=$ll,setpts=PTS-STARTPTS,${V/fps=30/fps=60}" -c:v libx264 -crf 10 -preset fast "tmp-log-$lang.mp4"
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
    one en log-en.mp4 0.3 9.0 pr-en.webm 8.0 - 3.08 3.10
    one de log-de.mp4 0.3 9.0 pr-de.webm 8.0 - 3.09 3.105
    ls -la "$S/public/media" "$S/public/media/de" "$S/src/assets/media" "$S/src/assets/media/de" ;;
  *) sed -n 2,20p "$0"; exit 1 ;;
esac
