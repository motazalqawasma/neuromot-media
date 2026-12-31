const CFG={no:36,seed:37,q:'Your doctor says: lumbar puncture.',o1:'Say yes',o2:'Another<br>test',fs1:172,fs2:200,hk:()=>S.ask.start-.15,
src:'Sources: Quincke H, Verh Congr Inn Med Wiesbaden 1891;10:321-39. Frederiks JA, Koehler PJ, The first lumbar puncture, J Hist Neurosci 1997;6:147-53. Wynter: PMC4614126. Photo: Heinrich Quincke, unknown author, Wikimedia Commons, public domain. Brain surface: FreeSurfer fsaverage.'};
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
const caps=(x,ink)=>{const no=x<HK||(x>=QA&&x<QB)||x>=NM-.05||x>=EN;const c=no?null:CH.find(c=>x>=c.s-.04&&x<c.x-.04&&!(c.s>=QA&&c.s<QB));$('cap').className='a'+(ink?' ink':'');const h=c?c.w.map(q=>`<span style="color:${x>=q[1]-.04&&x<q[2]+.02?(ink?'#c4500a':'#ff9a3c'):(ink?'#1b1c20':'#fff')}">${q[0]}</span>`).join(''):'';if(h!==lastCap)$('cap').innerHTML=lastCap=h;if(c)$('cap').style.transform=`scale(${mix(.93,1,E(x,c.s-.04,.16))})`};




const common=(x,ink,bright)=>{const loop=lin(x,DUR-.4,DUR-.04),q=question(x),so=x>=EN?E(x,NM+.05,.3)*(1-loop):0;const dz=`scale(${1+.012*Math.max(0,x-NM)})`;show('src',so,dz);show('nmx',so,dz);D.top.style.color=ink?'#1b1c20':'#fff';D.top.style.textShadow=ink?'none':'0 2px 12px rgba(0,0,0,.8)';show('top',q?0:1);$('vig').style.opacity=ink||bright||q?0:.9;caps(x,ink);return loop};
const ready=async()=>{await document.fonts.ready;await Promise.all([900,800,700,600].map(k=>document.fonts.load(k+' 40px BC')));await Promise.all([...document.images].map(i=>i.decode().catch(e=>console.log('IMG',i.src))));window.READY=1};
const K=window.MARKS={h:0,nd:w('hook','needle')-.45,a:QA,b:QB,qu:w('who','heinrich')-.15,nw:w('who','new')-.3,
 o:s('how')-.15,go:w('how','goes')-.1,fl:w('how','clear')-.1,ms:w('how','measures')-.2,c:s('cord')-.15,sc:w('cord','spinal')-.15,hi:w('cord','higher')-.15,rt:w('cord','roots')-.3,
 v:s('wyn')-.15,wy:w('wyn','walter')-.15,al:w('wyn','all')-.1,st:w('wyn','stayed')-.35,e:s('exam')-.15,e1:w('exam','cord')-.1,e2:w('exam','needle')-.1,e3:w('exam','below')-.45,en:EN,nm:NM,end:DUR};
