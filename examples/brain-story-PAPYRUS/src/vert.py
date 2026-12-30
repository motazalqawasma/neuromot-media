import numpy as np;from skimage import measure;from scipy import ndimage as ndi
h=.8;x,y,z=np.mgrid[-46:46:h,-20:20:h,-62:30:h];p=np.stack([x,y,z],-1) # y up, z front
def smin(a,b,k):t=np.clip(.5+.5*(b-a)/k,0,1);return b*(1-t)+a*t-k*t*(1-t)
def rcyl(c,rx,rz,hh,r):
    q=np.hypot((x-c[0])/rx,(z-c[2])/rz);d=(q-1)*min(rx,rz)+r;e=np.abs(y-c[1])-hh+r;return np.minimum(np.maximum(d,e),0)+np.hypot(np.maximum(d,0),np.maximum(e,0))-r
def cap(a,b,ra,rb):a,b=map(np.array,(a,b));t=np.clip(((p-a)@(b-a))/((b-a)@(b-a)),0,1);return np.linalg.norm(p-a-t[...,None]*(b-a),axis=-1)-(ra+(rb-ra)*t)
body=rcyl((0,0,10),20,15,10.5,3.5)+1.6*np.exp(-(y/5)**2)*(np.hypot(x/20,(z-10)/15)>.8)
S=body
for s in(-1,1):
    S=smin(S,cap([s*13,3,-2],[s*17,2,-14],4.6,4.6),4);S=smin(S,cap([s*17,2,-14],[s*7,0,-27],4.6,4.4),4)
    S=smin(S,cap([s*17,1,-10],[s*36,0,-14],5,3.6),4);S=smin(S,cap([s*17,-11,-15],[s*17,11,-13],4.6,4.6),4)
S=smin(S,cap([0,0,-27],[0,-9,-53],4.8,3.8),5)
S+=.35*np.sin(x*.5)*np.sin(y*.6+1)*np.sin(z*.45)
v,f,_,_=measure.marching_cubes(S,0,spacing=(h,)*3);g=np.stack(np.gradient(S,h),-1);n=np.stack([ndi.map_coordinates(g[...,i],(v/h).T,order=1) for i in range(3)],-1);n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-9;v+=[-46,-20,-62]
open('vert.bin','wb').write(np.array([len(v),len(f)],'u4').tobytes()+v.astype('f4').tobytes()+n.astype('f4').tobytes()+f[:,::-1].astype('u4').tobytes());print(len(v),len(f))
