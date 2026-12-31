# g2.sh pre|fin NN nextmark
cd /home/claude/work/v$2
python3 - $2 <<'P'
import re,sys
s=open('render.py').read();s=s.replace("k=int(sys.argv[1]);F=30","k=int(sys.argv[1]);F=30;A,Z=int(sys.argv[2]),int(sys.argv[3])");s=s.replace("h=int(sys.argv[2])","h=0");s=re.sub(r"a,z=\(.*","a,z=A,(Z if Z>0 else n)",s);open('render3.py','w').write(s)
P
if [ $1 = pre ];then cp ../sfxlib.py sfx.py;python3 sfx.py; fi
read a b < <(python3 -c "
import json;m=json.load(open('marks.json'));print(round((m['b']-.15)*30),round((m['$3']+.3)*30))")
if [ $1 = pre ];then (python3 render3.py 0 0 $a >r0.log 2>&1 &); python3 render3.py 2 $b 0 >r2.log 2>&1; while [ "$(tail -n1 r0.log)" != done ];do sleep 2;done; echo PRE $a $b $(tail -n1 r2.log); exit; fi
python3 render3.py 1 $a $b > r1.log 2>&1
printf "file new0.mp4\nfile new1.mp4\nfile new2.mp4\n" > l.txt
sed -n '/^ffprobe/,$p' ../go.sh > /tmp/tail.sh
ffmpeg -v error -y -f concat -safe 0 -i l.txt -i mix.wav -map 0:v -map 1:a -c:v libx264 -crf 21 -pix_fmt yuv420p -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart final.mp4
bash /tmp/tail.sh
