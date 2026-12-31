const BR=new T.Group();sc.add(BR);const bi=new T.Group();BR.add(bi);bi.rotation.x=-Math.PI/2;bi.position.set(0,-12,14);const gm=glass([.70,.77,.90],.03);const BP={};
for(const n of 'LRC'){const m=new T.Mesh(await load(n+'.bin',1),gm);m.renderOrder=9;bi.add(BP[n]=m)}
const blob=(x,y,z,a,b,c,m)=>{const s=new T.Mesh(new T.SphereGeometry(1,40,30),m);s.scale.set(a,b,c);s.position.set(x,y,z);bi.add(s);return s};
