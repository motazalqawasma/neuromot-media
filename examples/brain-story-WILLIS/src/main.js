const CFG={no:29,seed:67,q:'You can have one talent.',o1:'Science',o2:'Art',fs1:200,fs2:380,hk:()=>S.ask.start-.15,
src:'Sources: Willis T, Cerebri Anatome, London 1664. O’Connor JP, J R Soc Med 2003;96:139-43, doi:10.1258/jrsm.96.3.139. Neuroanatomy, Circle of Willis, StatPearls, NBK534861. Engraving from Cerebri Anatome: Wellcome Collection, CC BY 4.0, cropped, colors inverted. Brain surface: FreeSurfer fsaverage.'};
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
const K=window.MARKS={h:0,dw:w('hook','drew')-.2,a:QA,b:QB,wi:w('who','willis')-.3,wr:w('who','wren')-.3,dr:w('who','draws')-.15,
 i:s('ink')-.15,ba:w('ink','base')-.25,ri:w('ink','ring')-.2,y:s('why')-.15,cl:w('why','closes')-.15,ot:w('why','other')-.3,bt:w('why','but')-.1,nc:w('why','not')-.1,
 n:s('word')-.15,ne:w('word','neurology')-.2,q:s('wren')-.15,ar:w('wren','architect')-.15,sp:w('wren','cathedral')-.6,e:s('exam')-.15,e1:w('exam','circle')-.05,e2:w('exam','aneurysms')-.05,en:EN,nm:NM,end:DUR};
/* brain with painted areas */
const NS=12,BU={sp:{value:Array.from({length:NS},()=>new T.Vector4(0,0,0,1))},sc:{value:Array.from({length:NS},()=>new T.Vector3(1,.45,.1))},si:{value:new Float32Array(NS)},cut:{value:0},pain:{value:0}};
const BM=new T.ShaderMaterial({side:T.DoubleSide,uniforms:BU,vertexShader:`attribute float h;varying float H;varying vec3 n,v,p;void main(){H=h;p=position;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);v=cameraPosition-q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`uniform vec4 sp[${NS}];uniform vec3 sc[${NS}];uniform float si[${NS}],cut,pain;varying float H;varying vec3 n,v,p;void main(){if(cut>0.&&fract(p.y/16.+.5)<cut)discard;${LIT.replace(/sp=/,'spc=')}float ao=smoothstep(-.8,.55,-H);if(cut>0.&&dot(normalize(n),Q)<0.)ao=.62;vec3 b=mix(vec3(.17,.17,.19),vec3(.86,.86,.88),ao);float g=0.;for(int i=0;i<${NS};i++){float r=distance(p,sp[i].xyz)/sp[i].w,k=(1.-smoothstep(.82,1.,r))*si[i];b=mix(b,sc[i]*(.45+.75*ao),k);g=max(g,k);}gl_FragColor=vec4(pow(b*(.2+.95*d+.25*g)+f*vec3(.5,.6,.75)*.5*(1.-g*.7),vec3(.9)),1.);}`});
const BR=new T.Group();sc.add(BR);const bi=new T.Group();BR.add(bi);bi.rotation.x=-Math.PI/2;bi.position.set(0,-12,14);const BP={};
const spot=(i,x,y,z,r,c)=>{BU.sp.value[i].set(x,y,z,r);BU.sc.value[i].set(...c)};
for(const n of(window.BH||'LRC'))bi.add(BP[n]=new T.Mesh(await load(n+'.bin',1),BM));

/* ring of arteries, seen from below: x right, y front, z depth */
const AR=new T.Group();sc.add(AR);const SG={};const FL=U=>new T.ShaderMaterial({uniforms:U,vertexShader:`attribute float u;varying float t;varying vec3 n,v,p;void main(){t=u;p=position;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);v=cameraPosition-q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`uniform float fl,dk,rv,tm;varying float t;varying vec3 n,v,p;void main(){${LIT}float k=1.-smoothstep(fl-.02,fl+.02,rv>.5?1.-t:t);k*=1.-dk;vec3 b=mix(vec3(.50,.50,.54),vec3(1.,.36,.08),k);gl_FragColor=vec4(pow(b*(.25+.85*d+.25*d2)+sp*.35+f*.25,vec3(.92)),1.);}`});
const seg=(id,P,r0,r1)=>{const c=new T.CatmullRomCurve3(P.map(q=>V(...q))),N=40,A=c.getPoints(N),M=new Mesh0();M.tube(A,A.map((_,i)=>mix(r0,r1,i/N)),0,20);const U={fl:{value:0},dk:{value:0},rv:{value:0},tm:{value:0}},m=new T.Mesh(M.geo(),FL(U));AR.add(m);SG[id]={U,m,c};const cap=q=>{const s=new T.Mesh(new T.SphereGeometry(q[3],16,12),m.material);};return m};
for(const g of[-1,1]){const S1=g<0?'L':'R';seg('ica'+S1,[[g*30,-2,40],[g*27,3,24],[g*23,8,10],[g*21,10,0]],7,6.4);seg('mca'+S1,[[g*21,10,0],[g*38,12,2],[g*56,7,-3],[g*74,14,-2],[g*92,8,4]],6,3);
 seg('aca'+S1,[[g*21,10,0],[g*14,19,1],[g*6,27,1]],4.8,4.4);seg('a2'+S1,[[g*6,27,1],[g*5,42,4],[g*6,60,10],[g*4,80,16]],4.4,2.6);
 seg('pcom'+S1,[[g*21,10,0],[g*18,-5,-1],[g*15,-20,0]],3.2,3.2);seg('pca'+S1,[[0,-26,0],[g*8,-24,0],[g*15,-20,0],[g*30,-26,4],[g*44,-46,8],[g*50,-68,10]],5.4,2.8);seg('va'+S1,[[g*24,-100,14],[g*15,-86,8],[g*6,-74,0],[0,-66,-4]],5.4,5.2)}
