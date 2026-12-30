import * as T from 'three';
const $=i=>document.getElementById(i),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,k)=>a+(b-a)*k;
const lin=(t,a,b)=>cl((t-a)/(b-a)),out=x=>1-Math.pow(1-x,4),io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const E=(t,a,d)=>out(lin(t,a,a+d)),IO=(t,a,b)=>io(lin(t,a,b));
const back=x=>{const c=1.4;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const TM=await(await fetch('timing.json')).json();const S={};TM.lines.forEach(l=>S[l.scene]=l);
const w=(s,q,n=0)=>S[s].words.filter(x=>x[0].toLowerCase().includes(q))[n][1];
const DUR=TM.dur;window.DUR=DUR;const s=k=>S[k].start;
const K=window.MARKS={h:0,wrong:w('hook','wrong'),a:s('ask')-.15,pa:w('ask','one,'),su:w('ask','two,'),
 k:s('kitchen')-.18,ag:w('kitchen','eighteen')-.1,silver:w('kitchen','silver')-.1,b:s('black')-.1,whole:w('black','you')-.05,
 n:s('net')-.15,joined:w('net','joined'),c:s('cajal')-.18,sep:w('cajal','saw')-.3,close:w('cajal','close')-.1,notj:w('cajal','not'),
 st:s('stock')-.18,arg:w('stock','argued'),din:w('stock','imagine')-.1,p:s('proof')-.18,gap:w('proof','gap')-.05,nm20:w('proof','twenty'),
 x:s('exam')-.1,cleft:w('exam','synaptic'),right:w('exam','cajal')-.05,t:s('twist')-.15,own:w('twist','golgi'),
 en:s('end')-.18,send:w('end','send'),nm:w('end','this',1),end:DUR};
/* ---------- 3D ---------- */
const R=new T.WebGLRenderer({canvas:$('gl'),alpha:true,antialias:true,preserveDrawingBuffer:true,premultipliedAlpha:true});
R.setSize(1080,1920,false);R.setClearColor(0,0);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(30,1080/1920,5,6000);
let sd=11;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,rr=(a,b)=>a+(b-a)*rnd();
const V=(x,y,z)=>new T.Vector3(x,y,z);
const blend={transparent:true,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor};
// sweep a tube through pts with radii; attributes: d (distance from cell body), u (0-1 along)
class Mesh0{constructor(){this.p=[];this.n=[];this.d=[];this.u=[];this.i=[]}
 tube(P,r,d0=0,N=7){const b=this.p.length/3;let up=V(.31,.2,.93),d=d0;for(let k=0;k<P.length;k++){const t=(P[Math.min(k+1,P.length-1)]).clone().sub(P[Math.max(0,k-1)]).normalize();
   const a=up.clone().addScaledVector(t,-up.dot(t)).normalize(),c=t.clone().cross(a);up=a;if(k)d+=P[k].distanceTo(P[k-1]);
   for(let j=0;j<N;j++){const q=j/N*6.28318,nn=a.clone().multiplyScalar(Math.cos(q)).addScaledVector(c,Math.sin(q));this.p.push(P[k].x+nn.x*r[k],P[k].y+nn.y*r[k],P[k].z+nn.z*r[k]);this.n.push(nn.x,nn.y,nn.z);this.d.push(d);this.u.push(k/(P.length-1))}
   if(k)for(let j=0;j<N;j++){const e=b+(k-1)*N,j2=(j+1)%N;this.i.push(e+j,e+N+j,e+j2,e+j2,e+N+j,e+N+j2)}}return d}
 geo(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('d',new T.Float32BufferAttribute(this.d,1));g.setAttribute('u',new T.Float32BufferAttribute(this.u,1));g.setIndex(this.i);return g}}
const wander=(p,dir,len,step,jit,pull)=>{const P=[p.clone()],q=dir.clone().normalize();let c=p.clone();for(let l=0;l<len;l+=step){q.add(V(rr(-jit,jit),rr(-jit,jit),rr(-jit,jit)*.7)).addScaledVector(pull,.06).normalize();c=c.clone().addScaledVector(q,step);P.push(c)}return[P,q]};
function neuron(o,size,rich){const m=new Mesh0(),UP=V(0,1,0);
 // cell body + apical trunk as one smooth shape
 const H=rr(170,250)*size,P=[],r=[];const lean=rr(-.12,.12);for(let k=0;k<=70;k++){const y=k<36?-26+k*2:46+(k-36)*(H-46)/34;P.push(V(o.x+Math.sin(y*.02)*3+lean*Math.max(0,y),o.y+y,o.z));
  const tr=mix(4.6,2.2,cl(y/H)),e=y<0?(21+4.6)*Math.sqrt(Math.max(0,1-(y/26.01)**2)):21*Math.exp(-((y/34)**1.6))+tr;r.push(Math.max(.4,e)*size)}
 m.tube(P,r,0,rich?30:16);
 const br=(p,dir,len,rad,dep,d0,pull)=>{const st=9*size,[Q,q]=wander(p,dir,len,st,.17,pull);const n=Q.length;const d1=m.tube(Q,Q.map((_,i)=>mix(rad,rad*(dep?.62:.25),i/(n-1))),d0,dep>1?7:5);
  // spines
  if(rich)for(let i=2;i<n;i+=1){for(let z=0;z<2;z++){const v=V(rr(-1,1),rr(-1,1),rr(-1,1)).normalize(),a=Q[i].clone().addScaledVector(v,rad*.4),e=a.clone().addScaledVector(v,rad*.6+3.4);m.tube([a,a.clone().lerp(e,.7),e.clone().lerp(a,.12),e],[.35,.35,1.05,.3],d0+i*st,4)}}
  if(dep)for(let z=0;z<2;z++){const v=q.clone().add(V(rr(-.8,.8),rr(-.35,.5),rr(-.6,.6))).normalize();br(Q[n-1],v,len*rr(.62,.95),rad*.62,dep-1,d1,pull)}};
 // tuft and side branches
 const top=P[70];for(let z=0;z<3;z++)br(top,V(rr(-1,1),.9,rr(-.6,.6)),70*size,2*size,2,H,V(0,.5,0));
 for(let z=0;z<6;z++){const k=40+z*5;br(P[k],V(z%2?1:-1,rr(.3,.9),rr(-.5,.5)),58*size,1.7*size,1,P[k].y-o.y,V(0,.2,0))}
 for(let z=0;z<6;z++){const a=z/6*6.28+rr(-.3,.3);br(o.clone().add(V(Math.cos(a)*10*size,-12*size,Math.sin(a)*10*size)),V(Math.cos(a),rr(-.75,-.1),Math.sin(a)*.7),58*size,2.6*size,2,14,V(0,-.25,0))}
 return m.geo()}
const NV=`attribute float d,u;varying float D,W;varying vec3 n,v;uniform float fat;void main(){D=d;W=u;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position+normal*fat,1.);v=cameraPosition-q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`;
const lit=`vec3 N=normalize(n),Q=normalize(v);if(dot(N,Q)<0.)N=-N;float f=pow(1.-max(dot(N,Q),0.),2.4),l=max(dot(N,normalize(vec3(-.5,.6,.65))),0.);`;
const nmat=()=>new T.ShaderMaterial({uniforms:{g:{value:0},ghost:{value:0},fat:{value:0},hot:{value:0},fog:{value:0}},...blend,vertexShader:NV,
 fragmentShader:`uniform float g,ghost,hot,fog;varying float D,W;varying vec3 n,v;void main(){float k=1.-smoothstep(g-10.,g,D);float edge=smoothstep(g-34.,g-6.,D)*k*step(.01,g)*step(g,560.);${lit}
 vec3 ink=vec3(.055,.052,.058)+l*.13+f*vec3(.22,.21,.2);ink=mix(ink,vec3(.90,.42,.08),edge*.9+hot*.0);ink=mix(ink,vec3(.70,.67,.61),fog);
 vec3 pale=vec3(.80,.765,.70)-.10*l+f*-.10;float a=max(k,ghost);vec3 c=mix(pale,ink,k);if(a<.02)discard;gl_FragColor=vec4(c*a,a);}`});
const POS=[[0,-30,40,1.25],[-235,150,-40,1],[230,170,-70,1],[-240,-250,-30,1.05],[250,-230,-10,1.05],[15,330,-150,.95],[-20,-430,-60,1],[-450,-60,-190,1],[460,-20,-200,1],[-400,420,-240,.95],[410,430,-250,.95],[-430,-470,-200,1],[440,-480,-210,1]];
const ns=POS.map((p,i)=>{const m=new T.Mesh(neuron(V(p[0],p[1],p[2]),p[3],i<1),nmat());m.renderOrder=2;sc.add(m);return m});
// fibers that join (net) or stop short (cells)
const LK=[[1,0],[0,4],[2,0],[3,0],[5,2],[1,3],[6,3],[4,6],[7,1],[8,2],[9,1],[10,2],[11,3],[12,4],[5,1],[8,4],[7,3],[10,5],[9,5],[6,12],[11,6]];
const lm=()=>new T.ShaderMaterial({uniforms:{g:{value:0},gap:{value:0},or:{value:1},t:{value:0},fat:{value:0},ph:{value:0}},...blend,side:T.DoubleSide,vertexShader:NV.replace('uniform float fat;','uniform float fat,gap;attribute float rad;').replace('position+normal*fat','position-normal*rad*(1.-mix(1.,sqrt(1.-pow(1.-clamp((abs(u-.945)-gap*.011)/.016,0.,1.),2.)),min(gap,1.)))'),
 fragmentShader:`uniform float g,gap,or,t,ph;varying float D,W;varying vec3 n,v;void main(){if(W>g||g<.001)discard;float c0=.945;if(abs(W-c0)<gap*.011)discard;${lit}vec3 ink=vec3(.07,.066,.072)+l*.14+f*.2;vec3 o=vec3(.86,.36,.05)*(.72+.42*l)+f*.2;float pu=exp(-pow((fract(W-t*.55+ph)-.5)*9.,2.));o=mix(o,vec3(1.,.80,.45),pu*.8);vec3 c=mix(ink,o,or);gl_FragColor=vec4(c,1.);}`});
const TIP=V(0,0,0);const links=LK.map(([a,b],i)=>{const A=POS[a],B=POS[b],p=V(A[0],A[1]-24*A[3],A[2]),c=V(B[0],B[1]+4,B[2]);const dir=p.clone().sub(c).setY((p.y-c.y)*.35);dir.z=Math.abs(dir.z)*.4+20;dir.normalize();const e=c.clone().addScaledVector(dir,19*B[3]);
 const e2=e.clone().addScaledVector(dir,60);const cv=new T.CatmullRomCurve3([p,p.clone().add(V(rr(-20,20),-42,10)),p.clone().lerp(e2,.5).add(V(rr(-50,50),rr(-50,20),rr(20,60))),e2,e]);const us=[];for(let k=0;k<100;k++)us.push(k/100*.89);for(let k=0;k<=90;k++)us.push(.89+.11*k/90);const n=us.length-1,P=us.map(q=>cv.getPointAt(q));
 const r=P.map((_,k)=>{const q=us[k];let x=2.7+.5*Math.sin(q*90);x+=6.2*Math.exp(-Math.pow((q-.905)/.028,2));if(q>.945)x=mix(4.2,9,(q-.945)/.055);return x});
 if(i==0){TIP.copy(cv.getPointAt(.945))}
 const m0=new Mesh0();m0.tube(P,r,0,22);const gg=m0.geo(),ua=[],ra=[];us.forEach((q,k)=>{for(let j=0;j<22;j++){ua.push(q);ra.push(r[k])}});gg.setAttribute('u',new T.Float32BufferAttribute(ua,1));gg.setAttribute('rad',new T.Float32BufferAttribute(ra,1));const m=new T.Mesh(gg,lm());m.material.uniforms.ph.value=rnd();m.renderOrder=3;sc.add(m);return m});
/* synapse close-up (schematic) */
const syn=new T.Group();sc.add(syn);
const gmat=(col)=>new T.ShaderMaterial({uniforms:{c:{value:new T.Color(...col)},op:{value:1},fat:{value:0}},...blend,depthWrite:false,vertexShader:NV,fragmentShader:`uniform vec3 c;uniform float op;varying vec3 n,v;void main(){${lit}float a=(.20+.75*f)*op;vec3 k=c*(.35+.8*l)+f*vec3(.8,.86,.95)*.75;gl_FragColor=vec4(k*a*1.25,a);}`});
const solid=(col)=>new T.ShaderMaterial({uniforms:{c:{value:new T.Color(...col)},fat:{value:0}},vertexShader:NV.replace('modelMatrix*vec4','modelMatrix*vec4'),fragmentShader:`uniform vec3 c;varying vec3 n,v;void main(){${lit}gl_FragColor=vec4(c*(.4+.75*l)+f*.35,1.);}`});
const lathe=(pts,mat)=>{const g=new T.LatheGeometry(pts.map(p=>new T.Vector2(p[0],p[1])),72);const c=g.attributes.position.count;g.setAttribute('d',new T.Float32BufferAttribute(new Float32Array(c),1));g.setAttribute('u',new T.Float32BufferAttribute(new Float32Array(c),1));const m=new T.Mesh(g,mat);m.renderOrder=6;return m};
const sm=(a,n=60)=>new T.CatmullRomCurve3(a.map(p=>V(p[0],p[1],0))).getPoints(n).map(p=>[Math.max(.01,p.x),p.y]);
const pre=new T.Group(),post=new T.Group();syn.add(pre,post);
const preM=gmat([.62,.68,.78]),postM=gmat([.95,.50,.16]);
pre.add(lathe(sm([[.01,14],[70,14],[120,18],[150,50],[152,105],[110,170],[52,215],[34,280],[30,420],[30,700]]),preM));
post.add(lathe(sm([[.01,-14],[70,-14],[116,-17],[138,-45],[122,-92],[66,-128],[36,-170],[34,-240],[70,-330],[150,-420]]),postM));
const disk=(r,y,h,c)=>{const g=new T.CylinderGeometry(r,r*.96,h,64);const q=g.attributes.position.count;g.setAttribute('d',new T.Float32BufferAttribute(new Float32Array(q),1));g.setAttribute('u',new T.Float32BufferAttribute(new Float32Array(q),1));const m=new T.Mesh(g,solid(c));m.position.y=y;m.renderOrder=5;return m};
post.add(disk(92,-19,7,[1,.52,.14]));
const sg=new T.SphereGeometry(1,20,14);{const q=sg.attributes.position.count;sg.setAttribute('d',new T.Float32BufferAttribute(new Float32Array(q),1));sg.setAttribute('u',new T.Float32BufferAttribute(new Float32Array(q),1))}
const ves=[];for(let i=0;i<46;i++){let p,ok=0,z=0;while(!ok&&z++<200){const y=rr(36,165),r=(y<110?128:mix(128,60,(y-110)/60))*Math.sqrt(rnd());const a=rnd()*6.28;p=V(r*Math.cos(a),y,r*Math.sin(a));ok=ves.every(o=>o.userData.p.distanceTo(p)>25)}const m=new T.Mesh(sg,solid([.80,.83,.88]));m.userData.p=p;m.scale.setScalar(11);m.renderOrder=4;pre.add(m);ves.push(m)}
const nt=[];for(let i=0;i<90;i++){const m=new T.Mesh(sg,solid([1,.78,.40]));const a=rnd()*6.28,r=84*Math.sqrt(rnd());m.userData={x:r*Math.cos(a),z:r*Math.sin(a),o:rnd(),s:rr(.7,1.2)};m.scale.setScalar(2.7);m.renderOrder=5;syn.add(m);nt.push(m)}
/* camera */
const setCam=(p,l,sh=0)=>{cam.position.copy(p);cam.lookAt(l);cam.setViewOffset(1080,1920,0,sh,1080,1920)};
const orb=(l,az,el,d,sh)=>{const a=az*Math.PI/180,e=el*Math.PI/180;setCam(V(l.x+d*Math.sin(a)*Math.cos(e),l.y+d*Math.sin(e),l.z+d*Math.cos(a)*Math.cos(e)),l,sh)};
const proj=v=>{const p=v.clone().project(cam);return[(p.x+1)*540,(1-p.y)*960]};
/* ---------- DOM ---------- */
const D={};const mk=(p,id,cls,html,st='')=>{const d=document.createElement('div');d.className='a '+cls;d.innerHTML=html;d.style.cssText=st;$(p).append(d);D[id]=d;return d};
const show=(id,o,tr='')=>{const d=D[id];d.style.visibility=o>.004?'visible':'hidden';d.style.opacity=o;d.style.transform=tr};
const FA='0 0,100% 0,100% 82%,0 100%',FB='0 18%,100% 0,100% 100%,0 100%';
mk('mid','hA','half','<img src=golgi.jpg id=iA><div class=l id=dA style="background:linear-gradient(180deg,rgba(20,21,25,.45),rgba(20,21,25,0) 30%)"></div>',`top:0;height:1010px;clip-path:polygon(${FA});background:#8b8d92`);
mk('mid','hB','half','<img src=cajal.jpg id=iB0 style="width:1500px;left:-210px;top:-500px;transform:scaleY(-1);filter:grayscale(1) blur(30px)"><img src=cajal.jpg id=iB style="-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 12%)"><div class=l id=dB></div>',`top:828px;height:1092px;clip-path:polygon(${FB});background:#26282e`);
mk('front','pf','l','','background:linear-gradient(180deg,#ece6db 0,rgba(236,230,219,.93) 21%,rgba(236,230,219,0) 32%)');
mk('front','pfc','l','','background:radial-gradient(ellipse 720px 190px at 50% 1445px,rgba(232,225,211,.9) 0,rgba(232,225,211,.72) 40%,rgba(232,225,211,0) 100%)');
mk('front','yr','huge sh','1906','top:745px;font-size:430px;color:#fff;text-shadow:0 10px 50px rgba(0,0,0,.65),0 3px 10px rgba(0,0,0,.6)');
mk('front','hk','hd sh','One Nobel Prize. Two rivals.<br><span class=or>One of them is wrong.</span>','left:0;width:1080px;text-align:center;top:1150px;font-size:94px;white-space:nowrap;text-shadow:0 4px 26px #000,0 2px 8px #000');
mk('front','gA','hd sh','Golgi','left:70px;top:640px;font-size:84px');mk('front','gB','hd sh','Cajal','right:70px;top:1075px;font-size:84px');
mk('front','o1','hd sh','<div style="font-size:400px;line-height:.78" id=n1>1</div><div style="font-size:112px;margin-top:22px">Invent<br>the tool</div>','left:66px;top:170px');
mk('front','o2','hd sh','<div style="font-size:400px;line-height:.78" id=n2>2</div><div style="font-size:112px;margin-top:22px">See<br>the truth</div>','right:66px;top:1010px;text-align:right');
mk('front','eh','hd sh','Who would you<br>rather be?','left:60px;top:745px;font-size:104px;padding:20px 30px 26px;background:#ff9a3c;color:#1a1b1f;text-shadow:none');
mk('back','y73','huge','1873','top:150px;font-size:600px;color:#e9ebee');
mk('mid','ph1','print','<img src=golgi.jpg style="width:736px;height:700px;object-fit:cover;object-position:50% 8%;display:block;filter:grayscale(.8) contrast(1.05)"><div style="color:#1b1c20;font-weight:700;font-size:46px;padding:18px 4px 4px;line-height:1.05" id=glc>Camillo Golgi</div><div style="color:#5b5d64;font-weight:600;font-size:29px;padding:0 4px 20px">Photo: Wikimedia Commons, public domain</div>','left:150px;top:470px;width:780px');
mk('front','ktc','hd sh','Lab: a hospital<br><span class=or>kitchen</span>','left:0;width:1080px;text-align:center;top:150px;font-size:150px');
mk('front','t73','hd','1873','left:70px;top:140px;font-size:330px;line-height:.8;color:#1b1c20');
mk('front','t73b','hd','Brain tissue in <span style="color:#c4500a">silver</span>','left:76px;top:415px;font-size:100px;color:#1b1c20');
mk('front','few','hd','Only a few<br>turn black','left:70px;top:140px;font-size:170px;line-height:.88;color:#1b1c20');
mk('mid','dg','','<img src=gbulb.jpg id=igb style="position:absolute;left:0;top:0;width:1080px">','inset:0;overflow:hidden;background:#efe6cf');
mk('front','dgl','hd','Drawn by Golgi','left:60px;top:130px;font-size:120px;padding:14px 26px 20px;background:#1b1c20;color:#fff');
mk('front','dgs','tag','Dog’s olfactory bulb. Public domain.','left:60px;top:292px;font-size:38px;padding:8px 26px 10px;background:#1b1c20;color:#d9dade');
mk('front','net','hd','One giant <span style="color:#c4500a">net</span>','left:0;width:1080px;text-align:center;top:140px;font-size:190px;color:#1b1c20;white-space:nowrap');
mk('front','nets','hd','Golgi’s view','left:0;width:1080px;text-align:center;top:330px;font-size:80px;color:#1b1c20');
mk('mid','ph2','print','<img src=cajal.jpg style="width:736px;height:760px;object-fit:cover;object-position:50% 10%;display:block;filter:grayscale(.85) contrast(1.05)"><div style="color:#1b1c20;font-weight:700;font-size:46px;padding:18px 4px 4px;line-height:1.05">Santiago Ramón y Cajal</div><div style="color:#5b5d64;font-weight:600;font-size:29px;padding:0 4px 20px">Photo: Wikimedia Commons, public domain</div>','left:150px;top:420px;width:780px');
mk('front','cjh','hd sh','Same stain','left:0;width:1080px;text-align:center;top:165px;font-size:210px');
mk('mid','dc','','<img src=purk.jpg id=ipk style="position:absolute;left:0;top:0;width:1080px">','inset:0;overflow:hidden;background:#cbbda6');
mk('front','dcl','hd','Drawn by Cajal','left:60px;top:130px;font-size:120px;padding:14px 26px 20px;background:#1b1c20;color:#fff');
mk('front','dcs','tag','One Purkinje cell. Public domain.','left:60px;top:292px;font-size:38px;padding:8px 26px 10px;background:#1b1c20;color:#d9dade');
mk('front','cv','hd','Separate cells','left:0;width:1080px;text-align:center;top:140px;font-size:180px;color:#1b1c20;white-space:nowrap');
mk('front','cvs','hd','Cajal’s view','left:0;width:1080px;text-align:center;top:320px;font-size:80px;color:#1b1c20');
mk('front','gapl','hd','<span style="color:#c4500a">a gap</span>','font-size:120px');
mk('mid','card','card',`<div class=tag style="font-size:42px;color:#5b5d64">Camillo Golgi, Nobel Lecture<br>December 11, 1906</div><div class=hd style="font-size:112px;margin:26px 0 40px;line-height:.92">The neuron doctrine – theory and facts</div><div style="position:relative;font-weight:700;font-size:74px;line-height:1.06"><div class=a id=hl style="left:-10px;top:6px;height:156px;background:#ffb871;width:820px;transform-origin:0 0"></div><div style="position:relative">“I have always been opposed to the neuron theory”</div></div><div class=tag style="font-size:34px;color:#5b5d64;margin-top:34px">Source: NobelPrize.org</div>`,'left:70px;top:230px;width:940px;padding:52px 56px 56px;box-shadow:0 60px 120px rgba(0,0,0,.6)');
mk('front','dn','hd sh','Awkward.','left:0;width:1080px;text-align:center;top:830px;font-size:230px;text-shadow:0 8px 40px #000,0 2px 10px #000');
mk('front','f50','hd sh','1950s','left:0;width:1080px;text-align:center;top:130px;font-size:300px;line-height:.85');
mk('front','f50b','hd sh','electron microscope','left:0;width:1080px;text-align:center;top:385px;font-size:92px');
mk('front','n20','hd sh','<span class=or>≈ 20 nm</span>','left:0;width:1080px;text-align:center;top:150px;font-size:290px;line-height:.85;white-space:nowrap');
mk('front','cle','hd sh','Synaptic cleft','left:0;width:1080px;text-align:center;top:165px;font-size:164px;white-space:nowrap');
mk('front','rgt','hd sh','Cajal was <span class=or>right.</span>','left:0;width:1080px;text-align:center;top:165px;font-size:164px;white-space:nowrap');
mk('front','scm','tag sh','Schematic, not to scale','left:0;width:1080px;text-align:center;top:1290px;font-size:34px;opacity:.8');
mk('front','own','hd','Golgi’s <span style="color:#c4500a">own stain</span>','left:0;width:1080px;text-align:center;top:150px;font-size:158px;color:#1b1c20;white-space:nowrap');
mk('front','src','tag','Sources: Golgi, Nobel Lecture 1906. NobelPrize.org. Bentivoglio et al., Front Neuroanat 2019, doi:10.3389/fnana.2019.00003. Guillery, Philos Trans R Soc B 2005, doi:10.1098/rstb.2003.1459. Harris and Weinberg, Cold Spring Harb Perspect Biol 2012, doi:10.1101/cshperspect.a005587. Photos and drawings: Wikimedia Commons, public domain. 3D scenes are schematic. For education, not medical advice.','left:70px;top:860px;width:940px;padding:34px 36px;background:rgba(20,21,25,.9);font-size:37px;font-weight:600;line-height:1.22;text-align:center');
mk('front','nmx','hd sh','#NeuroMot','left:0;width:1080px;text-align:center;top:560px;font-size:200px');
mk('front','top','tag','<span style="font-weight:800">#NeuroMot</span><span class=a style="right:0;top:0;white-space:nowrap;opacity:.85">Brain Story 17</span>','left:70px;top:62px;width:940px;font-size:42px');
const sv=document.createElementNS('http://www.w3.org/2000/svg','svg');sv.setAttribute('width',1080);sv.setAttribute('height',1920);sv.style.cssText='position:absolute;left:0;top:0';sv.innerHTML='<path id=l1 fill=none stroke=#ff9a3c stroke-width=6 /><path id=l2 fill=none stroke=#c4500a stroke-width=6 />';$('front').append(sv);
/* captions */
const CH=[];TM.lines.forEach(l=>{let c=[];const fl=()=>{if(c.length)CH.push({s:c[0][1],e:c[c.length-1][2],w:c});c=[]};l.words.forEach(x=>{const len=c.reduce((q,y)=>q+y[0].length+1,0);if(len+x[0].length>21)fl();c.push(x);if(/[.,?!]$/.test(x[0]))fl()});fl()});
CH.forEach((c,i)=>{c.x=i<CH.length-1?Math.min(CH[i+1].s,c.e+.45):c.e+.3});let lastCap='';
const caps=(x,ink)=>{const no=x<K.k||x>=K.nm-.05||x>=K.en;const c=no?null:CH.find(c=>x>=c.s-.04&&x<c.x-.04);$('cap').className='a'+(ink?' ink':'');const h=c?c.w.map(q=>`<span style="color:${x>=q[1]-.04&&x<q[2]+.02?(ink?'#c4500a':'#ff9a3c'):(ink?'#1b1c20':'#fff')}">${q[0]}</span>`).join(''):'';if(h!==lastCap)$('cap').innerHTML=lastCap=h;if(c)$('cap').style.transform=`scale(${mix(.93,1,E(x,c.s-.04,.16))})`};
const img=(id,wd,x,y,z)=>{const i=$(id);i.style.width=wd+'px';i.style.transform=`translate(${x}px,${y}px) scale(${z})`};
const FR=window.FR={A:[1180,-50,-60],B:[1180,-50,215]};
const wipe=(id,k,o)=>{D[id].style.clipPath=`polygon(${o*125}% 0,${k*125}% 0,${k*125-25}% 100%,${o*125-25}% 100%)`};
/* ---------- frame ---------- */
window.frame=x=>{
 const loop=lin(x,DUR-.4,DUR-.04);
 const inK=x>=K.ag&&x<K.c, inC=x>=K.close&&x<K.st, inT=x>=K.t&&x<K.en+.45;
 const paper=(x>=K.ag&&x<K.c+.35)||(x>=K.sep&&x<K.st+.4)||inT;
 const pk=x<K.c+.35?IO(x,K.ag-.02,K.ag+.4):1;$('paper').style.visibility=paper?'visible':'hidden';
 $('paper').style.clipPath=x<K.c?`circle(${pk*130}% at 50% 45%)`:'none';
 const syns=x>=K.p&&x<K.t;const need=(inK&&!(x>K.whole+.5&&x<K.n-.05))||inC||inT||syns;
 $('gl').style.visibility=need?'visible':'hidden';
 if(need){
  syn.visible=syns;ns.forEach(m=>m.visible=!syns);links.forEach(m=>m.visible=!syns);
  if(!syns){
   let g=i=>0,ghost=.55,lk=()=>0,gap=0,or=1;
   if(x<K.n-.05){ghost=.62*E(x,K.ag,.6);g=i=>i==0?600*Math.pow(lin(x,K.silver,K.silver+2.6),1.25):i==4?600*lin(x,K.b+.5,K.b+2.8):i==1?600*lin(x,K.b+.9,K.b+3):0;
    const k=lin(x,K.ag,K.whole+.6);orb(V(mix(0,15,k),mix(-10,40,k),20),mix(-30,24,k),mix(-8,6,k),mix(1500,860,io(k)),-60)}
   else if(x<K.c+.4){const q=E(x,K.n,.8);ghost=0;g=i=>600;lk=i=>lin(x,K.n+.05+(i%7)*.09,K.n+1.2+(i%7)*.09);const k=lin(x,K.n,K.c+.3);orb(V(0,20,-60),mix(20,-14,k),4,mix(1050,2050,io(cl(k*1.25))),-70)}
   else if(x<K.t){ghost=0;g=i=>600;lk=()=>1;gap=back(lin(x,K.notj-.1,K.notj+.35));or=1-IO(x,K.close,K.notj);const k=IO(x,K.close-.1,K.notj+.1);const l=V(0,20,-60).lerp(TIP,k);orb(l,mix(-14,18,k),mix(4,6,k),mix(1900,185,Math.pow(k,.45))+ -14*lin(x,K.notj,K.st),mix(-70,0,k))}
   else{ghost=0;g=i=>i==0?600*Math.pow(lin(x,K.t-.25,K.t+1.25),.9):0;const k=lin(x,K.t,K.en+.4);orb(V(0,45,30),mix(-24,20,k),4,mix(900,800,k),-90)}
   ns.forEach((m,i)=>{const u=m.material.uniforms;u.g.value=g(i);u.ghost.value=ghost;u.fog.value=(x>=K.n&&x<K.st&&i>=7?.35:0);m.visible=g(i)>0||ghost>.02;m.material.depthWrite=g(i)>0||ghost<.02;m.renderOrder=g(i)>0?3:2});
   links.forEach((m,i)=>{const u=m.material.uniforms,k=lk(i);u.g.value=k;u.gap.value=gap;u.or.value=or;u.t.value=x;m.visible=k>0});
  }else{
   const o=IO(x,K.p+.1,K.gap+.15),k=lin(x,K.p,K.t);const sep=mix(-13,24,back(cl(o)));pre.position.y=sep;post.position.y=-sep;
   orb(V(0,0,0),mix(-20,30,k),mix(2,9,k),mix(1250,900,IO(x,K.p,K.gap+.4))-110*IO(x,K.x,K.t),-20);
   ves.forEach((m,i)=>{const p=m.userData.p;m.position.set(p.x+Math.sin(x*1.3+i)*2,p.y+Math.cos(x*1.1+i*2)*2,p.z)});
   const go=IO(x,K.cleft-.2,K.cleft+.5);nt.forEach(m=>{const u=m.userData,f=(x*u.s*.55+u.o)%1;m.visible=go>u.o*.98;m.position.set(u.x*mix(.55,1,f)+Math.sin(x*3+u.o*20)*3,mix(sep+12,-sep-14,f),u.z*mix(.55,1,f))});
  }
  R.render(sc,cam);$('gl').style.opacity=x<K.c+.4&&x>=K.c?1-IO(x,K.c,K.c+.3):x>=K.t&&x<K.t+.0?0:x>=K.en?1-IO(x,K.en,K.en+.4):1;
 }
 $('paper').style.opacity=x>=K.c&&x<K.c+.4?1-IO(x,K.c,K.c+.3):1;
 // portraits (hook, question, dinner, end)
 const end=x>=K.en,din=x>=K.din&&x<K.p+.45;let a=0,b=0;
 if(x<K.k+.5){a=b=1-IO(x,K.k-.02,K.k+.42)}else if(din){a=E(x,K.din,.45)*(1-IO(x,K.p-.02,K.p+.4));b=a}else if(end){a=b=E(x,K.en,.5)}
 const v=a>.002?1:0,z=1.02+.0+.05*(x<K.k+.5?lin(x,0,K.k):din?lin(x,K.din,K.p):lin(x,DUR,K.en)*-1+1-1);
 const zz=end?mix(1.07,1.02,lin(x,K.en,DUR)):z;
 show('hA',v,`translateY(${-1050*(1-a)}px)`);show('hB',v,`translateY(${1130*(1-b)}px)`);
 img('iA',FR.A[0],FR.A[1],FR.A[2],zz);img('iB',FR.B[0],FR.B[1],FR.B[2],zz);
 const q0=x<K.a+.3?IO(x,K.a-.08,K.a+.25):x<K.k+.5?1:0,qe=end?E(x,K.en+.15,.4)*(1-IO(x,K.nm-.25,K.nm)):0;
 const h=x<K.k?1-q0:Math.max(0,loop);
 show('yr',h,`scale(${1+.05*(x<K.k?lin(x,0,K.a):0)})`);show('hk',h);
 const wr=x<K.k?Math.exp(-Math.max(0,x-K.wrong)*6)*(x>=K.wrong?1:0):0;D.hk.lastElementChild.style.cssText=`display:inline-block;transform:scale(${1+.1*wr})`;
 const gn=(din?a:0);show('gA',gn);show('gB',gn);
 const q=x<K.k+.5?q0*(1-IO(x,K.k-.1,K.k+.15)):qe;show('o1',q,`translateX(${(1-q)*-200}px)`);show('o2',q,`translateX(${(1-q)*200}px)`);show('eh',q);
 const hi1=x<K.k+.5?(x>=K.pa&&x<K.su):0,hi2=x<K.k+.5?x>=K.su:0;$('n1').style.color=hi1||end?'#ff9a3c':'#fff';$('n2').style.color=hi2||end?'#ff9a3c':'#fff';
 const so=end?E(x,K.nm-.02,.3)*(1-loop):0;const dim=Math.max(q*.38,so*.62);
 $('dA').style.background=`linear-gradient(180deg,rgba(20,21,25,.55),rgba(20,21,25,${dim}) 30%,rgba(20,21,25,${dim}))`;$('dB').style.background=`linear-gradient(0deg,rgba(20,21,25,.92),rgba(20,21,25,${Math.max(dim,.12)}) 62%)`;
 if(hi1)$('dB').style.background='rgba(20,21,25,.72)';if(hi2)$('dA').style.background='rgba(20,21,25,.72)';
 show('src',so);show('nmx',so);show('dn',din?E(x,K.din+.35,.25)*(1-IO(x,K.p-.05,K.p+.1)):0,`scale(${mix(1.25,1,E(x,K.din+.35,.3))})`);
 // kitchen
 const p1=x<K.ag+.6?E(x,K.k,.55):0,o1=IO(x,K.ag-.05,K.ag+.4);show('ph1',p1*(1-lin(o1,.6,1)),`perspective(1600px) translateY(${(1-p1)*900-o1*1500}px) rotate(${mix(9,-2.5,p1)}deg) scale(${1+.02*(x-K.k)})`);
 show('y73',0);show('ktc',x<K.ag+.3?E(x,w('kitchen','lab')-.1,.35)*(1-IO(x,K.ag-.1,K.ag+.1)):0);const t7=x>=K.ag&&x<K.b+.5?E(x,K.ag+.1,.4)*(1-IO(x,K.b,K.b+.2)):0;show('t73',t7,`translateY(${(1-t7)*-40}px)`);show('t73b',x<K.b+.5?t7*E(x,w('kitchen','soaked')-.1,.3):0);
 const fw=x>=K.b&&x<K.whole+.4?E(x,K.b+.15,.35)*(1-IO(x,K.whole-.05,K.whole+.15)):0;show('few',fw,`translateY(${(1-fw)*-30}px)`);
 // Golgi drawing
 const d1=IO(x,K.whole-.02,K.whole+.42),d2=IO(x,K.n-.1,K.n+.35);show('dg',x>=K.whole-.02&&x<K.n+.36?1:0);wipe('dg',d1,d2);{const k=lin(x,K.whole,K.n+.3);img('igb',1080,mix(-20,-330,k),mix(0,-90,k),mix(1.5,1.72,k))}$('igb').style.transformOrigin='0 0';
 const dl=x>=K.whole&&x<K.n?E(x,K.whole+.35,.35)*(1-IO(x,K.n-.2,K.n)):0;show('dgl',dl,`translateX(${(1-dl)*-300}px)`);show('dgs',dl,`translateX(${(1-dl)*-300}px)`);
 const ne=x>=K.n&&x<K.c+.3?E(x,K.n+.3,.35)*(1-IO(x,K.c-.05,K.c+.15)):0;show('net',ne,`scale(${1+.05*Math.exp(-Math.max(0,x-K.joined)*6)*(x>K.joined?1:0)})`);show('nets',ne);
 // Cajal
 const p2=x>=K.c&&x<K.sep+.6?E(x,K.c,.55):0,o2=IO(x,K.sep-.05,K.sep+.4);show('ph2',p2*(1-lin(o2,.6,1)),`perspective(1600px) translateY(${(1-p2)*1100-o2*1500}px) rotate(${mix(-9,2.2,p2)}deg) scale(${1+.02*(x-K.c)})`);show('cjh',x>=K.c&&x<K.sep+.3?E(x,w('cajal','same')-.1,.35)*(1-IO(x,K.sep-.1,K.sep+.1)):0);
 const e1=IO(x,K.sep-.02,K.sep+.42),e2=IO(x,K.close-.05,K.close+.4);show('dc',x>=K.sep-.02&&x<K.close+.41?1:0);wipe('dc',e1,e2);{const k=lin(x,K.sep,K.close+.4);img('ipk',1080,mix(-300,-220,k),mix(-150,-120,k),mix(1.5,1.36,k))}$('ipk').style.transformOrigin='0 0';
 const el=x>=K.sep&&x<K.close?E(x,K.sep+.3,.35)*(1-IO(x,K.close-.15,K.close)):0;show('dcl',el,`translateX(${(1-el)*-300}px)`);show('dcs',el,`translateX(${(1-el)*-300}px)`);
 const cc=x>=K.close&&x<K.st+.3?E(x,K.close+.25,.35)*(1-IO(x,K.st-.05,K.st+.15)):0;show('cv',cc);show('cvs',cc);
 const ga=x>=K.notj&&x<K.st+.3?E(x,K.notj+.1,.35)*(1-IO(x,K.st-.05,K.st+.12)):0;show('gapl',ga);let l2='';if(ga>0){const p=proj(TIP);D.gapl.style.left='410px';D.gapl.style.top='610px';l2=`M540 755V${mix(755,p[1]-18,ga)}`}$('l2').setAttribute('d',l2);$('l2').style.opacity=ga;
 // lecture card
 const c1=x>=K.st&&x<K.din+.5?E(x,K.st,.6):0,c2=IO(x,K.din-.02,K.din+.35);show('card',c1>0&&c2<1?1:0,`perspective(1800px) translateY(${(1-c1)*1700}px) rotateX(${(1-c1)*-28}deg) rotate(${mix(-5,-1,c1)}deg) scale(${1+.012*(x-K.st)})`);$('hl').style.transform=`scaleX(${IO(x,K.arg-.1,K.arg+.7)})`;
 // synapse
 const f5=x>=K.p&&x<K.gap+.3?E(x,K.p+.2,.35)*(1-IO(x,K.gap-.05,K.gap+.12)):0;show('f50',f5);show('f50b',f5*E(x,w('proof','electron')-.05,.3));
 const n2=x>=K.gap&&x<K.x+.4?E(x,K.nm20-.35,.35)*(1-IO(x,K.cleft-.25,K.cleft-.05)):0;show('n20',n2,`scale(${mix(1.2,1,n2)})`);
 show('cle',x>=K.x&&x<K.right+.3?E(x,K.cleft-.05,.35)*(1-IO(x,K.right-.1,K.right+.08)):0);
 show('rgt',x>=K.right&&x<K.t+.3?E(x,K.right,.35)*(1-IO(x,K.t-.1,K.t+.05)):0);show('scm',syns?.8*E(x,K.p+.4,.4)*(1-IO(x,K.t-.1,K.t)):0);
 let l1='';const la=x>=K.gap&&x<K.t?E(x,K.gap+.1,.4)*(1-IO(x,K.t-.15,K.t)):0;if(la>0){const u=proj(V(0,pre.position.y+14,0))[1],d=proj(V(0,post.position.y-14,0))[1],X=905;l1=`M${X-24} ${u}H${X+24}M${X-24} ${d}H${X+24}M${X} ${u}V${mix(u,d,la)}`}$('l1').setAttribute('d',l1);$('l1').style.opacity=la;
 // twist
 const tw=x>=K.t&&x<K.en+.3?E(x,K.own-.1,.35)*(1-IO(x,K.en-.05,K.en+.12)):0;show('own',tw);
 const ink=paper&&!(x>=K.en)&&!(x>=K.c&&x<K.sep)&&!(x>=K.st&&x<K.t);
 show('pfc',ink?1:0);show('pf',ink&&!(x>K.whole+.3&&x<K.n)&&!(x>K.sep&&x<K.close+.2)?1:0);D.top.style.color=ink?'#1b1c20':'#fff';D.top.style.textShadow=ink?'none':'0 2px 12px rgba(0,0,0,.7)';show('top',(x>K.whole+.1&&x<K.n+.1)||(x>K.sep+.1&&x<K.close+.1)?0:1);
 $('vig').style.opacity=ink||x<K.k||end||din?0:1;
 caps(x,ink);
};
await document.fonts.ready;await Promise.all([900,800,700,600].map(k=>document.fonts.load(k+' 40px BC')));await Promise.all([...document.images].map(i=>i.decode().catch(e=>console.log('IMG',i.src))));
window.READY=1;
