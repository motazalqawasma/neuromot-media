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
put(boom(),0,.32);put(thud(),K['nocut'],.3)
put(whoosh(.7,300,2400),K['p']-.4,.2)
put(thud(.5),K['tw']-.05,.25)
for i in range(55):
    u=i/55;tt=K['ff']-.05+1.35*(.5*(2*u)**(1/3) if u<.5 else 1-.5*(2*(1-u))**(1/3));put(click(1800+u*1800),tt,.09,.3*(-1)**i)
put(whoosh(.55,400,3500,.7),K['a']-.1,.3);put(thud(.5),K['a']+.32,.3);put(click(1400),K['pa'],.3);put(click(1400),K['su'],.3)
put(whoosh(.8,250,1800),K['tu']-.1,.26);put(thud(.6,70,34),K['tumor']+.05,.3)
put(whoosh(.5,500,2600,.6),K['pl']-.05,.24);put(click(900),K['pl']+.42,.3)
for i in range(40):put(click(1500+rng.random()*1800),K['mach']+.1+1.5*(i/40)**.9,.09,rng.uniform(-.7,.7))
put(whoosh(.6,300,1500),K['mach']-.15,.2);put(thud(.5,60,36),K['one']-.05,.22)
put(whoosh(.9,2500,7000,.25),K['beam'],.12)
D=K['aim']+.55-K['c0']
for i in range(90):
    u=(i+.5)/90;tt=K['c0']+D*(((u/4)**(1/3)) if u<.5 else 1-((1-u)/4)**(1/3));put(click(1600+2600*u),tt,.08+.05*u,rng.uniform(-.6,.6))
put(whoosh(1.7,180,3800,.93),K['huge']-1.6,.3);put(boom(),K['huge'],.62)
put(whoosh(.6,400,2200),K['wo']-.2,.18);put(thud(),K['rs']-.05,.36);put(thud(.5,120,45),K['rs']+.27,.3)
put(whoosh(.7,300,2000,.6),K['ho']-.05,.24)
for k in('cy','vi'):put(click(1100),K[k],.28)
for k in('st','se'):put(click(1500),K[k],.3);put(thud(.35),K[k],.16)
put(whoosh(.6,500,3500,.6),K['td']-.15,.26);put(whoosh(.6,500,3500,.6),K['en']-.15,.24)
put(thud(.4),K['en']+.4,.2);put(thud(.4,110,45),K['en']+.58,.2);put(click(1300),K['nm'],.25);put(whoosh(.6,300,2600,.9),K['end']-.62,.16)
# duck effects slightly under speech
e=np.abs(v);b=butter(1,6,'low',fs=SR,output='sos');e=sosfilt(b,e);g=1-.45*np.clip(e/.06,0,1)
y=v[:,None]*.85+x*g[:,None]*.75;y/=max(1,np.abs(y).max()/.97);sf.write('mix.wav',y,SR);print(N/SR)
