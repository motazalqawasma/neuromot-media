const CFG={no:35,seed:23,q:'You discover something.',o1:'Explain<br>it first',o2:'Prove<br>it first',fs1:200,fs2:200,hk:()=>S.ask.start-.15,
src:'Sources: Jackson JH, A study of convulsions, St Andrews Med Grad Assoc Trans 1869, 1870:162-204. Fritsch G, Hitzig E, Arch Anat Physiol Wiss Med 1870:300-32. York GK, Steinberg DA, Med Hist Suppl 2007;26:3-34, PMC2640105. Portrait: photogravure after L. Calkin, 1895, public domain. Brain surface: FreeSurfer fsaverage.'};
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
const K=window.MARKS={h:0,ar:w('hook','arm')-.25,fa:w('hook','face')-.25,a:QA,b:QB,jj:w('who','john')-.15,wt:w('who','watched')-.1,
 i:s('idea')-.15,id:w('idea','idea')-.3,mp:w('idea','map')-.25,sv:s('sev')-.15,tw:w('sev','two')-.15,el:w('sev','electricity')-.25,
 m:s('map')-.15,ha:w('map','hand')-.1,fc:w('map','face')-.2,lg:w('map','leg')-.15,e:s('exam')-.15,e1:w('exam','hand')-.1,e2:w('exam','focal')-.1,e3:w('exam','opposite')-.1,en:EN,nm:NM,end:DUR};
