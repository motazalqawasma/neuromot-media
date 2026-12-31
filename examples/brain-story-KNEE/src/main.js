const CFG={no:31,seed:53,q:'Someone has your idea.',o1:'Publish<br>together',o2:'Race to<br>be first',fs1:168,fs2:200,hk:()=>S.ask.start-.15,
src:'Sources: Erb W, Arch Psychiatr Nervenkr 1875;5:792-802. Westphal C, same issue, 1875;5:803-34. Louis ED, Semin Neurol 2002;22:385-90, doi:10.1055/s-2002-36760. Photos: Erb, Wellcome Collection, CC BY 4.0, cropped. Westphal, lithograph by G. Engelbach, Wikimedia Commons, public domain.'};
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
const K=window.MARKS={h:0,kn:w('hook','one')-.15,jo:w('hook','same')-.15,mo:w('hook','month')-.45,a:QA,b:QB,er:QB+.55,we:w('who','westphal')-.3,kj:w('who','knee')-.2,
 p:s('pap')-.15,bo:w('pap','both')-.1,fi:w('pap','and')-.1,d:s('dis')-.15,rf:w('dis','reflex')-.15,wm:w('dis','westphal')-.15,rt:w('dis','right')-.2,
 y:s('why')-.15,st:w('why','stretches')-.1,si:w('why','signal')-.15,co:w('why','cord')-.1,ba:w('why','back')-.05,br:w('why','the',3)-.1,
 e:s('exam')-.15,e1:w('exam','knee')-.05,e2:w('exam','absent')-.05,e3:w('exam','too')-.05,en:EN,nm:NM,end:DUR};
/* leg, seen from the side */
const LG=new T.Group();sc.add(LG);const bone=mat([.90,.87,.78]),lat=(P,m)=>new T.Mesh(new T.LatheGeometry(P.map(q=>new T.Vector2(...q)),40),m);
const long=L=>{const P=[[0,0],[7,1],[10,5],[10,10],[6.5,18],[4.6,28],[4.2,L/2],[4.6,L-28],[6.5,L-18],[10,L-10],[10,L-5],[7,L-1],[0,L]];const c=new T.CatmullRomCurve3(P.map(q=>V(q[0],q[1],0))).getPoints(70);return c.map(q=>[Math.max(0,q.x),q.y])};
const fem=lat(long(112),bone);fem.rotation.z=-Math.PI/2;fem.position.set(-116,0,0);LG.add(fem);
const TB=new T.Group();LG.add(TB);const tib=lat(long(104),bone);tib.position.set(0,-112,0);TB.add(tib);
const cap=(P,r,m)=>{const c=new T.CatmullRomCurve3(P.map(q=>V(...q))),A=c.getPoints(60),M=new Mesh0();M.tube(A,A.map((_,i)=>r(i/60)),0,32);return new T.Mesh(M.geo(),m)};
const ft=cap([[-14,-114,0],[-6,-120,0],[14,-122,0],[36,-126,0]],u=>Math.max(.1,Math.sqrt(Math.max(0,1-Math.pow(2*u-1,6)))*mix(8.5,4.5,u)),bone);TB.add(ft);
const pat=new T.Mesh(new T.SphereGeometry(8,32,24),bone);pat.scale.set(.62,1,.9);LG.add(pat);
const skin=glass([.75,.80,.92],.05);const th=cap([[-128,0,0],[-90,2,0],[-50,2,0],[-16,1,0],[8,0,0],[17,-2,0]],u=>u>.985?.5:mix(33,21,Math.min(1,u*1.05))*(u>.9?Math.sqrt(Math.max(0,1-Math.pow((u-.9)/.1,2)))*.999+.001:1),skin);LG.add(th);
const cf=cap([[0,2,0],[-2,-24,0],[-4,-52,0],[0,-88,0],[0,-116,0]],u=>u<.08?20*Math.sqrt(1-Math.pow(1-u/.08,2))+.1:u<.4?mix(20,21,u/.4):mix(21,11,(u-.4)/.6),skin);TB.add(cf);const fs=cap([[-18,-118,0],[-4,-124,0],[18,-126,0],[46,-129,0]],u=>Math.max(.1,Math.sqrt(Math.max(0,1-Math.pow(2*u-1,6)))*mix(13,8,u)),skin);TB.add(fs);[th,cf,fs].forEach(m=>m.renderOrder=9);
const musM=mat([.74,.25,.20]);let mus,ten;const mk3=(a,st)=>{for(const m of[mus,ten])if(m){LG.remove(m);m.geometry.dispose()}const p=V(13.5-2*a,3+3*a,0);pat.position.copy(p);
 mus=cap([[-108,12,0],[-70,20+3*st,0],[-34,18+2*st,0],[p.x-4,p.y+6,0]],u=>.8+(10+2.2*st)*Math.pow(Math.sin(Math.PI*cl(u,.02,.98)),1.1)*(1-.25*u)+1.6*u,musM);LG.add(mus);const t=V(10*Math.cos(a)+28*Math.sin(a),10*Math.sin(a)-28*Math.cos(a),0);const m=p.clone().lerp(t,.5);m.x-=4*st;ten=cap([[p.x,p.y-5,0],[m.x+1,m.y,0],[t.x,t.y,0]],u=>2.9,mat([.93,.91,.86]));LG.add(ten)};