seg('acom',[[-6,27,1],[0,28.4,1],[6,27,1]],3.4,3.4);seg('bas',[[0,-66,-4],[0,-50,-4],[0,-36,-2],[0,-26,0]],7,6.4);
const jm=mat([1,.36,.08]);const cj=(x,y,z,r)=>{const m=new T.Mesh(new T.SphereGeometry(r,24,16),FL({fl:{value:0},dk:{value:0},rv:{value:0},tm:{value:0}}));m.position.set(x,y,z);const n=m.geometry.attributes.position.count;m.geometry.setAttribute('u',new T.Float32BufferAttribute(new Float32Array(n),1));AR.add(m);return m.material.uniforms};
const J={l:cj(-21,10,0,6.6),r:cj(21,10,0,6.6),al:cj(-6,27,1,4.6),ar:cj(6,27,1,4.6),pl:cj(-15,-20,0,4.6),pr:cj(15,-20,0,4.6),b:cj(0,-26,0,6.4),v:cj(0,-66,-4,7)};
const clot=new T.Mesh(new T.IcosahedronGeometry(10.5,3),mat([.42,.05,.04]));clot.position.set(-29,0,34);AR.add(clot);
const an=new T.Mesh(new T.SphereGeometry(9,32,24),mat([1,.2,.1]));an.position.set(0,36,2);AR.add(an);
bgpic('mp','willis.jpg','grayscale(1) invert(1) contrast(1.12)');
D.mp.children[0].style.webkitMaskImage='linear-gradient(180deg,#000 58%,transparent 82%)';mk('front','h1','hd sh','He built<br><span class=or>a cathedral</span>',C+'top:1010px;font-size:220px;line-height:.88;'+SH);mk('front','h2','hd sh','And he drew<br><span class=or>the brain</span>',C+'top:1010px;font-size:230px;line-height:.88;'+SH);
const cd=(id,Y,a,b,bg,fg)=>mk('mid',id,'',`<div class=hd style="font-size:78px;opacity:.85">${a}</div><div class=hd style="font-size:128px;margin-top:6px;white-space:nowrap">${b}</div>`,`left:90px;top:${Y}px;width:900px;height:290px;padding:34px 46px;background:${bg};color:${fg};box-shadow:0 24px 60px rgba(0,0,0,.5)`);
mk('front','o1','hd sh','Oxford, 1660s',C+'top:160px;font-size:180px;'+SH);cd('k1',720,'The doctor','Thomas Willis','#e6e7ea','#1b1c20');cd('k2',1050,'The artist','Christopher Wren','#ff9a3c','#1b1c20');D.k2.children[1].style.fontSize='118px';
mk('front','i1','hd sh','Colored <span class=or>ink</span>',C+'top:165px;font-size:210px;'+SH);mk('front','i2','hd sh','A <span class=or>ring</span>',C+'top:165px;font-size:260px;'+SH);
mk('front','y1','hd sh','One artery <span style="color:#ff6b4f">closes</span>',C+'top:165px;font-size:150px;'+SH);mk('front','y2','hd sh','Blood takes <span class=or>a detour</span>',C+'top:165px;font-size:136px;'+SH);mk('front','y3','hd sh','Often <span style="color:#ff6b4f">not complete</span>',C+'top:165px;font-size:140px;'+SH);
mk('front','n0','hd sh','London, 1664',C+'top:165px;font-size:180px;'+SH);mk('front','n1','huge sh','Neurology',C+'top:880px;font-size:250px;color:#ff9a3c;'+SH);mk('front','n2','hd sh','a new word',C+'top:1160px;font-size:150px;'+SH);
mk('front','q1','hd sh','And Wren?',C+'top:165px;font-size:230px;'+SH);mk('front','q2','hd sh','Architect of<br><span class=or>Saint Paul’s</span>',C+'top:150px;font-size:190px;line-height:.9;'+SH);
/* dome, drawn as lines */
const ln=[];{const L=(d)=>ln.push(d);L('M90 900H990');L('M170 900V640H910V900');L('M250 640L540 520L830 640');for(let i=0;i<8;i++)L(`M${230+i*89} 890V660`);L('M330 520V430H750V520');for(let i=0;i<9;i++)L(`M${350+i*47} 515V440`);L('M345 430C345 210 455 120 540 112C625 120 735 210 735 430');L('M440 430C440 260 500 150 540 112C580 150 640 260 640 430');L('M540 430V112');L('M505 112V50H575V112');L('M505 50C510 20 530 8 540 4C550 8 570 20 575 50');L('M540 4V-60');L('M518 -36H562')}
mk('mid','do','',`<svg width=1080 height=1000 viewBox="0 -70 1080 1000">${ln.map(d=>`<path d="${d}" fill=none stroke=#e6e7ea stroke-width=9 stroke-linecap=round pathLength=1 stroke-dasharray=1 />`).join('')}</svg>`,'left:0;top:420px');const DP=[...D.do.querySelectorAll('path')];
mk('front','x0','hd sh','For your exam',C+'top:130px;font-size:130px;'+SH);mk('front','x1','hd sh','Circle of Willis',C+'top:1130px;font-size:170px;'+SH);mk('front','x2','hd sh','Most <span class=or>aneurysms</span><br>grow near it',C+'top:1080px;font-size:150px;line-height:.92;'+SH);
mk('front','pc','tag','Cerebri Anatome, 1664. Wellcome Collection, CC BY 4.0',C+'top:1560px;font-size:34px;'+SH);mk('front','vw','tag','Seen from below. Schematic',C+'top:1560px;font-size:34px;'+SH);
const f=(id,x,a,b,rv)=>{const U=SG[id].U;U.fl.value=1.04*lin(x,a,b)-.02;U.rv.value=rv?1:0};
window.frame=x=>{$('paper').style.visibility='hidden';const loop=common(x,false,false);
 const po=x<QA+.3?1-IO(x,QA-.05,QA+.2):Math.max(loop,vis(x,QB,K.i),vis(x,K.n,K.q)),k=x<QA+.3?lin(x,0,QA):x<K.i+.2?lin(x,QB,K.i):x<EN?lin(x,K.n,K.q):0;const md=x<QA+.3||x>=EN?0:x<K.i+.2?1:2;
 place('mp',md==0?mix(1250,1400,k):md==1?mix(1500,1300,k):mix(1300,1420,k),.5,.5,md==0?620:md==1?640:640,md==0?.04:md==1?.22:.30,po);show('pc',.85*Math.max(vis(x,.4,QA-.05),vis(x,QB+.3,K.i),vis(x,K.n+.3,K.q)));
 show('h1',x<QA?1-IO(x,K.dw-.12,K.dw+.02):loop);show('h2',vis(x,K.dw,QA+.1,.3),pop(x,K.dw));
 show('o1',vis(x,QB+.1,K.i));show('k1',vis(x,K.wi,K.i),`translateX(${(1-E(x,K.wi,.4))*-1000}px)`);show('k2',vis(x,K.wr,K.i),`translateX(${(1-E(x,K.wr,.4))*1000}px)`);
 const A=x>=K.i-.02&&x<K.n+.3,H=x>=K.e-.02&&x<EN+.3;$('gl').style.visibility=A||H?'visible':'hidden';
 if(A||H){const bs=A&&x<K.ri+.2;BR.visible=bs;for(let i=0;i<NS;i++)BU.si.value[i]=0;const T0=H?K.e:K.i+.3,sp=H?.35:1,at=q=>T0+q*sp;
  for(const g of'LR'){f('ica'+g,x,at(0),at(.5));f('mca'+g,x,at(.5),at(1.5));f('aca'+g,x,at(.5),at(.9));f('a2'+g,x,at(.9),at(1.6));f('va'+g,x,at(0),at(.4));f('pca'+g,x,at(1),at(1.9));f('pcom'+g,x,at(1.1),at(1.6))}f('bas',x,at(.4),at(1));f('acom',x,at(.9),at(1.2));
  const on=(u,t)=>u.fl.value=x>t?1.1:-.1;on(J.v,at(.4));on(J.b,at(1));for(const g of['l','r']){on(J[g],at(.5));on(J['a'+g],at(.9));on(J['p'+g],at(1.25))}
  /* clot in the artery on the left of the picture, then the detour */
  const w1=A?IO(x,K.cl,K.cl+.4):0,re=K.ot+.1;const dk=(U,t)=>U.dk.value=w1*(1-IO(x,t,t+.35));SG.icaL.U.dk.value=0;if(w1>0)SG.icaL.U.fl.value=mix(1.04,.62,w1);dk(SG.mcaL.U,re+.7);dk(SG.acaL.U,re+.25);dk(J.l,re+.5);dk(SG.a2L.U,re+.1);dk(J.al,re);
  if(w1>=1&&x>re){f('acaL',x,re+.2,re+.6,1);SG.acaL.U.dk.value=0;f('mcaL',x,re+.6,re+1.3);SG.mcaL.U.dk.value=0;J.l.dk.value=x>re+.6?0:1;SG.a2L.U.dk.value=0;J.al.dk.value=0;f('a2L',x,re,re+.4)}
  clot.visible=w1>0&&A;clot.scale.setScalar(Math.max(.01,w1));const nc=A?IO(x,K.nc,K.nc+.4):0;for(const i of['acom','pcomR'])SG[i].m.visible=nc<.5||Math.sin(x*16)>.2&&x<K.nc+.8;
  an.visible=H&&x>K.e2-.1;an.scale.setScalar(Math.max(.01,E(x,K.e2-.05,.6)*(1+.05*Math.sin(x*7))));
  const z=A?IO(x,K.ba,K.ri+.3):1;AR.rotation.x=0;AR.position.set(0,0,0);bi.rotation.set(Math.PI,0,0);bi.position.set(0,-2,-52);bi.rotation.set(0,Math.PI,0);
  orb(V(0,mix(-14,-6,z),0),H?14*Math.sin((x-K.e)*.6):mix(10,-8,lin(x,K.i,K.n)),mix(8,4,z),A?mix(700,560,z):x>K.e2?mix(560,450,IO(x,K.e2-.2,K.e2+.5)):560,H?30:-50);R.render(sc,cam);$('gl').style.opacity=A?E(x,K.i,.4)*(1-IO(x,K.n,K.n+.3)):E(x,K.e,.4)*(1-IO(x,EN-.05,EN+.25))}
 show('scm',.8*vis(x,K.q+.3,K.e));show('vw',.8*Math.max(vis(x,K.i+.3,K.n),vis(x,K.e+.3,EN)));
 show('i1',vis(x,K.i+.1,K.ri));show('i2',vis(x,K.ri,K.y),pop(x,K.ri));show('y1',vis(x,K.cl,K.ot));show('y2',vis(x,K.ot,K.nc-.3));show('y3',vis(x,K.nc-.3,K.n));
 show('n0',vis(x,K.n+.1,K.q));show('n1',vis(x,K.ne,K.q),pop(x,K.ne,1.4));show('n2',vis(x,K.ne+.15,K.q));
 show('q1',vis(x,K.q+.05,K.ar));show('q2',vis(x,K.ar,K.e));show('do',vis(x,K.q+.2,K.e));DP.forEach((p,i)=>{const t=K.q+.3+i*.055;p.setAttribute('stroke-dashoffset',1-lin(x,t,t+.45));p.setAttribute('stroke',x>K.sp+.2&&i>18?'#ff9a3c':'#e6e7ea')});
 show('x0',vis(x,K.e+.1,EN));show('x1',vis(x,K.e1,K.e2),pop(x,K.e1));show('x2',vis(x,K.e2,EN),pop(x,K.e2))};
await ready();
