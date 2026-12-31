const CFG={no:37,seed:61,q:'You see a strange sign in a friend.',o1:'Tell them',o2:'Wait and<br>watch',fs1:152,fs2:160,hk:()=>S.ask.start-.15,
src:'Sources: Zalc B, Brain 2018;141:3482-8, doi:10.1093/brain/awy287. Pearce JMS, Multiple [disseminated] sclerosis, Hektoen Int 2018. Charcot JM, lectures at the Salpetriere, Paris 1868. Photo: Jean-Martin Charcot by Nadar, 1890, Wikimedia Commons, public domain. Brain surface: FreeSurfer fsaverage.'};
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
const K=window.MARKS={h:0,rc:w('hook','reached')-.35,sh:w('hook','shook')-.1,a:QA,b:QB,mm:w('who','housemaid')-.3,ch:w('who','charcot')-.6,
 d:s('dif')-.15,d1:w('dif','rest')-.3,d2:w('dif','other')-.1,u:s('aut')-.15,di:w('aut','died')-.1,pa:w('aut','hard')-.15,
 y:s('mye')-.15,dm:w('mye','damage')-.05,sl:w('mye','slow')-.1,yr:w('mye','eighteen')-.15,ms:w('mye','multiple')-.15,e:s('exam')-.15,e1:w('exam','rest')-.1,e1b:w('exam','parkinson')-.1,e2:w('exam','reach')-.2,e2b:w('exam','cerebellum')-.1,en:EN,nm:NM,end:DUR};
const BR=new T.Group();sc.add(BR);const bi=new T.Group();BR.add(bi);bi.rotation.x=-Math.PI/2;bi.position.set(0,-12,14);const gm=glass([.70,.77,.90],.03);const BP={};
for(const n of 'LRC'){const m=new T.Mesh(await load(n+'.bin',1),gm);m.renderOrder=9;bi.add(BP[n]=m)}
const blob=(x,y,z,a,b,c,m)=>{const s=new T.Mesh(new T.SphereGeometry(1,40,30),m);s.scale.set(a,b,c);s.position.set(x,y,z);bi.add(s);return s};

gm.uniforms.a.value=.9;const PM=mat([1.0,.50,.14]);const PQ=[[-16,-24,24,5,9,5],[17,-10,26,5,9,5],[-20,14,22,4.5,7,5],[21,-40,20,5,8,6],[-26,-44,22,4,6,5],[14,18,20,4,7,4],[-6,-24,-30,3.4,4,5],[8,-60,-28,4.5,5,4],[-34,-10,34,3.6,5,4],[36,2,30,3.6,5,4]].map(q=>blob(...q,PM));
/* cup */
const CP=new T.Group();sc.add(CP);{const P=[[0,0],[20,0],[21,3],[24,8],[33,34],[36,60],[37,62],[35.4,62],[32,36],[22,10],[0,8]].map(q=>new T.Vector2(...q));CP.add(new T.Mesh(new T.LatheGeometry(P,64),mat([.90,.91,.94])));const h=new T.Mesh(new T.TorusGeometry(15,3.6,20,48,3.6),mat([.90,.91,.94]));h.position.set(35,36,0);h.rotation.z=-1.8;CP.add(h);const s=new T.Mesh(new T.CylinderGeometry(48,40,3.6,64),mat([.78,.80,.85]));s.position.y=-3;CP.add(s)}
const TEA=new T.Mesh(new T.CircleGeometry(33.6,48),mat([1.0,.55,.16]));TEA.rotation.x=-Math.PI/2;TEA.position.y=52;CP.add(TEA);
const NG=new T.Group();sc.add(NG);
/* nerve fiber with its cover */
const G=new T.Group();sc.add(G);const tm={value:0};const cen=y=>[26*Math.sin(y*.0052)+5*Math.sin(y*.013),18*Math.cos(y*.0047)];
const BND=g=>{const a=g.attributes.position,n=g.attributes.normal;for(let i=0;i<a.count;i++){const c=cen(a.getY(i));a.setX(i,a.getX(i)+c[0]);a.setZ(i,a.getZ(i)+c[1])}g.computeVertexNormals();return g};
const AX=new T.ShaderMaterial({uniforms:{tm,fail:{value:0}},vertexShader:NV,fragmentShader:`uniform float tm,fail;varying vec3 n,v,p;void main(){${LIT}float u=fract((p.y+tm*430.)/520.);float k=smoothstep(.0,.02,u)*smoothstep(.17,.02,u);float lost=mix(1.,smoothstep(60.,240.,p.y),fail);vec3 b=vec3(.80,.82,.88)*(.18+.75*d+.2*d2)+f*.25;gl_FragColor=vec4(mix(b,vec3(1.,.52,.12)*(1.25+f),k*lost),1.);}`});
{const g=BND(new T.CylinderGeometry(7,7,1500,28,300,true));G.add(new T.Mesh(g,AX))}
const SEG=[],SL=150;const MY=()=>new T.ShaderMaterial({...blend,depthWrite:false,side:T.DoubleSide,uniforms:{dis:{value:0},a:{value:1}},vertexShader:NV,fragmentShader:`uniform float dis,a;varying vec3 n,v,p;float h(vec3 q){return fract(sin(dot(q,vec3(12.9,78.2,37.7)))*43758.5);}float ns(vec3 q){vec3 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}void main(){float q=ns(p*.13)*.7+ns(p*.31)*.3;if(q<dis)discard;${LIT}float ed=smoothstep(.07,.0,q-dis)*step(.01,dis);vec3 b=vec3(.66,.72,.84)*(.2+.8*d+.2*d2)+sp*.35+f*vec3(.55,.62,.75)*.5;b=mix(b,vec3(.95,.25,.10)*1.1,ed);float A=mix(.80,.97,f)*a;gl_FragColor=vec4(b*A,A);}`});
for(let i=-5;i<=5;i++){const P=[];for(let j=0;j<=40;j++){const u=j/40,y=(u-.5)*(SL-13),e=Math.min(1,Math.min(u,1-u)*9);P.push(new T.Vector2(9+15*Math.sqrt(1-(1-e)*(1-e))+.7*Math.sin(u*19),y))}const g=new T.LatheGeometry(P,56);g.translate(0,i*SL,0);BND(g);const m=new T.Mesh(g,MY());m.renderOrder=3;G.add(m);SEG.push(m)}

