const CFG={no:27,seed:83,q:'9 days in bed. Worth it?',o1:'Yes',o2:'No',fs1:330,fs2:360,hk:()=>S.ask.start-.15,
src:'Sources: Bier, Dtsch Z Chir 1899;51:361-9. Wulf, The centennial of spinal anesthesia, Anesthesiology 1998;89:500-6, doi:10.1097/00000542-199808000-00028. Postdural Puncture Headache, StatPearls. Photo: Bain News Service, Library of Congress, public domain. Brain surface: FreeSurfer fsaverage.'};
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
const K=window.MARKS={h:0,sy:w('hook','syringe')-.15,a:QA,b:QB,nu:w('who','numb')-.15,
 l:s('leak')-.15,six:w('leak','six')-.05,hi:w('leak','now')-.1,ru:w('leak','runs')-.2,lo:w('leak','lost')-.25,
 c:s('swap')-.15,as:w('swap','the')-.1,p1:w('swap','pinches')-.1,p2:w('swap','hits')-.1,np:w('swap','no')-.08,
 n:s('party')-.15,nx:w('party','next')-.2,up:w('party','stands')-.1,hu:w('party','hurts')-.25,fl:w('party','lies')-.15,go:w('party','gone')-.3,
 y:s('why')-.15,ho:w('why','hole')-.25,le:w('why','leaks')-.15,dr:w('why','pressure')-.1,e:s('exam')-.15,e1:w('exam','headache')-.05,e2:w('exam','worse')-.05,e3:w('exam','better')-.05,
 t:s('twist')-.15,t2:w('twist','taught')-.15,en:EN,nm:NM,end:DUR};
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
/* brain on its stalk */
const BR=new T.Group();sc.add(BR);const bi=new T.Group();BR.add(bi);bi.rotation.x=-Math.PI/2;bi.position.set(0,-12,14);const BU={pain:{value:0}};const BM=new T.ShaderMaterial({uniforms:BU,vertexShader:`attribute float h;varying float H;varying vec3 n,v,p;void main(){H=h;p=position;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);v=cameraPosition-q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`uniform float pain;varying float H;varying vec3 n,v,p;void main(){${LIT}float ao=smoothstep(-.8,.55,-H);vec3 b=mix(mix(vec3(.17,.17,.19),vec3(.86,.86,.88),ao),mix(vec3(.30,.03,.01),vec3(1.05,.30,.14),ao),pain);gl_FragColor=vec4(pow(b*(.2+.95*d)+f*mix(vec3(.5,.6,.75),vec3(1.,.4,.2),pain)*.5,vec3(.9)),1.);}`});for(const n of'LRC')bi.add(new T.Mesh(await load(n+'.bin',1),BM));
{const M=new Mesh0(),P=[],Q=[];for(let i=0;i<=40;i++){const u=i/40;P.push(V(0,-48-u*170,2-14*u));Q.push(mix(10,6,Math.min(1,u*2.2)))}M.tube(P,Q,0,24);BR.add(new T.Mesh(M.geo(),mat([.78,.77,.74])))}
/* DOM */
bgpic('bp','bier.jpg','grayscale(1) contrast(1.06)');
mk('front','h1','hd sh','He tested it<br><span class=or>on himself</span>',C+'top:1070px;font-size:215px;line-height:.88;'+SH);mk('front','h2','hd sh','The syringe<br><span class=or>did not fit</span>',C+'top:1070px;font-size:215px;line-height:.88;'+SH);
mk('front','y1','huge sh','1898',C+'top:140px;font-size:400px;'+SH);mk('front','y2','hd sh','Numb <span class=or>only the legs</span>',C+'top:170px;font-size:140px;'+SH);
mk('mid','sx','',`<svg width=1080 height=760>${[0,1,2,3,4,5].map(i=>`<g transform="translate(${220+(i%3)*320},${180+(i/3|0)*330})"><circle r=125 fill=#e6e7ea /><path d="M-58 4L-16 48L62 -44" stroke=#d96b0b stroke-width=30 fill=none stroke-linecap=round stroke-linejoin=round pathLength=1 stroke-dasharray=1 /></g>`).join('')}</svg>`,'left:0;top:540px');const SX=[...D.sx.querySelectorAll('g')];
mk('front','l0','hd sh','<span class=or>6</span> patients. It works.',C+'top:190px;font-size:124px;'+SH);mk('front','l1','hd sh','Now, <span class=or>himself</span>',C+'top:170px;font-size:190px;'+SH);mk('front','l2','hd sh','The fluid <span style="color:#8fb8ff">runs out</span>',C+'top:170px;font-size:146px;'+SH);mk('front','l3','hd sh','The drug is <span class=or>lost</span>',C+'top:170px;font-size:166px;'+SH);
mk('front','c0','hd sh','They change places',C+'top:170px;font-size:132px;'+SH);
const cd=(id,Y,a,b,bg,fg)=>mk('mid',id,'',`<div class=hd style="font-size:78px;opacity:.85">${a}</div><div class=hd style="font-size:160px;margin-top:6px;white-space:nowrap">${b}</div>`,`left:90px;top:${Y}px;width:900px;height:330px;padding:32px 46px;background:${bg};color:${fg};box-shadow:0 24px 60px rgba(0,0,0,.5)`);
cd('k1',440,'The surgeon','Bier','#ff9a3c','#1b1c20');cd('k2',830,'The assistant','Hildebrandt','#e6e7ea','#1b1c20');mk('front','kn','hd','Gets the needle','left:585px;top:0;width:385px;font-size:58px;text-align:center;padding:4px 0 12px;background:#a3230f;color:#fff');
mk('front','q0','huge sh','No pain',C+'top:170px;font-size:300px;'+SH);cd('q1',560,'Test 1','He pinches','#e6e7ea','#1b1c20');cd('q2',950,'Test 2','He hits the shin','#c9ccd3','#1b1c20');D.q2.children[1].style.fontSize='128px';D.q1.style.height=D.q2.style.height='300px';
mk('front','n1','hd sh','The next day',C+'top:170px;font-size:190px;'+SH);mk('front','n2','hd sh','Standing: <span style="color:#ff6b4f">pain</span>',C+'top:170px;font-size:178px;'+SH);mk('front','n3','hd sh','Lying flat: <span class=or>no pain</span>',C+'top:170px;font-size:142px;'+SH);
mk('front','v1','hd sh','A small <span class=or>hole</span>',C+'top:170px;font-size:200px;'+SH);mk('front','v2','hd sh','The fluid <span style="color:#8fb8ff">leaks</span>',C+'top:170px;font-size:180px;'+SH);mk('front','v3','hd sh','The pressure <span style="color:#ff6b4f">drops</span>',C+'top:170px;font-size:138px;'+SH);
mk('mid','ga','','<div class=a style="left:0;top:0;width:150px;height:800px;background:rgba(14,15,20,.88);border:8px solid #e6e7ea"></div><div class=a id=gf style="left:16px;bottom:16px;width:134px;background:#8fb8ff"></div>','left:120px;top:460px;width:166px;height:816px');
const RW=examCard([{b:'Headache after a<br>spinal needle',bg:'#26282e',fg:'#fff',t:K.e1,fs:106},{a:'Standing',b:'Worse',bg:'#a3230f',fg:'#fff',t:K.e2,fs:150},{a:'Lying flat',b:'Better',bg:'#ff9a3c',fg:'#1b1c20',t:K.e3,fs:150}]);
mk('front','t1','hd sh','9 days in bed',C+'top:900px;font-size:180px;'+SH);mk('front','t2','hd sh','One headache,<br><span class=or>explained</span>',C+'top:890px;font-size:172px;line-height:.92;'+SH);
mk('front','dy','',`<svg width=1080 height=130>${Array.from({length:9},(_,i)=>`<g transform="translate(${116+i*106},65)"><rect x=-44 y=-54 width=88 height=108 fill=#c9ccd3 /><text y=28 text-anchor=middle font-family=BC font-weight=900 font-size=78 fill=#1b1c20>${i+1}</text></g>`).join('')}</svg>`,'left:0;top:1250px');const DY=[...D.dy.querySelectorAll('g')];
mk('front','pc','tag','Photo: Bain News Service, Library of Congress, public domain',C+'top:1560px;font-size:34px;'+SH);
D.bp.children[0].style.webkitMaskImage='linear-gradient(180deg,#000 62%,transparent 96%)';const LK=(x,A)=>{let i=0;while(i<A.length-2&&x>A[i+1][0])i++;const a=A[i],b=A[i+1],t=io(lin(x,a[0],b[0]));return a.map((q,j)=>mix(q,b[j],t))};
const CK=[[QB,0,10,-6,52,14,560,-60],[K.l,0,0,-8,78,8,470,-60],[K.hi,0,4,-66,84,6,600,-60],[K.ru,0,-4,-74,88,5,570,-60],[K.c,0,-14,-82,92,4,520,-60],[K.y,0,8,-18,80,8,330,-60],[K.ho+.3,0,9,-16,86,6,170,-60],[K.le+.2,0,4,-18,90,5,180,-60],[K.e+.4,0,2,-16,94,4,230,-60]];
window.frame=x=>{$('paper').style.visibility='hidden';const loop=common(x,false,false);
 const po=x<QA+.3?1-IO(x,QA-.05,QA+.2):x>=K.t&&x<EN+.3?E(x,K.t-.05,.4)*(1-IO(x,EN-.05,EN+.25)):loop,k=x<QA+.3?lin(x,0,QA):x<EN+.3?lin(x,K.t,EN):0;place('bp',x>=K.t&&x<EN+.3?mix(1700,1600,k):mix(1360,1450,k),.55,.27,x>=K.t&&x<EN+.3?450:488,x>=K.t&&x<EN+.3?.30:.05,po);
 show('h1',x<QA?1-IO(x,K.sy-.12,K.sy+.02):loop);show('h2',vis(x,K.sy,QA+.1,.3),pop(x,K.sy));show('pc',.85*vis(x,.4,QA-.05));
 const A=x>=QB-.02&&x<K.c+.35,B=x>=K.y-.02&&x<K.e+.4,H=x>=K.n-.02&&x<K.y+.35&&!B;const hid=x>=K.six-.15&&x<K.hi;
 $('gl').style.visibility=A||B||H?'visible':'hidden';SP.visible=A||B;BR.visible=H;
 if(A||B){const q=LK(x,CK);orb(V(q[1],q[2],q[3]),q[4]+2*Math.sin(x*.8),q[5],q[6],q[7]);SM.uniforms.num.value=A?IO(x,K.nu,K.nu+.9)*(1-IO(x,K.l,K.l+.3)):0;
  ND.visible=A&&x>=K.hi-.1;const ni=IO(x,K.hi+.05,K.hi+.75);ND.position.set(0,9.6-(1-ni)*-8,mix(-75,-13.5,ni));SY.visible=ND.visible&&x>K.hi+.2;const s1=IO(x,K.hi+.6,K.hi+1.0),bump=Math.sin(cl((x-K.hi-1.0)/.35)*3.14)*7;SY.scale.setScalar(.62);SY.position.set(0,mix(24,-1.5,s1)+26*IO(x,K.ru-.1,K.ru+.7),mix(-175,-108,s1)-bump-14*IO(x,K.ru-.1,K.ru+.7));
  DR.visible=(A&&x>K.ru-.4)||(B&&x>K.ho);if(A)drops(V(0,-2.5,-105),24,K.ru-.35,x,2.4,2.0);else drops(V(0,9.6,-20.8),20,K.ho+.35,x,1.6,.62);
  R.render(sc,cam);$('gl').style.opacity=(A?E(x,QB,.4)*(1-IO(x,K.c,K.c+.3))*(hid?1-.93*Math.min(E(x,K.six-.15,.25),1-IO(x,K.hi-.25,K.hi)):1):E(x,K.y,.35)*(1-IO(x,K.e,K.e+.3)))}
 if(H){const f=IO(x,K.fl,K.fl+.9),pn=E(x,K.hu,.4)*(1-IO(x,K.go-.2,K.go+.35));BU.pain.value=pn*(.78+.22*Math.sin(x*9));BR.rotation.z=f*Math.PI/2;BR.position.y=mix(-60,0,IO(x,K.up,K.up+.6))*(1-f)+f*-6;const sh=pn*Math.sin(x*46)*1.6;BR.position.x=sh-34;orb(V(0,-22,0),mix(-46,-24,lin(x,K.n,K.y)),10,mix(620,700,f),-60);R.render(sc,cam);$('gl').style.opacity=E(x,K.n,.35)*(1-IO(x,K.y,K.y+.3))}
 show('scm',.8*Math.max(vis(x,QB+.3,K.c),vis(x,K.n+.3,K.e)));
 show('y1',vis(x,QB+.1,K.nu));show('y2',vis(x,K.nu,K.l));show('l0',vis(x,K.l+.1,K.hi));const sv2=vis(x,K.six-.2,K.hi);show('sx',sv2);SX.forEach((g,i)=>{const t=K.six-.15+i*.07;g.style.opacity=E(x,t,.2);g.children[1].setAttribute('stroke-dashoffset',1-lin(x,t+.1,t+.32))});
 show('l1',vis(x,K.hi,K.ru));show('l2',vis(x,K.ru,K.lo));show('l3',vis(x,K.lo,K.c));
 const cv=vis(x,K.c+.05,K.p1),sw=IO(x,K.c+.45,K.c+1.15);show('c0',vis(x,K.c+.1,K.p1));const y1=440+390*sw,y2=830-390*sw;D.k1.style.top=y1+'px';D.k2.style.top=y2+'px';show('k1',cv,`translateX(${Math.sin(sw*3.1416)*-60}px) scale(${1-.05*Math.sin(sw*3.1416)})`);show('k2',cv,`translateX(${Math.sin(sw*3.1416)*60}px) scale(${1+.05*Math.sin(sw*3.1416)})`);D.kn.style.top=(y2+30)+'px';show('kn',vis(x,K.as+.35,K.p1),pop(x,K.as+.35));
 show('q1',vis(x,K.p1,K.n),`translateX(${(1-E(x,K.p1,.4))*-900}px)`);const hit=x>K.p2?Math.exp(-(x-K.p2-.15)*7)*Math.sin((x-K.p2)*60)*14*(x>K.p2+.15?1:0):0;show('q2',vis(x,K.p2,K.n),`translateX(${(1-E(x,K.p2,.4))*900+hit}px)`);show('q0',vis(x,K.np,K.n,.3),pop(x,K.np,1.4));
 show('n1',vis(x,K.nx,K.up));show('n2',vis(x,K.hu,K.fl),pop(x,K.hu));show('n3',vis(x,K.fl+.3,K.y));
 show('v1',vis(x,K.ho,K.le));show('v2',vis(x,K.le,K.dr));show('v3',vis(x,K.dr,K.e));show('ga',vis(x,K.dr-.1,K.e));$('gf').style.height=mix(768,250,IO(x,K.dr+.1,K.dr+1.1))+'px';
 exam(x,K.e,K.t,RW);show('t1',vis(x,K.t+.1,K.t2));show('t2',vis(x,K.t2,EN,.3),pop(x,K.t2));show('dy',vis(x,K.t+.1,EN));DY.forEach((g,i)=>{const k=E(x,K.t+.15+i*.09,.2);g.style.opacity=k;g.firstChild.setAttribute('fill',x>K.t+.3+i*.09?'#ff9a3c':'#c9ccd3')})};
await ready();