window.BH='LRC';
/* brain with painted areas */
const NS=12,BU={sp:{value:Array.from({length:NS},()=>new T.Vector4(0,0,0,1))},sc:{value:Array.from({length:NS},()=>new T.Vector3(1,.45,.1))},si:{value:new Float32Array(NS)},cut:{value:0},pain:{value:0}};
const BM=new T.ShaderMaterial({side:T.DoubleSide,uniforms:BU,vertexShader:`attribute float h;varying float H;varying vec3 n,v,p;void main(){H=h;p=position;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);v=cameraPosition-q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`uniform vec4 sp[${NS}];uniform vec3 sc[${NS}];uniform float si[${NS}],cut,pain;varying float H;varying vec3 n,v,p;void main(){if(cut>0.&&fract(p.y/16.+.5)<cut)discard;${LIT.replace(/sp=/,'spc=')}float ao=smoothstep(-.8,.55,-H);if(cut>0.&&dot(normalize(n),Q)<0.)ao=.62;vec3 b=mix(vec3(.17,.17,.19),vec3(.86,.86,.88),ao);float g=0.;for(int i=0;i<${NS};i++){float r=distance(p,sp[i].xyz)/sp[i].w,k=(1.-smoothstep(.82,1.,r))*si[i];b=mix(b,sc[i]*(.45+.75*ao),k);g=max(g,k);}gl_FragColor=vec4(pow(b*(.2+.95*d+.25*g)+f*vec3(.5,.6,.75)*.5*(1.-g*.7),vec3(.9)),1.);}`});
const BR=new T.Group();sc.add(BR);const bi=new T.Group();BR.add(bi);bi.rotation.x=-Math.PI/2;bi.position.set(0,-12,14);const BP={};
const spot=(i,x,y,z,r,c)=>{BU.sp.value[i].set(x,y,z,r);BU.sc.value[i].set(...c)};
for(const n of(window.BH||'LRC'))bi.add(BP[n]=new T.Mesh(await load(n+'.bin',1),BM));

BM.fragmentShader=BM.fragmentShader.replace('float g=0.;','b=mix(b,mix(vec3(.30,.03,.01),vec3(1.05,.30,.14),ao),pain);float g=0.;');
/* lower spine, cut in half */
const SP=new T.Group();sc.add(SP);
const cut=(c,cc)=>new T.ShaderMaterial({side:T.DoubleSide,uniforms:{c:{value:new T.Color(...c)},cc:{value:new T.Color(...cc)}},vertexShader:`varying vec3 n,v,p,q0;void main(){vec4 q=modelMatrix*vec4(position,1.);q0=q.xyz;p=position;n=normalize(mat3(modelMatrix)*normal);v=cameraPosition-q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`uniform vec3 c,cc;varying vec3 n,v,p,q0;float h(vec3 a){return fract(sin(dot(floor(a),vec3(12.9,78.2,37.7)))*43758.5);}void main(){if(q0.x>0.)discard;vec3 g=normalize(n);if(dot(g,normalize(v))<0.){float s=h(q0*2.6)*.09+.05*sin(q0.y*.9+q0.z*.7)*sin(q0.z*1.1-q0.y*.4);gl_FragColor=vec4(cc*(.94+s),1.);return;}${LIT}gl_FragColor=vec4(pow(c*(.22+.8*d+.25*d2)+f*.25,vec3(.94)),1.);}`});
const vg=await load('vert.bin'),bone=cut([.84,.82,.78],[.66,.56,.44]),disc=cut([.45,.48,.55],[.30,.33,.40]);const YS=[-90,-60,-30,0,30,60,90];
YS.forEach(y=>{const m=new T.Mesh(vg,bone);m.position.y=y;SP.add(m);const d=new T.Mesh(new T.CylinderGeometry(17.6,17.6,8.2,48),disc);d.scale.z=.82;d.position.set(0,y+15,8);SP.add(d)});
const SM=new T.ShaderMaterial({...blend,depthWrite:false,side:T.DoubleSide,uniforms:{num:{value:0},a:{value:1}},vertexShader:NV,fragmentShader:`uniform float num,a;varying vec3 n,v,p;void main(){${LIT}float k=num*smoothstep(26.,-14.,p.y);vec3 c=mix(vec3(.45,.62,.95),vec3(1.,.50,.12),k);float g=(.20+.55*f+sp*.4+k*.25)*a;gl_FragColor=vec4((c*(.6+.5*d)+f*.25)*g,g);}`});
const sac=new T.Mesh(new T.CylinderGeometry(6.6,6.0,230,40,60,true),SM);sac.position.set(0,0,-14.5);sac.renderOrder=5;SP.add(sac);
{const M=new Mesh0();for(let i=0;i<16;i++){const a=rr(0,6.28),r=rr(.6,4.3),P=[],Q=[];for(let j=0;j<=40;j++){const y=120-j*6;P.push(V(r*Math.cos(a)+.5*Math.sin(y*.06+i),y,-14.5+r*Math.sin(a)+.5*Math.cos(y*.05+i*2)));Q.push(.55)}M.tube(P,Q,0,7)}const m=new T.Mesh(M.geo(),mat([.92,.84,.66]));SP.add(m)}
/* needle, hub, syringe */
const ND=new T.Group();SP.add(ND);const steel=mat([.80,.83,.88]),hubm=mat([1,.55,.14]);{const a=new T.Mesh(new T.CylinderGeometry(1.0,1.0,92,20),steel);a.rotation.x=Math.PI/2;a.position.z=-46;ND.add(a);const h=new T.Mesh(new T.LatheGeometry([[0,0],[1.6,0],[2.2,4],[4.6,6],[4.6,13],[3.2,13],[3.2,8]].map(q=>new T.Vector2(...q)),32),hubm);h.rotation.x=-Math.PI/2;h.position.z=-90;ND.add(h)}ND.rotation.x=-.10;
const SY=new T.Group();SP.add(SY);{const b=new T.Mesh(new T.LatheGeometry([[0,0],[5.6,0],[5.6,9],[11,12],[11,62],[14,62],[14,64],[11,64]].map(q=>new T.Vector2(...q)),40),glass([.8,.87,1],.10));b.renderOrder=6;SY.add(b);const f=new T.Mesh(new T.CylinderGeometry(10,10,30,36),glass([1,.6,.25],.34));f.position.y=28;f.renderOrder=5;SY.add(f);const p=new T.Mesh(new T.CylinderGeometry(9.8,9.8,5,36),steel);p.position.y=46;SY.add(p);const q=new T.Mesh(new T.CylinderGeometry(2.4,2.4,44,20),steel);q.position.y=68;SY.add(q);const t=new T.Mesh(new T.CylinderGeometry(11,11,3,36),steel);t.position.y=90;SY.add(t)}SY.rotation.x=-Math.PI/2;
const NDR=70,DR=new T.InstancedMesh(new T.IcosahedronGeometry(1,3),mat([.55,.74,1.05],{inst:1}),NDR);DR.frustumCulled=false;SP.add(DR);const M4=new T.Matrix4(),Q4=new T.Quaternion();
const drops=(from,rate,t0,x,spread,r)=>{for(let i=0;i<NDR;i++){const T0=t0+i/rate,q=x-T0;let z=0,p=from;if(q>0&&q<1.15){const fr=(i*.618)%1;z=r*(.7+.6*fr)*Math.min(1,q*8);p=V(from.x+(fr-.5)*spread,from.y-120*q*q-4*q,from.z+(((i*.37)%1)-.5)*spread-6*q*(spread>3?1:.3))}M4.compose(p,Q4,V(z||1e-4,(z||1e-4)*1.25,z||1e-4));DR.setMatrixAt(i,M4)}DR.instanceMatrix.needsUpdate=true};

SY.visible=false;
/* the cord, ending high */
const cdm=mat([.98,.62,.25]);{const P=[],Q=[];for(let i=0;i<=60;i++){const y=130-i*1.45;P.push(V(0,y,-14.5));Q.push(4.9*(i<38?1:Math.sqrt(Math.max(.002,1-Math.pow((i-38)/22,1.6)))))}const M=new Mesh0();M.tube(P,Q,0,28);SP.add(new T.Mesh(M.geo(),cdm))}
/* pressure tube */
const MT=new T.Group();SP.add(MT);{const g=new T.Mesh(new T.CylinderGeometry(3.4,3.4,120,28,1,true),glass([.8,.87,1],.12));g.position.y=60;g.renderOrder=6;MT.add(g);for(let i=1;i<12;i++){const r=new T.Mesh(new T.TorusGeometry(3.5,.22,6,28),steel);r.rotation.x=Math.PI/2;r.position.y=i*10;MT.add(r)}}const FM=new T.Mesh(new T.CylinderGeometry(2.7,2.7,1,28),mat([.35,.60,1.15]));MT.add(FM);
const HL='line-height:.88;',R1='<span style="color:#ff6b4f">',B1='<span style="color:#7fb0ff">',O1='<span class=or>',Z='</span>';
const tt=(id,h,z,Y=165)=>mk('front',id,'hd sh',h,C+`top:${Y}px;font-size:${z}px;`+HL+SH);
const cd=(id,Y,a,b,z,bg,fg,H=300)=>mk('mid',id,'',`<div class=hd style="font-size:80px;opacity:.85">${a}</div><div class=hd style="font-size:${z}px;margin-top:6px;line-height:.95">${b}</div>`,`left:90px;top:${Y}px;width:900px;height:${H}px;padding:32px 46px;background:${bg};color:${fg};box-shadow:0 24px 60px rgba(0,0,0,.5)`);
const OR=['#ff9a3c','#1b1c20'],WH=['#e6e7ea','#1b1c20'],DK=['#26282e','#fff'],BL=['#4f86f0','#fff'],RD=['#a3230f','#fff'];
const slide=(x,id,t,e,d=-1)=>show(id,vis(x,t,e),`translateX(${(1-E(x,t,.4))*1000*d}px)`);
const fadeB=id=>D[id].children[0].style.webkitMaskImage='linear-gradient(180deg,#000 70%,transparent 98%)';
const credit=h=>mk('front','pc','tag',h,C+'top:1560px;font-size:34px;'+SH);
const GL=(x,on)=>{$('gl').style.visibility=on?'visible':'hidden'};const gop=(x,a,b)=>{$('gl').style.opacity=E(x,a,.35)*(1-IO(x,b,b+.25))};

bgpic('bp','quin.jpg');D.bp.children[0].style.webkitMaskImage='linear-gradient(180deg,transparent 0,#000 9%,#000 60%,transparent 90%)';
tt('h1','Too much '+R1+'pressure'+Z,138);tt('h2','A needle in the '+O1+'back'+Z,126);tt('w0','Germany, 1891',185,150);tt('w1','Heinrich<br>'+O1+'Quincke'+Z,195,1020);
tt('o1','Between two '+O1+'bones'+Z,134);tt('o2','Clear '+B1+'fluid'+Z,230);tt('o3','He measures '+B1+'pressure'+Z,118);tt('c0','Why so low?',200);tt('c1','The '+O1+'cord'+Z+' ends here',134);tt('c2','Below: only '+B1+'roots'+Z,138);
tt('v0','Two methods',200,150);cd('k1',440,'Quincke','Needle',200,...OR,380);cd('k2',860,'Wynter, London','Tube',200,...WH,380);mk('front','kd','hd','All 4 patients died','left:470px;top:1130px;font-size:62px;padding:6px 24px 14px;background:#a3230f;color:#fff');
const RW=examCard([{a:'Adult cord ends',b:'L1 or L2',bg:OR[0],fg:OR[1],t:K.e1,fs:165},{a:'Needle goes in',b:'L3 to L4',bg:DK[0],fg:DK[1],t:K.e2,fs:165},{a:'Or one level below',b:'L4 to L5',bg:BL[0],fg:BL[1],t:K.e3,fs:165}]);
credit('Photo: Wikimedia Commons, public domain');
const LK=(x,A)=>{let i=0;while(i<A.length-2&&x>A[i+1][0])i++;const a=A[i],b=A[i+1],t=io(lin(x,a[0],b[0]));return a.map((q,j)=>mix(q,b[j],t))};
const CK=[[K.nd,-10,-62,80,8,640,-110],[QA,-10,-52,84,6,560,-110],[K.o,-6,-58,78,8,640,-90],[K.fl,-6,-62,84,6,540,-90],[K.ms,16,-70,88,4,640,-90],[K.c,20,-60,86,5,640,-90],[K.hi,52,-20,84,6,420,-90],[K.rt+.3,-14,-20,84,6,400,-90],[K.v,-20,-22,84,6,420,-90]];
window.frame=x=>{$('paper').style.visibility='hidden';const loop=common(x,false,false),L=x>=EN,X=L?0:x;const H=X<K.nd&&(x<QA||L),N=!L&&x>=K.nd&&x<QA+.3,A=x>=K.o-.02&&x<K.v+.28;GL(x,H||N||A||loop>0);BR.visible=H;SP.visible=!H;
 if(H){BU.pain.value=.75+.25*Math.sin(X*9);orb(V(0,3,32),mix(-60,-74,lin(X,0,K.nd)),12,mix(700,620,lin(X,0,K.nd))*(1+.012*Math.sin(X*9)),-40);R.render(sc,cam);$('gl').style.opacity=L?loop:1}
 if((N||A)&&!H){const q=LK(x,CK);orb(V(0,q[1],q[2]),q[3]+2*Math.sin(x*.8),q[4],q[5],q[6]);const g=N?IO(x,K.nd+.1,K.nd+.8):IO(x,K.go-.1,K.go+.8);ND.visible=N||x<K.c+.4;ND.position.set(0,-20-(1-g)*-8,mix(-85,-13.5,g));cdm.uniforms.hot.value=0;
  const cu=N?0:x<K.c?1:0;DR.visible=!N&&x>K.fl-.2&&x<K.ms;if(DR.visible)drops(V(0,-32,-105),20,K.fl,x,2.4,2.0);
  MT.visible=!N&&x>K.ms-.15&&x<K.c+.4;MT.position.set(0,-30,-108);const lv=68*IO(x,K.ms,K.ms+.9)+2*Math.sin(x*5);FM.scale.y=Math.max(.1,lv);FM.position.y=lv/2;MT.scale.setScalar(Math.max(.01,E(x,K.ms-.15,.3)));
  SM.uniforms.num.value=0;R.render(sc,cam);$('gl').style.opacity=N?E(x,K.nd,.2)*(1-IO(x,QA-.05,QA+.2)):E(x,K.o,.35)*(1-IO(x,K.v,K.v+.25))}
 show('h1',x<QA?1-IO(x,K.nd-.12,K.nd+.02):loop);show('h2',vis(x,K.nd,QA+.1,.3),pop(x,K.nd));
 const pv=vis(x,QB,K.o);place('bp',mix(1850,1990,lin(x,QB,K.o)),.49,.153,640,.06,pv);show('pc',.85*pv);show('w0',vis(x,QB+.1,K.o));show('w1',vis(x,K.qu,K.o),pop(x,K.qu));
 show('o1',vis(x,K.o+.1,K.fl));show('o2',vis(x,K.fl,K.ms));show('o3',vis(x,K.ms,K.c));show('c0',vis(x,K.c+.05,K.sc));show('c1',vis(x,K.sc,K.rt-.4));show('c2',vis(x,K.rt-.4,K.v));show('v0',vis(x,K.v+.05,K.e));slide(x,'k1',K.v+.35,K.e);slide(x,'k2',K.wy,K.e,1);show('kd',vis(x,K.al,K.e),pop(x,K.al));D.k1.style.filter=`brightness(${1+.1*vis(x,K.st,K.e)})`;D.k2.style.filter=`brightness(${1-.45*E(x,K.st,.3)})`;
 show('scm',.8*Math.max(vis(x,.3,QA),vis(x,K.o+.3,K.v)));exam(x,K.e,EN,RW)};
await ready();
