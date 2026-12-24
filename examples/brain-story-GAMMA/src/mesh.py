import nilearn,os,nibabel as nib,numpy as np,trimesh
from scipy import ndimage as ndi
from skimage import measure
d=os.path.dirname(nilearn.__file__)+'/datasets/data/'
import glob; print(glob.glob(d+'*.nii*'))
ms=[]
for h in ['left','right']:
    g=nib.load(d+f'fsaverage5/pial_{h}.gii.gz'); v,f=g.darrays[0].data,g.darrays[1].data
    ms.append(trimesh.Trimesh(v,f,process=False)); print(v.min(0),v.max(0),len(v))
t1=nib.load([x for x in glob.glob(d+'*.nii*') if 't1' in x][0]); D=np.asarray(t1.dataobj,dtype=float);A=t1.affine;print(D.shape,D.max())
B=D>D.max()*.28
P=np.zeros(B.shape,bool)
for m in ms:
    vx=m.voxelized(1.0).fill(); p=vx.points; ijk=np.round(np.linalg.inv(A)@np.c_[p,np.ones(len(p))].T).astype(int)[:3]
    ok=np.all((ijk>=0)&(ijk<np.array(B.shape)[:,None]),0); P[tuple(ijk[:,ok])]=1
P=ndi.binary_dilation(ndi.binary_closing(P,iterations=2),iterations=2)
R=B&~P
zz=np.indices(B.shape); X=np.einsum('ij,j...->i...',A[:3,:3],zz)+A[:3,3][:,None,None,None]
R&=(X[2]<-2)&(X[1]<0)&(np.abs(X[0])<62)&~((X[1]>-22)&(np.abs(X[0])>22))
R=ndi.binary_opening(R,iterations=2); lab,n=ndi.label(R); s=ndi.sum(R,lab,range(1,n+1)); R=lab==1+np.argmax(s); print('cereb vox',R.sum())
F=ndi.gaussian_filter(np.where(ndi.binary_dilation(R,iterations=2),D/D.max(),0)*ndi.gaussian_filter(R.astype(float),1),.8)
v,f,_,_=measure.marching_cubes(F,.27); v=(A[:3,:3]@v.T).T+A[:3,3]
c=trimesh.Trimesh(v,f[:,::-1]); c=max(c.split(only_watertight=False),key=lambda m:len(m.vertices)); trimesh.smoothing.filter_taubin(c,iterations=8); c=c.simplify_quadric_decimation(face_count=40000); print(c.bounds,len(c.vertices))
parts=[]
for m in ms: 
    m=m.subdivide_loop(1); parts.append(m)
parts.append(c)
import json;off=[]
os.makedirs('web',exist_ok=True)
for n,m in zip('LRC',parts):
    m.fix_normals(); v=m.vertices.astype('f4'); 
    nb=m.vertex_normals.astype('f4'); f=m.faces.astype('u4')
    # sulcal depth proxy: mean curvature via laplacian
    L=trimesh.smoothing.laplacian_calculation(m); H=((L@v-v)*nb).sum(1)
    for _ in range(4): H=L@H
    H=(H/np.percentile(np.abs(H),95)).clip(-1,1).astype('f4')
    open(f'web/{n}.bin','wb').write(np.array([len(v),len(f)],'u4').tobytes()+v.tobytes()+nb.tobytes()+H.tobytes()+f.tobytes()); print(n,len(v),len(f))
