import * as T from 'three';
const $=i=>document.getElementById(i),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,k)=>a+(b-a)*k;
const lin=(t,a,b)=>cl((t-a)/(b-a)),out=x=>1-Math.pow(1-x,4),io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const E=(t,a,d)=>out(lin(t,a,a+d)),IO=(t,a,b)=>io(lin(t,a,b));
const back=x=>{const c=1.4;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const TM=await(await fetch('timing.json')).json();const S={};TM.lines.forEach(l=>S[l.scene]=l);
const w=(s,q,n=0)=>S[s].words.filter(x=>x[0].toLowerCase().includes(q))[n][1];
const DUR=TM.dur;window.DUR=DUR;const s=k=>S[k].start;
const K=window.MARKS={h:0,now:w('hook','now')-.08,nm0:w('hook','name'),a:s('ask')-.15,pa:w('ask','one,'),su:w('ask','two,'),
 f:s('fail')-.15,ref:w('fail','turned')-.05,his:w('fail','historians')-.08,gr:w('fail','grudge')-.1,
 o:s('watch')-.15,y96:w('watch','eighteen')-.1,l28:w('watch','twenty')-.05,
 t:s('test')-.18,str:w('test','stroke')-.05,toe:w('test','toes'),d:s('down')-.15,dn:w('down','down')-.25,
 u:s('up')-.1,up:w('up','up')-.05,look:w('up','look')-.1,br:w('up','brain')-.05,sp:w('up','spinal')-.05,
 b:s('baby')-.15,b2:w('baby','two')-.3,sv:w('baby','save')-.05,tw:s('twist')-.15,all:w('twist','now')-.05,
 en:s('end')-.18,send:w('end','send'),nm:w('end','this',1),end:DUR};
const V=(x,y,z)=>new T.Vector3(x,y,z);let sd=23;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,rr=(a,b)=>a+(b-a)*rnd();
const R=new T.WebGLRenderer({canvas:$('gl'),alpha:true,antialias:true,preserveDrawingBuffer:true,premultipliedAlpha:true});
R.setSize(1080,1920,false);R.setClearColor(0,0);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(28,1080/1920,5,6000);
const blend={transparent:true,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor};
const load=async(fn,hs)=>{const b=await(await fetch(fn)).arrayBuffer();const [nv,nf]=new Uint32Array(b,0,2);let o=8;const g=new T.BufferGeometry();const f=k=>{const a=new Float32Array(b,o,k);o+=k*4;return a};g.setAttribute('position',new T.BufferAttribute(f(nv*3),3));g.setAttribute('normal',new T.BufferAttribute(f(nv*3),3));if(hs)g.setAttribute('h',new T.BufferAttribute(f(nv),1));g.setIndex(new T.BufferAttribute(new Uint32Array(b,o,nf*3),1));return g};
const NV=`varying vec3 n,v,p;void main(){p=position;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);v=cameraPosition-q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`;
/* foot, carved like a gray statue */
const stone=()=>new T.ShaderMaterial({side:T.DoubleSide,uniforms:{hot:{value:0}},vertexShader:NV,fragmentShader:`uniform float hot;varying vec3 n,v,p;float h(vec3 a){return fract(sin(dot(floor(a),vec3(12.9,78.2,37.7)))*43758.5);}
void main(){vec3 N=normalize(n),Q=normalize(v);if(dot(N,Q)<0.)N=-N;vec3 L=normalize(vec3(-.55,.65,.7)),L2=normalize(vec3(.85,-.15,.3));float d=max(dot(N,L),0.),d2=max(dot(N,L2),0.),f=pow(1.-max(dot(N,Q),0.),2.6);
float ve=sin(p.x*.05+p.y*.035+2.2*sin(p.y*.03+p.z*.05))*.5+.5;vec3 b=mix(vec3(.80,.80,.81),vec3(.62,.63,.66),pow(ve,6.)*.7)+(h(p*1.6)-.5)*.02;
b=mix(b,vec3(1.,.50,.14),hot);vec3 c=b*(.15+.86*d*(.6+.4*d)+.20*d2)+pow(max(dot(N,normalize(L+Q)),0.),26.)*.20+f*vec3(.55,.63,.74)*.42;gl_FragColor=vec4(pow(c,vec3(.94)),1.);}`});
const foot=new T.Group();sc.add(foot);const fm=new T.Mesh(await load('foot.bin'),stone());foot.add(fm);
const TB=[[29,71,3],[11,75,3],[-7,71,3],[-22,63,3],[-35,53,3]],toes=[];for(let i=0;i<5;i++){const g=new T.Group();g.position.set(...TB[i]);g.add(new T.Mesh(await load(`toe${i}.bin`),stone()));foot.add(g);toes.push(g)}
class Mesh0{constructor(){this.p=[];this.n=[];this.d=[];this.u=[];this.i=[]}
 tube(P,r,d0=0,N=7){const b=this.p.length/3;let up=V(.31,.2,.93),d=d0;for(let k=0;k<P.length;k++){const t=(P[Math.min(k+1,P.length-1)]).clone().sub(P[Math.max(0,k-1)]).normalize();
   const a=up.clone().addScaledVector(t,-up.dot(t)).normalize(),c=t.clone().cross(a);up=a;if(k)d+=P[k].distanceTo(P[k-1]);
   for(let j=0;j<N;j++){const q=j/N*6.28318,nn=a.clone().multiplyScalar(Math.cos(q)).addScaledVector(c,Math.sin(q));this.p.push(P[k].x+nn.x*r[k],P[k].y+nn.y*r[k],P[k].z+nn.z*r[k]);this.n.push(nn.x,nn.y,nn.z);this.d.push(d);this.u.push(k/(P.length-1))}
   if(k)for(let j=0;j<N;j++){const e=b+(k-1)*N,j2=(j+1)%N;this.i.push(e+j,e+N+j,e+j2,e+j2,e+N+j,e+N+j2)}}return d}
 geo(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('d',new T.Float32BufferAttribute(this.d,1));g.setAttribute('u',new T.Float32BufferAttribute(this.u,1));g.setIndex(this.i);return g}}



const PA=(await(await fetch('path.json')).json()).map(q=>V(q[0],q[1],q[2]+1.6));
const glow=()=>new T.ShaderMaterial({side:T.DoubleSide,uniforms:{g:{value:0},t:{value:0},c:{value:new T.Color(1,.5,.1)},off:{value:0}},...blend,vertexShader:`attribute float u;varying float W;varying vec3 n,v;void main(){W=u;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);v=cameraPosition-q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`uniform float g,t,off;uniform vec3 c;varying float W;varying vec3 n,v;void main(){if(W>g)discard;float l=abs(dot(normalize(n),normalize(v)));float p=exp(-pow((fract(W*3.-t*1.5)-.5)*5.,2.))*step(.001,t);vec3 k=mix(c,vec3(1.,.9,.6),p*.8+pow(abs(l),4.)*.35);k=mix(k,vec3(.38,.39,.43),off);gl_FragColor=vec4(k*(.6+.5*l),1.);}`});
const pm=glow();{const cv=new T.CatmullRomCurve3(PA);const P=cv.getPoints(160);const m0=new Mesh0();m0.tube(P,P.map(()=>3.3),0,12);const m=new T.Mesh(m0.geo(),pm);foot.add(m)}
const CV=new T.CatmullRomCurve3(PA);
const stick=new T.Group();{const m0=new Mesh0(),P=[];for(let i=0;i<=40;i++)P.push(V(0,0,i*4.4));m0.tube(P,P.map((_,i)=>i<3?1.2+i*.7:i>38?2:mix(3.2,5.4,i/40)),0,24);const g=m0.geo();const m=new T.Mesh(g,stone());stick.add(m);foot.add(stick)}
/* brain, spine and nerve for the wiring view */
const BU={k:{value:0},tt:{value:0},hit:{value:0}};const wire=new T.Group();sc.add(wire);const bi=new T.Group(),bg=new T.Group();bg.add(bi);bi.rotation.x=-Math.PI/2;bi.position.set(0,-12,-18);bg.scale.setScalar(.72);bg.position.y=158;wire.add(bg);
for(const n of 'LRC'){bi.add(new T.Mesh(await load(n+'.bin',1),new T.ShaderMaterial({uniforms:BU,vertexShader:`attribute float h;varying float H;varying vec3 n,v,p;void main(){H=h;p=position;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);v=cameraPosition-q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`uniform float hit;varying float H;varying vec3 n,v,p;void main(){vec3 N=normalize(n),Q=normalize(v);if(dot(N,Q)<0.)N=-N;vec3 L=normalize(vec3(-.55,.75,.6));float ao=smoothstep(-.8,.55,-H),d=max(dot(N,L),0.),f=pow(1.-max(dot(N,Q),0.),2.6);vec3 g=mix(vec3(.17,.17,.19),vec3(.86,.86,.88),ao)*(.2+.95*d)+f*vec3(.5,.6,.75)*.5;float D=length(p-vec3(34.,-20.,62.));float a=exp(-D*D/900.);g=mix(g,vec3(.95,.16,.07)*(.45+.8*d),a*hit);gl_FragColor=vec4(pow(g,vec3(.9)),1.);}`})))}
const vg=await load('vert.bin');const VS=[];for(let i=0;i<9;i++){const m=new T.Mesh(vg,stone());const z=5*Math.sin(i*.7);m.scale.setScalar(.46);m.position.set(0,66-i*15.5,z);wire.add(m);VS.push(m)}
const cg=glow();cg.depthTest=false;{const P=new T.CatmullRomCurve3([V(8,150,46),V(3,108,10),V(0,74,-4),...VS.map(m=>V(0,m.position.y,m.position.z-6)),V(6,-82,0),V(26,-112,6),V(38,-150,10)]).getPoints(170);const m0=new Mesh0();m0.tube(P,P.map((_,i)=>i<120?2.6:1.9),0,14);const m=new T.Mesh(m0.geo(),cg);m.renderOrder=9;wire.add(m)}
const setCam=(p,l,sh)=>{cam.position.copy(p);cam.lookAt(l);cam.setViewOffset(1080,1920,0,sh,1080,1920)};
const orb=(l,az,el,d,sh=0)=>{const a=az*Math.PI/180,e=el*Math.PI/180;setCam(V(l.x+d*Math.sin(a)*Math.cos(e),l.y+d*Math.sin(e),l.z+d*Math.cos(a)*Math.cos(e)),l,sh)};
const proj=v=>{const p=v.clone().project(cam);return[(p.x+1)*540,(1-p.y)*960]};
const Q0=new T.Quaternion(),Q1=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(V(0,0,1),V(-1,0,0),V(0,-1,0)));
const pose=(big,oth,fan)=>toes.forEach((g,i)=>{g.rotation.set((i?oth*(1-.08*i):big),0,i?fan*(i-1.2)*.11:-fan*.05)});
/* ---------- DOM ---------- */
const D={};const mk=(p,id,cls,html,st='')=>{const d=document.createElement('div');d.className='a '+cls;d.innerHTML=html;d.style.cssText=st;$(p).append(d);D[id]=d;return d};
const show=(id,o,tr='')=>{const d=D[id];d.style.visibility=o>.004?'visible':'hidden';d.style.opacity=o;d.style.transform=tr};
const SH='text-shadow:0 5px 34px rgba(0,0,0,.85),0 2px 10px rgba(0,0,0,.8)',C='left:0;width:1080px;text-align:center;white-space:nowrap;';
mk('back','ph','','<img src=bab.jpg id=il style="position:absolute;left:0;top:0;filter:grayscale(1) contrast(1.06)"><div class=l id=nite></div>','inset:0;overflow:hidden;background:#1a1b20');
mk('back','pt','','<img src=pit.jpg id=ip style="position:absolute;left:0;top:0;filter:grayscale(.8)"><div class=l style="background:linear-gradient(180deg,rgba(16,17,21,.78),rgba(16,17,21,.45) 45%,rgba(16,17,21,.85))"></div>','inset:0;overflow:hidden;background:#1a1b20');
mk('front','h1','hd sh','He failed<br>his exam',C+'top:1010px;font-size:250px;line-height:.88;'+SH);
mk('front','h2','hd sh','<span class=or>Babinski</span>',C+'top:1080px;font-size:285px;'+SH);
mk('front','rd','hd','FAILED',C+'left:190px;width:700px;top:180px;font-size:200px;line-height:1;padding:10px 0 24px;border:14px solid #d3301a;color:#ff5a3c;background:rgba(20,21,25,.6)');
const P1='polygon(0 0,100% 0,100% 80%,0 100%)',P2='polygon(0 20%,100% 0,100% 100%,0 100%)';
mk('mid','pA','','<div class="a hd" id=n1 style="left:70px;top:210px;font-size:560px;line-height:.78">1</div><div class="a hd" style="left:430px;top:330px;font-size:150px">Pass, be<br>forgotten</div>',`left:0;top:0;width:1080px;height:1060px;background:#e6e7ea;color:#1a1b1f;clip-path:${P1}`);
mk('mid','pB','','<div class="a hd" id=n2 style="right:70px;top:290px;font-size:560px;line-height:.78">2</div><div class="a hd" style="left:80px;top:390px;font-size:116px">Fail, be<br>remembered</div>',`left:0;top:850px;width:1080px;height:1070px;background:#26282e;clip-path:${P2}`);
mk('front','wq','hd','Which life do you pick?','left:70px;top:128px;font-size:76px;color:#1a1b1f;white-space:nowrap');


