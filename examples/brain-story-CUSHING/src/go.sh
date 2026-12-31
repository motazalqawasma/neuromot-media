# usage: go.sh vNN split  -> final.mp4, sheet.jpg, cover.jpg
cd /home/claude/work/$1; cp ../sfxlib.py sfx.py; python3 sfx.py || exit 1
(python3 render.py 0 $2 > r0.log 2>&1 &); (python3 render.py 1 $2 > r1.log 2>&1 &)
for i in $(seq 300); do [ "$(tail -n1 r0.log 2>/dev/null)" = done ] && [ "$(tail -n1 r1.log 2>/dev/null)" = done ] && break; sleep 5; done
printf "file new0.mp4\nfile new1.mp4\n" > l.txt; ffmpeg -v error -y -f concat -safe 0 -i l.txt -i mix.wav -map 0:v -map 1:a -c:v libx264 -crf 21 -pix_fmt yuv420p -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart final.mp4
ffprobe -v error -show_entries stream=codec_name,width,height,duration -of csv final.mp4; ls -la final.mp4
ffmpeg -nostats -hide_banner -i final.mp4 -vf "blackdetect=d=0.1,freezedetect=n=-60dB:d=0.7" -af loudnorm=print_format=summary -f null - 2>&1 | grep -E "black_|freeze_|Input (Int|True)"
ffmpeg -v error -y -i final.mp4 -vf "fps=1,scale=200:-1,tile=10x5" -frames:v 1 sheet.jpg; ffmpeg -v error -y -i new0.mp4 -frames:v 1 -q:v 2 cover.jpg; echo FINISHED
