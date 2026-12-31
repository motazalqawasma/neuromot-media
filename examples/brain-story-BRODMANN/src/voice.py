import soundfile as sf,numpy as np,json,re
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/work/kokoro-v1.0.onnx','/home/claude/work/voices-v1.0.bin')
V='am_onyx'; SP=1.17; SR=24000
FIX={'NeuroMot':'nˈʊɹoʊ mˈɑːt','Brodmann':'bɹˈoʊdmən','Korbinian':'kɔːɹbˈiːniən'}
L=[('hook', 'The most famous map of the brain has missing numbers.', 0.3), ('ask', 'Your best work gets rejected. One, you try again. Two, you walk away.', 0.3), ('who', 'Berlin, early nineteen hundreds. Korbinian Brodmann cuts brains into thin slices, and studies them under a microscope.', 0.35), ('map', 'In nineteen oh nine, he publishes his map. The numbers go up to fifty-two. But some are missing in humans. He found those areas only in other mammals.', 0.35), ('rej', 'His university in Berlin rejected his thesis. So he left for another one.', 0.35), ('die', 'He died at forty-nine. More than a hundred years later, we still use his numbers.', 0.35), ('exam', 'Save this for your exam. Area four, movement. Area seventeen, vision. Area forty-four, speech.', 0.35), ('end', 'So, one or two? Send this to a friend whose work was rejected. This is NeuroMot. One brain story at a time.', 0.4)]
def ph(t):
    parts=re.split('('+'|'.join(FIX)+')',t); return ' '.join(FIX[p] if p in FIX else k.tokenizer.phonemize(p,'en-us') for p in parts if p.strip()).replace(' .','.').replace(' ,',',')
out=[];t0=0.12;audio=[np.zeros(int(t0*SR))];pos=t0
for s,t,g in L:
    a,sr=k.create(ph(t),voice=V,speed=SP,is_phonemes=True); a=np.asarray(a,dtype=float).ravel()
    e=np.abs(a)>.012; i=np.argmax(e); j=len(a)-np.argmax(e[::-1]); a=a[max(0,i-240):j+700]
    f=np.linspace(1,0,480); a[-480:]*=f
    d=len(a)/SR
    # voiced intervals
    w=int(.01*SR); r=np.array([np.sqrt((a[n:n+w]**2).mean()) for n in range(0,len(a)-w,w)]); q=r<.008
    gaps=[];n=0
    while n<len(q):
        if q[n]:
            m=n
            while m<len(q) and q[m]: m+=1
            if m-n>=11 and n>3 and m<len(q)-3: gaps.append((n*.01,m*.01))
            n=m
        n+=1
    words=t.split(); seg=[];cur=[]
    for x in words:
        cur.append(x)
        if (x[-1] in '.,?!:' and x not in('a.m.',)): seg.append(cur);cur=[]
    if cur: seg.append(cur)
    wt=lambda x:len(ph(x).replace('ˈ','').replace('ˌ',''))+.8
    # choose the gaps nearest to the proportional boundaries
    tot=sum(wt(x) for x in words); acc=0;bounds=[];used=[]
    for sg in seg[:-1]:
        acc+=sum(wt(x) for x in sg); p=acc/tot*d
        c=[G for G in gaps if G not in used and (not used or G[0]>used[-1][0])]
        b=min(c,key=lambda G:abs((G[0]+G[1])/2-p)) if c else None
        if b and abs((b[0]+b[1])/2-p)<.7: used.append(b);bounds.append(b)
        else: bounds.append((p,p))
    st=[0]+[b[1] for b in bounds]; en=[b[0] for b in bounds]+[d-.03]
    W=[]
    for sg,a0,a1 in zip(seg,st,en):
        T=sum(wt(x) for x in sg);c=a0
        for x in sg: dd=wt(x)/T*(a1-a0);W.append([x,round(pos+c,3),round(pos+c+dd,3)]);c+=dd
    out.append(dict(scene=s,start=round(pos,3),end=round(pos+d,3),words=W))
    audio+= [a,np.zeros(int(g*SR))]; pos+=d+int(g*SR)/SR
A=np.concatenate(audio); sf.write('voice.wav',A/np.abs(A).max()*.9,SR)
json.dump(dict(dur=round(len(A)/SR,3),lines=out),open('timing.json','w'),ensure_ascii=False,indent=0)
print(len(A)/SR); [print(o['scene'],o['start'],o['end']) for o in out]
