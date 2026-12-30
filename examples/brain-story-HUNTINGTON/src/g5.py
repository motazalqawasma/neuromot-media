import subprocess,time,hashlib,urllib.parse
UA="NeuroMotVideoBot/1.0 (https://github.com/motazalqawasma/neuromot-media; educational video editing)"
W=[('gh250.jpg','George_Huntington_(c._1872).jpg',250),('och.jpg','On_Chorea_with_photo.jpg',960),('och5.jpg','On_Chorea_with_photo.jpg',500)]
time.sleep(500);i=0;got=set()
while len(got)<2 and i<40:
    k,n,w=W[i%3];i+=1
    if k in got:continue
    h=hashlib.md5(n.encode()).hexdigest();q=urllib.parse.quote(n)
    c=subprocess.run(['curl','-s','-w','%{http_code}','-A',UA,'-o',k,f'https://upload.wikimedia.org/wikipedia/commons/thumb/{h[0]}/{h[:2]}/{q}/{w}px-{q}'],capture_output=True,text=True).stdout
    print(k,c,time.strftime('%H:%M'),flush=True)
    if c=='200':got.add(k)
    time.sleep(45 if c!='429' else 680)
