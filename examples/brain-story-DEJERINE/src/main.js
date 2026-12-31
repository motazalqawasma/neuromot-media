const CFG={no:34,seed:19,q:'You must lose one.',o1:'Reading',o2:'Writing',fs1:176,fs2:200,hk:()=>S.ask.start-.15,
src:'Sources: Dejerine J, Mem Soc Biol 1892;4:61-90. Later review of the case: PMC2844337. Photo: Joseph Jules Dejerine by F. Boissonnas, Wellcome Collection, CC BY 4.0, cropped. Brain surface: FreeSurfer fsaverage.'};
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
const K=window.MARKS={h:0,wr:w('hook','but')-.1,a:QA,b:QB,pt:w('who','patient')-.15,dj:w('who','neurologist')-.2,
 o:s('odd')-.15,lk:w('odd','looked')-.1,nr:w('odd','not')-.1,u:s('aut')-.15,bk:w('aut','back')-.15,lf:w('aut','left')-.15,
 y:s('why')-.15,se:w('why','still')-.2,br:w('why','bridge')-.2,ct:w('why','cut')-.1,nv:w('why','never')-.2,e:s('exam')-.15,e1:w('exam','write')-.1,e2:w('exam','cannot')-.1,e3:w('exam','occipital')-.4,en:EN,nm:NM,end:DUR};
/* brain with painted areas */
const NS=12,BU={sp:{value:Array.from({length:NS},()=>new T.Vector4(0,0,0,1))},sc:{value:Array.from({length:NS},()=>new T.Vector3(1,.45,.1))},si:{value:new Float32Array(NS)},cut:{value:0},pain:{value:0}};
const BM=new T.ShaderMaterial({side:T.DoubleSide,uniforms:BU,vertexShader:`attribute float h;varying float H;varying vec3 n,v,p;void main(){H=h;p=position;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);v=cameraPosition-q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`uniform vec4 sp[${NS}];uniform vec3 sc[${NS}];uniform float si[${NS}],cut,pain;varying float H;varying vec3 n,v,p;void main(){if(cut>0.&&fract(p.y/16.+.5)<cut)discard;${LIT.replace(/sp=/,'spc=')}float ao=smoothstep(-.8,.55,-H);if(cut>0.&&dot(normalize(n),Q)<0.)ao=.62;vec3 b=mix(vec3(.17,.17,.19),vec3(.86,.86,.88),ao);float g=0.;for(int i=0;i<${NS};i++){float r=distance(p,sp[i].xyz)/sp[i].w,k=(1.-smoothstep(.82,1.,r))*si[i];b=mix(b,sc[i]*(.45+.75*ao),k);g=max(g,k);}gl_FragColor=vec4(pow(b*(.2+.95*d+.25*g)+f*vec3(.5,.6,.75)*.5*(1.-g*.7),vec3(.9)),1.);}`});
const BR=new T.Group();sc.add(BR);const bi=new T.Group();BR.add(bi);bi.rotation.x=-Math.PI/2;bi.position.set(0,-12,14);const BP={};
const spot=(i,x,y,z,r,c)=>{BU.sp.value[i].set(x,y,z,r);BU.sc.value[i].set(...c)};
for(const n of(window.BH||'LRC'))bi.add(BP[n]=new T.Mesh(await load(n+'.bin',1),BM));

const OP1=BR;const RD3=[.95,.16,.08];spot(0,-14,-98,2,22,RD3);spot(1,-10,-78,2,18,RD3);spot(2,-28,-92,-2,16,RD3);
const GG=new T.Group();sc.add(GG);const gb=new T.Group();GG.add(gb);gb.rotation.x=-Math.PI/2;gb.position.set(0,-12,14);{const gm=glass([.70,.77,.90],.03);for(const n of'LR'){const m=new T.Mesh(BP[n].geometry,gm);m.renderOrder=9;gb.add(m)}}
const bl=(x,y,z,r,c)=>{const m=new T.Mesh(new T.SphereGeometry(r,40,30),mat(c));m.position.set(x,y,z);gb.add(m);return m};
const vR=bl(14,-88,4,11,[.35,.55,1.15]),vL=bl(-14,-88,4,11,[.45,.10,.07]),lng=bl(-48,-46,22,13,[1.1,.55,.12]);
const _bi=bi;{var FU}
const fib=(pts,n=7,R0=1.6)=>{const U={k:{value:0},c:{value:0},tm:{value:0}},M=new Mesh0();for(let i=0;i<n;i++){const a=i/n*6.283,q0=pts.map(q=>V(q[0]+R0*Math.cos(a),q[1]+R0*Math.sin(a)*.7,q[2]+R0*Math.sin(a)));const A=new T.CatmullRomCurve3(q0).getPoints(80);M.tube(A,A.map(()=>R0*.75),0,10)}
const m=new T.Mesh(M.geo(),new T.ShaderMaterial({uniforms:U,vertexShader:`attribute float u;varying float t;varying vec3 n,v,p;void main(){t=u;p=position;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);v=cameraPosition-q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`uniform float k,c,tm;varying float t;varying vec3 n,v,p;void main(){${LIT}if(t>k)discard;float g=c*.07;if(abs(t-.5)<g)discard;float w=pow(.5+.5*sin((t*4.-tm*1.4)*6.283),4.)*(c>.5&&t>.5?0.:1.);vec3 b=mix(vec3(.45,.62,1.05),vec3(1.3,1.3,1.4),w);b=mix(b,vec3(.35,.35,.40),c*step(.5,t));b=mix(b,vec3(.95,.2,.1),c*(1.-smoothstep(g,g+.07,abs(t-.5))));gl_FragColor=vec4(b*(.4+.75*d+.2*d2)+sp*.3,1.);}`}));bi.add(m);return U};


