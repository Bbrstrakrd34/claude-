#!/bin/bash
# 使い方: studio/studio.sh <命令> <話フォルダ名>   命令: new voice sound stills [秒,秒] video all check
set -euo pipefail
S=$(cd "$(dirname "$0")" && pwd); cmd=${1:?}; ep=${2:?話の名前}; D="$S/episodes/$ep"; O="$S/out/$ep"; mkdir -p "$O/still"
A="alimiter=limit=0.80:attack=4:release=90:level=false,afade=t=in:d=0.03,aresample=48000"
voice(){ python3 "$S/engine/voice.py" "$D" "$O" "$@"; }
sound(){ python3 "$S/engine/sound.py" "$D" "$O"; }
dur(){ python3 -c "import json;print(json.load(open('$D/timeline.json'))[-1]['total'])"; }
stills(){ local T=${1:-}; [ -n "$T" ] || T=$(python3 -c "
import json;L=json.load(open('$D/timeline.json'));c=[0]+[x[0]+.45 for l in L for x in l['caps']];n=max(1,len(c)/24);print(','.join(f'{c[int(i*n)]:.2f}' for i in range(min(24,len(c)))))")
 local run; run=$(date +%H%M%S); mkdir -p "$O/$run/still"; IFS=, read -ra X <<<"$T"; local ps=(); for k in 0 1 2; do local l=""; for ((i=k;i<${#X[@]};i+=3)); do l+="${X[i]},"; done; [ -n "$l" ] && { node "$S/engine/render.mjs" "$ep" "$O/$run" still "${l%,}" & ps+=($!); }; done; local r=0; for p in "${ps[@]}"; do wait "$p" || r=1; done
 montage "$O/$run"/still/*.jpg -tile 8x -geometry 240x427+3+3 -background '#444' -quality 82 "$O/sheet.jpg"; echo "一覧: $O/sheet.jpg"; return $r; }
video(){ local n k ps=() r=0; n=$(python3 -c "print(round($(dur)*30))"); : > "$O/list"; for k in 0 1 2 3; do echo "file part$k.mp4" >> "$O/list"; [[ "${PARTS:-0123}" == *$k* ]] || continue; node "$S/engine/render.mjs" "$ep" "$O" video $((n*k/4)) $((n*(k+1)/4)) $k & ps+=($!); done; for p in "${ps[@]}"; do wait "$p" || r=1; done; [ $r = 0 ] || { echo "書き出し失敗"; return 1; }
 ffmpeg -nostdin -y -v error -f concat -i "$O/list" -i "$O/mix.wav" -map 0:v -map 1:a -af "volume=${GAIN:-6.3}dB,$A" -c:v copy -c:a aac -b:a 160k -t "$(dur)" -movflags +faststart -metadata comment="VOICEVOX:青山龍星" "$O/$ep.mp4"
 [ -z "${NOVOICE:-}" ] || ffmpeg -nostdin -y -v error -i "$O/$ep.mp4" -i "$O/bed.wav" -map 0:v -map 1:a -af "volume=3dB,$A" -c:v copy -c:a aac -b:a 160k -t "$(dur)" -movflags +faststart "$O/$ep-声なし.mp4"; check; }
check(){ python3 - "$O/$ep.mp4" "$(dur)" "$D/post.json" <<'P'
import subprocess as s,sys,json,re,os
f,d,pj=sys.argv[1:];p=json.loads(s.check_output(['ffprobe','-v','error','-show_entries','stream=width,height,codec_name,nb_frames:format=duration,size','-of','json',f]));v=p['streams'][0];b=[]
e=s.run(['ffmpeg','-nostdin','-hide_banner','-i',f,'-af','loudnorm=print_format=json','-vf','fps=10,scale=108:-1,blackdetect=d=0.4:pix_th=0.03,freezedetect=n=0.0005:d=2.5','-f','null','-'],capture_output=True,text=True).stderr
I=float(re.search(r'"input_i" : "([-\d.]+)',e)[1]);T=float(re.search(r'"input_tp" : "([-\d.]+)',e)[1]);mb=int(p['format']['size'])/1e6
if (v['width'],v['height'])!=(1080,1920):b.append('大きさ')
if abs(float(p['format']['duration'])-float(d))>.1:b.append('長さ')
if not -16<=I<=-13:b.append(f'音量 {I}')
if T>-.5:b.append(f'音割れ {T}')
b+=['真っ黒 '+x for x in re.findall(r'black_start:([\d.]+)',e)]+['静止 '+x for x in re.findall(r'freeze_start: ([\d.]+)',e)]
if mb>95:b.append('容量')
if not os.path.exists(pj):b.append('post.json がない')
else:
    j=json.load(open(pj))
    if 'VOICEVOX' in j['description']+j['tiktok'] or '※映像' in j['description']+j['tiktok']:b.append('投稿文にクレジットや※映像がある(持ち主の希望で書かない)')
    if len(j['title'])>100:b.append('題名が100文字超')
    if not j.get('sources'):b.append('出典がない')
print(f"{f}\n{float(p['format']['duration']):.1f}秒 {mb:.0f}MB 音量{I}LUFS",*(['問題:']+b if b else ['検査OK']),sep='\n ');sys.exit(bool(b))
P
}
case $cmd in
 new) mkdir -p "$D"; [ -e "$D/script.txt" ] || cp "$S"/template/* "$D/"; echo "$D";;
 voice) shift 2; voice "$@";; sound) sound;; stills) stills "${3:-}";; video) video;; check) check;;
 all) voice && sound && video;; *) sed -n 2p "$0"; exit 1;; esac
