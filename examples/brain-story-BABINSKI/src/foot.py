import numpy as np,json;from skimage import measure;from scipy import ndimage as ndi
h=1.6
def grid(lo,hi):
    x,y,z=np.mgrid[lo[0]:hi[0]:h,lo[1]:hi[1]:h,lo[2]:hi[2]:h];return np.stack([x,y,z],-1)
def smin(a,b,k):t=np.clip(.5+.5*(b-a)/k,0,1);return b*(1-t)+a*t-k*t*(1-t)
def cap(p,a,b,ra,rb):a,b=map(np.array,(a,b));t=np.clip(((p-a)@(b-a))/((b-a)@(b-a)),0,1);return np.linalg.norm(p-a-t[...,None]*(b-a),axis=-1)-(ra+(rb-ra)*t)
def ell(p,c,r):q=(p-np.array(c))/np.array(r);return (np.linalg.norm(q,axis=-1)-1)*min(r)
def save(fn,S,lo):
    v,f,_,_=measure.marching_cubes(S,0,spacing=(h,)*3);g=np.stack(np.gradient(ndi.gaussian_filter(S,.7),h),-1);n=np.stack([ndi.map_coordinates(g[...,i],(v/h).T,order=1) for i in range(3)],-1);n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-9;v=v+lo
    open(fn,'wb').write(np.array([len(v),len(f)],'u4').tobytes()+v.astype('f4').tobytes()+n.astype('f4').tobytes()+f[:,::-1].astype('u4').tobytes());print(fn,len(v))
lo=(-66,-138,-190);p=grid(lo,(66,96,48))
S=ell(p,(0,-92,2),(31,35,33))
S=smin(S,cap(p,(-13,-70,4),(-29,40,6),22,16),16)
S=smin(S,cap(p,(12,-62,-22),(25,46,-1),22,19),14)
S=smin(S,cap(p,(-32,46,6),(27,60,6),14,19),14)
S=smin(S,cap(p,(3,-66,-52),(4,42,-10),27,17),22)
leg=cap(p,(0,-84,-50),(0,-92,-240),29,36);S=smin(S,leg,26)
S=smin(S,ell(p,(26,-74,-58),(13,14,14)),8);S=smin(S,ell(p,(-27,-82,-52),(12,14,14)),8)
S=smin(S,cap(p,(0,-118,-30),(0,-112,-170),9,14),16)
S=np.maximum(S,-(p[...,2]+176))
save('foot.bin',S,lo)
xs=[(-6,-108),(-20,-88),(-29,-60),(-34,-25),(-37,10),(-38,38),(-33,54),(-18,62),(0,66),(14,66)]
from scipy.interpolate import CubicSpline
t=np.linspace(0,1,len(xs));cs=CubicSpline(t,np.array(xs));P=cs(np.linspace(0,1,90));out=[]
for a,b in P:
    i=int(round((a-lo[0])/h));j=int(round((b-lo[1])/h));c=S[i,j];k=np.where(c<0)[0]
    out.append([float(a),float(b),float(lo[2]+(k[-1]+c[k[-1]]/(c[k[-1]]-c[k[-1]+1]))*h) if len(k) else 20.])
z=ndi.gaussian_filter1d([o[2] for o in out],2);json.dump([[round(o[0],2),round(o[1],2),round(float(q)+1.2,2)] for o,q in zip(out,z)],open('path.json','w'))
for n,(L,r,t2) in enumerate([(50,13.2,14.4),(41,8.4,9.4),(38,7.8,8.8),(33,7.3,8.3),(27,7.2,8.2)]):
    lo2=(-20,-20,-20);q=grid(lo2,(20,74,22));A=cap(q,(0,-3,0),(0,L*.55,-1.5),r,r*.88);A=smin(A,ell(q,(0,L-t2*.75,1.5),(t2,t2*1.22,t2*.92)),7)
    nail=ell(q,(0,L-t2*.4,-t2*.92),(t2*.62,t2*.72,2.6));save(f'toe{n}.bin',A,lo2)
