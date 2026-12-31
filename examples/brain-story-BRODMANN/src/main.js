const CFG={no:28,seed:91,q:'Your best work is rejected.',o1:'Try again',o2:'Walk<br>away',fs1:190,fs2:190,hk:()=>S.ask.start-.15,
src:'Sources: Brodmann K, Vergleichende Lokalisationslehre der Grosshirnrinde, Leipzig 1909. Geyer S et al, Front Hum Neurosci 2011;5:19, doi:10.3389/fnhum.2011.00019. Zilles K, Brain 2018;141:3262-78, doi:10.1093/brain/awy273. Portrait and 1909 map: Wikimedia Commons, public domain. Brain surface: FreeSurfer fsaverage.'};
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
const K=window.MARKS={h:0,ms:w('hook','missing')-.15,a:QA,b:QB,ko:w('who','korbinian')-.15,cu:w('who','cuts')-.1,mi:w('who','under')-.1,
 m:s('map')-.15,up:w('map','numbers')-.1,ft:w('map','fifty')-.1,mz:w('map','missing')-.15,ot:w('map','only')-.15,
 r:s('rej')-.15,rj:w('rej','rejected')-.05,lf:w('rej','left')-.15,d:s('die')-.15,fn:w('die','forty')-.1,st:w('die','more')-.1,us:w('die','still')-.15,
 e:s('exam')-.15,e1:w('exam','four')-.15,e2:w('exam','seventeen')-.15,e3:w('exam','forty')-.15,en:EN,nm:NM,end:DUR};
