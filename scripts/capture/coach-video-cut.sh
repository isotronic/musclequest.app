#!/usr/bin/env bash
# coach-video-cut.sh <work-dir> <out-dir> [phone-summary.png]
# Joins the coach demo video (plan 157 Task 2, D7 A) from the parts recorded by
# coach-video.mjs (coach-builder.webm, coach-client.webm) and phone-media.sh
# coach-phone (phone-1.mp4 .. phone-4.mp4, phone-summary.png), burns in the captions and writes
#   <out-dir>/coach-demo.mp4 (H.264), coach-demo.webm (VP9), coach-demo.en.vtt
# and a poster frame (coach-demo-poster.jpg) into the work dir.
# Rename the output to the next version (coach-demo.v3.*) and change COACH_DEMO
# in src/data/media.ts: /media/* is cached for a year (plan 160).
# Needs ffmpeg with libx264, libvpx-vp9 and libass, and Inter (FONT_DIR).
set -euo pipefail
W=$1; O=$2; STILL=${3:-$W/phone-summary.png}
FONT_DIR=${FONT_DIR:-$HOME/Projects/MuscleQuest/node_modules/@expo-google-fonts/inter/600SemiBold}
BG=0x22222d
mkdir -p "$O"
cd "$W"

# Segment list: name, input, start, length, kind (coach | phone | still)
seg() { echo "$1|$2|$3|$4|$5"; }
SEGMENTS=$(cat <<S
$(seg c1 coach-builder.webm 0.6 12.3 coach)
$(seg p1 phone-1.mp4 0.0 3.0 phone)
$(seg p1h phone-1-last.png 0 1.8 still)
$(seg p2 phone-2.mp4 0.8 3.8 phone)
$(seg p3 phone-3.mp4 0.6 8.0 phone)
$(seg p4 phone-4.mp4 0.6 4.3 phone)
$(seg p4h $(basename "$STILL") 0 2.6 still)
$(seg c3 coach-client.webm 0.4 12.0 coach)
S
)

# Last frame of phone-1 as a still.
ffmpeg -nostdin -v error -y -sseof -0.1 -i phone-1.mp4 -frames:v 1 phone-1-last.png
[ -f "$(basename "$STILL")" ] || cp "$STILL" .

i=0; list=""
while IFS='|' read -r name input start len kind; do
  out=seg-$name.mp4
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
  i=$((i+1))
done <<< "$SEGMENTS"
printf '%s' "$list" > segments.txt
ffmpeg -nostdin -v error -y -f concat -safe 0 -i segments.txt -c copy joined.mp4
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 joined.mp4)
echo "joined: $D s"

# Captions. Times follow the segment lengths above (c1 12.3, phone 23.5, c3 12.0).
cat > captions.tsv <<'C'
0.0	6.0	band	In the coach app, give Jamie's bench press a target: 102.5 kg.
6.0	12.3	band	Save. The change reaches Jamie's phone the next time they open the app.
12.3	17.1	band	Jamie opens MuscleQuest. The updated plan is already there.
17.1	20.9	band	Start the workout.
20.9	28.9	band	Each set is filled in from the target. One tap logs it.
28.9	35.8	band	All sets logged: finish, and the session goes to the trainer.
35.8	47.8	band	Back in the coach app: the session, set by set.
C
# WebVTT for the page's <track>.
{
  echo "WEBVTT"; echo
  while IFS=$'\t' read -r s e k text; do
    printf '%s --> %s\n%s\n\n' "$(date -u -d @"$s" +%M:%S.%3N)" "$(date -u -d @"$e" +%M:%S.%3N)" "$text"
  done < captions.tsv
} > "$O/coach-demo.en.vtt"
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
  while IFS=$'\t' read -r s e k text; do
    t() { printf '%d:%s' 0 "$(date -u -d @"$1" +%M:%S.%2N)"; }
    printf 'Dialogue: 0,%s,%s,%s,,0,0,0,,%s\n' "$(t "$s")" "$(t "$e")" "$k" "$text"
  done < captions.tsv
} > captions.ass

ffmpeg -nostdin -v error -y -i joined.mp4 -vf "subtitles=captions.ass:fontsdir=$FONT_DIR" -c:v libx264 -crf 12 -preset fast captioned.mp4
ffmpeg -nostdin -v error -y -i captioned.mp4 -c:v libx264 -preset slow -crf 24 -profile:v high -pix_fmt yuv420p -movflags +faststart -an "$O/coach-demo.mp4"
ffmpeg -nostdin -v error -y -i captioned.mp4 -c:v libvpx-vp9 -b:v 0 -crf 36 -row-mt 1 -deadline good -cpu-used 2 -an "$O/coach-demo.webm"
ffmpeg -nostdin -v error -y -ss 11.5 -i captioned.mp4 -frames:v 1 -q:v 3 coach-demo-poster.jpg
ls -la "$O"/coach-demo.*
