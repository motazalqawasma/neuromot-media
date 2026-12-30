import numpy as np,json,soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly
SR=48000;K=json.load(open('marks.json'));rng=np.random.default_rng(3)
v,_=sf.read('voice.wav');v=resample_poly(v,2,1);N=int(K['end']*SR);v=np.pad(v,(0,max(0,N-len(v))))[:N];x=np.zeros((N,2))
def put(a,t,g=1,pan=0):
    i=int(t*SR)
    if i<0:a=a[-i:];i=0
    a=a[:N-i];x[i:i+len(a),0]+=a*g*(1-max(0,pan));x[i:i+len(a),1]+=a*g*(1+min(0,pan))
def whoosh(d,lo,hi,peak=.5):
    n=int(d*SR);w=rng.standard_normal(n);o=np.zeros(n);B=24;L=n//B+1
    # moving band by overlapped blocks
    H=np.hanning(2*L)
    for k in range(-1,B):
        c=max(0,k)/B;f=lo*(hi/lo)**np.sin(np.pi*min(1,c/peak*.5 if c<peak else .5+(c-peak)/(1-peak)*.5))
        i0=max(0,k*L);i1=min(n,(k+2)*L)
        if i1<=i0:continue
        s=butter(2,[f*.6,min(f*1.6,20000)],'band',fs=SR,output='sos');y=sosfilt(s,w[i0:i1]);o[i0:i1]+=y*H[i0-k*L:i0-k*L+i1-i0]
    u=np.linspace(0,1,n);e=np.where(u<peak,(u/peak)**2,((1-u)/(1-peak))**1.6);o*=e;return o/np.abs(o).max()
def thud(d=.7,f0=95,f1=38):
    t=np.arange(int(d*SR))/SR;f=f1+(f0-f1)*np.exp(-t*18);y=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*7);y+=.25*rng.standard_normal(len(t))*np.exp(-t*90);return y/np.abs(y).max()
def click(f=2600):
    t=np.arange(int(.035*SR))/SR;y=rng.standard_normal(len(t))*np.exp(-t*260);y=sosfilt(butter(2,[f*.7,f*1.4],'band',fs=SR,output='sos'),y);return y/np.abs(y).max()
def boom():
    t=np.arange(int(1.6*SR))/SR;n=sosfilt(butter(2,900,'low',fs=SR,output='sos'),rng.standard_normal(len(t)))*np.exp(-t*4.5);n/=np.abs(n).max();y=n*.6;q=thud(1.4,80,30);y[:len(q)]+=q;return y/np.abs(y).max()
put(boom(),0,.34);put(whoosh(.8,300,2600,.7),K['br']-.35,.3);put(thud(),K['br']+.1,.42);put(thud(.5),K['old'],.25)
put(whoosh(.55,400,3500,.7),K['a']-.1,.28);put(click(1400),K['pa'],.32);put(thud(.35),K['pa'],.2);put(click(1400),K['su'],.32);put(thud(.35),K['su'],.2)
put(whoosh(.6,400,2600,.6),K['b']-.05,.25);put(whoosh(2.2,900,2600,.5),K['b']+.6,.07);put(thud(.6,130,40),K['nev']+.12,.5)
put(whoosh(.6,400,2600,.6),K['k']-.05,.24)
for i in range(48):
    u=i/48;put(click(1700+1500*u),K['c48']-.5+.8*(1-(1-u)**.3),.09,.3*(-1)**i)
put(thud(),K['c48']+.3,.42)
put(whoosh(.7,300,2200),K['x']-.05,.24);put(whoosh(1.9,160,1500,.7),K['rip']-.45,.34);put(boom(),K['cop']+.1,.34)
put(whoosh(.7,300,2200),K['n']-.05,.24);put(click(700),K['out']+.05,.5);put(thud(.7,120,38),K['out']+.1,.5)
put(whoosh(1.1,1800,240,.4),K['lost']-.2,.26);put(thud(.5,70,34),K['lost']+.2,.36)
put(click(1300),K['e']+.1,.28);put(whoosh(.6,400,2400),K['low']-.05,.22);put(click(1500),K['sp'],.32);put(thud(.35),K['sp'],.22)
put(whoosh(.6,400,2600,.6),K['t']-.1,.24)
for k in('t1','t2','t3'):put(whoosh(.35,500,3200,.7),K[k]-.1,.2);put(thud(.4),K[k]+.12,.3)
put(thud(.8,90,32),K['l1'],.5)
put(whoosh(.55,400,3000,.6),K['en']-.1,.24);put(click(1300),K['nm'],.25);put(whoosh(.6,300,2600,.9),K['end']-.62,.16)
# duck effects slightly under speech
e=np.abs(v);b=butter(1,6,'low',fs=SR,output='sos');e=sosfilt(b,e);g=1-.45*np.clip(e/.06,0,1)
y=v[:,None]*.85+x*g[:,None]*.75;y/=max(1,np.abs(y).max()/.97);sf.write('mix.wav',y,SR);print(N/SR)