mk('mid','pr','print','<img src=bab.jpg style="width:696px;height:780px;object-fit:cover;object-position:50% 12%;display:block;filter:grayscale(1)"><div style="color:#1b1c20;font-weight:700;font-size:50px;padding:18px 4px 4px;line-height:1.05">Joseph Babinski</div><div style="color:#5b5d64;font-weight:600;font-size:29px;padding:0 4px 20px">Photo: Eugène Pirou, public domain</div>','left:170px;top:420px;width:740px');
mk('front','y92','hd sh','Paris, <span class=or>1892</span>',C+'top:160px;font-size:220px');
mk('front','ref','hd','Turned down',C+'left:110px;width:860px;top:900px;font-size:170px;padding:14px 0 30px;background:#a3230f;color:#fff');
mk('front','gru','hd sh','A <span class=or>grudge</span>?',C+'top:160px;font-size:250px');
mk('front','y96','huge sh','1896',C+'top:150px;font-size:460px;'+SH);
mk('front','l28','hd sh','<span class=or>28 lines</span> about toes',C+'top:545px;font-size:118px;'+SH);
mk('front','ln','',Array.from({length:28},(_,i)=>`<div class=a style="left:0;top:${i*19}px;height:9px;width:${i%7==6?380:rr(640,720)}px;background:#e9e4d8;transform-origin:0 0"></div>`).join(''),'left:180px;top:740px;width:720px;height:540px');const LN=[...D.ln.children];
mk('front','ptc','tag','Hôpital de la Pitié, 1898. Photo: Eugène Atget, public domain',C+'top:1560px;font-size:34px;'+SH);
mk('front','ts','hd sh','Stroke the<br><span class=or>outer sole</span>','left:60px;top:150px;font-size:180px;line-height:.9');
mk('front','nd','hd sh','Healthy adult',C+'top:150px;font-size:180px');mk('front','nd2','hd','Toe goes down',C+'left:140px;width:800px;top:360px;font-size:120px;padding:10px 0 22px;background:#e6e7ea;color:#1b1c20');
mk('front','bs','hd sh','<span class=or>Babinski sign</span>',C+'top:150px;font-size:180px');mk('front','bs2','hd','Toe goes up',C+'left:180px;width:720px;top:360px;font-size:120px;padding:10px 0 22px;background:#ff9a3c;color:#1b1c20');
mk('front','lk','hd sh','Look for damage',C+'top:140px;font-size:150px');mk('front','lb','hd','Brain','left:60px;top:560px;font-size:110px;padding:8px 28px 18px;background:#c8321a;color:#fff');mk('front','ls','hd','Spinal<br>cord','right:60px;top:850px;font-size:110px;padding:8px 28px 18px;background:#c8321a;color:#fff');
mk('front','scm','tag sh','Schematic',C+'top:1560px;font-size:34px');
mk('mid','ex','card','<div class=hd style="font-size:92px;color:#5b5d64">For your exam</div>','left:60px;top:190px;width:960px;height:1130px;padding:46px 50px;box-shadow:0 60px 120px rgba(0,0,0,.6)');
const RW=[['Baby, up to about 2','Toe up = normal','#e0a45c','#1b1c20',K.b+.35],['Adult','Toe up = look for<br>brain or cord damage','#26282e','#fff',K.sv]];RW.forEach((r,i)=>{const d=document.createElement('div');d.className='a hd';d.style.cssText=`left:50px;width:860px;top:${190+i*460}px;height:420px;background:${r[2]};color:${r[3]};padding:44px 46px`;d.innerHTML=`<div style="font-size:78px;opacity:.85;margin-bottom:26px">${r[0]}</div><div style="font-size:${i?92:124}px;line-height:.95">${r[1]}</div>`;D.ex.append(d);r.e=d});
mk('front','t1','hd sh','He failed one exam.',C+'top:1080px;font-size:128px;'+SH);mk('front','t2','hd sh','Now he is<br><span class=or>in all of yours.</span>',C+'top:1060px;font-size:166px;line-height:.92;'+SH);
mk('front','src','tag','Sources: Estañol et al., Neurol India 2007, doi:10.4103/0028-3886.37090. Gasecki and Hachinski, Can J Neurol Sci 1996, doi:10.1017/s0317167100039226. Académie nationale de médecine. StatPearls, Babinski Reflex, NBK519009. Photos: E. Pirou and E. Atget, public domain. Brain surface: FreeSurfer fsaverage. 3D scenes are schematic. For education, not medical advice.','left:70px;top:900px;width:940px;padding:34px 36px;background:rgba(20,21,25,.92);font-size:37px;font-weight:600;line-height:1.22;text-align:center');
mk('front','nmx','hd sh','#NeuroMot',C+'top:620px;font-size:200px;'+SH);
mk('front','top','tag','<span style="font-weight:800">#NeuroMot</span><span class=a style="right:0;top:0;white-space:nowrap;opacity:.9">Brain Story 20</span>','left:70px;top:62px;width:940px;font-size:42px');
/* captions */
const CH=[];TM.lines.forEach(l=>{let c=[];const fl=()=>{if(c.length)CH.push({s:c[0][1],e:c[c.length-1][2],w:c});c=[]};l.words.forEach(x=>{const len=c.reduce((q,y)=>q+y[0].length+1,0);if(len+x[0].length>21)fl();c.push(x);if(/[.,?!]$/.test(x[0]))fl()});fl()});
CH.forEach((c,i)=>{c.x=i<CH.length-1?Math.min(CH[i+1].s,c.e+.45):c.e+.3});let lastCap='';
const caps=(x,ink)=>{const no=x>=K.nm-.05||x<K.now||(x>=K.a&&x<K.f)||x>=K.en;const c=no?null:CH.find(c=>x>=c.s-.04&&x<c.x-.04);$('cap').className='a'+(ink?' ink':'');const h=c?c.w.map(q=>`<span style="color:${x>=q[1]-.04&&x<q[2]+.02?(ink?'#c4500a':'#ff9a3c'):(ink?'#1b1c20':'#fff')}">${q[0]}</span>`).join(''):'';if(h!==lastCap)$('cap').innerHTML=lastCap=h;if(c)$('cap').style.transform=`scale(${mix(.93,1,E(x,c.s-.04,.16))})`};



