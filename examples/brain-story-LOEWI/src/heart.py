import numpy as np;from skimage import measure;from scipy import ndimage as ndi
h=1.6;x,y,z=np.mgrid[-62:62:h,-72:92:h,-52:52:h];p=np.stack([x,y,z],-1)
def smin(a,b,k):t=np.clip(.5+.5*(b-a)/k,0,1);return b*(1-t)+a*t-k*t*(1-t)
def ell(c,r):q=(p-c)/r;n=np.linalg.norm(q,axis=-1);return (n-1)*min(r)
def cap(a,b,ra,rb):a,b=map(np.array,(a,b));t=np.clip(((p-a)@(b-a))/((b-a)@(b-a)),0,1);return np.linalg.norm(p-a-t[...,None]*(b-a),axis=-1)-(ra+(rb-ra)*t)
taper=1-.0085*np.clip(-(y+4),0,60)
q=np.stack([(x+ -.10*(y+20))/(35*np.clip(taper,.3,1)),(y+20)/44,z/(29*np.clip(taper,.3,1))],-1);V=(np.linalg.norm(q,axis=-1)-1)*24
A=smin(ell([-23,33,-3],[23,21,20]),ell([23,35,-5],[20,19,18]),7)
B=smin(cap([6,14,20],[2,50,20],10.5,8),smin(cap([2,50,20],[-18,82,10],7,5.5),cap([2,50,20],[22,82,10],7,5.5),5),5)
C=smin(cap([-14,40,-14],[-16,76,-16],7,6),cap([15,42,-14],[17,74,-16],6.5,5.5),3)
S=smin(smin(smin(V,A,7),B,5),C,6)
S+=.55*np.sin(x*.33+1)*np.sin(y*.29)*np.sin(z*.31)
# groove between atria and ventricle
S+=2.6*np.exp(-((y-17)/4.5)**2)*(z<18)
v,f,n,_=measure.marching_cubes(S,0,spacing=(h,h,h));v+=[-62,-72,-52]
g=np.stack(np.gradient(S,h),-1);n=np.stack([ndi.map_coordinates(g[...,i],((v+[62,72,52])/h).T,order=1) for i in range(3)],-1);n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-9
w=1/(1+np.exp((v[:,1]-16)/4)) # 1 ventricle 0 atria
at=np.exp(-((np.abs(v[:,0])-22)/24)**2)*np.exp(-((v[:,1]-34)/20)**2)
open('heart.bin','wb').write(np.array([len(v),len(f)],'u4').tobytes()+v.astype('f4').tobytes()+n.astype('f4').tobytes()+w.astype('f4').tobytes()+at.astype('f4').tobytes()+f[:,::-1].astype('u4').tobytes());print(len(v),len(f))