/* brain with painted areas */
const NS=12,BU={sp:{value:Array.from({length:NS},()=>new T.Vector4(0,0,0,1))},sc:{value:Array.from({length:NS},()=>new T.Vector3(1,.45,.1))},si:{value:new Float32Array(NS)},cut:{value:0},pain:{value:0}};
const BM=new T.ShaderMaterial({side:T.DoubleSide,uniforms:BU,vertexShader:`attribute float h;varying float H;varying vec3 n,v,p;void main(){H=h;p=position;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);v=cameraPosition-q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`uniform vec4 sp[${NS}];uniform vec3 sc[${NS}];uniform float si[${NS}],cut,pain;varying float H;varying vec3 n,v,p;void main(){if(cut>0.&&fract(p.y/16.+.5)<cut)discard;${LIT.replace(/sp=/,'spc=')}float ao=smoothstep(-.8,.55,-H);if(cut>0.&&dot(normalize(n),Q)<0.)ao=.62;vec3 b=mix(vec3(.17,.17,.19),vec3(.86,.86,.88),ao);float g=0.;for(int i=0;i<${NS};i++){float r=distance(p,sp[i].xyz)/sp[i].w,k=(1.-smoothstep(.82,1.,r))*si[i];b=mix(b,sc[i]*(.45+.75*ao),k);g=max(g,k);}gl_FragColor=vec4(pow(b*(.2+.95*d+.25*g)+f*vec3(.5,.6,.75)*.5*(1.-g*.7),vec3(.9)),1.);}`});
const BR=new T.Group();sc.add(BR);const bi=new T.Group();BR.add(bi);bi.rotation.x=-Math.PI/2;bi.position.set(0,-12,14);const BP={};
const spot=(i,x,y,z,r,c)=>{BU.sp.value[i].set(x,y,z,r);BU.sc.value[i].set(...c)};
for(const n of(window.BH||'LRC'))bi.add(BP[n]=new T.Mesh(await load(n+'.bin',1),BM));

const O=[1.1,.42,.08],B=[.35,.58,1.15],G=[1.15,.85,.2];
[[-56,-4,27],[-47,-10,42],[-37,-20,57],[-20,-28,72]].forEach((q,i)=>spot(i,...q,11,O));spot(4,-12,-100,0,20,B);spot(5,-10,-86,6,18,B);spot(6,-54,15,14,13,G);
[[-50,30,2],[-45,40,20],[-58,-40,28],[-60,-30,-4],[-40,-70,38]].forEach((q,i)=>spot(7+i,...q,15,[[.9,.3,.55],[.3,.8,.55],[.55,.4,1],[.2,.75,.95],[.95,.6,.3]][i]));
bgpic('mp','map.png','grayscale(1) invert(1) contrast(1.15)');D.mp.style.background='#000';bgpic('bp','brod.jpg','grayscale(1) contrast(1.08) blur(.6px)');D.bp.children[0].style.webkitMaskImage='linear-gradient(180deg,#000 70%,transparent 98%)';
mk('front','h1','hd sh','The famous<br><span class=or>brain map</span>',C+'top:1010px;font-size:230px;line-height:.88;'+SH);mk('front','h2','hd sh','Some numbers<br><span class=or>are missing</span>',C+'top:1010px;font-size:186px;line-height:.9;'+SH);
mk('front','w1','hd sh','Berlin',C+'top:150px;font-size:300px;'+SH);mk('front','w2','hd sh','Korbinian<br><span class=or>Brodmann</span>',C+'top:1010px;font-size:210px;line-height:.88;'+SH);mk('front','w3','hd sh','Thin <span class=or>slices</span>',C+'top:170px;font-size:230px;'+SH);
mk('front','y1','huge sh','1909',C+'top:130px;font-size:380px;'+SH);mk('front','g1','hd sh','Areas 1 to <span class=or>52</span>',C+'top:160px;font-size:180px;'+SH);mk('front','g2','hd sh','<span style="color:#ff6b4f">Missing</span> in humans',C+'top:165px;font-size:150px;'+SH);mk('front','g3','hd sh','Found in <span class=or>other mammals</span>',C+'top:170px;font-size:112px;'+SH);
const MISS=[12,13,14,15,16,48,49,50,51];mk('mid','gr','',Array.from({length:52},(_,i)=>`<div class="a hd" style="left:${58+(i%7)*140}px;top:${(i/7|0)*122}px;width:126px;height:108px;display:flex;align-items:center;justify-content:center;font-size:78px;background:#e6e7ea;color:#1b1c20">${i+1}</div>`).join(''),'left:0;top:420px;width:1080px;height:980px');const GC=[...D.gr.children];
mk('mid','th','',`<div class=hd style="font-size:74px;color:#5b5d64">Berlin</div><div class=hd style="font-size:150px;line-height:.92;margin-top:20px">Brodmann’s<br>thesis</div><div style="margin-top:44px">${[1,.94,.98,.9,.6].map(k=>`<div style="height:20px;width:${k*640}px;background:#c9ccd3;margin-bottom:26px"></div>`).join('')}</div>`,'left:170px;top:330px;width:740px;height:900px;padding:60px 50px;background:#eceef1;color:#1b1c20;box-shadow:0 40px 90px rgba(0,0,0,.6)');
mk('front','rs','huge','Rejected','left:120px;top:700px;width:840px;text-align:center;font-size:215px;color:#d3341c;border:16px solid #d3341c;padding:6px 0 16px;background:rgba(236,238,241,.9)');mk('front','lv','hd sh','He <span class=or>leaves</span> Berlin',C+'top:160px;font-size:170px;'+SH);
mk('front','d1','huge sh','49',C+'top:900px;font-size:560px;line-height:.8;'+SH);mk('front','d2','hd sh','Over 100 years later',C+'top:170px;font-size:138px;'+SH);mk('front','d3','hd sh','Still <span class=or>his numbers</span>',C+'top:165px;font-size:160px;'+SH);
mk('front','x0','hd sh','For your exam',C+'top:130px;font-size:130px;'+SH);
const pl=(id,Y,a,b,bg,fg)=>mk('mid',id,'',`<span class=huge style="font-size:150px;display:inline-block;width:300px">${a}</span><span class=hd style="font-size:128px">${b}</span>`,`left:90px;top:${Y}px;width:900px;height:160px;padding:0 44px;display:flex;align-items:center;background:${bg};color:${fg};box-shadow:0 20px 50px rgba(0,0,0,.5)`);
pl('p1',830,'4','Movement','#ff8a2b','#1b1c20');pl('p2',1005,'17','Vision','#4f86f0','#fff');pl('p3',1180,'44','Speech','#f3c53a','#1b1c20');
mk('front','pc','tag','Brodmann’s map, 1909, public domain',C+'top:1560px;font-size:34px;'+SH);mk('front','pd','tag','Photo: Wikimedia Commons, public domain',C+'top:1560px;font-size:34px;'+SH);
window.frame=x=>{$('paper').style.visibility='hidden';const loop=common(x,false,false);
 const po=x<QA+.3?1-IO(x,QA-.05,QA+.2):loop,hz=x<QA+.3?lin(x,0,QA):0;const mm=x>=K.m-.02&&x<K.up+.35;place('mp',mm?mix(1100,1180,lin(x,K.m,K.up)):mix(1500,1330,hz),mm?.5:.52,.25,mm?800:575,mm?.1:.06,mm?vis(x,K.m,K.up):po);
 show('h1',x<QA?1-IO(x,K.ms-.12,K.ms+.02):loop);show('h2',vis(x,K.ms,QA+.1,.3),pop(x,K.ms));show('pc',.85*Math.max(vis(x,.4,QA-.05),vis(x,K.m+.2,K.up)));
 const pa=vis(x,QB,K.cu),pb=vis(x,K.d,K.st);place('bp',pb>0?mix(1240,1320,lin(x,K.d,K.st)):mix(1180,1300,lin(x,QB,K.cu)),.5,.28,540,pb>0?.16:.06,Math.max(pa,pb));show('pd',.85*Math.max(pa,pb));show('w1',vis(x,QB+.15,K.ko));show('w2',vis(x,K.ko,K.cu),pop(x,K.ko));show('w3',vis(x,K.cu+.1,K.m));
 const A=x>=K.cu-.02&&x<K.m+.3,H=x>=K.st-.02&&x<EN+.3;$('gl').style.visibility=A||H?'visible':'hidden';
 if(A){for(let i=0;i<NS;i++)BU.si.value[i]=0;BU.cut.value=.0001+.42*IO(x,K.cu+.1,K.cu+.9);orb(V(0,3,32),mix(-60,-128,io(lin(x,K.cu,K.m))),14,mix(780,720,lin(x,K.cu,K.m)),50);R.render(sc,cam);$('gl').style.opacity=E(x,K.cu,.35)*(1-IO(x,K.m,K.m+.3))}
 if(H){BU.cut.value=0;const ex=x>=K.e-.05;for(let i=0;i<4;i++)BU.si.value[i]=ex?E(x,K.e1,.4):E(x,K.st+.2+i*.05,.4);for(const i of[4,5])BU.si.value[i]=ex?E(x,K.e2,.4):E(x,K.st+.5,.4);BU.si.value[6]=ex?E(x,K.e3,.4):E(x,K.st+.6,.4);for(let i=7;i<NS;i++)BU.si.value[i]=(E(x,K.st+.6+(i-7)*.1,.4))*(1-IO(x,K.e-.2,K.e+.2));
  const tr=IO(x,K.e2-.25,K.e2+.45)*(1-IO(x,K.e3-.25,K.e3+.45)),u=IO(x,K.e-.2,K.e+.4);orb(V(0,3,32),mix(mix(-70,-112,lin(x,K.st,K.e)),mix(-84,-30,tr),u)+2*Math.sin(x),mix(14,18,u),mix(700,1010,u),mix(40,400,u));R.render(sc,cam);$('gl').style.opacity=E(x,K.st,.4)*(1-IO(x,EN-.05,EN+.25))}
 show('scm',.8*Math.max(vis(x,K.cu+.3,K.m),vis(x,K.st+.3,EN)));
 show('y1',vis(x,K.m+.05,K.up));show('g1',vis(x,K.up,K.mz));show('g2',vis(x,K.mz,K.ot));show('g3',vis(x,K.ot,K.r));show('gr',vis(x,K.up,K.r));
 GC.forEach((g,i)=>{const t=K.up+.05+i*(K.ft+.2-K.up)/52,k=E(x,t,.2),ms=MISS.includes(i+1),j=ms?MISS.indexOf(i+1):0,q=ms?E(x,K.mz+.1+j*.06,.3):0,o=ms?E(x,K.ot+.1+j*.05,.3):0;g.style.opacity=k*(ms?1:1-.62*q*0-.5*E(x,K.mz,.4));g.style.transform=`scale(${mix(.4,1,k)*(1+(ms?.16*q:0))})`;g.style.background=ms&&q>.05?(o>.4?'#ff9a3c':'#a3230f'):'#e6e7ea';g.style.color=ms&&q>.05?(o>.4?'#1b1c20':'#fff'):'#1b1c20';g.style.zIndex=ms?2:1});
 const tv=vis(x,K.r,K.d),lv=IO(x,K.lf+.1,K.lf+.9);show('th',tv,`translate(${1100*lv}px,${(1-E(x,K.r,.5))*900}px) rotate(${mix(-3,9,lv)}deg)`);show('rs',vis(x,K.rj,K.d,.12),`translateX(${1100*lv}px) rotate(-14deg) scale(${mix(2.2,1,E(x,K.rj,.22))})`);show('lv',vis(x,K.lf+.2,K.d));
 show('d1',vis(x,K.fn,K.st),pop(x,K.fn,1.4));show('d2',vis(x,K.st+.05,K.us));show('d3',vis(x,K.us,K.e),pop(x,K.us));
 show('x0',vis(x,K.e+.1,EN));[['p1',K.e1],['p2',K.e2],['p3',K.e3]].forEach(([i,t])=>show(i,vis(x,t,EN),`translateX(${(1-E(x,t,.4))*-1000}px)`))};
await ready();