const FR=window.FR={cx:.5,cy:.36,w:1500};
const port=(z,dy=0)=>{const im=$('il'),W=FR.w*z,H=W*im.naturalHeight/im.naturalWidth;im.style.width=W+'px';im.style.transform=`translate(${540-FR.cx*W}px,${700+dy-FR.cy*H}px)`};
window.frame=x=>{
 const loop=lin(x,DUR-.4,DUR-.04),end=x>=K.en,vis=(a,b,d=.35,e=.18)=>x>=a&&x<b+.02?E(x,a,d)*(1-IO(x,b-e,b)):0;$('paper').style.visibility='hidden';
 /* portrait */
 const pH=x<K.a+.4,pT=x>=K.tw-.05&&x<K.en+.5,pE=x>=K.nm-.1;let po=0,n=.2;
 if(pH){po=1;port(mix(1,1.05,lin(x,0,K.now))+.13*E(x,K.now,.35)+.03*lin(x,K.now,K.a));n=mix(.34,.12,E(x,K.now,.3))}
 else if(pT){po=E(x,K.tw-.05,.4);port(1.12+.05*lin(x,K.tw,K.all)+.1*E(x,K.all,.3)+.03*lin(x,K.all,K.en));n=mix(.4,.14,E(x,K.all,.3))}
 if(pE){po=1;port(mix(1.05,1,lin(x,K.nm,DUR)));n=mix(.7,.34,loop)}
 show('ph',po);$('nite').style.background=`linear-gradient(180deg,rgba(16,18,24,${n+.1}),rgba(16,18,24,${n}) 35%,rgba(12,13,18,${Math.min(.94,n+.62)}) 78%)`;
 const hp=pH?1-IO(x,K.now-.12,K.now+.06):loop;show('h1',hp);show('rd',hp*(pH?1:1),`rotate(-6deg) scale(${pH?1+.02*x:1})`);
 show('h2',vis(K.nm0-.25,K.a,.3,.12),`scale(${mix(1.25,1,E(x,K.nm0-.25,.35))})`);
 /* question */
 const ia=x<K.f+.6?E(x,K.a,.45):end?E(x,K.en,.45):0,oa=x<K.f+.6?IO(x,K.f-.02,K.f+.45):end?IO(x,K.nm-.1,K.nm+.3):1;const v=ia>0&&oa<1?1:0;
 show('pA',v,`translate(${-1100*(1-ia)}px,${-1150*oa}px)`);show('pB',v,`translate(${1100*(1-ia)}px,${1180*oa}px)`);show('wq',v*(1-oa),`translateX(${-1100*(1-ia)}px)`);
 const h1=x>=K.pa&&x<K.su,h2=x>=K.su&&x<K.f+.6,dr=x<K.f+.6?x-K.a:x-K.en,pu=a=>1+.14*Math.exp(-Math.max(0,x-a)*5)*(x>=a?1:0);
 $('n1').style.transform=`scale(${(1+.018*dr)*(end?pu(w('end','one')):pu(K.pa))})`;$('n2').style.transform=`scale(${(1+.018*dr)*(end?pu(w('end','two')):pu(K.su))})`;D.pA.children[1].style.transform=`translateX(${dr*7}px)`;D.pB.children[1].style.transform=`translateX(${dr*5}px)`;
 $('n1').style.color=h1||end?'#d96b0b':'';$('n2').style.color=h2||end?'#ff9a3c':'';D.pA.style.filter=h2?'brightness(.78)':'none';D.pB.style.filter=h1?'brightness(.72)':'none';
 /* 1892 */
 const p1=x>=K.f&&x<K.o+.5?E(x,K.f+.05,.55):0,o1=IO(x,K.o-.05,K.o+.35);show('pr',p1>0&&o1<1?1:0,`translateY(${(1-p1)*1500-o1*1600}px) rotate(${mix(9,-2.5,p1)+1.4*IO(x,K.his,K.his+.5)}deg) scale(${1+.012*(x-K.f)})`);
 show('y92',vis(K.f+.2,K.his));show('gru',vis(K.gr-.5,K.o));show('ref',vis(K.ref,K.o,.25),`rotate(-5deg) scale(${mix(1.6,1,E(x,K.ref,.28))})`);
 /* 1896 */
 const wo=x>=K.o-.02&&x<K.t+.4?E(x,K.o-.02,.4)*(1-IO(x,K.t-.02,K.t+.3)):0;show('pt',wo);if(wo>0){const im=$('ip'),k=lin(x,K.o,K.t),W=mix(2900,3150,k),H=W*im.naturalHeight/im.naturalWidth;im.style.width=W+'px';im.style.transform=`translate(${540-mix(.36,.56,k)*W}px,${960-.5*H}px)`}
 show('y96',vis(K.y96,K.t));show('l28',vis(K.l28,K.t));show('ln',vis(K.l28-.2,K.t));LN.forEach((d,i)=>{d.style.transform=`scaleX(${E(x,K.l28-.1+i*.045,.25)})`});show('ptc',wo*.9);
 /* 3D */
 const ft=x>=K.t-.02&&x<K.look+.35,wi=x>=K.look-.02&&x<K.b+.3;$('gl').style.visibility=ft||wi?'visible':'hidden';foot.visible=true;wire.visible=wi&&!(ft&&x<K.look);
 const beat=t0=>{const q=x-t0;return q<0?0:back(cl(q/.35))};
 if(ft&&x<K.look){
  foot.scale.setScalar(1);foot.position.set(0,0,0);const k=IO(x,K.d-.15,K.d+.5);foot.quaternion.slerpQuaternions(Q0,Q1,k);
  const g=lin(x,K.str,K.toe+.1),gg=x<K.d?io(g):x<K.dn-.1?1:0;pm.uniforms.g.value=x<K.d+.25?gg:0;const tp=CV.getPoint(cl(gg)),fade=x<K.d-.1?E(x,K.str-.3,.3):1-IO(x,K.d-.1,K.d+.1);
  stick.visible=fade>.01;stick.position.copy(tp);stick.rotation.set(-.75,-.5,0);stick.scale.setScalar(Math.max(.01,fade));
  const dn=beat(K.dn)*(1-IO(x,K.u-.1,K.u+.25)),up=beat(K.up);pose(.10+.62*dn-1.0*up,.12+.5*dn-.36*up,up*1.0);
  toes.forEach((t,i)=>t.children[0].material.uniforms.hot.value=i?0:Math.max(dn*.0,.85*up));
  const L0=V(0,-6,0),L1=V(0,48,0);const L=L0.lerp(L1,k);const q=lin(x,K.d,K.look);
  orb(L,mix(mix(-34,-16,lin(x,K.t,K.d)),-30+18*q,k),mix(mix(-10,2,lin(x,K.t,K.d)),-10,k),mix(mix(880,800,lin(x,K.t,K.d)),1060-50*q,k),mix(-130,-70,k));
 }else if(wi){stick.visible=false;pm.uniforms.g.value=0;const k=lin(x,K.look,K.b);foot.quaternion.copy(Q1);foot.scale.setScalar(.40);foot.position.set(34,-212,10);pose(-.9,-.24,1);toes.forEach((t,i)=>t.children[0].material.uniforms.hot.value=i?0:.85);
  cg.uniforms.g.value=1;cg.uniforms.t.value=x;BU.hit.value=E(x,K.br,.3);VS.forEach((m,i)=>m.material.uniforms.hot.value=i==4?E(x,K.sp,.3):0);
  orb(V(0,-20,0),mix(-52,-24,k),mix(6,3,k),mix(1760,1680,k),105)}
 if(ft||wi){R.render(sc,cam);$('gl').style.opacity=E(x,K.t+.05,.35)*(1-IO(x,K.look-.15,K.look))*(x<K.look?1:0)+(x>=K.look?E(x,K.look,.25)*(1-IO(x,K.b,K.b+.25)):0)}
 let l2='';if(wi){const q=proj(V(0,VS[4].position.y,10)),e=E(x,K.sp,.3);if(e>0&&x<K.b)l2=`M${q[0]+30} ${q[1]}L${mix(q[0]+30,1000,e)} ${mix(q[1],880,e)}`}$('l2').setAttribute('d',l2);
 show('ts',vis(K.t+.15,K.d));show('nd',vis(K.d+.1,K.u+.05));show('nd2',vis(K.dn,K.u+.05,.3));show('bs',vis(K.up,K.look+.05,.3));show('bs2',vis(K.up+.1,K.look+.05,.3));
 show('lk',vis(K.look+.05,K.b));show('lb',vis(K.br,K.b,.3));show('ls',vis(K.sp,K.b,.3));show('scm',.8*Math.max(vis(K.t+.3,K.b)));
 /* exam */
 const xi=x>=K.b&&x<K.tw+.5?E(x,K.b,.55):0,xo=IO(x,K.tw-.05,K.tw+.4);show('ex',xi>0&&xo<1?1:0,`perspective(1800px) translateY(${(1-xi)*1700-xo*1700}px) rotateX(${(1-xi)*-28}deg) rotate(${mix(-5,0,xi)}deg)`);RW.forEach(r=>{const k=E(x,r[4],.35);r.e.style.opacity=cl(k*2);r.e.style.transform=`scale(${mix(.86,1,k)})`});
 show('t1',vis(K.tw+.15,K.all+.02));show('t2',vis(K.all,K.en,.3),`scale(${mix(1.2,1,E(x,K.all,.35))})`);
 const so=pE?E(x,K.nm+.05,.3)*(1-loop):0;show('src',so);show('nmx',so);
 D.top.style.textShadow='0 2px 12px rgba(0,0,0,.8)';show('top',v&&ia>.3&&oa<.6?0:1);$('vig').style.opacity=po>.5||wo>.5||v?0:.9;caps(x,false);
};
const sv=document.createElementNS('http://www.w3.org/2000/svg','svg');sv.setAttribute('width',1080);sv.setAttribute('height',1920);sv.style.cssText='position:absolute;left:0;top:0';sv.innerHTML='<path id=l2 fill=none stroke=#c8321a stroke-width=6 />';$('front').prepend(sv);
await document.fonts.ready;await Promise.all([900,800,700,600].map(k=>document.fonts.load(k+' 40px BC')));await Promise.all([...document.images].map(i=>i.decode().catch(e=>console.log('IMG',i.src))));
window.READY=1;
