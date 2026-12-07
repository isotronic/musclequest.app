#!/usr/bin/env bash
# coach-video-cut.sh <work-dir> <out-dir> [phone-summary.png]
# Joins the coach demo video (plan 157 Task 2, D7 A) from the parts recorded by
# coach-video.mjs (coach-builder.webm, coach-client.webm) and phone-media.sh
# coach-phone (phone-1.mp4 .. phone-6.mp4), burns in the captions and writes
#   <out-dir>/coach-demo.mp4 (H.264), coach-demo.webm (VP9), coach-demo.en.vtt
# and a poster frame (coach-demo-poster.jpg) into the work dir.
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
$(seg c1 coach-builder.webm 0.6 12.0 coach)
$(seg p1 phone-1.mp4 0.0 3.8 phone)
$(seg p1h phone-1-last.png 0 1.6 still)
$(seg p2 phone-2.mp4 0.8 3.2 phone)
$(seg p3 phone-3.mp4 0.8 3.4 phone)
$(seg p4 phone-4.mp4 0.6 4.6 phone)
$(seg p5 phone-5.mp4 0.8 3.0 phone)
$(seg p6 phone-6.mp4 0.6 4.9 phone)
$(seg p6h $(basename "$STILL") 0 2.4 still)
$(seg c3 coach-client.webm 0.4 11.5 coach)
S
)

# Last frame of phone-1 as a still.
ffmpeg -nostdin -v error -y -sseof -0.1 -i phone-1.mp4 -frames:v 1 phone-1-last.png
[ -f "$(basename "$STILL")" ] || cp "$STILL" .

i=0; list=""
while IFS='|' read -r name input start len kind; do
  out=seg-$name.mp4
  case $kind in
    coach) vf="fps=30,scale=1152:720,pad=1280:720:64:0:color=$BG" ;;
    phone|still) vf="fps=30,scale=-2:680,pad=1280:720:200:20:color=$BG" ;;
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

# Captions. Times follow the segment lengths above (c1 12.0, phone 26.9, c3 11.5).
cat > captions.tsv <<'C'
0.0	6.0	coach	In the coach app, give Jamie's bench press a target: 102.5 kg.
6.0	12.0	coach	Save. The change reaches Jamie's phone the next time they open the app.
12.0	17.4	phone	Jamie opens MuscleQuest. The updated plan is already there.
17.4	24.0	phone	Start the workout. Warm-ups can be skipped.
24.0	28.6	phone	The set is filled in from the target. One tap logs it.
28.6	38.9	phone	Finish, and the session is sent to the trainer.
38.9	50.4	coachtop	Back in the coach app: the session, set by set.
C
# WebVTT for the page's <track>.
{
  echo "WEBVTT"; echo
  while IFS=$'\t' read -r s e k text; do
    printf '%s --> %s\n%s\n\n' "$(date -u -d @"$s" +%M:%S.%3N)" "$(date -u -d @"$e" +%M:%S.%3N)" "$text"
  done < captions.tsv
} > "$O/coach-demo.en.vtt"
# ASS for the burned-in captions: a boxed line at the bottom over the coach
# app, a text block beside the phone, and at the top for the
# last part so the set table stays visible.
{
  cat <<'H'
[Script Info]
ScriptType: v4.00+
PlayResX: 1280
PlayResY: 720
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: coach,Inter SemiBold,30,&H00EEEDEC,&H00EEEDEC,&H002D2222,&H002D2222,0,0,0,0,100,100,0,0,3,14,0,2,80,80,28,1
Style: coachtop,Inter SemiBold,30,&H00EEEDEC,&H00EEEDEC,&H002D2222,&H002D2222,0,0,0,0,100,100,0,0,3,14,0,8,80,80,70,1
Style: phone,Inter SemiBold,40,&H00EEEDEC,&H00EEEDEC,&H002D2222,&H00000000,0,0,0,0,100,100,0,0,1,0,0,4,640,90,0,1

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
ffmpeg -nostdin -v error -y -ss 9.5 -i captioned.mp4 -frames:v 1 -q:v 3 coach-demo-poster.jpg
ls -la "$O"/coach-demo.*
