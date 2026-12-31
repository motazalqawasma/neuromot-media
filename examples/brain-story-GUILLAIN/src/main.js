const CFG={no:26,seed:71,q:'Your name is left off.',o1:'Fight<br>for it',o2:'Let it<br>go',fs1:180,fs2:200,hk:()=>S.ask.start-.15,
src:'Sources: Guillain, Barré, Strohl, Bull Mem Soc Med Hop Paris 1916;40:1462-70. Pietrzak et al., J Neurol 2016;263:2148-9, doi:10.1007/s00415-016-8226-9. Taking a Strohl Through History, J Neuromuscul Dis, doi:10.3233/JND-200545. Guillain-Barré Syndrome, StatPearls, NBK532254. Photo: Guillain, 1923, Wikimedia Commons, public domain.'};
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
const K=window.MARKS={h:0,tw:w('hook','only')-.1,a:QA,b:QB,so:w('year','two')-.1,rf:w('year','reflexes')-.15,
 c:s('three')-.15,n2:w('three','barré')-.05,n3:w('three','strohl')-.05,rec:w('three','strohl',1)-.1,
 f:s('csf')-.15,pr:w('csf','protein')-.1,ce:w('csf','cells')-.15,ok:w('csf','both')-.1,
 m:s('name')-.15,m1:w('name','guillain')-.05,m2:w('name','barré')-.05,m3:w('name','strohl')-.05,no:w('name','not')-.1,qu:w('name','nobody')-.1,
 y:s('why')-.15,at:w('why','attacks')-.1,st:w('why','strips')-.15,fl:w('why','fails')-.2,e:s('exam')-.15,e1:w('exam','weakness')-.05,e2:w('exam','reflexes')-.05,e3:w('exam','high')-.05,
 t:s('twist')-.15,t1:w('twist','guillain')-.05,t2:w('twist','barré')-.05,t3:w('twist','strohl')-.05,en:EN,nm:NM,end:DUR};
