const CFG={no:24,seed:53,q:'Would you take the test?',o1:'I want<br>to know',o2:'I would<br>rather not',fs1:160,fs2:160,hk:()=>S.ask.start-.15,
src:'Sources: Hippius and Neundörfer, Dialogues Clin Neurosci 2003;5:101-8, doi:10.31887/DCNS.2003.5.1/hhippius. Goedert, Brain 2009;132:1102-11, doi:10.1093/brain/awn256. Photos: Wikimedia Commons, public domain. Brain surface: FreeSurfer fsaverage.'};
import * as T from 'three';
const $=i=>document.getElementById(i),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,k)=>a+(b-a)*k;
const lin=(t,a,b)=>cl((t-a)/(b-a)),out=x=>1-Math.pow(1-x,4),io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const E=(t,a,d)=>out(lin(t,a,a+d)),IO=(t,a,b)=>io(lin(t,a,b));
const back=x=>{const c=1.4;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const TM=await(await fetch('timing.json')).json();const S={};TM.lines.forEach(l=>S[l.scene]=l);
const w=(s,q,n=0)=>S[s].words.filter(x=>x[0].toLowerCase().includes(q))[n][1];
const DUR=TM.dur;window.DUR=DUR;const s=k=>S[k].start;
const QA=s('ask')-.15,QB=S[TM.lines[2].scene].start-.15,EN=s('end')-.18,NM=w('end','this',1),HK=CFG.hk?CFG.hk():0;
const V=(x,y,z)=>new T.Vector3(x,y,z);let sd=CFG.seed||23;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,rr=(a,b)=>a+(b-a)*rnd();
const R=new T.WebGLRenderer({canvas:$('gl'),alpha:true,antialias:true,preserveDrawingBuffer:true,premultipliedAlpha:true});
R.setSize(1080,1920,false);R.setClearColor(0,0);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(28,1080/1920,5,6000);
const blend={transparent:true,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor};
const load=async(fn,hs)=>{const b=await(await fetch(fn)).arrayBuffer();const [nv,nf]=new Uint32Array(b,0,2);let o=8;const g=new T.BufferGeometry();const f=k=>{const a=new Float32Array(b,o,k);o+=k*4;return a};g.setAttribute('position',new T.BufferAttribute(f(nv*3),3));g.setAttribute('normal',new T.BufferAttribute(f(nv*3),3));if(hs)g.setAttribute('h',new T.BufferAttribute(f(nv),1));g.setIndex(new T.BufferAttribute(new Uint32Array(b,o,nf*3),1));return g};
const NV=`varying vec3 n,v,p;void main(){p=position;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);v=cameraPosition-q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`;
const NVI=`varying vec3 n,v,p;varying vec3 k;void main(){p=position;k=vec3(1.);
#ifdef USE_INSTANCING_COLOR
k=instanceColor;
#endif
mat4 m=modelMatrix*instanceMatrix;n=normalize(mat3(m)*normal);vec4 q=m*vec4(position,1.);v=cameraPosition-q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`;
const LIT=`vec3 N=normalize(n),Q=normalize(v);if(dot(N,Q)<0.)N=-N;vec3 L=normalize(vec3(-.55,.65,.7)),L2=normalize(vec3(.85,-.15,.3));float d=max(dot(N,L),0.),d2=max(dot(N,L2),0.),f=pow(1.-max(dot(N,Q),0.),2.6),sp=pow(max(dot(N,normalize(L+Q)),0.),30.);`;
const mat=(c,o={})=>new T.ShaderMaterial({side:T.DoubleSide,...(o.a?{...blend,depthWrite:false}:{}),uniforms:{c:{value:new T.Color(...c)},hot:{value:0},a:{value:1}},vertexShader:o.inst?NVI:NV,fragmentShader:(o.inst?'varying vec3 k;':'')+`uniform vec3 c;uniform float hot,a;varying vec3 n,v,p;void main(){${LIT}vec3 b=mix(c${o.inst?'*k':''},vec3(1.,.50,.12),hot);vec3 q=b*(.2+.82*d+.2*d2)+sp*.28+f*vec3(.55,.63,.74)*.4;gl_FragColor=vec4(pow(q,vec3(.94)),1.)*a;}`});
const glass=(c,k=.1)=>new T.ShaderMaterial({side:T.DoubleSide,...blend,depthWrite:false,uniforms:{c:{value:new T.Color(...c)},a:{value:1}},vertexShader:NV,fragmentShader:`uniform vec3 c;uniform float a;varying vec3 n,v,p;void main(){${LIT}float g=(${k.toFixed(3)}+.62*f+sp*.4)*a;gl_FragColor=vec4((c*(.55+.5*d)+f*.35)*g,g);}`});
class Mesh0{constructor(){this.p=[];this.n=[];this.d=[];this.u=[];this.i=[]}
 tube(P,r,d0=0,N=7){const b=this.p.length/3;let up=V(.31,.2,.93),d=d0;for(let k=0;k<P.length;k++){const t=(P[Math.min(k+1,P.length-1)]).clone().sub(P[Math.max(0,k-1)]).normalize();
   const a=up.clone().addScaledVector(t,-up.dot(t)).normalize(),c=t.clone().cross(a);up=a;if(k)d+=P[k].distanceTo(P[k-1]);
   for(let j=0;j<N;j++){const q=j/N*6.28318,nn=a.clone().multiplyScalar(Math.cos(q)).addScaledVector(c,Math.sin(q));this.p.push(P[k].x+nn.x*r[k],P[k].y+nn.y*r[k],P[k].z+nn.z*r[k]);this.n.push(nn.x,nn.y,nn.z);this.d.push(d);this.u.push(k/(P.length-1))}
   if(k)for(let j=0;j<N;j++){const e=b+(k-1)*N,j2=(j+1)%N;this.i.push(e+j,e+N+j,e+j2,e+j2,e+N+j,e+N+j2)}}return d}
 geo(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('d',new T.Float32BufferAttribute(this.d,1));g.setAttribute('u',new T.Float32BufferAttribute(this.u,1));g.setIndex(this.i);return g}}
const setCam=(p,l,sh)=>{cam.position.copy(p);cam.lookAt(l);cam.setViewOffset(1080,1920,0,sh,1080,1920)};
const orb=(l,az,el,d,sh=0)=>{const a=az*Math.PI/180,e=el*Math.PI/180;setCam(V(l.x+d*Math.sin(a)*Math.cos(e),l.y+d*Math.sin(e),l.z+d*Math.cos(a)*Math.cos(e)),l,sh)};
const proj=v=>{const p=v.clone().project(cam);return[(p.x+1)*540,(1-p.y)*960]};
/* DOM */
const D={};const mk=(p,id,cls,html,st='')=>{const d=document.createElement('div');d.className='a '+cls;d.innerHTML=html;d.style.cssText=st;$(p).append(d);D[id]=d;return d};
const show=(id,o,tr='')=>{const d=D[id];d.style.visibility=o>.004?'visible':'hidden';d.style.opacity=o;d.style.transform=tr};
const SH='text-shadow:0 5px 34px rgba(0,0,0,.85),0 2px 10px rgba(0,0,0,.8);',C='left:0;width:1080px;text-align:center;white-space:nowrap;';
const vis=(x,a,b,d=.35,e=.18)=>x>=a&&x<b+.02?E(x,a,d)*(1-IO(x,b-e,b)):0;
const pop=(x,a,k=1.25)=>`scale(${mix(k,1,E(x,a,.35))})`;
const P1='polygon(0 0,100% 0,100% 80%,0 100%)',P2='polygon(0 20%,100% 0,100% 100%,0 100%)';
mk('mid','pA','',`<div class="a hd" id=n1 style="left:70px;top:210px;font-size:560px;line-height:.78">1</div><div class="a hd" style="left:430px;top:330px;font-size:${CFG.fs1||150}px">${CFG.o1}</div>`,`left:0;top:0;width:1080px;height:1060px;background:#e6e7ea;color:#1a1b1f;clip-path:${P1}`);
mk('mid','pB','',`<div class="a hd" id=n2 style="right:70px;top:290px;font-size:560px;line-height:.78">2</div><div class="a hd" style="left:80px;top:390px;font-size:${CFG.fs2||130}px">${CFG.o2}</div>`,`left:0;top:850px;width:1080px;height:1070px;background:#26282e;clip-path:${P2}`);
mk('front','wq','hd',CFG.q,'left:70px;top:128px;font-size:76px;color:#1a1b1f;white-space:nowrap');
const question=x=>{const end=x>=EN,ia=x<QB+.6?E(x,QA,.45):end?E(x,EN,.45):0,oa=x<QB+.6?IO(x,QB-.02,QB+.45):end?IO(x,NM-.1,NM+.3):1;const v=ia>0&&oa<1?1:0;
 show('pA',v,`translate(${-1100*(1-ia)}px,${-1150*oa}px)`);show('pB',v,`translate(${1100*(1-ia)}px,${1180*oa}px)`);show('wq',v*(1-oa),`translateX(${-1100*(1-ia)}px)`);
 const a1=w('ask','one,'),a2=w('ask','two,'),h1=x>=a1&&x<a2,h2=x>=a2&&x<QB+.6,dr=x<QB+.6?x-QA:x-EN,pu=a=>1+.14*Math.exp(-Math.max(0,x-a)*5)*(x>=a?1:0);
 $('n1').style.transform=`scale(${(1+.018*dr)*(end?pu(w('end','one')):pu(a1))})`;$('n2').style.transform=`scale(${(1+.018*dr)*(end?pu(w('end','two')):pu(a2))})`;D.pA.children[1].style.transform=`translateX(${dr*7}px)`;D.pB.children[1].style.transform=`translateX(${dr*5}px)`;
 $('n1').style.color=h1||end?'#d96b0b':'';$('n2').style.color=h2||end?'#ff9a3c':'';D.pA.style.filter=h2?'brightness(.78)':'none';D.pB.style.filter=h1?'brightness(.72)':'none';return v&&ia>.3&&oa<.6};
/* full-screen picture with a dark veil */
const bgpic=(id,src,fx='grayscale(1) contrast(1.06)')=>{mk('back',id,'',`<img src=${src} style="position:absolute;left:0;top:0;filter:${fx}"><div class=l></div>`,'inset:0;overflow:hidden;background:#1a1b20')};
const place=(id,W,cx,cy,Y,n,o)=>{show(id,o);if(o<=0)return;const im=D[id].children[0],H=W*im.naturalHeight/im.naturalWidth;im.style.width=W+'px';im.style.transform=`translate(${540-cx*W}px,${Y-cy*H}px)`;D[id].children[1].style.background=`linear-gradient(180deg,rgba(16,18,24,${n+.12}),rgba(16,18,24,${n}) 35%,rgba(12,13,18,${Math.min(.94,n+.58)}) 80%)`};
/* exam card */
const examCard=(rows)=>{mk('mid','ex','card','<div class=hd style="font-size:92px;color:#5b5d64">For your exam</div>','left:60px;top:190px;width:960px;height:1130px;padding:46px 50px;box-shadow:0 60px 120px rgba(0,0,0,.6)');const H=(910-24*(rows.length-1))/rows.length;return rows.map((r,i)=>{const d=document.createElement('div');d.className='a hd';d.style.cssText=`left:50px;width:860px;top:${184+i*(H+24)}px;height:${H}px;background:${r.bg};color:${r.fg};padding:0 46px;display:flex;flex-direction:column;justify-content:center`;d.innerHTML=(r.a?`<div style="font-size:74px;opacity:.85;margin-bottom:18px">${r.a}</div>`:'')+`<div style="font-size:${r.fs||120}px;line-height:.95">${r.b}</div>`;D.ex.append(d);return{e:d,t:r.t}})};
const exam=(x,a,b,RW)=>{const xi=x>=a&&x<b+.5?E(x,a,.55):0,xo=IO(x,b-.05,b+.4);show('ex',xi>0&&xo<1?1:0,`perspective(1800px) translateY(${(1-xi)*1700-xo*1700}px) rotateX(${(1-xi)*-28}deg) rotate(${mix(-5,0,xi)}deg)`);RW.forEach(r=>{const k=E(x,r.t,.35);r.e.style.opacity=cl(k*2);r.e.style.transform=`scale(${mix(.86,1,k)})`})};
mk('front','src','tag',CFG.src+' 3D scenes are schematic. For education, not medical advice.','left:70px;top:900px;width:940px;padding:34px 36px;background:rgba(20,21,25,.92);font-size:37px;font-weight:600;line-height:1.22;text-align:center');
mk('front','nmx','hd sh','#NeuroMot',C+'top:620px;font-size:200px;'+SH);
mk('front','scm','tag sh','Schematic',C+'top:1560px;font-size:34px');
mk('front','top','tag',`<span style="font-weight:800">#NeuroMot</span><span class=a style="right:0;top:0;white-space:nowrap;opacity:.9">Brain Story ${CFG.no}</span>`,'left:70px;top:62px;width:940px;font-size:42px');
const sv=document.createElementNS('http://www.w3.org/2000/svg','svg');sv.setAttribute('width',1080);sv.setAttribute('height',1920);sv.style.cssText='position:absolute;left:0;top:0';sv.innerHTML='<path id=l1 fill=none stroke=#ff9a3c stroke-width=6 /><path id=l2 fill=none stroke=#c8321a stroke-width=6 />';$('front').prepend(sv);
/* captions */
const CH=[];TM.lines.forEach(l=>{let c=[];const fl=()=>{if(c.length)CH.push({s:c[0][1],e:c[c.length-1][2],w:c});c=[]};l.words.forEach(x=>{const len=c.reduce((q,y)=>q+y[0].length+1,0);if(len+x[0].length>21)fl();c.push(x);if(/[.,?!]$/.test(x[0]))fl()});fl()});
CH.forEach((c,i)=>{c.x=i<CH.length-1?Math.min(CH[i+1].s,c.e+.45):c.e+.3});let lastCap='';
const caps=(x,ink)=>{const no=x<HK||(x>=QA&&x<QB)||x>=NM-.05||x>=EN;const c=no?null:CH.find(c=>x>=c.s-.04&&x<c.x-.04);$('cap').className='a'+(ink?' ink':'');const h=c?c.w.map(q=>`<span style="color:${x>=q[1]-.04&&x<q[2]+.02?(ink?'#c4500a':'#ff9a3c'):(ink?'#1b1c20':'#fff')}">${q[0]}</span>`).join(''):'';if(h!==lastCap)$('cap').innerHTML=lastCap=h;if(c)$('cap').style.transform=`scale(${mix(.93,1,E(x,c.s-.04,.16))})`};




const common=(x,ink,bright)=>{const loop=lin(x,DUR-.4,DUR-.04),q=question(x),so=x>=EN?E(x,NM+.05,.3)*(1-loop):0;const dz=`scale(${1+.012*Math.max(0,x-NM)})`;show('src',so,dz);show('nmx',so,dz);D.top.style.color=ink?'#1b1c20':'#fff';D.top.style.textShadow=ink?'none':'0 2px 12px rgba(0,0,0,.8)';show('top',q?0:1);$('vig').style.opacity=ink||bright||q?0:.9;caps(x,ink);return loop};
const ready=async()=>{await document.fonts.ready;await Promise.all([900,800,700,600].map(k=>document.fonts.load(k+' 40px BC')));await Promise.all([...document.images].map(i=>i.decode().catch(e=>console.log('IMG',i.src))));window.READY=1};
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

const K=window.MARKS={h:0,a1:w('hook','auguste')-.08,q2:w('hook','what',1)-.12,a2:w('hook','auguste',1)-.08,a:QA,b:QB,wo:w('meet','woman')-.3,ls:w('meet','lost')-.45,
 br:s('brain')-.15,mi:w('brain','put')-.1,mc:w('brain','microscope')-.3,p:s('plq')-.15,p1:w('plq','between')+.35,p2:w('plq','inside')-.15,p3:w('plq','tangles')-.1,
 t:s('talk')-.15,nb:w('talk','nobody')-.1,e:s('exam')-.15,e1:w('exam','plaques')-.05,e2:w('exam','tangles')-.05,
 z:s('twist')-.15,z2:w('twist','now')-.1,en:EN,nm:NM,end:DUR};
/* brain */
const brain=new T.Group(),bi=new T.Group();sc.add(brain);brain.add(bi);bi.rotation.x=-Math.PI/2;bi.position.set(0,-12,-18);
const BM=new T.ShaderMaterial({...blend,vertexShader:`attribute float h;varying float H;varying vec3 n,v,p;void main(){H=h;p=position;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);v=cameraPosition-q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`varying float H;varying vec3 n,v,p;void main(){${LIT}float ao=smoothstep(-.8,.55,-H);vec3 g=mix(vec3(.17,.17,.19),vec3(.86,.86,.88),ao)*(.2+.95*d)+f*vec3(.5,.6,.75)*.5;gl_FragColor=vec4(pow(g,vec3(.9)),1.);}`});
for(const n of 'LRC')bi.add(new T.Mesh(await load(n+'.bin',1),BM));
/* nerve cells, plaques outside, tangles inside */
const NG=new T.Group();sc.add(NG);const POS=[[0,-30,40,1.25],[-250,140,-60,1],[250,190,-80,1],[-265,-270,-40,1.05],[270,-240,-30,1.05],[10,360,-170,.95],[-20,-450,-90,1],[-460,-60,-220,1],[470,0,-230,1]];
const cg=(k)=>new T.ShaderMaterial({side:T.DoubleSide,...blend,depthWrite:false,uniforms:{a:{value:1},fg:{value:k}},vertexShader:NV,fragmentShader:`uniform float a,fg;varying vec3 n,v,p;void main(){${LIT}float g=(.13+.72*f+sp*.4)*a*fg;gl_FragColor=vec4((vec3(.62,.70,.86)*(.5+.6*d)+f*.35)*g,g);}`});
const cells=POS.map((p,i)=>{const m=new T.Mesh(neuron(V(p[0],p[1],p[2]),p[3],i<1),cg(i?(p[2]<-100?.45:.8):1.15));m.renderOrder=4;NG.add(m);return m});
const PM=mat([.88,.25,.13],{a:1}),TM2=mat([1,.55,.14],{a:1});
const PL=[[-120,85,30,1.15],[135,40,20,1],[-115,-190,20,.9],[125,-150,-10,1.05],[20,215,-40,.9]];
const plaques=PL.map((q,k)=>{const M=new Mesh0();for(let i=0;i<230;i++){const d=V(rr(-1,1),rr(-1,1),rr(-1,1)).normalize(),L=(rnd()<.35?rr(6,16):rr(16,34))*q[3];let c=d.clone().multiplyScalar(rr(0,9));const P=[c.clone()],Q=[1.3];const u=d.clone();for(let j=0;j<6;j++){u.add(V(rr(-.45,.45),rr(-.45,.45),rr(-.45,.45))).normalize();c=c.clone().addScaledVector(u,L/6);P.push(c);Q.push(mix(1.2,.45,j/5))}M.tube(P,Q,0,5)}const m=new T.Mesh(M.geo(),PM);m.position.set(q[0],q[1],q[2]);m.renderOrder=3;NG.add(m);return m});
const tangles=POS.slice(0,5).map((p,k)=>{const M=new Mesh0(),z=p[3];for(let i=0;i<(k?14:26);i++){const o=rr(0,6.28),r0=rr(3,14)*z,tw=rr(.035,.075)*(rnd()<.5?-1:1),y0=rr(-19,-8)*z,y1=rr(20,72)*z;for(const h of[0,3.14]){const P=[],Q=[];for(let j=0;j<=46;j++){const y=mix(y0,y1,j/46),sh=(y<0?Math.sqrt(Math.max(.05,1-(y/(24*z))**2)):mix(1,.2,cl(y/(58*z)))),a=o+y*tw,b=y*.33+h;P.push(V(r0*sh*Math.cos(a)+Math.cos(b)*.95,y,r0*sh*Math.sin(a)+Math.sin(b)*.95));Q.push(.72)}M.tube(P,Q,0,5)}}const m=new T.Mesh(M.geo(),TM2);m.position.set(p[0],p[1],p[2]);m.renderOrder=3;NG.add(m);return m});
/* DOM */
const qa=(id,y,q,a)=>{mk('front',id+'q','hd',q,`left:60px;top:${y}px;width:960px;white-space:nowrap;font-size:${q.includes('<br>')?138:122}px;line-height:.95;padding:26px 40px 40px;background:#e6e7ea;color:#1b1c20`);mk('front',id+'a','huge sh',a,`right:60px;top:${y+(q.includes('<br>')?345:205)}px;font-size:250px;white-space:nowrap;color:#ff9a3c;${SH}`)};
qa('a',170,'What is your name?','Auguste.');qa('b',700,"What is your<br>husband’s name?",'Auguste.');
bgpic('al','alz.jpg','grayscale(1) contrast(1.05) brightness(.86)');bgpic('au','aug_f.jpg','grayscale(1) contrast(1.05)');
mk('front','m1','hd sh','Alois<br>Alzheimer',C+'top:880px;font-size:200px;line-height:.88;'+SH);mk('front','m2','hd','Frankfurt, 1901',C+'left:190px;width:700px;top:1245px;font-size:96px;padding:0 0 14px;background:#ff9a3c;color:#1b1c20');
mk('front','m3','hd sh','Auguste, <span class=or>51</span>',C+'top:1140px;font-size:190px;'+SH);mk('front','m4','hd sh','“I have lost<br><span class=or>myself</span>”',C+'top:1010px;font-size:196px;line-height:.9;'+SH);
mk('front','pc','tag','Photos: Wikimedia Commons, public domain',C+'top:1560px;font-size:34px;'+SH);
mk('front','y1','huge sh','1906',C+'top:140px;font-size:400px;'+SH);mk('front','y2','hd sh','Under the<br><span class=or>microscope</span>',C+'top:150px;font-size:190px;line-height:.9;'+SH);
mk('mid','ln','','','left:-160px;top:200px;width:1400px;height:1400px;border-radius:50%;box-shadow:0 0 0 900px #0d0e12,inset 0 0 90px 30px rgba(0,0,0,.85)');
mk('front','l1','hd sh','<span style="color:#ff6b4f">Plaques</span>',C+'top:150px;font-size:230px;'+SH);mk('front','l1b','hd sh','between the cells',C+'top:385px;font-size:120px;'+SH);
mk('front','l2','hd sh','<span class=or>Tangles</span>',C+'top:150px;font-size:230px;'+SH);mk('front','l2b','hd sh','inside the cells',C+'top:385px;font-size:120px;'+SH);
mk('mid','rm','',`<svg width=1080 height=1920>${Array.from({length:35},(_,i)=>`<circle cx=${120+(i%7)*140} cy=${560+(i/7|0)*140} r=50 fill=#c9ccd3 />`).join('')}</svg>`,'inset:0');const RC=[...D.rm.querySelectorAll('circle')];
mk('front','r1','hd sh','A room full of doctors',C+'top:190px;font-size:126px;'+SH);mk('front','r2','huge sh','0',C+'top:380px;font-size:900px;line-height:.8;color:#ff9a3c;'+SH);mk('front','r3','hd sh','questions',C+'top:1130px;font-size:220px;'+SH);
const RW=examCard([{a:'Plaques: outside the cell',b:'Amyloid',bg:'#a3230f',fg:'#fff',t:K.e1,fs:190},{a:'Tangles: inside the cell',b:'Tau',bg:'#ff9a3c',fg:'#1b1c20',t:K.e2,fs:190}]);
mk('front','z1','hd sh','She lost her name',C+'top:1190px;font-size:140px;'+SH);mk('front','z2','hd sh','Now the world<br><span class=or>remembers it</span>',C+'top:1040px;font-size:174px;line-height:.92;'+SH);
D.al.children[0].style.webkitMaskImage='linear-gradient(180deg,#000 60%,transparent 97%)';D.au.children[0].style.maskImage=D.au.children[0].style.webkitMaskImage='linear-gradient(180deg,#000 62%,transparent 97%)';
const LK=(x,A)=>{let i=0;while(i<A.length-2&&x>A[i+1][0])i++;const a=A[i],b=A[i+1],t=io(lin(x,a[0],b[0]));return a.map((q,j)=>mix(q,b[j],t))};
const CK=[[K.mc,0,-10,0,-8,4,900,-60],[K.p-.1,-10,10,0,-6,6,760,-60],[K.p1+.5,-104,82,28,-14,8,400,-90],[K.p2-.05,-104,82,28,-4,8,340,-90],[K.p3+.5,0,-15,40,8,6,270,-90],[K.t+.4,0,-12,40,16,6,255,-90]];
window.frame=x=>{$('paper').style.visibility='hidden';const loop=common(x,false,false);
 const h1=x<QA+.2?1-IO(x,QA-.05,QA+.15):loop,sq=x<QA+.2?1:1;show('aq',h1,`scale(${1+.006*Math.min(x,4)})`);show('aa',x<QA+.2?h1:loop,x<QA&&x>=K.a1?`scale(${1+.14*Math.exp(-(x-K.a1)*6)})`:'');
 show('bq',x<QA+.2?mix(.32,1,E(x,K.q2,.25))*h1:loop*.32,x<QA?`scale(${1+.05*Math.exp(-Math.max(0,x-K.q2)*6)*(x>=K.q2?1:0)})`:'');show('ba',x>=K.a2&&x<QA+.2?E(x,K.a2,.2)*h1:0,pop(x,K.a2,1.4));
 const ao=x>=QB-.05&&x<K.wo+.3?E(x,QB-.05,.4)*(1-IO(x,K.wo-.05,K.wo+.25)):0;place('al',mix(1130,1200,lin(x,QB,K.wo)),.5,.36,600,.10,ao);
 const tz=x>=K.z-.05&&x<EN+.4,fin=x>=EN;const uo=x>=K.wo-.05&&x<K.br+.3?E(x,K.wo-.05,.4)*(1-IO(x,K.br-.05,K.br+.25)):tz?E(x,K.z,.4)*(1-IO(x,EN-.05,EN+.3)):0;place('au',tz?mix(2050,1900,lin(x,K.z,EN)):mix(1750,2000,lin(x,K.wo,K.br)),.445,.49,tz?640:610,.05,uo);
 show('m1',vis(x,QB+.1,K.wo));show('m2',vis(x,QB+.35,K.wo));show('m3',vis(x,K.wo+.15,K.ls));show('m4',vis(x,K.ls,K.br,.3),pop(x,K.ls,1.12));show('pc',.85*Math.max(vis(x,QB+.3,K.br),vis(x,K.z+.2,EN)));
 const g=x>=K.br-.02&&x<K.t+.4;$('gl').style.visibility=g?'visible':'hidden';
 if(g){const b=x<K.mc;brain.visible=b;NG.visible=!b;if(b){const k=IO(x,K.mi,K.mc+.1);orb(V(mix(0,20,k),mix(0,30,k),0),-52+16*(x-K.br)*.6,mix(10,24,k),mix(560,150,k),mix(-60,-40,k));$('gl').style.opacity=E(x,K.br,.35)*(1-IO(x,K.mc-.2,K.mc))}
  else{const q=LK(x,CK);orb(V(q[1],q[2],q[3]),q[4]+2*Math.sin(x),q[5],q[6],q[7]);const tn=E(x,K.p3-.1,.5),pn=E(x,K.p1-.25,.5),mo=IO(x,K.p2,K.p3+.3);
   plaques.forEach((m,i)=>{m.rotation.y=x*.12+i;const s0=mix(.001,1,back(lin(x,K.p1-.3+i*.05,K.p1+.35+i*.05)));m.scale.setScalar(Math.max(.001,s0))});PM.uniforms.a.value=mix(1,.35,mo)*pn;TM2.uniforms.a.value=tn;tangles.forEach(m=>m.visible=tn>.01);
   $('gl').style.opacity=E(x,K.mc,.3)*(1-IO(x,K.t,K.t+.3))}R.render(sc,cam)}
 const lv=x>=K.mc-.05&&x<K.p1?E(x,K.mc-.05,.25)*1:0,lg=IO(x,K.p+.1,K.p1);show('ln',lv*(1-lg),`scale(${1+lg*.9})`);D.ln.style.visibility=lv*(1-lg)>.01?'visible':'hidden';
 show('scm',.8*vis(x,K.br+.3,K.t));show('y1',vis(x,K.br+.1,K.mi));show('y2',vis(x,K.mi+.05,K.p));show('l1',vis(x,K.p1,K.p2,.3),pop(x,K.p1));show('l1b',vis(x,K.p1+.15,K.p2));show('l2',vis(x,K.p3,K.t,.3),pop(x,K.p3));show('l2b',vis(x,K.p3+.15,K.t));
 const rv=vis(x,K.t+.05,K.e);show('rm',rv*mix(1,.13,E(x,K.nb,.4)));RC.forEach((c,i)=>c.setAttribute('r',50*back(lin(x,K.t+.1+i*.018,K.t+.45+i*.018))));show('r1',vis(x,K.t+.1,K.nb));show('r2',vis(x,K.nb,K.e,.3),pop(x,K.nb,1.35));show('r3',vis(x,K.nb+.25,K.e));
 exam(x,K.e,K.z,RW);show('z1',vis(x,K.z+.1,K.z2));show('z2',vis(x,K.z2,EN,.3),pop(x,K.z2));
};
await ready();