FU=fib([[14,-80,6],[14,-60,14],[8,-44,16],[0,-39,15],[-10,-41,16],[-28,-46,20],[-42,-46,22]]);gb.add(_bi.children[_bi.children.length-1]);
const HL='line-height:.88;',R1='<span style="color:#ff6b4f">',B1='<span style="color:#7fb0ff">',O1='<span class=or>',Z='</span>';
const tt=(id,h,z,Y=165)=>mk('front',id,'hd sh',h,C+`top:${Y}px;font-size:${z}px;`+HL+SH);
const cd=(id,Y,a,b,z,bg,fg,H=300)=>mk('mid',id,'',`<div class=hd style="font-size:80px;opacity:.85">${a}</div><div class=hd style="font-size:${z}px;margin-top:6px;line-height:.95">${b}</div>`,`left:90px;top:${Y}px;width:900px;height:${H}px;padding:32px 46px;background:${bg};color:${fg};box-shadow:0 24px 60px rgba(0,0,0,.5)`);
const OR=['#ff9a3c','#1b1c20'],WH=['#e6e7ea','#1b1c20'],DK=['#26282e','#fff'],BL=['#4f86f0','#fff'],RD=['#a3230f','#fff'];
const slide=(x,id,t,e,d=-1)=>show(id,vis(x,t,e),`translateX(${(1-E(x,t,.4))*1000*d}px)`);
const fadeB=id=>D[id].children[0].style.webkitMaskImage='linear-gradient(180deg,#000 70%,transparent 98%)';
const credit=h=>mk('front','pc','tag',h,C+'top:1560px;font-size:34px;'+SH);
const GL=(x,on)=>{$('gl').style.visibility=on?'visible':'hidden'};const gop=(x,a,b)=>{$('gl').style.opacity=E(x,a,.35)*(1-IO(x,b,b+.25))};