NG.add(G);G.rotation.z=.18;
const HL='line-height:.88;',R1='<span style="color:#ff6b4f">',B1='<span style="color:#7fb0ff">',O1='<span class=or>',Z='</span>';
const tt=(id,h,z,Y=165)=>mk('front',id,'hd sh',h,C+`top:${Y}px;font-size:${z}px;`+HL+SH);
const cd=(id,Y,a,b,z,bg,fg,H=300)=>mk('mid',id,'',`<div class=hd style="font-size:80px;opacity:.85">${a}</div><div class=hd style="font-size:${z}px;margin-top:6px;line-height:.95">${b}</div>`,`left:90px;top:${Y}px;width:900px;height:${H}px;padding:32px 46px;background:${bg};color:${fg};box-shadow:0 24px 60px rgba(0,0,0,.5)`);
const OR=['#ff9a3c','#1b1c20'],WH=['#e6e7ea','#1b1c20'],DK=['#26282e','#fff'],BL=['#4f86f0','#fff'],RD=['#a3230f','#fff'];
const slide=(x,id,t,e,d=-1)=>show(id,vis(x,t,e),`translateX(${(1-E(x,t,.4))*1000*d}px)`);
const fadeB=id=>D[id].children[0].style.webkitMaskImage='linear-gradient(180deg,#000 70%,transparent 98%)';
const credit=h=>mk('front','pc','tag',h,C+'top:1560px;font-size:34px;'+SH);
const GL=(x,on)=>{$('gl').style.visibility=on?'visible':'hidden'};const gop=(x,a,b)=>{$('gl').style.opacity=E(x,a,.35)*(1-IO(x,b,b+.25))};