/* brain with painted areas */
const NS=12,BU={sp:{value:Array.from({length:NS},()=>new T.Vector4(0,0,0,1))},sc:{value:Array.from({length:NS},()=>new T.Vector3(1,.45,.1))},si:{value:new Float32Array(NS)},cut:{value:0},pain:{value:0}};
const BM=new T.ShaderMaterial({side:T.DoubleSide,uniforms:BU,vertexShader:`attribute float h;varying float H;varying vec3 n,v,p;void main(){H=h;p=position;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);v=cameraPosition-q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`uniform vec4 sp[${NS}];uniform vec3 sc[${NS}];uniform float si[${NS}],cut,pain;varying float H;varying vec3 n,v,p;void main(){if(cut>0.&&fract(p.y/16.+.5)<cut)discard;${LIT.replace(/sp=/,'spc=')}float ao=smoothstep(-.8,.55,-H);if(cut>0.&&dot(normalize(n),Q)<0.)ao=.62;vec3 b=mix(vec3(.17,.17,.19),vec3(.86,.86,.88),ao);float g=0.;for(int i=0;i<${NS};i++){float r=distance(p,sp[i].xyz)/sp[i].w,k=(1.-smoothstep(.82,1.,r))*si[i];b=mix(b,sc[i]*(.45+.75*ao),k);g=max(g,k);}gl_FragColor=vec4(pow(b*(.2+.95*d+.25*g)+f*vec3(.5,.6,.75)*.5*(1.-g*.7),vec3(.9)),1.);}`});
const BR=new T.Group();sc.add(BR);const bi=new T.Group();BR.add(bi);bi.rotation.x=-Math.PI/2;bi.position.set(0,-12,14);const BP={};
const spot=(i,x,y,z,r,c)=>{BU.sp.value[i].set(x,y,z,r);BU.sc.value[i].set(...c)};
for(const n of(window.BH||'LRC'))bi.add(BP[n]=new T.Mesh(await load(n+'.bin',1),BM));

const cF=[.95,.32,.55],cH=[1.15,.45,.08],cA=[1.15,.85,.2],cT=[.35,.8,.55],cL=[.35,.58,1.15];
spot(0,-58,-4,24,13,cF);spot(1,-60,2,12,10,cF);spot(2,-46,-14,46,12,cH);spot(3,-40,-20,54,10,cH);spot(4,-32,-24,63,12,cA);spot(5,-20,-28,71,11,cT);spot(6,-8,-30,72,13,cL);
const HL='line-height:.88;',R1='<span style="color:#ff6b4f">',B1='<span style="color:#7fb0ff">',O1='<span class=or>',Z='</span>';
const tt=(id,h,z,Y=165)=>mk('front',id,'hd sh',h,C+`top:${Y}px;font-size:${z}px;`+HL+SH);
const cd=(id,Y,a,b,z,bg,fg,H=300)=>mk('mid',id,'',`<div class=hd style="font-size:80px;opacity:.85">${a}</div><div class=hd style="font-size:${z}px;margin-top:6px;line-height:.95">${b}</div>`,`left:90px;top:${Y}px;width:900px;height:${H}px;padding:32px 46px;background:${bg};color:${fg};box-shadow:0 24px 60px rgba(0,0,0,.5)`);
const OR=['#ff9a3c','#1b1c20'],WH=['#e6e7ea','#1b1c20'],DK=['#26282e','#fff'],BL=['#4f86f0','#fff'],RD=['#a3230f','#fff'];
const slide=(x,id,t,e,d=-1)=>show(id,vis(x,t,e),`translateX(${(1-E(x,t,.4))*1000*d}px)`);
const fadeB=id=>D[id].children[0].style.webkitMaskImage='linear-gradient(180deg,#000 70%,transparent 98%)';
const credit=h=>mk('front','pc','tag',h,C+'top:1560px;font-size:34px;'+SH);
const GL=(x,on)=>{$('gl').style.visibility=on?'visible':'hidden'};const gop=(x,a,b)=>{$('gl').style.opacity=E(x,a,.35)*(1-IO(x,b,b+.25))};

bgpic('bp','jack.jpg');fadeB('bp');
tt('h1','It starts in the '+O1+'hand'+Z,136);tt('h2','Then the <span style="color:#f3c53a">arm</span>',200);tt('h3','Then the <span style="color:#ff7fae">face</span>',200);
/* shaking trace, one line per part */
const tr=(id,Y,l,c)=>mk('mid',id,'',`<div class=hd style="font-size:74px;color:${c};width:210px">${l}</div><svg width=700 height=130 viewBox="0 -65 700 130" style="position:absolute;left:220px;top:-20px"><path fill=none stroke=${c} stroke-width=8 stroke-linejoin=round stroke-linecap=round /></svg>`,`left:80px;top:${Y}px;width:920px;height:100px`);
tr('t1',1130,'Hand','#ff9a3c');tr('t2',1235,'Arm','#f3c53a');tr('t3',1340,'Face','#ff7fae');
tt('w0','London, 1860s',175,1080);tt('w1','John Hughlings<br>'+O1+'Jackson'+Z,170,1040);tt('i0','They move '+O1+'in order'+Z,150);tt('i1','His idea',240,150);tt('i2','A '+O1+'map'+Z+' of the body',130);
tt('s0','1870',420,130);cd('s1',560,'Jackson','His study',150,...OR);cd('s2',900,'Fritsch and Hitzig','Electricity on<br>a dog’s brain',118,...WH,400);
tt('m0','Now we know the '+O1+'map'+Z,106);const lb=(id,h,c)=>mk('front',id,'hd sh',h,'left:0;top:0;font-size:86px;color:'+c+';'+SH);lb('l1','Hand','#ff9a3c');lb('l2','Face','#ff7fae');lb('l3','Leg','#7fb0ff');lb('l4','Arm','#f3c53a');
const RW=examCard([{a:'You see',b:'Hand, then arm',bg:WH[0],fg:WH[1],t:K.e1,fs:128},{a:'Call it',b:'Focal seizure',bg:OR[0],fg:OR[1],t:K.e2,fs:140},{a:'Look at',b:'The opposite side',bg:DK[0],fg:DK[1],t:K.e3,fs:98}]);D.ex.children[1].style.border='4px solid #c9ccd3';
credit('Portrait: after L. Calkin, 1895, public domain');
const trace=(id,x,t0)=>{let d='';for(let i=0;i<=140;i++){const t=x-(140-i)*.016,q=t-t0,a=q<0?1.2:52*Math.min(1,q*3);d+=(i?'L':'M')+i*5+' '+(a*Math.sin(t*46+Math.sin(t*9))*(.75+.25*Math.sin(t*17))).toFixed(1)}D[id].querySelector('path').setAttribute('d',d)};
window.frame=x=>{$('paper').style.visibility='hidden';const loop=common(x,false,false),L=x>=EN,X=L?0:x;const A=x<QA+.3,Q=x>=K.i-.02&&x<K.sv+.28,M=x>=K.m-.02&&x<K.e+.3;GL(x,A||Q||M||loop>0);
 const si=BU.si.value,pu=.82+.18*Math.sin(x*14);
 if(A||loop>0){const a=E(X,.0,.3),b=E(X,K.ar,.3),c=E(X,K.fa,.3);si[2]=si[3]=Math.max(a,.6)*pu;si[4]=b*pu;si[5]=si[6]=0;si[0]=si[1]=c*pu;orb(V(0,3,32),-84+6*lin(X,0,QA),22,mix(860,790,lin(X,0,QA)),180)}
 if(Q){const f=x<K.mp?0:1,g=i=>f*E(x,K.mp+i*.09,.35);const run=(i)=>x<K.mp?pu*Math.max(0,1-Math.abs((x-K.i-.2)*2.2%5-i)*1.1):0;si[6]=Math.max(g(0),run(0));si[5]=Math.max(g(1),run(1));si[4]=Math.max(g(2),run(2));si[2]=si[3]=Math.max(g(3),run(3));si[0]=si[1]=Math.max(g(4),run(4));orb(V(0,3,32),mix(-78,-62,lin(x,K.i,K.sv)),26,700,-10)}
 if(M){const o=(t,u)=>.35+.65*E(x,t,.3)*(x>u?.7:1);si[2]=si[3]=o(K.ha,K.fc);si[0]=si[1]=o(K.fc,K.lg);si[6]=o(K.lg,99);si[4]=si[5]=.35;orb(V(0,3,32),mix(-70,-58,lin(x,K.m,K.e)),mix(18,34,IO(x,K.lg-.3,K.lg+.4)),690,-10)}
 if(A||Q||M||loop>0){R.render(sc,cam);$('gl').style.opacity=A?1-IO(x,QA-.05,QA+.2):Q?E(x,K.i,.35)*(1-IO(x,K.sv,K.sv+.25)):M?E(x,K.m,.35)*(1-IO(x,K.e,K.e+.25)):loop}
 if(M){const wp=(a,b,c)=>proj(V(a,c-12,-b+14)),q=(id,p,t,dx,dy)=>show(id,vis(x,t,K.e),`translate(${Math.max(30,p[0]+dx)}px,${p[1]+dy}px)`);q('l1',wp(-46,-14,46),K.ha,70,-10);q('l2',wp(-58,-2,20),K.fc,-250,0);q('l3',wp(-8,-30,76),K.lg,20,-150)}else['l1','l2','l3'].forEach(i=>show(i,0));show('l4',0);
 const hv=x<QA+.3?1-IO(x,QA-.05,QA+.2):loop;show('h1',x<QA?1-IO(x,K.ar-.12,K.ar+.02):loop);show('h2',vis(x,K.ar,K.fa),pop(x,K.ar));show('h3',vis(x,K.fa,QA+.1,.3),pop(x,K.fa));show('t1',hv);show('t2',L?0:hv*E(x,K.ar,.3));show('t3',L?0:hv*E(x,K.fa,.3));if(hv>0){trace('t1',X,-1);trace('t2',X,K.ar);trace('t3',X,K.fa)}
 const pv=vis(x,QB,K.i);place('bp',mix(1300,1420,lin(x,QB,K.i)),.5,.33,560,.06,pv);show('pc',.85*pv);show('w0',vis(x,QB+.1,K.jj));show('w1',vis(x,K.jj,K.i),pop(x,K.jj));
 show('i0',vis(x,K.i+.05,K.id));show('i1',vis(x,K.id,K.mp));show('i2',vis(x,K.mp,K.sv),pop(x,K.mp));show('s0',vis(x,K.sv+.05,K.m));slide(x,'s1',K.sv+.7,K.m);slide(x,'s2',K.tw,K.m,1);show('m0',vis(x,K.m+.05,K.e));
 show('scm',.8*Math.max(vis(x,.3,QA),vis(x,K.i+.3,K.sv),vis(x,K.m+.3,K.e)));exam(x,K.e,EN,RW)};
await ready();