mk('mid','bp','','<img src=dej.jpg style="width:100%;filter:grayscale(1) contrast(1.12)">','left:120px;top:400px;width:840px;height:865px;overflow:hidden;border:16px solid #eceef1;box-shadow:0 40px 90px rgba(0,0,0,.6)');
tt('h1','He can’t '+O1+'read'+Z,192,150);tt('h2','But he can '+O1+'write'+Z,160,150);
const LNS=['Paris, today','The weather is','fine. Nothing','else is new in','the city. The'];
mk('mid','np','',LNS.map((l,i)=>`<div class="hd ln" style="font-size:${i?98:128}px;line-height:1.16;white-space:nowrap">${[...l].map(c=>`<span class=ch style="display:inline-block;min-width:${c==' '?26:0}px">${c}</span>`).join('')}</div>`).join(''),'left:120px;top:430px;width:840px;height:800px;padding:60px 60px;background:#eceef1;color:#1b1c20;box-shadow:0 40px 90px rgba(0,0,0,.6)');const CHS=[...D.np.querySelectorAll('.ch')];
const TX='I can write this.';mk('mid','hw','',`<div style="position:absolute;left:0;top:150px;width:100%;height:5px;background:#9aa3b5"></div><div style="position:absolute;left:0;top:330px;width:100%;height:5px;background:#9aa3b5"></div><div style="position:absolute;left:50px;top:22px;font:italic 700 92px Georgia,'DejaVu Serif',serif;white-space:nowrap;color:#1c2f66" id=ht>${[...TX].map(c=>`<span class=hc style="display:inline-block;min-width:${c==' '?34:0}px">${c}</span>`).join('')}</div>`,'left:60px;top:560px;width:960px;height:480px;background:#eceef1;box-shadow:0 40px 90px rgba(0,0,0,.6)');const HC=[...D.hw.querySelectorAll('.hc')];
mk('front','pn','','<svg width=260 height=260 viewBox="0 0 260 260"><path d="M10 250L34 176L74 216Z" fill=#1b1c20 /><path d="M34 176L196 14L236 54L74 216Z" fill=#ff9a3c /></svg>','left:0;top:0');
tt('w0','Paris, '+O1+'1887'+Z,230,150);cd('k0',560,'The patient','Retired merchant<br>68 years old',125,...OR,420);tt('w2','Jules '+O1+'Dejerine'+Z,170,1210);
tt('o1','He writes',230,150);tt('o2',R1+'Can’t read it'+Z,185,150);tt('u1','After he died',180);tt('u2','At the '+R1+'back'+Z,220);tt('u3','On the '+R1+'left'+Z,220);
tt('y1','Right side: '+B1+'sees'+Z,162);tt('y2','The '+B1+'bridge'+Z,220);tt('y3','The bridge is '+R1+'cut'+Z,152);tt('y4','No words arrive',165);
mk('front','n1','hd sh','Vision','left:0;top:0;font-size:78px;color:#7fb0ff;'+SH);mk('front','n2','hd sh','Language','left:0;top:0;font-size:78px;color:#ff9a3c;'+SH);
const RW=examCard([{b:'Can write',bg:WH[0],fg:WH[1],t:K.e1,fs:150},{b:'Can’t read',bg:RD[0],fg:RD[1],t:K.e2,fs:150},{a:'Look here',b:'Left occipital lobe<br>and corpus callosum',bg:OR[0],fg:OR[1],t:K.e3,fs:92}]);D.ex.children[1].style.border='4px solid #c9ccd3';
credit('Photo: Wellcome Collection, CC BY 4.0');
const scr=(c,i,q)=>{c.style.transform=q>.01?`rotate(${q*(90+((i*137)%180))*((i%2)*2-1)}deg) scale(${1+q*.12*Math.sin(i*3)}, ${1-q*.35*((i*7)%3)/2})`:'none'};
window.frame=x=>{$('paper').style.visibility='hidden';const loop=common(x,false,false),L=x>=EN,X=L?0:x;
 const a=x<QA+.3?1-IO(x,QA-.05,QA+.2):loop;const n1=X<K.wr;show('np',L?loop:vis(x,-.4,K.wr),`translateY(${8*Math.sin(X*1.2)}px) scale(${1+.02*X})`);CHS.forEach((c,i)=>scr(c,i,L?1:IO(X,-.2+(i%9)*.03,.55+(i%9)*.05)));show('h1',x<QA?1-IO(x,K.wr-.12,K.wr+.02):loop);show('h2',vis(x,K.wr,QA+.1,.3),pop(x,K.wr));
 const H1=vis(x,K.wr,QA+.1,.3),H2=vis(x,K.o,K.u);show('hw',Math.max(H1,H2),`translateY(${10*Math.sin(x)}px) scale(${H2>0?1+.05*IO(x,K.lk,K.lk+.5):1})`);const t0=H2>0?K.o+.15:K.wr+.1,t1=H2>0?K.lk-.15:QA-.35,k=lin(x,t0,t1)*HC.length;let px=0;HC.forEach((c,i)=>{const o=cl(k-i);c.style.opacity=o;if(o>0)px=c.offsetLeft+c.offsetWidth*o;scr(c,i,H2>0?IO(x,K.nr-.15+i*.02,K.nr+.3+i*.02):0)});show('pn',Math.max(H1,H2)*(k<HC.length?1:1-IO(x,t1,t1+.25)),`translate(${110+px}px,${448+14*Math.sin(x*22)}px)`);
 const pv=vis(x,K.dj,K.o);show('bp',pv,`rotate(-2deg) scale(${mix(1,1.05,lin(x,QB,K.o))})`);show('pc',.85*pv);show('w0',vis(x,QB+.1,K.o));slide(x,'k0',K.pt,K.dj);show('w2',vis(x,K.dj,K.o),pop(x,K.dj));
 show('o1',vis(x,K.o+.1,K.lk));show('o2',vis(x,K.nr,K.u),pop(x,K.nr));show('u1',vis(x,K.u+.1,K.bk));show('u2',vis(x,K.bk,K.lf));show('u3',vis(x,K.lf,K.y));
 const A=x>=K.u-.02&&x<K.y+.28,B=!A&&x>=K.y&&x<K.e+.3;GL(x,A||B);BR.visible=A;GG.visible=B;
 if(A){const q=E(x,K.bk,.5);BU.si.value[0]=BU.si.value[1]=BU.si.value[2]=q*(.85+.15*Math.sin(x*7));orb(V(0,3,32),mix(-88,-28,IO(x,K.u+.3,K.bk+.3)),12,mix(760,640,lin(x,K.u,K.y)),-20);R.render(sc,cam);$('gl').style.opacity=E(x,K.u,.35)*(1-IO(x,K.y,K.y+.27))}
 if(B){FU.k.value=IO(x,K.br-.1,K.br+.7);FU.c.value=E(x,K.ct,.35);FU.tm.value=x;vR.material.uniforms.hot.value=0;lng.material.uniforms.hot.value=0;vR.scale.setScalar(1+.09*Math.sin(x*7));orb(V(0,0,38),mix(-14,10,lin(x,K.y,K.e)),mix(48,56,lin(x,K.y,K.e)),mix(760,690,lin(x,K.y,K.e)),110);R.render(sc,cam);$('gl').style.opacity=E(x,K.y+.2,.35)*(1-IO(x,K.e,K.e+.25));
  const wp=(a,b,c)=>proj(V(a,c-12,-b+14)),a=wp(14,-88,4),c=wp(-48,-46,22);show('n1',vis(x,K.se,K.e),`translate(${a[0]+60}px,${a[1]+10}px)`);show('n2',vis(x,K.br+.5,K.e)*(x>K.nv?.6:1),`translate(${Math.max(30,c[0]-250)}px,${c[1]-160}px)`)}else{show('n1',0);show('n2',0)}
 show('scm',.8*Math.max(vis(x,K.u+.3,K.y),vis(x,K.y+.3,K.e)));
 show('y1',vis(x,K.y+.1,K.br));show('y2',vis(x,K.br,K.ct));show('y3',vis(x,K.ct,K.nv),pop(x,K.ct));show('y4',vis(x,K.nv,K.e));exam(x,K.e,EN,RW)};
const PX=.5,PY=.35;
await ready();
