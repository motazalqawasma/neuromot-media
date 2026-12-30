import * as T from 'three';
const $=i=>document.getElementById(i),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,k)=>a+(b-a)*k;
const lin=(t,a,b)=>cl((t-a)/(b-a)),out=x=>1-Math.pow(1-x,4),io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const E=(t,a,d)=>out(lin(t,a,a+d)),IO=(t,a,b)=>io(lin(t,a,b));
const back=x=>{const c=1.4;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const TM=await(await fetch('timing.json')).json();const S={};TM.lines.forEach(l=>S[l.scene]=l);
const w=(s,q,n=0)=>S[s].words.filter(x=>x[0].toLowerCase().includes(q))[n][1];
const DUR=TM.dur;window.DUR=DUR;const s=k=>S[k].start;
const K=window.MARKS={h:0,br:w('hook','brain')-.1,fi:w('hook','it')-.05,old:w('hook','oldest')-.05,a:s('ask')-.15,pa:w('ask','one,'),su:w('ask','two,'),
 b:s('buy')-.15,lux:w('buy','luxor')-.1,nev:w('buy','never')-.1,k:s('book')-.15,sb:w('book','surgery')-.05,c48:w('book','forty')-.05,
 x:s('six')-.18,rip:w('six','ripples')-.1,cop:w('six','melted')-.15,n:s('neck')-.18,out:w('neck','out')-.05,lost:w('neck','lost')-.1,four:w('neck','four'),
 e:s('exam')-.1,cord:w('exam','cord'),all4:w('exam','four')-.05,low:w('exam','lower')-.05,sp:w('exam','spares')-.05,
 t:s('three')-.18,t1:w('three','heal')-.3,t2:w('three','fight')-.35,t3:w('three','cannot')-.35,l:s('last')-.12,l1:w('last','last')-.05,
 en:s('end')-.18,send:w('end','send'),nm:w('end','this',1),end:DUR};
const V=(x,y,z)=>new T.Vector3(x,y,z);let sd=23;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,rr=(a,b)=>a+(b-a)*rnd();
const R=new T.WebGLRenderer({canvas:$('gl'),alpha:true,antialias:true,preserveDrawingBuffer:true,premultipliedAlpha:true});
R.setSize(1080,1920,false);R.setClearColor(0,0);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(28,1080/1920,5,6000);
const blend={transparent:true,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor};
/* brain, real scan surface */
const BU={k:{value:0},tt:{value:0}};const brain=new T.Group(),bi=new T.Group();brain.add(bi);sc.add(brain);bi.rotation.x=-Math.PI/2;bi.position.y=-12;bi.position.z=-18;
for(const n of 'LRC'){const b=await(await fetch(n+'.bin')).arrayBuffer();const [nv,nf]=new Uint32Array(b,0,2);let o=8;const g=new T.BufferGeometry();const f=k=>{const a=new Float32Array(b,o,k);o+=k*4;return a};
 g.setAttribute('position',new T.BufferAttribute(f(nv*3),3));g.setAttribute('normal',new T.BufferAttribute(f(nv*3),3));g.setAttribute('h',new T.BufferAttribute(f(nv),1));g.setIndex(new T.BufferAttribute(new Uint32Array(b,o,nf*3),1));
 bi.add(new T.Mesh(g,new T.ShaderMaterial({uniforms:BU,vertexShader:`attribute float h;varying float H;varying vec3 n,v,p;void main(){H=h;p=position;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);v=cameraPosition-q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,
 fragmentShader:`uniform float k,tt;varying float H;varying vec3 n,v,p;void main(){vec3 N=normalize(n),Q=normalize(v);if(dot(N,Q)<0.)N=-N;vec3 L=normalize(vec3(-.55,.75,.6)),L2=normalize(vec3(.8,.1,.35));float ao=smoothstep(-.8,.55,-H);
 float d=max(dot(N,L),0.),d2=max(dot(N,L2),0.),f=pow(1.-max(dot(N,Q),0.),2.6);
 vec3 g=mix(vec3(.17,.17,.19),vec3(.86,.86,.88),ao)*(.2+.95*d+.25*d2)+f*vec3(.5,.6,.75)*.5;
 float w=sin(p.y*.09+tt*1.6+sin(p.x*.07+tt)*1.5+p.z*.05);
 float s=pow(max(dot(N,normalize(L+Q)),0.),34.),s2=pow(max(dot(N,normalize(L2+Q)),0.),14.);
 vec3 c=vec3(.93,.42,.22)*(.16+.8*d+.35*d2)*(.45+.55*ao)+vec3(1.,.82,.62)*s*.95+vec3(1.,.55,.3)*s2*.35+f*vec3(1.,.62,.36)*.55;
 c+=vec3(1.,.36,.04)*(1.-ao)*(.62+.38*w);
 float e=k*230.-115.;float m=smoothstep(e+7.,e-7.,-p.y);vec3 o=mix(g,c,m);o+=vec3(1.,.72,.3)*exp(-pow((-p.y-e)/6.,2.))*step(.001,k)*step(k,.999);
 gl_FragColor=vec4(pow(o,vec3(.9)),1.);}`})))}
/* spine */
const spine=new T.Group();sc.add(spine);const vb=await(await fetch('vert.bin')).arrayBuffer();const [vv,vf]=new Uint32Array(vb,0,2);const vg=new T.BufferGeometry();vg.setAttribute('position',new T.BufferAttribute(new Float32Array(vb,8,vv*3),3));vg.setAttribute('normal',new T.BufferAttribute(new Float32Array(vb,8+vv*12,vv*3),3));vg.setIndex(new T.BufferAttribute(new Uint32Array(vb,8+vv*24,vf*3),1));
const bone=()=>new T.ShaderMaterial({uniforms:{hot:{value:0}},vertexShader:`varying vec3 n,v;void main(){n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);v=cameraPosition-q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`uniform float hot;varying vec3 n,v;void main(){vec3 N=normalize(n),Q=normalize(v);if(dot(N,Q)<0.)N=-N;vec3 L=normalize(vec3(-.6,.55,.65));float d=max(dot(N,L),0.),f=pow(1.-max(dot(N,Q),0.),2.4),s=pow(max(dot(N,normalize(L+Q)),0.),30.);vec3 b=mix(vec3(.74,.70,.62),vec3(.98,.45,.12),hot);vec3 c=b*(.17+.78*d)+s*.16+f*vec3(.6,.66,.74)*.45;gl_FragColor=vec4(c,1.);}`});
const NVB=18,SP=[];let yy=0;for(let i=0;i<NVB;i++){const k=i/(NVB-1),sz=mix(.62,1.32,Math.pow(k,.9));if(i)yy-=26.5*(sz+SP[i-1].sz)/2;const z=16*Math.sin(k*6.0+.4);SP.push({y:yy,z,sz})}
const MID=yy*.5;SP.forEach(q=>q.y-=MID);SP.forEach((q,i)=>{const dz=(SP[Math.min(i+1,NVB-1)].z-SP[Math.max(0,i-1)].z)/(SP[Math.min(i+1,NVB-1)].y-SP[Math.max(0,i-1)].y);q.rx=Math.atan(dz);q.m=new T.Mesh(vg,bone());q.m.scale.setScalar(q.sz);spine.add(q.m);
 if(i<NVB-1){q.d=new T.Mesh(new T.CylinderGeometry(18.5,18.5,5.6,40),bone());q.d.material.fragmentShader=q.d.material.fragmentShader.replace('vec3(.74,.70,.62)','vec3(.42,.52,.62)');spine.add(q.d)}});
class Mesh0{constructor(){this.p=[];this.n=[];this.d=[];this.u=[];this.i=[]}
 tube(P,r,d0=0,N=7){const b=this.p.length/3;let up=V(.31,.2,.93),d=d0;for(let k=0;k<P.length;k++){const t=(P[Math.min(k+1,P.length-1)]).clone().sub(P[Math.max(0,k-1)]).normalize();
   const a=up.clone().addScaledVector(t,-up.dot(t)).normalize(),c=t.clone().cross(a);up=a;if(k)d+=P[k].distanceTo(P[k-1]);
   for(let j=0;j<N;j++){const q=j/N*6.28318,nn=a.clone().multiplyScalar(Math.cos(q)).addScaledVector(c,Math.sin(q));this.p.push(P[k].x+nn.x*r[k],P[k].y+nn.y*r[k],P[k].z+nn.z*r[k]);this.n.push(nn.x,nn.y,nn.z);this.d.push(d);this.u.push(k/(P.length-1))}
   if(k)for(let j=0;j<N;j++){const e=b+(k-1)*N,j2=(j+1)%N;this.i.push(e+j,e+N+j,e+j2,e+j2,e+N+j,e+N+j2)}}return d}
 geo(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('d',new T.Float32BufferAttribute(this.d,1));g.setAttribute('u',new T.Float32BufferAttribute(this.u,1));g.setIndex(this.i);return g}}


const CUT=4.55; // the neck bone that is out of place sits above this
const nmat=()=>new T.ShaderMaterial({uniforms:{t:{value:0},cut:{value:9},off:{value:0},g:{value:1}},...blend,depthTest:false,vertexShader:`attribute float u;varying float W;varying vec3 n,v;void main(){W=u;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);v=cameraPosition-q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`uniform float t,cut,off,g;varying float W;varying vec3 n,v;void main(){float l=max(dot(normalize(n),normalize(v)),0.);float a=(1.-smoothstep(cut-.004,cut+.004,W))*(1.-off);float p=exp(-pow((fract(W*5.-t*1.7)-.5)*5.,2.));vec3 on=mix(vec3(.93,.50,.10),vec3(1.,.88,.5),p)*(.55+.55*l);vec3 no=vec3(.36,.37,.41)*(.5+.5*l);vec3 c=mix(no,on,a);float o=mix(.72,.95,a)*g;gl_FragColor=vec4(c*o,o);}`});
const cordP=sh=>new T.CatmullRomCurve3(SP.slice(0,15).map((q,i)=>V(0,q.y,q.z-15*q.sz+(i<CUT?sh:0))));let cord=null,cordSh=-99;const cm=nmat(),am=nmat(),lm2=nmat();am.uniforms.cut.value=lm2.uniforms.cut.value=9;
const mkCord=sh=>{if(Math.abs(sh-cordSh)<.05&&cord)return;cordSh=sh;const P=cordP(sh).getPoints(150);const m0=new Mesh0();m0.tube(P,P.map((_,i)=>mix(5.6,4.4,i/150)*(i>135?mix(1,.3,(i-135)/15):1)),0,16);const g=m0.geo();if(cord){cord.geometry.dispose();cord.geometry=g}else{cord=new T.Mesh(g,cm);cord.renderOrder=8;spine.add(cord)}};
const roots=(from,to,mat,len,drop)=>{const m0=new Mesh0();for(let i=from;i<=to;i++)for(const s of[-1,1]){const q=SP[i],o=V(0,q.y,q.z-15*q.sz);const P=new T.CatmullRomCurve3([o,V(s*20*q.sz,q.y-8,q.z-13*q.sz),V(s*len*.6,q.y-drop*.45,q.z-8),V(s*len,q.y-drop,q.z)]).getPoints(26);m0.tube(P,P.map((_,k)=>mix(3,1.7,k/26)),0,10)}const m=new T.Mesh(m0.geo(),mat);m.renderOrder=7;spine.add(m)};
roots(5,8,am,118,34);{const m0=new Mesh0();for(let i=13;i<=17;i++)for(const s of[-1,1]){const q=SP[i],o=V(s*3,SP[13].y+10,SP[13].z-14*SP[13].sz);const P=new T.CatmullRomCurve3([o,V(s*4,q.y+6,q.z-14*q.sz),V(s*32*q.sz,q.y-14,q.z-10*q.sz),V(s*84,q.y-74,q.z)]).getPoints(32);m0.tube(P,P.map((_,k)=>mix(2.8,2,k/32)),0,10)}const m=new T.Mesh(m0.geo(),lm2);m.renderOrder=7;spine.add(m)}
const setCam=(p,l,sh)=>{cam.position.copy(p);cam.lookAt(l);cam.setViewOffset(1080,1920,0,sh,1080,1920)};
const orb=(l,az,el,d,sh=0)=>{const a=az*Math.PI/180,e=el*Math.PI/180;setCam(V(l.x+d*Math.sin(a)*Math.cos(e),l.y+d*Math.sin(e),l.z+d*Math.cos(a)*Math.cos(e)),l,sh)};
const proj=v=>{const p=v.clone().project(cam);return[(p.x+1)*540,(1-p.y)*960]};
/* ---------- DOM ---------- */
const D={};const mk=(p,id,cls,html,st='')=>{const d=document.createElement('div');d.className='a '+cls;d.innerHTML=html;d.style.cssText=st;$(p).append(d);D[id]=d;return d};
const show=(id,o,tr='')=>{const d=D[id];d.style.visibility=o>.004?'visible':'hidden';d.style.opacity=o;d.style.transform=tr};
const SH='text-shadow:0 5px 34px rgba(0,0,0,.85),0 2px 10px rgba(0,0,0,.8)';
mk('back','ph','','<img src=pap.jpg id=il style="position:absolute;left:0;top:0"><div class=l id=nite></div>','inset:0;overflow:hidden;background:#b98f5c');
mk('front','h1','hd sh','The oldest<br><span class=or>“brain”</span>','left:0;width:1080px;text-align:center;top:580px;white-space:nowrap;font-size:255px;line-height:.86;'+SH);
mk('front','h2','hd sh','Egypt, 3,600 years ago','left:0;width:1080px;text-align:center;top:1180px;font-size:104px;white-space:nowrap;'+SH);
mk('front','h3','hd sh','The oldest <span class=or>“brain”</span><br>we have found','left:0;width:1080px;text-align:center;top:150px;font-size:140px;white-space:nowrap;'+SH);
const P1='polygon(0 0,100% 0,100% 80%,0 100%)',P2='polygon(0 20%,100% 0,100% 100%,0 100%)';
mk('mid','pA','','<div class="a hd" id=n1 style="left:70px;top:210px;font-size:560px;line-height:.78">1</div><div class="a hd" style="left:430px;top:330px;font-size:190px">Tell the<br>truth</div>',`left:0;top:0;width:1080px;height:1060px;background:#e6e7ea;color:#1a1b1f;clip-path:${P1}`);
mk('mid','pB','','<div class="a hd" id=n2 style="right:70px;top:290px;font-size:560px;line-height:.78">2</div><div class="a hd" style="left:80px;top:390px;font-size:160px">Give him<br>hope</div>',`left:0;top:850px;width:1080px;height:1070px;background:#26282e;clip-path:${P2}`);
mk('front','wq','hd','You can’t save this patient.','left:70px;top:128px;font-size:76px;color:#1a1b1f;white-space:nowrap');

mk('front','y1','huge sh','1862','top:150px;font-size:480px;'+SH);mk('front','y1b','hd sh','Edwin Smith buys<br>an old scroll in Luxor','left:0;width:1080px;text-align:center;top:560px;font-size:118px;'+SH);
mk('front','nt','hd','Not translated','left:90px;top:960px;width:900px;text-align:center;font-size:160px;padding:26px 0 36px;background:#a3230f;color:#fff;white-space:nowrap');
mk('front','y2','huge sh','1930','top:150px;font-size:480px;'+SH);mk('front','y2b','hd sh','James Breasted<br>publishes the translation','left:0;width:1080px;text-align:center;top:560px;font-size:102px;'+SH);
mk('front','n48','huge sh','48','top:170px;font-size:820px;color:#ff9a3c;'+SH);mk('front','n48b','hd sh','cases in a<br>surgery book','left:0;width:1080px;text-align:center;top:900px;font-size:170px;'+SH);
mk('front','c6','hd sh','Case 6','left:0;width:1080px;text-align:center;top:150px;font-size:230px');mk('front','c6b','hd sh','<span class=or>like melted copper</span>','left:0;width:1080px;text-align:center;top:370px;font-size:124px;white-space:nowrap');
mk('front','c31','hd sh','Case 31','left:60px;top:150px;font-size:210px');mk('front','c31b','hd sh','<span class=or>out of place</span>','left:60px;top:365px;font-size:104px');
mk('front','eh','hd sh','For your exam','left:60px;top:150px;font-size:150px;white-space:nowrap');
mk('front','la','hd','Arms','font-size:112px;padding:12px 30px 20px');mk('front','ll','hd','Legs','font-size:112px;padding:12px 30px 20px');
mk('front','lz','hd','cord injury','font-size:74px;padding:8px 22px 14px;background:#c8321a;color:#fff;white-space:nowrap');
mk('front','scm','tag sh','Schematic','left:0;width:1080px;text-align:center;top:1560px;font-size:34px');
mk('mid','ex','','','left:60px;top:170px;width:960px');D.ex.innerHTML=[['I can heal this','#e6e7ea','#1b1c20'],['I will fight this','#ff9a3c','#1b1c20'],['It cannot be healed','#a3230f','#fff']].map((r,i)=>`<div class="a hd" style="left:0;top:${i*370}px;width:960px;height:330px;background:${r[1]};color:${r[2]};font-size:122px;display:flex;align-items:center;justify-content:center;white-space:nowrap;box-shadow:0 30px 60px rgba(0,0,0,.45)">${r[0]}</div>`).join('');const RW=[...D.ex.children];
mk('front','l31','hd','Case 31','right:90px;top:820px;font-size:110px;padding:10px 30px 20px;background:#1b1c20;color:#ff9a3c');
mk('front','cr','tag','Edwin Smith Papyrus. Photo: Jeff Dahl, public domain','left:0;width:1080px;text-align:center;top:1560px;font-size:34px;color:#fff;'+SH);
mk('front','src','tag','Sources: van Middendorp et al., Eur Spine J 2010, doi:10.1007/s00586-010-1523-6. Chudler, University of Washington, The Edwin Smith Surgical Papyrus. Breasted, The Edwin Smith Surgical Papyrus, 1930. Photo: Jeff Dahl, Wikimedia Commons, public domain. Brain surface: FreeSurfer fsaverage. 3D scenes are schematic. For education, not medical advice.','left:70px;top:860px;width:940px;padding:34px 36px;background:rgba(20,21,25,.92);font-size:38px;font-weight:600;line-height:1.22;text-align:center');
mk('front','nmx','hd sh','#NeuroMot','left:0;width:1080px;text-align:center;top:580px;font-size:200px;'+SH);
mk('front','top','tag','<span style="font-weight:800">#NeuroMot</span><span class=a style="right:0;top:0;white-space:nowrap;opacity:.9">Brain Story 19</span>','left:70px;top:62px;width:940px;font-size:42px');
/* captions */
const CH=[];TM.lines.forEach(l=>{let c=[];const fl=()=>{if(c.length)CH.push({s:c[0][1],e:c[c.length-1][2],w:c});c=[]};l.words.forEach(x=>{const len=c.reduce((q,y)=>q+y[0].length+1,0);if(len+x[0].length>21)fl();c.push(x);if(/[.,?!]$/.test(x[0]))fl()});fl()});
CH.forEach((c,i)=>{c.x=i<CH.length-1?Math.min(CH[i+1].s,c.e+.45):c.e+.3});let lastCap='';
const caps=(x,ink)=>{const no=x>=K.nm-.05||x<K.fi||(x>=K.a&&x<K.b)||x>=K.en;const c=no?null:CH.find(c=>x>=c.s-.04&&x<c.x-.04);$('cap').className='a'+(ink?' ink':'');const h=c?c.w.map(q=>`<span style="color:${x>=q[1]-.04&&x<q[2]+.02?(ink?'#c4500a':'#ff9a3c'):(ink?'#1b1c20':'#fff')}">${q[0]}</span>`).join(''):'';if(h!==lastCap)$('cap').innerHTML=lastCap=h;if(c)$('cap').style.transform=`scale(${mix(.93,1,E(x,c.s-.04,.16))})`};


const pap=(cx,cy,z)=>{const W=1920*z,H=1471*z;const i=$('il');i.style.width=W+'px';i.style.transform=`translate(${540-cx*W}px,${960-cy*H}px)`};
window.frame=x=>{
 const loop=lin(x,DUR-.4,DUR-.04),end=x>=K.en,vis=(a,b,d=.35,e=.18)=>x>=a&&x<b+.02?E(x,a,d)*(1-IO(x,b-e,b)):0;
 BU.tt.value=x;$('paper').style.visibility='hidden';
 /* papyrus */
 const pH=x<K.a+.4,pB=x>=K.b-.1&&x<K.x+.4,pT=x>=K.t-.05&&x<K.en+.5,pE=x>=K.nm-.1;
 let po=0,n=.2;
 if(pH){po=1;const k=lin(x,0,K.a);pap(mix(.24,.34,k),mix(.42,.5,k),mix(1.62,1.5,k));n=mix(.18,.62,IO(x,K.br-.1,K.br+.5))}
 else if(pB){po=E(x,K.b-.1,.35)*(1-IO(x,K.x-.02,K.x+.35));const k=lin(x,K.b,K.k),q=lin(x,K.k,K.x);x<K.k?pap(mix(.72,.30,io(k)),.5,1.55):pap(mix(.30,.5,io(cl(q*1.6))),mix(.5,.36,q),mix(1.55,2.3,io(cl(q*1.3))));n=.42}
 else if(pT){po=E(x,K.t-.05,.4);const k=lin(x,K.t,K.en);pap(mix(.7,.62,k),.5,1.7);n=.5}
 if(pE){po=1;const k=lin(x,K.nm,DUR);pap(mix(.30,.24,k),mix(.46,.42,k),1.62);n=mix(.62,.18,loop)}
 show('ph',po);$('nite').style.background=`linear-gradient(180deg,rgba(18,13,8,${n+.18}),rgba(18,13,8,${n}) 30%,rgba(18,13,8,${n}) 60%,rgba(14,10,6,${Math.min(.95,n+.3)}))`;
 const hp=pH?1-IO(x,K.br-.15,K.br+.1):loop;show('h1',hp,`scale(${1+(pH?.022*x:0)})`);show('h2',hp);show('h3',vis(K.old,K.a,.3,.12));
 show('cr',Math.max(vis(K.b+.3,K.x),hp*(pH?E(x,.3,.3):0))*.9);
 /* 3D */
 const bH=x>=K.br-.05&&x<K.a+.3,bS=x>=K.x-.02&&x<K.n+.1,sp=x>=K.n&&x<K.t+.2;$('gl').style.visibility=bH||bS||sp?'visible':'hidden';brain.visible=bH||bS;spine.visible=sp;
 if(bH){BU.k.value=1;const k=E(x,K.br-.05,.6);brain.scale.setScalar(Math.max(.01,k));orb(V(0,0,0),mix(-150,-62,lin(x,K.br,K.a))-60*(1-k),14,520,20);R.render(sc,cam);$('gl').style.opacity=1-IO(x,K.a-.05,K.a+.25)}
 if(bS){brain.scale.setScalar(1);BU.k.value=lin(x,K.rip-.45,K.cop+.45);const k=lin(x,K.x,K.n);orb(V(0,0,0),mix(-70,40,k)-30,mix(8,24,k),mix(520,450,io(k)),-130);R.render(sc,cam);$('gl').style.opacity=E(x,K.x,.4)*(1-IO(x,K.n-.12,K.n+.05))}
 if(sp){
  const o=x<K.low?IO(x,K.out-.1,K.out+.4):1-IO(x,K.low-.05,K.low+.4),sh=15*o;mkCord(sh);
  SP.forEach((q,i)=>{const up=i<CUT;q.m.position.set(0,q.y,q.z+(up?sh:0));q.m.rotation.x=q.rx+(up?.05*o:0);q.m.material.uniforms.hot.value=(i==4?.85*o:0)+(i==12?.85*IO(x,K.low+.1,K.low+.5):0);
   if(q.d){const nx=SP[i+1],b=(q.y+nx.y)/2;q.d.position.set(0,b,(q.z+nx.z)/2+10*q.sz+(i<4?sh:i==4?sh*.5:0));q.d.rotation.x=q.rx;q.d.scale.set(q.sz,q.sz*1.1,q.sz*.8)}});
  const lowk=IO(x,K.low+.1,K.low+.5),hi=x<K.low+.1?IO(x,K.lost-.1,K.lost+.35):1-lowk;
  for(const m of[cm,am,lm2]){m.uniforms.t.value=x}
  cm.uniforms.cut.value=x<K.low+.1?mix(1.05,.30,hi):mix(.30,.86,lowk);am.uniforms.off.value=hi;lm2.uniforms.off.value=x<K.low+.1?hi:1;
  const k1=IO(x,K.lost-.35,K.lost+.55),k=lin(x,K.n,K.t);const c=V(0,mix(SP[5].y+6,0,k1),0);orb(c,mix(58,38,lin(x,K.n,K.lost))-22*k1+16*lin(x,K.e,K.t),mix(4,3,k),mix(400,1560,k1),mix(-60,30,k1));
  R.render(sc,cam);$('gl').style.opacity=E(x,K.n+.03,.3)*(1-IO(x,K.t-.12,K.t+.08));
  const lab=vis(K.lost+.3,K.t,.35,.15),A=proj(V(-118,SP[6].y-30,0)),Lg=proj(V(-84,SP[14].y-24,0));
  const st=(id,p,off)=>{const d=D[id];d.style.left='64px';d.style.top=(p[1]-80)+'px';d.style.background=off>.5?'#3b3d44':'#ff9a3c';d.style.color=off>.5?'#9a9da6':'#1b1c20';d.style.textDecoration=off>.5?'line-through':'none'};
  st('la',A,hi);st('ll',Lg,x<K.low+.1?hi:1);show('la',lab,`scale(${1+.12*Math.exp(-Math.max(0,x-K.sp)*5)*(x>=K.sp?1:0)})`);show('ll',lab);
  const zp=proj(V(30,x<K.low+.1?SP[4].y-6:SP[12].y,20));D.lz.style.right='56px';D.lz.style.top=(zp[1]-60)+'px';D.lz.textContent=x<K.low+.1?'neck':'lower down';show('lz',x<K.low?vis(K.lost+.4,K.low+.05,.3,.1):vis(K.low+.2,K.t,.3,.15));
  $('l2').setAttribute('d',`M${zp[0]+8} ${zp[1]}H${1080-56-(x<K.low+.1?150:330)}`);$('l2').style.opacity=D.lz.style.opacity;
 }else{show('la',0);show('ll',0);show('lz',0);$('l2').style.opacity=0}
 /* question */
 const ia=x<K.b+.6?E(x,K.a,.45):end?E(x,K.en,.45):0,oa=x<K.b+.6?IO(x,K.b-.02,K.b+.45):end?IO(x,K.nm-.1,K.nm+.3):1;const v=ia>0&&oa<1?1:0;
 show('pA',v,`translate(${-1100*(1-ia)}px,${-1150*oa}px)`);show('pB',v,`translate(${1100*(1-ia)}px,${1180*oa}px)`);show('wq',v*(1-oa),`translateX(${-1100*(1-ia)}px)`);
 const h1=x>=K.pa&&x<K.su,h2=x>=K.su&&x<K.b+.6;const dr=x<K.b+.6?x-K.a:x-K.en,pu=a=>1+.14*Math.exp(-Math.max(0,x-a)*5)*(x>=a?1:0);
 $('n1').style.transform=`scale(${(1+.018*dr)*(end?pu(w('end','one')):pu(K.pa))})`;$('n2').style.transform=`scale(${(1+.018*dr)*(end?pu(w('end','two')):pu(K.su))})`;D.pA.children[1].style.transform=`translateX(${dr*7}px)`;D.pB.children[1].style.transform=`translateX(${dr*6}px)`;
 $('n1').style.color=h1||end?'#d96b0b':'';$('n2').style.color=h2||end?'#ff9a3c':'';D.pA.style.filter=h2?'brightness(.78)':'none';D.pB.style.filter=h1?'brightness(.72)':'none';
 /* scroll history */
 show('y1',vis(K.b+.1,K.k));show('y1b',vis(K.b+.7,K.k));show('nt',vis(K.nev,K.k,.25),`scale(${mix(1.5,1,E(x,K.nev,.28))}) rotate(-4deg)`);
 show('y2',vis(K.k+.1,K.sb));show('y2b',vis(K.k+.6,K.sb));const ck=cl(lin(x,K.c48-.5,K.c48+.3));D.n48.textContent=Math.round(48*out(ck));show('n48',vis(K.sb+.5,K.x,.3));show('n48b',vis(K.sb,K.x,.35));
 /* cases */
 show('c6',vis(K.x+.1,K.n));show('c6b',vis(K.cop-.1,K.n,.3));show('c31',vis(K.n+.1,K.e+.05));show('c31b',vis(K.out,K.lost+.2));show('eh',vis(K.e+.1,K.t));show('scm',.8*vis(K.n+.4,K.t));
 /* three answers */
 const x3=x>=K.t&&x<K.en+.4?1:0;show('ex',x3?1-IO(x,K.en-.05,K.en+.25):0);if(x3)[K.t1,K.t2,K.t3].forEach((a,i)=>{const k=E(x,a,.4),dm=x>=K.l&&i<2?IO(x,K.l,K.l+.3)*.78:0;RW[i].style.opacity=cl(k*2)*(1-dm);RW[i].style.transform=`translateX(${(1-k)*(i%2?900:-900)}px) scale(${i==2&&x>=K.l1?1+.05*Math.exp(-(x-K.l1)*5):1})`});
 show('l31',vis(K.l+.1,K.en,.3,.12),`rotate(-4deg) scale(${mix(1.4,1,E(x,K.l+.1,.3))})`);
 const so=pE?E(x,K.nm+.05,.3)*(1-loop):0;show('src',so);show('nmx',so);
 D.top.style.textShadow='0 2px 12px rgba(0,0,0,.8)';show('top',v&&ia>.3&&oa<.6?0:1);$('vig').style.opacity=po>.5||v?0:.9;caps(x,false);
};
const sv=document.createElementNS('http://www.w3.org/2000/svg','svg');sv.setAttribute('width',1080);sv.setAttribute('height',1920);sv.style.cssText='position:absolute;left:0;top:0';sv.innerHTML='<path id=l2 fill=none stroke=#c8321a stroke-width=6 />';$('front').prepend(sv);
await document.fonts.ready;await Promise.all([900,800,700,600].map(k=>document.fonts.load(k+' 40px BC')));await Promise.all([...document.images].map(i=>i.decode().catch(e=>console.log('IMG',i.src))));
window.READY=1;
