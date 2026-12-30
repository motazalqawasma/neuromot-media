import * as T from 'three';
const $=i=>document.getElementById(i),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,k)=>a+(b-a)*k;
const lin=(t,a,b)=>cl((t-a)/(b-a)),out=x=>1-Math.pow(1-x,4),io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const E=(t,a,d)=>out(lin(t,a,a+d)),IO=(t,a,b)=>io(lin(t,a,b));
const back=x=>{const c=1.4;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const TM=await(await fetch('timing.json')).json();const S={};TM.lines.forEach(l=>S[l.scene]=l);
const w=(s,q,n=0)=>S[s].words.filter(x=>x[0].toLowerCase().includes(q))[n][1];
const DUR=TM.dur;window.DUR=DUR;const s=k=>S[k].start;
const K=window.MARKS={h:0,wake:w('hook','wakes')-.05,dr:w('hook','dreamed')-.1,a:s('ask')-.15,pa:w('ask','one,'),su:w('ask','two,'),
 n:s('note')-.18,before:w('note','before'),wrote:w('note','wrote'),morn:w('note','morning')-.15,cant:w('note','could')-.05,
 r:s('ran')-.15,q:s('quest')-.12,el:w('quest','electricity')-.08,ch:w('quest','or')-.05,
 o:s('one')-.15,stim:w('one','stimulated'),slow1:w('one','slowed')-.1,t:s('two')-.18,mv:w('two','moved'),non:w('two','no')-.05,slow2:w('two','slowed')-.1,
 c:s('ans')-.18,ach:w('ans','acetyl')-.1,x:s('exam')-.15,x1:w('exam','vagus')-.05,x2:w('exam','acetyl')-.05,x3:w('exam','heart')-.05,
 p:s('nobel')-.15,won:w('nobel','won'),en:s('end')-.18,send:w('end','send'),nm:w('end','this',1),end:DUR};
const V=(x,y,z)=>new T.Vector3(x,y,z);let sd=19;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,rr=(a,b)=>a+(b-a)*rnd();
const R=new T.WebGLRenderer({canvas:$('gl'),alpha:true,antialias:true,preserveDrawingBuffer:true,premultipliedAlpha:true});
R.setSize(1080,1920,false);R.setClearColor(0,0);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(28,1080/1920,5,6000);
const blend={transparent:true,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor};
/* heart rates: slow after the nerve (1) or the fluid (2) */
const DT=1/120,PH1=[0],PH2=[.37];const rate=(x,a)=>mix(1.55,.52,io(lin(x,a,a+.7)));for(let i=1;i<DUR/DT+5;i++){const x=i*DT;PH1.push(PH1[i-1]+DT*(x>K.c+.5?1.1:rate(x,K.slow1-.25)));PH2.push(PH2[i-1]+DT*rate(x,K.slow2-.25))}
const phase=(P,x)=>P[Math.min(P.length-1,Math.max(0,Math.round(x/DT)))];
const pulse=(p,o)=>{const f=((p-o)%1+1)%1;return f<.14?io(f/.14):f<.5?1-io((f-.14)/.36):0};
const hb=await(await fetch('heart.bin')).arrayBuffer();const [nv,nf]=new Uint32Array(hb,0,2);let o_=8;const ff=k=>{const a=new Float32Array(hb,o_,k);o_+=k*4;return a};
const hg=new T.BufferGeometry();hg.setAttribute('position',new T.BufferAttribute(ff(nv*3),3));hg.setAttribute('normal',new T.BufferAttribute(ff(nv*3),3));hg.setAttribute('w',new T.BufferAttribute(ff(nv),1));hg.setAttribute('at',new T.BufferAttribute(ff(nv),1));hg.setIndex(new T.BufferAttribute(new Uint32Array(hb,o_,nf*3),1));
const heart=()=>{const m=new T.Mesh(hg,new T.ShaderMaterial({uniforms:{cv:{value:0},ca:{value:0}},
vertexShader:`attribute float w,at;uniform float cv,ca;varying vec3 n,v,p;varying float W,A;void main(){W=w;A=at;p=position;vec3 q=position;vec3 c1=vec3(0.,-12.,0.);q=mix(q,c1+(q-c1)*vec3(.80,.90,.80),cv*w);vec3 c2=vec3(sign(position.x)*18.,34.,-4.);q=mix(q,c2+(q-c2)*.80,ca*at*(1.-w));q+=normal*1.6*at*(1.-w)*cv;q.y+=cv*w*3.;n=normalize(mat3(modelMatrix)*normal);vec4 g=modelMatrix*vec4(q,1.);v=cameraPosition-g.xyz;gl_Position=projectionMatrix*viewMatrix*g;}`,
fragmentShader:`uniform float cv;varying vec3 n,v,p;varying float W,A;float h(vec3 a){return fract(sin(dot(a,vec3(12.9,78.2,37.7)))*43758.5);}
void main(){vec3 N=normalize(n),Q=normalize(v);if(dot(N,Q)<0.)N=-N;vec3 L=normalize(vec3(-.55,.6,.75));float d=max(dot(N,L),0.),f=pow(1.-max(dot(N,Q),0.),2.6),s=pow(max(dot(N,normalize(L+Q)),0.),46.);
vec3 vent=mix(vec3(.80,.36,.29),vec3(.62,.17,.14),smoothstep(-55.,20.,p.y)*.55+cv*-.2);vec3 atr=vec3(.42,.09,.10),ves=vec3(.86,.72,.66);
vec3 c=mix(atr,vent,W);c=mix(c,ves,(1.-W)*(1.-smoothstep(.10,.42,A))*smoothstep(28.,48.,p.y));
float k=smoothstep(.86,1.,sin(p.x*.16+sin(p.y*.11)*2.2+p.z*.05))*W;c=mix(c,vec3(.50,.10,.11),k*.55);
c*=.26+.95*d;c+=s*.55+f*vec3(.65,.62,.66)*.38;gl_FragColor=vec4(pow(c,vec3(.92)),1.);}`}));return m};
const H1=heart(),H2=heart();const Y=150;sc.add(H1,H2);H1.position.y=Y;H2.position.y=-Y;
/* glass chambers */
const NVX=`varying vec3 n,v,p;void main(){p=position;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);v=cameraPosition-q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`;
const glass=()=>new T.ShaderMaterial({uniforms:{op:{value:1}},...blend,depthWrite:false,side:T.DoubleSide,vertexShader:NVX,fragmentShader:`uniform float op;varying vec3 n,v,p;void main(){vec3 N=normalize(n),Q=normalize(v);float f=pow(1.-abs(dot(N,Q)),2.4);float s=pow(max(dot(N,normalize(normalize(vec3(-.6,.5,.7))+Q)),0.),60.);float a=(.035+.62*f+s*.6)*op;gl_FragColor=vec4(vec3(.80,.86,.94)*a,a);}`});
const cupG=new T.LatheGeometry([[0,-98],[52,-98],[74,-88],[80,-66],[80,96],[84,102],[88,102]].map(a=>new T.Vector2(...a)),80);
const fluidM=()=>new T.ShaderMaterial({uniforms:{op:{value:1},tint:{value:0}},...blend,depthWrite:false,side:T.DoubleSide,vertexShader:NVX,fragmentShader:`uniform float op,tint;varying vec3 n,v,p;void main(){vec3 N=normalize(n),Q=normalize(v);float f=pow(1.-abs(dot(N,Q)),1.5);vec3 c=mix(vec3(.55,.68,.82),vec3(1.,.62,.26),tint);float a=(.10+.20*f+ (abs(N.y)>.9?.10:0.))*op;gl_FragColor=vec4(c*a*1.1,a);}`});
const flG=new T.LatheGeometry([[0,-94],[50,-94],[70,-85],[76.5,-65],[76.5,70],[0,70]].map(a=>new T.Vector2(...a)),80);
const cups=[Y,-Y].map(y=>{const g=new T.Group();const c=new T.Mesh(cupG,glass()),f=new T.Mesh(flG,fluidM());f.renderOrder=3;c.renderOrder=6;g.add(c,f);g.position.y=y;g.userData={c,f};sc.add(g);return g});
/* nerve */
class Mesh0{constructor(){this.p=[];this.n=[];this.d=[];this.u=[];this.i=[]}
 tube(P,r,d0=0,N=7){const b=this.p.length/3;let up=V(.31,.2,.93),d=d0;for(let k=0;k<P.length;k++){const t=(P[Math.min(k+1,P.length-1)]).clone().sub(P[Math.max(0,k-1)]).normalize();
   const a=up.clone().addScaledVector(t,-up.dot(t)).normalize(),c=t.clone().cross(a);up=a;if(k)d+=P[k].distanceTo(P[k-1]);
   for(let j=0;j<N;j++){const q=j/N*6.28318,nn=a.clone().multiplyScalar(Math.cos(q)).addScaledVector(c,Math.sin(q));this.p.push(P[k].x+nn.x*r[k],P[k].y+nn.y*r[k],P[k].z+nn.z*r[k]);this.n.push(nn.x,nn.y,nn.z);this.d.push(d);this.u.push(k/(P.length-1))}
   if(k)for(let j=0;j<N;j++){const e=b+(k-1)*N,j2=(j+1)%N;this.i.push(e+j,e+N+j,e+j2,e+j2,e+N+j,e+N+j2)}}return d}
 geo(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('d',new T.Float32BufferAttribute(this.d,1));g.setAttribute('u',new T.Float32BufferAttribute(this.u,1));g.setIndex(this.i);return g}}

const nm=new T.ShaderMaterial({uniforms:{t:{value:0},on:{value:0},g:{value:1}},...blend,vertexShader:`attribute float u;varying float W;varying vec3 n,v;void main(){W=u;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);v=cameraPosition-q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`uniform float t,on,g;varying float W;varying vec3 n,v;void main(){if(W>g)discard;vec3 N=normalize(n),Q=normalize(v);float l=max(dot(N,normalize(vec3(-.5,.6,.7))),0.),f=pow(1.-max(dot(N,Q),0.),2.5);vec3 c=vec3(.93,.80,.52)*(.35+.75*l)+f*.3;float p=exp(-pow((fract(W*1.6-t*2.2)-.5)*8.,2.))*on;c=mix(c,vec3(1.,.62,.15)*1.35,p);gl_FragColor=vec4(c,1.);}`});
const nerve=new T.Group();{const P=new T.CatmullRomCurve3([V(118,250,30),V(92,190,34),V(60,132,20),V(38,92,14),V(27,58,16)]).getPoints(70);const m0=new Mesh0();m0.tube(P,P.map((_,i)=>4.4-.8*i/70),0,14);
 const e=P[70];for(let z=0;z<7;z++){const a=(z-3)*.42,q=[];for(let i=0;i<14;i++){const k=i/13;q.push(V(e.x+Math.sin(a)*34*k-6*k,e.y-30*k*Math.cos(a*.6),e.z+Math.sin(k*2.)*9+4))}m0.tube(q,q.map((_,i)=>2-1.4*i/13),0,8)}
 const g=m0.geo();nerve.add(new T.Mesh(g,nm));nerve.position.y=Y;sc.add(nerve)}
/* chemical */
const pg=new T.SphereGeometry(1,14,10),pmt=new T.ShaderMaterial({...blend,vertexShader:`varying vec3 n,v;void main(){vec4 q=modelMatrix*instanceMatrix*vec4(position,1.);n=normalize(mat3(instanceMatrix)*normal);v=cameraPosition-q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`varying vec3 n,v;void main(){float f=max(dot(normalize(n),normalize(v)),0.);gl_FragColor=vec4(mix(vec3(.95,.42,.06),vec3(1.,.86,.5),f*f),1.);}`});
const NP=260,pts=new T.InstancedMesh(pg,pmt,NP);pts.frustumCulled=false;pts.renderOrder=4;sc.add(pts);
const pd=Array.from({length:NP},()=>({a:rnd()*6.28,r:38+34*Math.sqrt(rnd()),y:rr(-80,62),o:rnd(),s:rr(.7,1.3),k:rnd()}));const M4=new T.Matrix4(),QI=new T.Quaternion();
/* stream from chamber 1 to chamber 2 */
const stM=fluidM();stM.uniforms.tint.value=.75;const st=new T.Mesh(new T.CylinderGeometry(5,3.6,1,20),stM);st.renderOrder=3;sc.add(st);
const spout=new T.Mesh(new T.CylinderGeometry(7,5,34,24,1,true),glass());spout.position.y=Y-114;spout.renderOrder=6;sc.add(spout);
const setCam=(p,l,sh)=>{cam.position.copy(p);cam.lookAt(l);cam.setViewOffset(1080,1920,0,sh,1080,1920)};
const orb=(l,az,el,d,sh=0)=>{const a=az*Math.PI/180,e=el*Math.PI/180;setCam(V(l.x+d*Math.sin(a)*Math.cos(e),l.y+d*Math.sin(e),l.z+d*Math.cos(a)*Math.cos(e)),l,sh)};
const proj=v=>{const p=v.clone().project(cam);return[(p.x+1)*540,(1-p.y)*960]};
/* ---------- DOM ---------- */
const D={};const mk=(p,id,cls,html,st='')=>{const d=document.createElement('div');d.className='a '+cls;d.innerHTML=html;d.style.cssText=st;$(p).append(d);D[id]=d;return d};
const show=(id,o,tr='')=>{const d=D[id];d.style.visibility=o>.004?'visible':'hidden';d.style.opacity=o;d.style.transform=tr};
mk('mid','ph','','<img src=loewi.jpg id=il style="position:absolute;left:0;top:0;filter:grayscale(1) contrast(1.1)"><div class=l id=nite></div>','inset:0;overflow:hidden;background:#1a1b20');
mk('front','am','huge sh','3 AM','top:140px;font-size:360px;color:#fff;text-shadow:0 10px 50px rgba(0,0,0,.7),0 3px 12px rgba(0,0,0,.6)');
mk('front','hk','hd sh','He dreamed<br>a <span class=or>Nobel Prize</span>','left:0;width:1080px;text-align:center;top:1130px;font-size:150px;text-shadow:0 4px 30px #000,0 2px 10px #000');
mk('front','n36','huge sh','1936','top:140px;font-size:360px;color:#ff9a3c;text-shadow:0 10px 50px rgba(0,0,0,.75)');
const P1='polygon(0 0,100% 0,100% 80%,0 100%)',P2='polygon(0 20%,100% 0,100% 100%,0 100%)';
mk('mid','pA','','<div class="a hd" id=n1 style="left:70px;top:210px;font-size:560px;line-height:.78">1</div><div class="a hd" style="left:430px;top:330px;font-size:190px">Run to<br>the lab</div>',`left:0;top:0;width:1080px;height:1060px;background:#e6e7ea;color:#1a1b1f;clip-path:${P1}`);
mk('mid','pB','','<div class="a hd" id=n2 style="right:70px;top:290px;font-size:560px;line-height:.78">2</div><div class="a hd" style="left:80px;top:390px;font-size:160px">Write it<br>and sleep</div>',`left:0;top:850px;width:1080px;height:1070px;background:#26282e;clip-path:${P2}`);
mk('front','wq','hd','It’s 3 a.m. What would you do?','left:70px;top:128px;font-size:76px;color:#1a1b1f;white-space:nowrap');
const scr='M70 120c40-70 70 40 100-20s60 50 90 0 50-40 70 10 50 20 80-20 70 40 110 0 60-30 90 10M80 250c30-60 40 50 80 0s30-50 60 0 90 40 120-10 40 40 80 10 70-60 100 0 60 20 80-10M70 380c60-40 50 40 90 10s60-60 90 0 40 50 80-20 60 50 100 10M330 400c40-30 60 40 110-10s60 40 130-10M90 500c50 40 60-60 110-10s50 50 100-10';
mk('mid','np','card',`<svg width=760 height=600 viewBox="0 0 700 560"><path id=scr d="${scr}" fill=none stroke=#23252c stroke-width=9 stroke-linecap=round pathLength=1 stroke-dasharray=1 /></svg>`,'left:140px;top:500px;width:800px;height:700px;padding:50px 20px;box-shadow:0 60px 110px rgba(0,0,0,.6);background:#efeadd');
mk('front','nh','hd sh','The night before','left:0;width:1080px;text-align:center;top:190px;font-size:160px;white-space:nowrap');
mk('front','nh2','hd','The next morning','left:0;width:1080px;text-align:center;top:190px;font-size:146px;color:#1b1c20;white-space:nowrap');
mk('front','qm','huge','?','top:520px;font-size:820px;color:#c4500a');
mk('front','rn','huge','He ran.','top:780px;font-size:340px;color:#fff;font-style:normal');
mk('mid','sk','l','','');D.sk.innerHTML=Array.from({length:34},()=>`<div class=a style="left:-1200px;top:${rr(120,1800)}px;height:${rr(4,20)}px;width:${rr(300,1000)}px;background:${rnd()>.6?'#ff9a3c':'#8d929c'};opacity:${rr(.25,.9)}" data-s=${rr(3400,6800)} data-o=${rr(0,2600)}></div>`).join('');const SK=[...D.sk.children];
mk('front','qh','hd sh','Nerve to heart: how?','left:0;width:1080px;text-align:center;top:165px;font-size:118px;white-space:nowrap');
mk('front','qe','hd','Electricity?','left:60px;top:1130px;font-size:120px;padding:16px 28px 24px;background:#e6e7ea;color:#1a1b1f');
mk('front','qc','hd','A chemical?','right:60px;top:1130px;font-size:120px;padding:16px 28px 24px;background:#ff9a3c;color:#1a1b1f');
mk('front','l1','hd sh','Heart 1','left:60px;top:330px;font-size:104px');mk('front','l2','hd sh','Heart 2','left:60px;top:850px;font-size:104px');
mk('front','l1b','hd sh','<span class=or>vagus nerve</span>','right:60px;top:170px;font-size:92px');
mk('front','l2b','hd sh','no nerve','right:60px;top:745px;font-size:84px');
mk('front','fl','hd sh','<span class=or>only the fluid</span>','left:60px;top:705px;font-size:84px');
mk('front','t1','hd sh','','left:60px;top:445px');mk('front','t2','hd sh','','left:60px;top:965px');
mk('front','s1','hd sh','slower','left:60px;top:560px;font-size:76px;color:#ff9a3c');mk('front','s2','hd sh','slower too','left:60px;top:1080px;font-size:76px;color:#ff9a3c');
mk('front','ac','hd sh','Acetylcholine','left:0;width:1080px;text-align:center;top:180px;font-size:186px;white-space:nowrap');
mk('front','acb','hd sh','the message is a chemical','left:0;width:1080px;text-align:center;top:375px;font-size:82px');
mk('front','scm','tag sh','Schematic','left:0;width:1080px;text-align:center;top:1560px;font-size:34px');
mk('mid','ex','card','<div class=hd style="font-size:92px;color:#5b5d64">For your exam</div>','left:60px;top:190px;width:960px;height:1130px;padding:46px 50px;box-shadow:0 60px 120px rgba(0,0,0,.6)');
const RW=[['Vagus nerve','#26282e','#fff',K.x1],['Acetylcholine','#ff9a3c','#1b1c20',K.x2],['Slower heart','#26282e','#fff',K.x3]];
RW.forEach((r,i)=>{const d=document.createElement('div');d.className='a hd';d.style.cssText=`left:50px;width:860px;top:${190+i*312}px;height:230px;background:${r[1]};color:${r[2]};font-size:138px;display:flex;align-items:center;justify-content:center`;d.textContent=r[0];D.ex.append(d);r.e=d;if(i<2){const a=document.createElement('div');a.className='a';a.style.cssText=`left:440px;top:${426+i*312}px;width:0;height:0;border:40px solid transparent;border-top:58px solid #1b1c20`;D.ex.append(a);r.a=a}});
mk('mid','pr','print','<img src=pair.jpg style="width:796px;height:790px;object-fit:cover;object-position:50% 0;display:block;filter:grayscale(1)"><div style="color:#1b1c20;font-weight:700;font-size:50px;padding:18px 4px 4px;line-height:1.05">Henry Dale and Otto Loewi, 1936</div><div id=crd style="color:#5b5d64;font-weight:600;font-size:29px;padding:0 4px 20px">Stockholm. Photo: Wellcome Collection, CC BY 4.0, cropped</div>','left:120px;top:420px;width:840px');
mk('front','y1','hd sh','1920','left:70px;top:150px;font-size:270px;line-height:.85');mk('front','y2','hd sh','<span class=or>1936</span>','right:70px;top:150px;font-size:270px;line-height:.85');
mk('front','src','tag','Sources: Borges and García, Pflugers Arch 2021, doi:10.1007/s00424-021-02580-9. McCoy and Tan, Singapore Med J 2014, doi:10.11622/smedj.2014002. NobelPrize.org, 1936 prize, shared with Henry Dale. The dream is Loewi’s own account. Photos: Wellcome Collection, CC BY 4.0, cropped. 3D scenes are schematic. For education, not medical advice.','left:70px;top:900px;width:940px;padding:34px 36px;background:rgba(20,21,25,.9);font-size:38px;font-weight:600;line-height:1.22;text-align:center');
mk('front','nmx','hd sh','#NeuroMot','left:0;width:1080px;text-align:center;top:620px;font-size:200px');
mk('front','top','tag','<span style="font-weight:800">#NeuroMot</span><span class=a style="right:0;top:0;white-space:nowrap;opacity:.85">Brain Story 18</span>','left:70px;top:62px;width:940px;font-size:42px');
/* captions */
const CH=[];TM.lines.forEach(l=>{let c=[];const fl=()=>{if(c.length)CH.push({s:c[0][1],e:c[c.length-1][2],w:c});c=[]};l.words.forEach(x=>{const len=c.reduce((q,y)=>q+y[0].length+1,0);if(len+x[0].length>21)fl();c.push(x);if(/[.,?!]$/.test(x[0]))fl()});fl()});
CH.forEach((c,i)=>{c.x=i<CH.length-1?Math.min(CH[i+1].s,c.e+.45):c.e+.3});let lastCap='';
const caps=(x,ink)=>{const no=x<K.wake||x>=K.nm-.05||(x>=K.a&&x<K.n)||x>=K.en;const c=no?null:CH.find(c=>x>=c.s-.04&&x<c.x-.04);$('cap').className='a'+(ink?' ink':'');const h=c?c.w.map(q=>`<span style="color:${x>=q[1]-.04&&x<q[2]+.02?(ink?'#c4500a':'#ff9a3c'):(ink?'#1b1c20':'#fff')}">${q[0]}</span>`).join(''):'';if(h!==lastCap)$('cap').innerHTML=lastCap=h;if(c)$('cap').style.transform=`scale(${mix(.93,1,E(x,c.s-.04,.16))})`};

const trace=(id,P,x,from,col)=>{let d='';for(let i=0;i<=110;i++){const tt=x-2.6*(1-i/110);const p=tt<from?0:phase(P,tt);const y=tt<from?0:pulse(p,.16)*1+pulse(p,0)*.28;d+=(i?'L':'M')+(i*3.2).toFixed(1)+' '+(92-78*y).toFixed(1)}D[id].innerHTML=`<svg width=370 height=104><path d="${d}" fill=none stroke=${col} stroke-width=7 stroke-linejoin=round /></svg>`};
const ph=(W,X,Y,z)=>{const i=$('il');i.style.width=W+'px';i.style.transformOrigin='48.5% 33%';i.style.transform=`translate(${X}px,${Y}px) scale(${z})`};
const FR=window.FR={W:1800,X:-333,Y:0};
window.frame=x=>{
 const loop=lin(x,DUR-.4,DUR-.04),end=x>=K.en,vis=(a,b,d=.35,e=.18)=>x>=a&&x<b+.02?E(x,a,d)*(1-IO(x,b-e,b)):0;
 const morn=x<K.r+.3?IO(x,K.morn,K.morn+.35)*(1-IO(x,K.r-.08,K.r+.06)):0;const light=morn>.5;
 $('paper').style.visibility=morn>0?'visible':'hidden';$('paper').style.opacity=morn;
 /* 3D */
 const g3=x>=K.q-.02&&x<K.x+.3;$('gl').style.visibility=g3?'visible':'hidden';
 if(g3){
  const p1=phase(PH1,x),p2=phase(PH2,x),two=x>=K.t-.3;
  [[H1,p1],[H2,p2]].forEach(([h,p])=>{h.material.uniforms.cv.value=pulse(p,.16);h.material.uniforms.ca.value=pulse(p,0)});
  H1.rotation.y=.18+.1*Math.sin(x*.7);H2.rotation.y=-.12+.1*Math.sin(x*.7+1);
  const cup=IO(x,K.o,K.o+.55);cups[0].visible=cup>.01;cups[0].position.y=Y-(1-cup)*420;cups[1].visible=H2.visible=two;
  nm.uniforms.t.value=x;nm.uniforms.on.value=x<K.o?.75:IO(x,K.stim-.05,K.stim+.2)*(1-IO(x,K.t+.6,K.t+1.1));nm.uniforms.g.value=E(x,K.q+.1,.9);
  const rel=lin(x,K.stim+.3,K.slow1+.8),fl=IO(x,K.mv-.05,K.mv+.5),stop=IO(x,K.non-.25,K.non+.15),arr=lin(x,K.mv+.6,K.slow2+.5),zoom=x>=K.c?IO(x,K.c,K.c+.9):0;
  cups[0].userData.f.material.uniforms.tint.value=.75*rel;cups[1].userData.f.material.uniforms.tint.value=.75*arr;
  spout.visible=x>=K.o;spout.position.y=cups[0].position.y-114;const top=Y-128,bot=-Y+70,y0=mix(top,bot,stop),y1=mix(top,bot,fl);st.visible=x>=K.mv-.05&&x<K.non+.15&&y0-y1>2;st.position.y=(y0+y1)/2;st.scale.y=Math.max(1,y0-y1);
  for(let i=0;i<NP;i++){const d=pd[i];let X,YY,Z,sz=0;const a=d.a+x*.25*d.s,wb=Math.sin(x*1.7*d.s+d.o*9)*5;
   if(i%5<2){const k=cl(rel*1.6-d.k*.6);X=Math.cos(a)*mix(24,d.r,k);Z=Math.sin(a)*mix(24,d.r,k);YY=Y+mix(30,d.y,io(k))+wb;sz=x<K.stim?0:k>0?1:0}
   else if(i%5<4){const k=cl(arr*1.6-d.k*.6);X=Math.cos(a)*mix(6,d.r,k);Z=Math.sin(a)*mix(6,d.r,k);YY=-Y+mix(66,d.y,io(k))+wb;sz=x<K.mv?0:k>0?1:0}
   else{const f=(x*1.5*d.s+d.o)%1;X=Math.cos(a)*3;Z=Math.sin(a)*3;YY=mix(top,bot,f);sz=st.visible&&YY<y0&&YY>y1?1:0}
   M4.compose(V(X,YY,Z),QI,V(1,1,1).multiplyScalar(sz?2.5*d.s:.0001));pts.setMatrixAt(i,M4)}pts.instanceMatrix.needsUpdate=true;pts.visible=x>=K.stim;
  const L=V(0,Y+38,0);let az,el,ds,sh;
  if(x<K.o+.0){const k=lin(x,K.q,K.o);az=mix(-26,8,k);el=6;ds=mix(620,540,io(k));sh=-20}
  else if(x<K.t){const k=IO(x,K.o,K.o+.7);az=mix(8,-8,k)+3*lin(x,K.o,K.t);el=mix(6,8,k);ds=mix(540,970,k);L.x=mix(0,-47,k);L.y=mix(Y+38,Y-10,k);sh=mix(-20,0,k)}
  else if(x<K.c){const k=IO(x,K.t,K.t+.8);az=mix(-5,6,k)+4*lin(x,K.t,K.c);el=mix(8,7,k);ds=mix(970,1690,k);L.x=mix(-47,-95,k);L.y=mix(Y-10,-68,k);sh=0}
  else{az=mix(10,34,lin(x,K.c,K.x));el=mix(7,4,zoom);ds=mix(1690,470,zoom);L.x=mix(-95,0,zoom);L.y=mix(-68,-Y+32,zoom);sh=0}
  orb(L,az,el,ds,sh);R.render(sc,cam);$('gl').style.opacity=E(x,K.q,.3)*(1-IO(x,K.x+.1,K.x+.28));
 }
 /* hook */
 const hk=x<K.a+.4;const po=hk?1-IO(x,K.a-.02,K.a+.36):end?Math.max(E(x,K.nm-.02,.35),0):0;show('ph',po);
 if(po>0){const wk=x<K.wake?0:E(x,K.wake,.3);if(hk)ph(FR.W,FR.X,FR.Y,x<K.dr?mix(1,1.05,lin(x,0,K.wake))+.07*wk:1.15+.04*lin(x,K.dr,K.a));else ph(FR.W,FR.X,FR.Y,mix(1.06,1,lin(x,K.nm,DUR)));
  const n=hk?mix(.52,.12,wk):mix(.72,.52,loop);$('nite').style.background=`linear-gradient(180deg,rgba(16,20,30,${n+.12}),rgba(16,20,30,${n}) 40%,rgba(12,13,18,.9))`}
 show('am',hk?1-IO(x,K.dr-.12,K.dr+.05):loop,`scale(${1+(hk?.03*x:0)})`);
 show('hk',hk?(1-IO(x,K.wake-.1,K.wake+.05)):loop);show('n36',hk?E(x,K.dr,.25)*(1-IO(x,K.a-.1,K.a+.06)):0,`scale(${mix(1.3,1,E(x,K.dr,.35))})`);
 /* question */
 const ia=x<K.n+.6?E(x,K.a,.45):end?E(x,K.en,.45):0,oa=x<K.n+.6?IO(x,K.n-.02,K.n+.45):end?IO(x,K.nm-.1,K.nm+.3):1;const v=ia>0&&oa<1?1:0;
 show('pA',v,`translate(${-1100*(1-ia)}px,${-1150*oa}px)`);show('pB',v,`translate(${1100*(1-ia)}px,${1180*oa}px)`);show('wq',v*(1-oa),`translateX(${-1100*(1-ia)}px)`);
 const h1=x>=K.pa&&x<K.su,h2=x>=K.su&&x<K.n+.6;const dr=x<K.n+.6?x-K.a:x-K.en,pu=a=>1+.14*Math.exp(-Math.max(0,x-a)*5)*(x>=a?1:0);$('n1').style.transform=`scale(${(1+.022*dr)*(end?pu(w('end','one')):pu(K.pa))})`;$('n2').style.transform=`scale(${(1+.022*dr)*(end?pu(w('end','two')):pu(K.su))})`;D.pA.children[1].style.transform=`translateX(${dr*9}px)`;D.pB.children[1].style.transform=`translateX(${dr*7}px)`;$('n1').style.color=h1||end?'#d96b0b':'';$('n2').style.color=h2||end?'#ff9a3c':'';D.pA.style.filter=h2?'brightness(.78)':'none';D.pB.style.filter=h1?'brightness(.72)':'none';
 /* note */
 const nn=x>=K.n&&x<K.r+.2?E(x,K.n+.05,.5):0,no=IO(x,K.r-.1,K.r+.12);show('np',nn>0&&no<1?1:0,`translate(${-1400*no}px,${(1-nn)*1400}px) rotate(${mix(14,-4,nn)+(morn>0?5*morn:0)}deg) scale(${1+.02*(x-K.n)})`);$('scr').style.strokeDashoffset=1-lin(x,K.n+.7,K.morn-.15);
 show('nh',vis(K.before-.55,K.morn));show('nh2',vis(K.morn+.05,K.r));show('qm',vis(K.cant,K.r,.25),`scale(${mix(1.5,1,E(x,K.cant,.3))})`);
 /* ran */
 const ra=x>=K.r-.05&&x<K.q+.2?1:0;show('sk',ra);if(ra)SK.forEach(d=>{d.style.transform=`translateX(${((x-K.r+.1)*+d.dataset.s+ +d.dataset.o)%3400}px)`});show('rn',ra*(1-IO(x,K.q-.05,K.q+.12)),`translateX(${mix(-900,40,E(x,K.r,.35))+60*(x-K.r)+1300*Math.pow(lin(x,K.q-.15,K.q+.1),2)}px) skewX(-10deg)`);
 /* heart question */
 show('qh',vis(K.q+.15,K.o));show('qe',vis(K.el,K.o,.3),`translateY(${(1-vis(K.el,K.o,.3))*50}px)`);show('qc',vis(K.ch,K.o,.3),`translateY(${(1-vis(K.ch,K.o,.3))*50}px)`);
 if(x>=K.el&&x<K.o)D.qe.style.top='1000px',D.qc.style.top='1160px';
 /* experiment */
 const ex=vis(K.o+.35,K.c,.4,.2),big=x>=K.t?IO(x,K.t,K.t+.8):0;show('l1',ex);show('t1',ex);if(ex>0)trace('t1',PH1,x,0,'#fff');
 show('l1b',vis(K.stim-.35,K.t+.1));show('s1',vis(K.slow1+.1,K.c,.3,.2));
 const e2=vis(K.t+.6,K.c,.4,.2);show('l2',e2);show('t2',e2);if(e2>0)trace('t2',PH2,x,0,'#fff');show('fl',vis(K.mv+.1,K.non,.3));show('l2b',vis(K.non,K.c,.3,.2));show('s2',vis(K.slow2+.1,K.c,.3,.2));
 /* answer, exam, prize */
 show('ac',vis(K.ach,K.x,.35),`scale(${mix(1.2,1,E(x,K.ach,.35))})`);show('acb',vis(K.c+.5,K.ach));show('scm',.8*vis(K.o+.5,K.x));
 const xi=x>=K.x&&x<K.p+.5?E(x,K.x,.55):0,xo=IO(x,K.p-.05,K.p+.4);show('ex',xi>0&&xo<1?1:0,`perspective(1800px) translateY(${(1-xi)*1700-xo*1700}px) rotateX(${(1-xi)*-28}deg) rotate(${mix(-5,0,xi)}deg)`);
 RW.forEach(r=>{const k=E(x,r[3],.35);r.e.style.opacity=cl(k*2);r.e.style.transform=`scale(${mix(.8,1,k)})`;if(r.a)r.a.style.opacity=k});
 const pi=x>=K.p&&x<K.en+.5?E(x,K.p+.05,.55):0,po2=IO(x,K.en-.05,K.en+.35);show('pr',pi>0&&po2<1?1:0,`translateY(${(1-pi)*1500-po2*1600}px) rotate(${mix(9,-2.5,pi)}deg) scale(${1+.02*(x-K.p)})`);
 show('y1',vis(w('nobel','dream')-.5,K.en));show('y2',vis(K.won,K.en,.35),`scale(${mix(1.3,1,E(x,K.won,.35))})`);
 const so=end?E(x,K.nm+.05,.3)*(1-loop):0;show('src',so);show('nmx',so);
 const ink=light;D.top.style.color=ink?'#1b1c20':'#fff';D.top.style.textShadow=ink?'none':'0 2px 12px rgba(0,0,0,.7)';show('top',v&&ia>.3&&oa<.6?0:1);
 $('vig').style.opacity=light||po>.5||v?0:.9;caps(x,ink);
};
await document.fonts.ready;await Promise.all([900,800,700,600].map(k=>document.fonts.load(k+' 40px BC')));await Promise.all([...document.images].map(i=>i.decode().catch(e=>console.log('IMG',i.src))));
window.READY=1;