/* nerve fiber with its cover */
const G=new T.Group();sc.add(G);const tm={value:0};const cen=y=>[26*Math.sin(y*.0052)+5*Math.sin(y*.013),18*Math.cos(y*.0047)];
const BND=g=>{const a=g.attributes.position,n=g.attributes.normal;for(let i=0;i<a.count;i++){const c=cen(a.getY(i));a.setX(i,a.getX(i)+c[0]);a.setZ(i,a.getZ(i)+c[1])}g.computeVertexNormals();return g};
const AX=new T.ShaderMaterial({uniforms:{tm,fail:{value:0}},vertexShader:NV,fragmentShader:`uniform float tm,fail;varying vec3 n,v,p;void main(){${LIT}float u=fract((p.y+tm*430.)/520.);float k=smoothstep(.0,.02,u)*smoothstep(.17,.02,u);float lost=mix(1.,smoothstep(60.,240.,p.y),fail);vec3 b=vec3(.80,.82,.88)*(.18+.75*d+.2*d2)+f*.25;gl_FragColor=vec4(mix(b,vec3(1.,.52,.12)*(1.25+f),k*lost),1.);}`});
{const g=BND(new T.CylinderGeometry(7,7,1500,28,300,true));G.add(new T.Mesh(g,AX))}
const SEG=[],SL=150;const MY=()=>new T.ShaderMaterial({...blend,depthWrite:false,side:T.DoubleSide,uniforms:{dis:{value:0},a:{value:1}},vertexShader:NV,fragmentShader:`uniform float dis,a;varying vec3 n,v,p;float h(vec3 q){return fract(sin(dot(q,vec3(12.9,78.2,37.7)))*43758.5);}float ns(vec3 q){vec3 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}void main(){float q=ns(p*.13)*.7+ns(p*.31)*.3;if(q<dis)discard;${LIT}float ed=smoothstep(.07,.0,q-dis)*step(.01,dis);vec3 b=vec3(.66,.72,.84)*(.2+.8*d+.2*d2)+sp*.35+f*vec3(.55,.62,.75)*.5;b=mix(b,vec3(.95,.25,.10)*1.1,ed);float A=mix(.80,.97,f)*a;gl_FragColor=vec4(b*A,A);}`});
for(let i=-5;i<=5;i++){const P=[];for(let j=0;j<=40;j++){const u=j/40,y=(u-.5)*(SL-13),e=Math.min(1,Math.min(u,1-u)*9);P.push(new T.Vector2(9+15*Math.sqrt(1-(1-e)*(1-e))+.7*Math.sin(u*19),y))}const g=new T.LatheGeometry(P,56);g.translate(0,i*SL,0);BND(g);const m=new T.Mesh(g,MY());m.renderOrder=3;G.add(m);SEG.push(m)}
/* antibodies: small Y shapes */
const Ym=new Mesh0();Ym.tube([V(0,-7,0),V(0,0,0)],[1.5,1.5],0,8);Ym.tube([V(0,0,0),V(4.6,6.5,0)],[1.5,1.7],0,8);Ym.tube([V(0,0,0),V(-4.6,6.5,0)],[1.5,1.7],0,8);
const NY=130,ab=new T.InstancedMesh(Ym.geo(),mat([.90,.24,.12]),NY);ab.material=mat([1,1,1],{inst:1});ab.frustumCulled=false;ab.renderOrder=4;G.add(ab);
const YD=Array.from({length:NY},()=>{const y=rr(-330,330),a=rr(0,6.28),c=cen(y),r=25;const to=V(c[0]+r*Math.cos(a),y,c[1]+r*Math.sin(a));return{to,a,from:to.clone().add(V(Math.cos(a)*rr(150,330),rr(-80,80),Math.sin(a)*rr(150,330))),d:rnd(),s:rr(1.0,1.5)}});
const M4=new T.Matrix4(),Q4=new T.Quaternion(),CO=new T.Color(.92,.25,.12);for(let i=0;i<NY;i++)ab.setColorAt(i,CO);
/* two tubes of spinal fluid */
const TB=new T.Group();sc.add(TB);const tub=[[13,64],[13.6,66],[13,68],[12.2,66],[12.2,-52],[9,-61],[0,-65]].map(q=>new T.Vector2(...q));const DT=[];
for(const sd2 of[-1,1]){const g=new T.Group();g.position.x=sd2*21;TB.add(g);const o=new T.Mesh(new T.LatheGeometry(tub,48),glass([.8,.87,1],.06));o.renderOrder=6;g.add(o);const f=new T.Mesh(new T.CylinderGeometry(11.6,11.6,84,40),glass([.75,.82,.95],.10));f.position.y=-12;f.renderOrder=5;g.add(f);const n=sd2<0?420:9,m=new T.InstancedMesh(new T.IcosahedronGeometry(1,2),mat([1,1,1],{inst:1}),n);m.frustumCulled=false;g.add(m);const L=[];for(let i=0;i<n;i++){const r=10.2*Math.sqrt(rnd()),a=rr(0,6.28);L.push([r*Math.cos(a),rr(-50,27),r*Math.sin(a),sd2<0?rr(.62,1.0):rr(1.9,2.3),rr(0,6.28)]);m.setColorAt(i,new T.Color(...(sd2<0?[1,.52,.14]:[.86,.89,.95])))}DT.push([m,L])}
/* DOM */
const NMs=['Guillain','Barré','Strohl'],PL=[['#e6e7ea','#1b1c20'],['#c9ccd3','#1b1c20'],['#ff9a3c','#1b1c20']];
NMs.forEach((n,i)=>mk('mid','p'+i,'hd',n,`left:90px;top:${470+i*290}px;width:900px;height:256px;background:${PL[i][0]};color:${PL[i][1]};font-size:210px;line-height:236px;text-align:center;box-shadow:0 24px 60px rgba(0,0,0,.5)`));
mk('mid','xx','','<svg width=1080 height=300><path id=xp d="M60 170C300 120 760 190 1020 110" stroke="#c8261a" stroke-width=34 stroke-linecap=round fill=none pathLength=1 stroke-dasharray=1 /></svg>','left:0;top:1035px');
mk('front','h1','huge sh','3 doctors',C+'top:160px;font-size:250px;'+SH);mk('front','h2','huge sh','<span class=or>2</span> names',C+'top:160px;font-size:280px;'+SH);
mk('front','y1','huge sh','1916',C+'top:140px;font-size:400px;'+SH);mk('front','y2','hd sh','Two weak soldiers',C+'top:540px;font-size:128px;'+SH);
mk('mid','rx','',`<svg width=1080 height=760><g id=ham><path d="M0 0L250 -190" stroke=#c9ccd3 stroke-width=26 stroke-linecap=round /><path d="M-62 -58L62 58L-20 92L-92 20Z" fill=#ff9a3c stroke=#ff9a3c stroke-width=26 stroke-linejoin=round /></g><path id=rl fill=none stroke=#e6e7ea stroke-width=14 stroke-linejoin=round stroke-linecap=round /></svg>`,'left:0;top:720px');mk('front','r1','hd sh','No reflex',C+'top:170px;font-size:230px;'+SH);
const prt=(id,L,Y,W,H,img,nm,rot)=>mk('mid',id,'',`<div class=a style="inset:18px 18px 104px;overflow:hidden;background:linear-gradient(160deg,#50535c,#2b2d34)">${img?`<img src=${img} style="position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 20%;filter:grayscale(1) contrast(1.06)">`:`<div class="hd" style="position:absolute;left:0;width:100%;top:${H*.06|0}px;text-align:center;font-size:${H*.5|0}px;line-height:1.1;color:#c9ccd3">${nm[0]}</div>`}</div><div class="a hd" style="left:0;right:0;bottom:12px;text-align:center;font-size:82px;color:#1b1c20">${nm}</div>`,`left:${L}px;top:${Y}px;width:${W}px;height:${H}px;background:#f1f0ec;box-shadow:0 36px 80px rgba(0,0,0,.6)`);
prt('g0',60,190,560,760,'gui.jpg','Guillain');prt('g1',650,190,370,460,'','Barré');prt('g2',650,690,370,460,'','Strohl');
mk('mid','tr','','<svg width=1080 height=260><path id=tp fill=none stroke=#ff9a3c stroke-width=10 stroke-linejoin=round /></svg>','left:0;top:1130px');mk('front','gc','tag','Photo: 1923, unknown author, Wikimedia Commons, public domain',C+'top:1560px;font-size:34px;'+SH);
mk('front','f1','hd sh','Spinal fluid',C+'top:150px;font-size:190px;'+SH);mk('front','f2','hd','Protein<br>high','left:70px;top:1130px;width:440px;font-size:122px;line-height:.92;text-align:center;padding:14px 0 26px;background:#ff9a3c;color:#1b1c20');mk('front','f3','hd','Cells<br>normal','left:570px;top:1130px;width:440px;font-size:122px;line-height:.92;text-align:center;padding:14px 0 26px;background:#e6e7ea;color:#1b1c20');mk('front','f4','hd sh','Both get <span class=or>better</span>',C+'top:160px;font-size:170px;'+SH);
mk('front','m0','huge sh','1927',C+'top:140px;font-size:330px;'+SH);mk('front','mq','hd sh','<span class=or>Why?</span> Nobody is sure',C+'top:180px;font-size:124px;'+SH);
mk('front','w1','hd sh','The body attacks<br><span class=or>its own nerves</span>',C+'top:140px;font-size:148px;line-height:.92;'+SH);mk('front','w2','hd sh','The cover <span style="color:#ff6b4f">breaks</span>',C+'top:160px;font-size:146px;'+SH);mk('front','w3','hd sh','The signal <span style="color:#ff6b4f">fails</span>',C+'top:160px;font-size:164px;'+SH);
const RW=examCard([{a:'Weakness',b:'Climbs from the legs',bg:'#26282e',fg:'#fff',t:K.e1,fs:98},{a:'Reflexes',b:'Gone',bg:'#a3230f',fg:'#fff',t:K.e2,fs:150},{a:'Spinal fluid',b:'High protein,<br>normal cells',bg:'#ff9a3c',fg:'#1b1c20',t:K.e3,fs:94}]);
mk('front','t0','hd sh','Say all three',C+'top:180px;font-size:200px;'+SH);
window.frame=x=>{$('paper').style.visibility='hidden';const loop=common(x,false,false);
 /* name plates in the hook, the naming scene and the last line */
 const hk=x<QA+.3?1-IO(x,QA-.05,QA+.2):loop,na=x>=K.m&&x<K.y+.3,tw=x>=K.t&&x<EN+.3;const st=x<QA+.3?lin(x,K.tw+.25,K.tw+.65):loop?0:na?lin(x,K.no,K.no+.4):0;const fall=x<QA+.3?IO(x,K.tw+.55,K.tw+1.3)*.0:0;
 [0,1,2].forEach(i=>{let o=0,t='';if(na){const a=[K.m1,K.m2,K.m3][i],k=E(x,a,.35);o=k*(1-IO(x,K.y-.05,K.y+.2));if(i==2){const q=IO(x,K.no+.35,K.no+1.2);t=`translate(0,${q*70}px) rotate(${q*5}deg)`;o*=mix(1,.42,q)}else t=`translateX(${(1-k)*(i?500:-500)}px)`}
  else if(tw){const a=[K.t1,K.t2,K.t3][i],k=E(x,a,.3);o=mix(.16,1,k)*E(x,K.t,.3)*(1-IO(x,EN-.05,EN+.2));t=`scale(${1+.09*Math.exp(-Math.max(0,x-a)*6)*(x>a?1:0)})`}
  else if(hk>0){const q=i==2&&x<QA+.3?IO(x,K.tw+.65,K.tw+1.4):0;o=hk*mix(1,.42,q);t=`translate(0,${q*70}px) rotate(${q*5}deg) scale(${1+.008*(x<QA?x:0)})`}
  show('p'+i,o,t)});
 const so=(x<QA+.3?hk:na?(1-IO(x,K.y-.05,K.y+.2)):0)*(st>0?1:0),sq=na?IO(x,K.no+.35,K.no+1.2):IO(x,K.tw+.65,K.tw+1.4);show('xx',so,`translate(0,${sq*70}px) rotate(${sq*5}deg)`);$('xp').setAttribute('stroke-dashoffset',1-st);
 show('h1',x<QA+.2?1-IO(x,K.tw-.12,K.tw+.02):loop);show('h2',x<QA+.3?vis(x,K.tw,QA+.1,.3):0,pop(x,K.tw));
 show('y1',vis(x,QB+.1,K.rf));show('y2',vis(x,K.so,K.rf));show('r1',vis(x,K.rf,K.c,.3),pop(x,K.rf));const rv=vis(x,QB+.15,K.c);show('rx',rv);if(rv){const hits=[K.so+.25,K.rf+.35];let hp=1;for(const h of hits){const q=(x-h);if(q>-.45&&q<.5)hp=q<0?1-io((q+.45)/.45):io(q/.5)}$('ham').setAttribute('transform',`translate(${270+hp*150},${330-hp*150}) rotate(${hp*26})`);let d='';for(let i=0;i<=120;i++){const u=i/120,X=60+960*u,T0=x-(1-u)*2.6;let y=0;const q=T0-hits[0]-.06;if(q>0&&q<.5)y=-Math.sin(q*13)*Math.exp(-q*7)*120*.55;d+=(i?'L':'M')+X.toFixed(1)+' '+(610+y+1.5*Math.sin(T0*30)).toFixed(1)}$('rl').setAttribute('d',d)}
 const cs=(i,a)=>{const k=vis(x,a,K.f,.45);show('g'+i,k,`translateY(${(1-E(x,a,.45))*500}px) rotate(${[-2,1.6,-1.4][i]}deg) scale(${1+.008*(x-K.c)})`)};cs(0,K.c+.05);cs(1,K.n2);cs(2,K.n3);show('gc',.85*vis(x,K.c+.3,K.f));
 const tv=vis(x,K.rec-.1,K.f);show('tr',tv);if(tv){let d='';const L=lin(x,K.rec,K.f-.1);for(let i=0;i<=200*L;i++){const u=i/200,q=(u*3)%1;d+=(i?'L':'M')+(60+960*u).toFixed(1)+' '+(150-(q<.32?Math.sin(q/.32*6.283)*Math.exp(-q*4)*105:0)).toFixed(1)}$('tp').setAttribute('d',d||'M0 0')}
 /* 3D */
 const fA=x>=K.f-.02&&x<K.m+.35,nA=x>=K.y-.02&&x<K.e+.4;$('gl').style.visibility=fA||nA?'visible':'hidden';TB.visible=fA;G.visible=nA;tm.value=x;
 if(fA){orb(V(0,13,0),-14+(x-K.f)*4.5,7,mix(330,296,lin(x,K.f,K.m)),-20);DT.forEach(([m,L],j)=>{const g=E(x,(j?K.ce:K.pr)-.05,.9);L.forEach((q,i)=>{const y=q[1]+1.6*Math.sin(x*.9+q[4]),z=q[3]*Math.max(.001,back(cl(g*1.6-i/L.length*.6)));M4.compose(V(q[0]+Math.sin(x*.7+q[4])*.5,y,q[2]),Q4.identity(),V(z,z,z));m.setMatrixAt(i,M4)});m.instanceMatrix.needsUpdate=true});R.render(sc,cam);$('gl').style.opacity=E(x,K.f,.35)*(1-IO(x,K.m,K.m+.3))}
 if(nA){const dm=lin(x,K.st-.1,K.st+1.5);SEG.forEach((m,i)=>m.material.uniforms.dis.value=Math.max(0,(dm*1.35-Math.abs(i-5)*.10))*.72*(Math.abs(i-5)<4?1:.0));AX.uniforms.fail.value=IO(x,K.st+.7,K.fl+.2);YD.forEach((q,i)=>{const k=IO(x,K.at-.3+q.d*.8,K.at+.7+q.d*.9),gone=E(x,K.st+.6+q.d*1.0,.8);const p=q.from.clone().lerp(q.to,k).add(V(Math.sin(x*2+i)*(1-k)*9,Math.cos(x*1.7+i)*(1-k)*9,0)).addScaledVector(V(Math.cos(q.a),-.4,Math.sin(q.a)),gone*60);Q4.setFromUnitVectors(V(0,1,0),V(-Math.cos(q.a),.12,-Math.sin(q.a)).normalize());const z=q.s*Math.max(.001,1-gone*.99);M4.compose(p,Q4,V(z,z,z));ab.setMatrixAt(i,M4)});ab.instanceMatrix.needsUpdate=true;
  orb(V(8,mix(30,-10,lin(x,K.y,K.e)),0),mix(-30,22,lin(x,K.y,K.e)),mix(10,4,lin(x,K.y,K.e)),mix(620,430,IO(x,K.y,K.st+.4)),-50);G.rotation.z=-.16;R.render(sc,cam);$('gl').style.opacity=E(x,K.y,.35)*(1-IO(x,K.e,K.e+.3))}
 show('scm',.8*Math.max(vis(x,K.f+.3,K.m),vis(x,K.y+.3,K.e)));show('f1',vis(x,K.f+.1,K.ok));show('f2',vis(x,K.pr,K.m,.3),pop(x,K.pr));show('f3',vis(x,K.ce,K.m,.3),pop(x,K.ce));show('f4',vis(x,K.ok,K.m));
 show('m0',vis(x,K.m+.1,K.qu));show('mq',vis(x,K.qu,K.y));show('w1',vis(x,K.at-.2,K.st));show('w2',vis(x,K.st,K.fl));show('w3',vis(x,K.fl,K.e));
 exam(x,K.e,K.t,RW);show('t0',vis(x,K.t+.1,EN))};
await ready();