/* hammer */
const HM=new T.Group();LG.add(HM);{const h=new T.Mesh(new T.CylinderGeometry(1.7,2.3,74,20),mat([.80,.83,.88]));h.position.y=44;HM.add(h);const r=new T.Mesh(new T.CylinderGeometry(9,9,7,3),mat([1,.48,.10]));r.rotation.x=Math.PI/2;r.rotation.y=Math.PI/2*1;HM.add(r)}
/* cord and nerves */
const CG=new T.Group();sc.add(CG);const cm=mat([.86,.80,.62]);{const c=cap([[-150,64,0],[-150,100,0],[-150,150,0]],u=>8.5,cm);CG.add(c);const v0=glass([.75,.8,.9],.10),v1=cap([[-150,62,0],[-150,152,0]],u=>15,v0);v1.renderOrder=8;CG.add(v1)}
const PU=c=>new T.ShaderMaterial({uniforms:{f:{value:-1},c:{value:new T.Color(...c)}},vertexShader:`attribute float u;varying float t;varying vec3 n,v,p;void main(){t=u;p=position;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);v=cameraPosition-q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`uniform float f;uniform vec3 c;varying float t;varying vec3 n,v,p;void main(){${LIT}float k=f<0.?0.:smoothstep(f-.22,f-.02,t)*(1.-smoothstep(f,f+.03,t));vec3 b=mix(c*.42+.12,vec3(1.35,1.15,.75),k);gl_FragColor=vec4(b*(.35+.75*d+.7*k)+f*0.+sp*.2,1.);}`});
const s1=PU([.45,.65,1.2]),s2=PU([1.2,.5,.12]);const n1=cap([[-40,24,6],[-52,54,6],[-86,84,6],[-120,112,6],[-150,112,6]],u=>2.5,s1),n2=cap([[-150,98,9],[-118,92,9],[-90,62,9],[-74,38,9],[-66,22,9]],u=>2.5,s2);CG.add(n1);CG.add(n2);
/* DOM */
const HL='line-height:.88;',tt=(id,h,z,Y=165)=>mk('front',id,'hd sh',h,C+`top:${Y}px;font-size:${z}px;`+HL+SH);
tt('h1','Two <span class=or>doctors</span>',205,150);tt('h2','One <span class=or>knee</span>',290,150);tt('h3','The same journal',165);tt('h4','The same <span class=or>month</span>',170);
tt('w0','January 1875',190,150);const ph=(id,X,src,nm,bg,fg,W,cx,cy)=>{mk('mid',id,'',`<div class=a style="left:0;top:0;width:460px;height:840px;overflow:hidden;background:#2b2d33"><img src=${src} style="position:absolute;left:0;top:0;width:${W}px;filter:grayscale(1) contrast(1.06)"></div><div class="a hd" style="left:0;bottom:0;width:460px;padding:14px 0 20px;text-align:center;font-size:76px;white-space:nowrap;background:${bg};color:${fg}">${nm}</div>`,`left:${X}px;top:400px;width:460px;height:840px;box-shadow:0 24px 60px rgba(0,0,0,.55)`);Object.assign(D[id].querySelector('img').dataset,{cx,cy,w:W})};
ph('f1',60,'erb.jpg','Wilhelm Erb','#ff9a3c','#1b1c20',800,.5,.36);ph('f2',560,'west.jpg','Carl Westphal','#e6e7ea','#1b1c20',1250,.525,.3);
mk('mid','jr','',`<div class=hd style="font-size:58px;color:#5b5d64;line-height:1.05">Archiv für Psychiatrie<br>und Nervenkrankheiten</div><div class=hd style="font-size:96px;margin-top:14px">1875, volume 5</div><div class="a hd" id=r1 style="left:50px;top:400px;width:800px;height:240px;background:#ff9a3c;padding:28px 40px"><div style="font-size:62px;opacity:.8">Page 792</div><div style="font-size:130px">Erb</div></div><div class="a hd" id=r2 style="left:50px;top:670px;width:800px;height:240px;background:#26282e;color:#fff;padding:28px 40px"><div style="font-size:62px;opacity:.8">Page 803</div><div style="font-size:130px">Westphal</div></div>`,'left:90px;top:360px;width:900px;height:960px;padding:50px 50px;background:#eceef1;color:#1b1c20;box-shadow:0 40px 90px rgba(0,0,0,.6)');
tt('p1','Westphal: <span class=or>editor</span>',165);tt('p2','The same issue',160);tt('p3','Erb comes <span class=or>first</span>',185);
const cd=(id,Y,a,b,bg,fg)=>mk('mid',id,'',`<div class=hd style="font-size:92px;opacity:.85">${a}</div><div class=hd style="font-size:150px;margin-top:10px;white-space:nowrap">${b}</div>`,`left:90px;top:${Y}px;width:900px;height:380px;padding:44px 50px;background:${bg};color:${fg};box-shadow:0 24px 60px rgba(0,0,0,.5)`);
tt('d0','What is it?',240,150);cd('c1',430,'Erb','A reflex','#ff9a3c','#1b1c20');cd('c2',860,'Westphal','Only the muscle','#e6e7ea','#1b1c20');D.c2.children[1].style.fontSize='124px';
mk('front','ck','','<svg width=220 height=220 viewBox="-110 -110 220 220"><circle r=104 fill=#1b1c20 /><path d="M-50 4L-14 42L54 -38" fill=none stroke=#fff stroke-width=26 stroke-linecap=round stroke-linejoin=round /></svg>','left:800px;top:380px');
tt('y1','Hammer: <span style="color:#ff6b4f">stretch</span>',146);tt('y2','Up to the <span style="color:#7fb0ff">cord</span>',180);tt('y3','And <span class=or>back</span>',240,150);tt('y4','No brain <span class=or>needed</span>',158);
mk('front','lc','hd sh','Spinal cord','left:250px;top:440px;font-size:74px;'+SH);
const RW=examCard([{b:'Knee jerk: L2 to L4',bg:'#26282e',fg:'#fff',t:K.e1,fs:102},{a:'Absent',b:'The nerve',bg:'#e6e7ea',fg:'#1b1c20',t:K.e2,fs:136},{a:'Too strong',b:'Brain or cord',bg:'#ff9a3c',fg:'#1b1c20',t:K.e3,fs:136}]);D.ex.children[2].style.border='4px solid #c9ccd3';
mk('front','pc','tag','Photos: Wellcome Collection, CC BY 4.0. Wikimedia Commons, public domain',C+'top:1560px;font-size:32px;'+SH);
const tap=(x,t)=>{const q=x-t;return{hit:q<0?0:Math.exp(-q*9),kick:q<.09?0:.62*Math.sin(Math.PI*cl((q-.09)/.5))*Math.exp(-Math.max(0,q-.35)*1.5)+(q>.59?-.10*Math.sin((q-.59)*9)*Math.exp(-(q-.59)*3.5):0),ham:q<-.55?0:q<0?Math.pow(lin(q,-.55,0),2):Math.max(0,1-.9*lin(q,.02,.4))}};
const T0=K.kn+.25,T1=K.st+.1;
window.frame=x=>{$('paper').style.visibility='hidden';const loop=common(x,false,false);
 const A=x<QA+.3,L=x>=EN-.02||loop>0&&x>EN,B=x>=K.y-.02&&x<K.e+.4;const on=A||B||(L&&loop>0);$('gl').style.visibility=on?'visible':'hidden';
 if(on){const X=L?0:x;const tp=B?tap(x,T1):tap(X,T0);const slow=B?tap(x,K.ba+.55):tp;let kick=B?(x<K.ba+.45?0:slow.kick):tp.kick;const st=tp.hit;const xa=B&&x>K.br?0:0;TB.rotation.z=kick;mk3(kick,Math.max(st,B&&x>K.ba+.5?slow.hit:0));musM.uniforms.hot.value=B?Math.max(.75*vis(x,K.st+.1,K.si+.3),.8*vis(x,K.ba+.5,K.br+.4)):.6*st;
  const hv=B?tp.ham*(1-IO(x,K.si-.1,K.si+.3)):tp.ham;HM.visible=!B||x<K.si+.3;HM.position.set(mix(66,21.5,hv),mix(8,-13,hv),0);HM.rotation.z=mix(-1.15,-.62,hv);
  CG.visible=B;const k1=lin(x,K.si,K.co+.15),k2=lin(x,K.ba-.15,K.ba+.5);s1.uniforms.f.value=k1>0&&k1<1?k1*1.2:-1;s2.uniforms.f.value=k2>0&&k2<1?k2*1.2:-1;cm.uniforms.hot.value=.85*vis(x,K.co,K.ba+.4);
  if(B)orb(V(-58,10,0),5*Math.sin(x*.5),4,mix(930,880,lin(x,K.y,K.e)),-20);else orb(V(-18,-42,0),mix(-20,6,lin(X,0,QA)),6,mix(780,700,lin(X,0,QA)),-60);
  R.render(sc,cam);$('gl').style.opacity=A?1-IO(x,QA-.05,QA+.2):B?E(x,K.y,.35)*(1-IO(x,K.e,K.e+.3)):loop}
 show('scm',.8*Math.max(vis(x,.3,QA),vis(x,K.y+.3,K.e)));
 show('h1',x<QA?1-IO(x,K.kn-.12,K.kn+.02):loop);show('h2',vis(x,K.kn,K.jo),pop(x,K.kn));show('h3',vis(x,K.jo,K.mo));show('h4',vis(x,K.mo,QA+.1,.3),pop(x,K.mo));
 show('w0',vis(x,QB+.1,K.p));[['f1',K.er],['f2',K.we]].forEach(([i,t],j)=>{show(i,vis(x,t,K.p),`translateX(${(1-E(x,t,.45))*(j?1000:-1000)}px)`);const im=D[i].querySelector('img'),g=im.dataset,k=1+.05*lin(x,t,K.p),H=im.naturalHeight/im.naturalWidth*g.w;im.style.transformOrigin='0 0';im.style.transform=`translate(${230-g.cx*g.w*k}px,${370-g.cy*H*k}px) scale(${k})`});show('pc',.85*vis(x,K.er+.2,K.p));
 show('p1',vis(x,K.p+.1,K.bo));show('p2',vis(x,K.bo,K.fi));show('p3',vis(x,K.fi,K.d),pop(x,K.fi));show('jr',vis(x,K.p,K.d),`translateY(${(1-E(x,K.p,.5))*900}px) rotate(${mix(-4,0,E(x,K.p,.6))}deg)`);const r1=E(x,K.bo+.25,.3),r2=E(x,K.bo+.5,.3);$('r1').style.opacity=r1;$('r2').style.opacity=r2*(1-.45*E(x,K.fi+.2,.3));$('r1').style.transform=`scale(${1+.06*Math.sin(Math.PI*lin(x,K.fi+.1,K.fi+.6))})`;
 show('d0',vis(x,K.d+.05,K.y));show('c1',vis(x,K.d+.4,K.y),`translateX(${(1-E(x,K.d+.4,.4))*-1000}px)`);show('c2',vis(x,K.wm,K.y)*(1-.6*E(x,K.rt,.3)),`translateX(${(1-E(x,K.wm,.4))*1000}px)`);show('ck',vis(x,K.rt,K.y),pop(x,K.rt,1.8));
 show('y1',vis(x,K.y+.1,K.si));show('y2',vis(x,K.si,K.ba));show('y3',vis(x,K.ba,K.br));show('y4',vis(x,K.br,K.e),pop(x,K.br));show('lc',vis(x,K.co-.1,K.e));
 exam(x,K.e,EN,RW)};
await ready();