bgpic('bp','char.jpg');fadeB('bp');
tt('h1','At rest: '+O1+'still'+Z,215,150);tt('h2','Reaching: '+R1+'shaking'+Z,150,150);
mk('mid','tl','','<svg width=960 height=200 viewBox="0 -100 960 200"><path fill=none stroke=#ff9a3c stroke-width=9 stroke-linejoin=round stroke-linecap=round /></svg>','left:60px;top:1330px;width:960px;height:200px');
tt('w0','Paris, 1860s',215,150);cd('k0',560,'The patient','His housemaid',145,...OR,330);tt('w2','Jean-Martin<br>'+O1+'Charcot'+Z,192,1020);
const sg=(id,Y,h,bg,fg)=>mk('mid',id,'',`<div class=hd style="font-size:120px">${h}</div><svg width=800 height=190 viewBox="0 -95 800 190"><path fill=none stroke=${fg} stroke-width=9 stroke-linejoin=round stroke-linecap=round /></svg>`,`left:90px;top:${Y}px;width:900px;height:400px;padding:26px 46px;background:${bg};color:${fg};box-shadow:0 24px 60px rgba(0,0,0,.5)`);
tt('d0','Two kinds of '+O1+'shaking'+Z,125);sg('c1',400,'At rest',...WH);sg('c2',850,'When you reach',...OR);
tt('u1','She got worse',190);tt('u2','Hard '+O1+'patches'+Z,205);tt('y1',B1+'Myelin'+Z+' is damaged',142);tt('y2','Signals '+R1+'slow down'+Z,150);tt('y3','1868',400,130);tt('y4','Multiple<br>'+O1+'sclerosis'+Z,220,960);
const RW=examCard([{a:'Shaking at rest',b:'Parkinson’s',bg:WH[0],fg:WH[1],t:K.e1,fs:165},{a:'Shaking when you reach',b:'Cerebellum',bg:OR[0],fg:OR[1],t:K.e2,fs:165}]);D.ex.children[1].style.border='4px solid #c9ccd3';
credit('Photo: Nadar, 1890, public domain');
const wv=(id,x,f)=>{let d='';const W=id=='tl'?960:800;for(let i=0;i<=160;i++){const t=x-(160-i)*.013;d+=(i?'L':'M')+(i*W/160).toFixed(0)+' '+f(t).toFixed(1)}D[id].querySelector('path').setAttribute('d',d)};
window.frame=x=>{$('paper').style.visibility='hidden';const loop=common(x,false,false),L=x>=EN,X=L?0:x;const A=x<QA+.3||loop>0,U=x>=K.u-.02&&x<K.y+.28&&x<K.y+.1,Y=x>=K.y+.1&&x<K.e+.3;GL(x,A||U||Y);CP.visible=A;BR.visible=U;NG.visible=Y;
 const am=t=>t<K.rc+.1?0:Math.min(1,(t-K.rc-.1)*1.4),jit=t=>am(t)*Math.sin(t*34)*(.8+.2*Math.sin(t*7));
 if(A){const j=jit(X),mv=IO(X,K.rc,K.sh+.5);CP.position.set(j*9-10,mix(-34,-6,mv)+am(X)*3*Math.cos(X*39),mv*8);CP.rotation.z=j*.13;CP.rotation.x=am(X)*.05*Math.cos(X*31);TEA.rotation.y=-j*.1;orb(V(0,14,0),mix(28,8,lin(X,0,QA)),24,mix(450,410,lin(X,0,QA)),-10);R.render(sc,cam);$('gl').style.opacity=L?loop:1-IO(x,QA-.05,QA+.2);wv('tl',X,t=>1.5*Math.sin(t*5)+78*jit(t))}
 show('tl',x<QA+.3?1-IO(x,QA-.05,QA+.2):loop);show('h1',x<QA?1-IO(x,K.rc-.12,K.rc+.02):loop);show('h2',vis(x,K.rc,QA+.1,.3),pop(x,K.rc));
 const pv=vis(x,K.ch,K.d);place('bp',mix(1350,1500,lin(x,K.ch,K.d)),PX,PY,560,.06,pv);show('pc',.85*pv);show('w0',vis(x,QB+.1,K.d));slide(x,'k0',K.mm,K.ch);show('w2',vis(x,K.ch,K.d),pop(x,K.ch));
 show('d0',vis(x,K.d+.05,K.u));slide(x,'c1',K.d+.7,K.u);slide(x,'c2',K.d+1.2,K.u,1);if(x>K.d&&x<K.u+.3){wv('c1',x,t=>70*Math.sin(t*26)*(.8+.2*Math.sin(t*5)));wv('c2',x,t=>{const c=((t-K.d2)%2+2)%2;return t<K.d2?0:c<.7?1.5:78*Math.min(1,(c-.7)*1.6)*Math.sin(t*30)})}
 if(U){PQ.forEach((m,i)=>{const k=E(x,K.pa+i*.07,.4)*(1+.05*Math.sin(x*6+i));const q=[[5,9,5],[5,9,5],[4.5,7,5],[5,8,6],[4,6,5],[4,7,4],[3.4,4,5],[4.5,5,4],[3.6,5,4],[3.6,5,4]][i];m.scale.set(...q.map(v=>Math.max(.01,v*1.25*k)))});orb(V(0,3,32),mix(-120,-60,lin(x,K.u,K.y)),16,mix(780,680,lin(x,K.u,K.y)),-10);R.render(sc,cam);$('gl').style.opacity=E(x,K.u,.35)*(1-IO(x,K.y-.15,K.y+.08))}
 if(Y){tm.value=x*mix(1,.45,IO(x,K.sl,K.sl+.4));const q=IO(x,K.dm,K.dm+1.4);SEG.forEach((m,i)=>{m.material.uniforms.dis.value=[0,0,.12,.47,.60,.50,.60,.45,.12,0,0][i]*q*1.0});AX.uniforms.fail.value=IO(x,K.sl,K.sl+.8);const o2=x>K.yr?.35:1;orb(V(0,0,0),mix(20,50,lin(x,K.y,K.e)),6,mix(520,620,lin(x,K.y,K.e)),0);R.render(sc,cam);$('gl').style.opacity=E(x,K.y+.1,.35)*(1-IO(x,K.e,K.e+.25))*mix(1,.35,IO(x,K.yr-.1,K.yr+.3))}
 show('scm',.8*Math.max(vis(x,.3,QA),vis(x,K.u+.3,K.y),vis(x,K.y+.4,K.e)));
 show('u1',vis(x,K.u+.1,K.pa));show('u2',vis(x,K.pa,K.y),pop(x,K.pa));show('y1',vis(x,K.y+.15,K.sl));show('y2',vis(x,K.sl,K.yr));show('y3',vis(x,K.yr,K.e),pop(x,K.yr));show('y4',vis(x,K.ms,K.e),pop(x,K.ms));exam(x,K.e,EN,RW)};
const PX=.5,PY=.3;
await ready();
