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
put(boom(),0,.32);put(thud(),K['wrong'],.34)
put(whoosh(.5,400,2400),K['a']-.15,.2);put(click(1400),K['pa'],.32);put(thud(.35),K['pa'],.2);put(click(1400),K['su'],.32);put(thud(.35),K['su'],.2)
put(whoosh(.6,400,3200,.6),K['k']-.1,.26);put(click(900),K['k']+.42,.3)
put(whoosh(.7,300,2600),K['ag']-.15,.26);put(thud(.5),K['ag']+.1,.25)
put(whoosh(2.4,1800,5200,.7),K['silver'],.10)
for i in range(46):put(click(1500+rng.random()*2400),K['silver']+.3+2.5*(i/46),.07,rng.uniform(-.7,.7))
put(whoosh(.55,500,3500,.6),K['whole']-.1,.26);put(whoosh(.55,500,3500,.6),K['n']-.15,.24)
for i in range(21):put(click(1100+rng.random()*900),K['n']+.15+1.4*i/21,.12,rng.uniform(-.7,.7))
put(thud(.6),K['joined'],.34)
put(whoosh(.6,400,3000,.6),K['c']-.05,.25);put(click(900),K['c']+.42,.28);put(whoosh(.55,500,3500,.6),K['sep']-.1,.25)
put(whoosh(.9,250,1800,.8),K['close']-.05,.24);put(click(700),K['notj'],.5);put(thud(.7,120,40),K['notj'],.42)
put(whoosh(.7,300,2000,.6),K['st']-.05,.24);put(whoosh(.7,1500,4200,.5),K['arg']-.1,.12)
put(whoosh(.5,400,3200,.7),K['din']-.1,.25);put(thud(.6,70,34),K['din']+.38,.42)
put(whoosh(.8,250,1500),K['p']-.15,.24);put(boom(),K['gap'],.42);put(click(1600),K['nm20']-.3,.3)
for i in range(34):put(click(2200+rng.random()*2200),K['cleft']+.1+2.6*(i/34),.06,rng.uniform(-.6,.6))
put(thud(),K['right'],.4)
put(whoosh(.7,300,2600),K['t']-.2,.24);put(thud(.5),K['own'],.3)
put(whoosh(.55,400,3000,.6),K['en']-.1,.24);put(thud(.4),K['en']+.4,.25);put(click(1300),K['nm'],.25);put(whoosh(.6,300,2600,.9),K['end']-.62,.16)
# duck effects slightly under speech
e=np.abs(v);b=butter(1,6,'low',fs=SR,output='sos');e=sosfilt(b,e);g=1-.45*np.clip(e/.06,0,1)
y=v[:,None]*.85+x*g[:,None]*.75;y/=max(1,np.abs(y).max()/.97);sf.write('mix.wav',y,SR);print(N/SR)
