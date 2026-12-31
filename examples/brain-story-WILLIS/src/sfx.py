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
T={l['scene']:l for l in json.load(open('timing.json'))['lines']}
def W(s,q,n=0):return [m for m in T[s]['words'] if q in m[0].lower()][n][1]
def ST(s):return T[s]['start']
def sw(t,g=.25,d=.6):put(whoosh(d,400,2800,.6),t,g)
def hit(t,g=.42):put(thud(),t,g)
def tick(t,g=.3):put(click(1300),t,g);put(thud(.35),t,g*.6)
def slam(t):put(thud(.6,130,40),t+.12,.52)
put(boom(),0,.32);a=ST('ask')
sw(a-.25,.28);tick(W('ask','one,'));tick(W('ask','two,'))
e=ST('end')-.18;sw(e-.1);put(click(1300),W('end','this',1),.25);put(whoosh(.6,300,2600,.9),K['end']-.62,.16)
exec(open('events.py').read())
# duck effects slightly under speech
e=np.abs(v);b=butter(1,6,'low',fs=SR,output='sos');e=sosfilt(b,e);g=1-.45*np.clip(e/.06,0,1)
y=v[:,None]*.85+x*g[:,None]*.75;y/=max(1,np.abs(y).max()/.97);sf.write('mix.wav',y,SR);print(N/SR)
