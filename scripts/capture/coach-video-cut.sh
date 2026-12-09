#!/usr/bin/env bash
# coach-video-cut.sh <work-dir> <out-dir> <lang> <captions.tsv>
# Joins one cut of the coach demo video (plan 157 Task 2, D7 A; per language since plan 160) from
# the parts recorded by coach-video.mjs (coach-builder.webm, coach-client.webm, or
# <lang>-coach-client.webm when that cut's session differs) and phone-media.sh
# rec (<lang>-phone-1.mp4 .. <lang>-phone-4.mp4 and <lang>-phone-summary.png, the phone in that
# language), burns in the captions and writes
#   <out-dir>/coach-demo.<VERSION>.mp4 (H.264), coach-demo.<VERSION>.webm (VP9),
#   <out-dir>/coach-demo.<VERSION>.<lang>.vtt
# and a poster frame (coach-demo-poster-<lang>.jpg, after "Saved") into the work dir.
# <captions.tsv>: one caption per line, "start<TAB>end<TAB>text", seconds; every language keeps
# the same timings (scripts/capture/coach-demo-captions.<lang>.tsv), which follow the segment
# lengths below (c1 12.3, phone 23.5, c3 12.0).
# VERSION defaults to v3. /media/* is cached for a year (plan 160): a new cut gets the next
# version, and COACH_DEMO_VERSION in src/data/media.ts follows it.
# <lang>-phone-4.mp4 is the last set and Finish; in plan 160 it was two takes (the last set up to
# the "All sets done" dialog, then Finish up to the summary) joined with ffmpeg's concat filter.
# Per-language start offsets of the phone takes: P_START="<p1> <p2> <p3> <p4>" (seconds).
# Needs ffmpeg with libx264, libvpx-vp9 and libass, and Inter (FONT_DIR).
set -euo pipefail
W=$1; O=$2; L=$3; CAPTIONS=$(realpath "$4")
VERSION=${VERSION:-v3}
FONT_DIR=${FONT_DIR:-$HOME/Projects/MuscleQuest/node_modules/@expo-google-fonts/inter/600SemiBold}
BG=0x22222d
read -r S1 S2 S3 S4 <<< "${P_START:-0.0 0.8 0.6 0.6}"
CLIENT=coach-client.webm
mkdir -p "$O"
O=$(realpath "$O")
cd "$W"
[ -f "$L-coach-client.webm" ] && CLIENT=$L-coach-client.webm

# Segment list: name, input, start, length, kind (coach | phone | still)
seg() { echo "$1|$2|$3|$4|$5"; }
SEGMENTS=$(cat <<S
$(seg c1 coach-builder.webm 0.6 12.3 coach)
$(seg p1 $L-phone-1.mp4 $S1 3.0 phone)
$(seg p1h $L-phone-1-last.png 0 1.8 still)
$(seg p2 $L-phone-2.mp4 $S2 3.8 phone)
$(seg p3 $L-phone-3.mp4 $S3 8.0 phone)
$(seg p4 $L-phone-4.mp4 $S4 4.3 phone)
$(seg p4h $L-phone-summary.png 0 2.6 still)
$(seg c3 $CLIENT 0.4 12.0 coach)
S
)

# Frame of phone-1 at the end of its segment as a still.
ffmpeg -nostdin -v error -y -ss "$(echo "$S1 + 2.95" | bc)" -i "$L-phone-1.mp4" -frames:v 1 "$L-phone-1-last.png"

list=""
while IFS='|' read -r name input start len kind; do
  out=seg-$L-$name.mp4
  case $kind in
    # The picture fills the top 648 px; the captions get the 72 px band below it.
    coach) vf="fps=30,scale=1036:648,pad=1280:720:122:0:color=$BG" ;;
    phone|still) vf="fps=30,scale=-2:628,pad=1280:720:(ow-iw)/2:10:color=$BG" ;;
  esac
  if [ "$kind" = still ]; then
    ffmpeg -nostdin -v error -y -loop 1 -t "$len" -i "$input" -vf "$vf,format=yuv420p" -c:v libx264 -crf 12 -preset fast "$out"
  else
    ffmpeg -nostdin -v error -y -ss "$start" -t "$len" -i "$input" -an -vf "$vf,tpad=stop_mode=clone:stop_duration=$len,trim=duration=$len,setpts=PTS-STARTPTS,format=yuv420p" -c:v libx264 -crf 12 -preset fast "$out"
  fi
  list+="file '$out'"$'\n'
done <<< "$SEGMENTS"
printf '%s' "$list" > "segments-$L.txt"
ffmpeg -nostdin -v error -y -f concat -safe 0 -i "segments-$L.txt" -c copy "joined-$L.mp4"
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "joined-$L.mp4")
echo "joined: $D s"

# WebVTT for the page's <track>.
{
  echo "WEBVTT"; echo
  while IFS=$'\t' read -r s e text; do
    printf '%s --> %s\n%s\n\n' "$(date -u -d @"$s" +%M:%S.%3N)" "$(date -u -d @"$e" +%M:%S.%3N)" "$text"
  done < "$CAPTIONS"
} > "$O/coach-demo.$VERSION.$L.vtt"
# ASS for the burned-in captions: one line in the band below the picture, never over the UI.
{
  cat <<'H'
[Script Info]
ScriptType: v4.00+
PlayResX: 1280
PlayResY: 720
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: band,Inter SemiBold,30,&H00EEEDEC,&H00EEEDEC,&H002D2222,&H00000000,0,0,0,0,100,100,0,0,1,0,0,2,40,40,20,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
H
  t() { printf '%d:%s' 0 "$(date -u -d @"$1" +%M:%S.%2N)"; }
  while IFS=$'\t' read -r s e text; do
    printf 'Dialogue: 0,%s,%s,band,,0,0,0,,%s\n' "$(t "$s")" "$(t "$e")" "$text"
  done < "$CAPTIONS"
} > "captions-$L.ass"

ffmpeg -nostdin -v error -y -i "joined-$L.mp4" -vf "subtitles=captions-$L.ass:fontsdir=$FONT_DIR" -c:v libx264 -crf 12 -preset fast "captioned-$L.mp4"
ffmpeg -nostdin -v error -y -i "captioned-$L.mp4" -c:v libx264 -preset slow -crf 24 -profile:v high -pix_fmt yuv420p -movflags +faststart -an "$O/coach-demo.$VERSION.mp4"
ffmpeg -nostdin -v error -y -i "captioned-$L.mp4" -c:v libvpx-vp9 -b:v 0 -crf 36 -row-mt 1 -deadline good -cpu-used 2 -an "$O/coach-demo.$VERSION.webm"
# The poster: the builder after "Saved" (POSTER_AT seconds into the cut).
ffmpeg -nostdin -v error -y -ss "${POSTER_AT:-11.5}" -i "captioned-$L.mp4" -frames:v 1 -q:v 3 "coach-demo-poster-$L.jpg"
ls -la "$O"/coach-demo."$VERSION".*
