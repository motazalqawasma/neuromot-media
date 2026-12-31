const CFG={no:38,seed:83,q:'A great discovery, one missed clue.',o1:'Proud',o2:'Angry',fs1:220,fs2:215,hk:()=>S.ask.start-.15,
src:'Sources: Wilson SAK, Progressive lenticular degeneration, Brain 1912;34:295-507. Dooley JS, The history of Wilson disease, Clin Liver Dis (Hoboken) 2024;23:e0238, doi:10.1097/CLD.0000000000000238. Corneal ring: Kayser 1902, Fleischer 1903. Photo: S.A. Kinnier Wilson by Carl Vandyk, Wikimedia Commons, public domain. Brain surface: FreeSurfer fsaverage.'};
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
const K=window.MARKS={h:0,ms:w('hook','missed')-.15,a:QA,b:QB,sk:w('who','samuel')-.15,t3:w('who','thirty')-.2,yo:w('who','young')-.15,
 t:s('two')-.15,li:w('two','liver')-.6,od:w('two','organs')-.35,r:s('ring')-.15,br:w('ring','brown')-.2,nm2:w('ring','paper')-.3,
 c:s('cop')-.15,cu:w('cop','copper')-.4,no:w('cop','cannot')-.3,e:s('exam')-.15,e1:w('exam','young')-.05,e2:w('exam','eyes')-.35,e3:w('exam','copper')-.35,en:EN,nm:NM,end:DUR};
const BR=new T.Group();sc.add(BR);const bi=new T.Group();BR.add(bi);bi.rotation.x=-Math.PI/2;bi.position.set(0,-12,14);const gm=glass([.70,.77,.90],.03);const BP={};
for(const n of 'LRC'){const m=new T.Mesh(await load(n+'.bin',1),gm);m.renderOrder=9;bi.add(BP[n]=m)}
const blob=(x,y,z,a,b,c,m)=>{const s=new T.Mesh(new T.SphereGeometry(1,40,30),m);s.scale.set(a,b,c);s.position.set(x,y,z);bi.add(s);return s};

const pm=mat([.62,.60,.64]),PT=[blob(-26,2,2,7,17,10,pm),blob(26,2,2,7,17,10,pm)];
/* liver */
const LV=new T.Group();sc.add(LV);const lm=mat([.85,.32,.24]);{const g=new T.SphereGeometry(1,96,72),a=g.attributes.position;for(let i=0;i<a.count;i++){let x=a.getX(i),y=a.getY(i),z=a.getZ(i);const t=(x+1)/2;const sy=mix(.98,.34,t*t*.9+t*.1),X=x*78;let Y=y*46*sy+10*t;if(y<0)Y*=mix(1.05,.7,t);a.setXYZ(i,X,Y+3*Math.sin(X*.05),z*34*mix(1,.5,t))}g.computeVertexNormals();LV.add(new T.Mesh(g,lm))}
const NU=new T.InstancedMesh(new T.SphereGeometry(1,16,12),mat([1,1,1],{inst:1}),160);NU.frustumCulled=false;LV.add(NU);{const M4=new T.Matrix4(),Q4=new T.Quaternion(),g=LV.children[0].geometry.attributes.position,CO=new T.Color(.95,.50,.25);for(let i=0;i<160;i++){const j=Math.floor(rnd()*g.count),r=rr(3,6.5);M4.compose(V(g.getX(j)*.97,g.getY(j)*.97,g.getZ(j)*.97),Q4,V(r,r,r));NU.setMatrixAt(i,M4);NU.setColorAt(i,CO)}}
/* eye: iris with a ring */
const EU={rg:{value:0},pu:{value:.30},tm:{value:0},cp:{value:0}};const EYE=new T.Group();sc.add(EYE);
const ES=new T.Mesh(new T.SphereGeometry(100,160,120),new T.ShaderMaterial({uniforms:EU,vertexShader:NV,fragmentShader:`uniform float rg,pu,tm,cp;varying vec3 n,v,p;float h(vec2 a){return fract(sin(dot(a,vec2(12.9,78.2)))*43758.5);}float ns(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){${LIT}vec3 q=normalize(p);float r=acos(clamp(q.z,-1.,1.))/.60;float a=atan(q.y,q.x);vec3 b=vec3(.86,.86,.88);float vs=smoothstep(.62,.72,ns(vec2(a*9.+ns(vec2(r*5.,a*3.))*2.,r*4.)))*smoothstep(1.1,2.2,r);b=mix(b,vec3(.72,.30,.27),vs*.35);if(r<1.){float fb=ns(vec2(a*42.,r*3.))*.6+ns(vec2(a*90.,r*7.))*.4;float ed=smoothstep(.50,.58,r+.06*ns(vec2(a*7.,1.)));vec3 ir=mix(vec3(.62,.70,.76),vec3(.24,.36,.48),ed)*(.45+.95*fb);ir*=smoothstep(1.,.90,r)*.6+.4;ir*=mix(.35,1.,smoothstep(pu,pu+.12,r));float k=rg*smoothstep(.76,.83,r)*(1.-smoothstep(.97,1.0,r));vec3 rc=mix(vec3(.46,.29,.10),vec3(1.1,.52,.16),cp)*(.75+.5*fb);ir=mix(ir,rc,k*.93);b=mix(vec3(.012),ir,smoothstep(pu-.015,pu+.015,r));}float lm2=smoothstep(1.06,.99,r)*smoothstep(.92,1.,r);b*=1.-.35*lm2;vec3 Lh=normalize(vec3(-.35,.55,.9));float s=pow(max(dot(q,Lh),0.),420.);gl_FragColor=vec4(b*(.30+.80*d+.15*d2)+s*1.4,1.);}`}));EYE.add(ES);
const HL='line-height:.88;',R1='<span style="color:#ff6b4f">',B1='<span style="color:#7fb0ff">',O1='<span class=or>',Z='</span>';
const tt=(id,h,z,Y=165)=>mk('front',id,'hd sh',h,C+`top:${Y}px;font-size:${z}px;`+HL+SH);
const cd=(id,Y,a,b,z,bg,fg,H=300)=>mk('mid',id,'',`<div class=hd style="font-size:80px;opacity:.85">${a}</div><div class=hd style="font-size:${z}px;margin-top:6px;line-height:.95">${b}</div>`,`left:90px;top:${Y}px;width:900px;height:${H}px;padding:32px 46px;background:${bg};color:${fg};box-shadow:0 24px 60px rgba(0,0,0,.5)`);
const OR=['#ff9a3c','#1b1c20'],WH=['#e6e7ea','#1b1c20'],DK=['#26282e','#fff'],BL=['#4f86f0','#fff'],RD=['#a3230f','#fff'];
const slide=(x,id,t,e,d=-1)=>show(id,vis(x,t,e),`translateX(${(1-E(x,t,.4))*1000*d}px)`);
const fadeB=id=>D[id].children[0].style.webkitMaskImage='linear-gradient(180deg,#000 70%,transparent 98%)';
const credit=h=>mk('front','pc','tag',h,C+'top:1560px;font-size:34px;'+SH);
const GL=(x,on)=>{$('gl').style.visibility=on?'visible':'hidden'};const gop=(x,a,b)=>{$('gl').style.opacity=E(x,a,.35)*(1-IO(x,b,b+.25))};

bgpic('bp','wils.jpg');D.bp.children[0].style.webkitMaskImage='linear-gradient(180deg,transparent 0,#000 11%,#000 70%,transparent 98%)';
tt('h1','213 pages',255,150);tt('h2','He missed '+O1+'the ring'+Z,150,150);
mk('mid','pg','',`<div style="display:grid;grid-template-columns:repeat(17,1fr);gap:7px">${Array.from({length:213},()=>'<div class=pp style="height:58px;background:#e6e7ea"></div>').join('')}</div>`,'left:80px;top:500px;width:920px;height:880px');const PP=[...D.pg.querySelectorAll('.pp')];
tt('w0','London, 1912',195,150);tt('w1','S.A. Kinnier<br>'+O1+'Wilson'+Z,215,1010);tt('w2','Only '+O1+'33'+Z,290,130);tt('w3','Young people '+R1+'shake'+Z,140);
tt('t1','Deep in the '+O1+'brain'+Z,155);tt('t2','And in the '+R1+'liver'+Z,165);tt('t3','2 organs, '+O1+'1 disease'+Z,150);
tt('r1','Two eye doctors',165);tt('r2','A '+O1+'brown ring'+Z,205);tt('r3','Not in his paper',165);tt('c1','Years later',210);tt('c2','The ring is '+O1+'copper'+Z,150);tt('c3','It stays in the body',142);
mk('front','rn','hd sh','Kayser 1902, Fleischer 1903',C+'top:1290px;font-size:70px;'+SH);
const RW=examCard([{a:'Young patient',b:'Shaking and<br>a sick liver',bg:WH[0],fg:WH[1],t:K.e1,fs:110},{a:'Look at',b:'The eyes',bg:DK[0],fg:DK[1],t:K.e2,fs:150},{a:'Think of',b:'Copper',bg:OR[0],fg:OR[1],t:K.e3,fs:165}]);D.ex.children[1].style.border='4px solid #c9ccd3';
credit('Photo: Carl Vandyk, public domain');
window.frame=x=>{$('paper').style.visibility='hidden';const loop=common(x,false,false),L=x>=EN,X=L?0:x;const A=!L&&x>=K.ms-.05&&x<QA+.3,Q=x>=K.t-.02&&x<K.r+.1,Y=x>=K.r+.1&&x<K.e+.3;GL(x,A||Q||Y);EYE.visible=A||Y;BR.visible=Q;LV.visible=Q&&x>K.li-.1;
 const pgo=L?loop:vis(x,-.4,K.ms);show('pg',pgo,`scale(${1+.012*X})`);const nn=L?120:mix(120,213,lin(x,0,K.ms-.7));PP.forEach((p,i)=>{p.style.opacity=i<nn?1:.1;p.style.background=i>=nn-3&&i<nn&&!L?'#ff9a3c':'#e6e7ea'});
 show('h1',x<QA?1-IO(x,K.ms-.12,K.ms+.02):loop);show('h2',vis(x,K.ms,QA+.1,.3),pop(x,K.ms));
 if(A){EU.rg.value=E(x,K.ms+.35,.6);EU.cp.value=0;EU.pu.value=.32+.02*Math.sin(x*3);EYE.rotation.y=.1*Math.sin(x*1.3);orb(V(0,0,0),0,2,mix(560,480,lin(x,K.ms,QA)),-20);R.render(sc,cam);$('gl').style.opacity=E(x,K.ms-.05,.25)*(1-IO(x,QA-.05,QA+.2))}
 const pv=vis(x,QB,K.t);place('bp',mix(1950,2100,lin(x,QB,K.t)),PX,PY,670,x>=K.yo?.24:.06,pv);show('pc',.85*pv);show('w0',vis(x,QB+.1,K.sk));show('w1',vis(x,K.sk,K.yo),pop(x,K.sk));show('w2',vis(x,K.t3,K.yo),pop(x,K.t3));show('w3',vis(x,K.yo,K.t));D.bp.children[0].style.marginLeft=(x>K.yo&&x<K.t+.3?5*Math.sin(x*40):0)+'px';
 if(Q){const g=E(x,K.t+.5,.6);pm.uniforms.hot.value=g*(.8+.2*Math.sin(x*7));PT.forEach(m=>m.scale.set(7*(1+.15*g),17*(1+.1*g),10*(1+.15*g)));const u=IO(x,K.li-.2,K.li+.5);BR.position.set(0,mix(0,78,u),0);BR.scale.setScalar(mix(1,.74,u));LV.position.set(0,-66,0);LV.scale.setScalar(Math.max(.01,E(x,K.li,.5)));LV.rotation.y=.2*Math.sin(x*.9);lm.uniforms.hot.value=.12;orb(V(0,mix(3,8,u),mix(32,10,u)),mix(-160,-196,lin(x,K.t,K.r)),10,mix(700,840,u),mix(-10,80,u));LV.rotation.y=orbA(x);R.render(sc,cam);$('gl').style.opacity=E(x,K.t,.35)*(1-IO(x,K.r-.15,K.r+.08))}
 if(Y){EU.rg.value=E(x,K.br,.7);EU.cp.value=IO(x,K.cu,K.cu+.6);EU.pu.value=.32+.025*Math.sin(x*2.4);EYE.rotation.y=.14*Math.sin(x*.9);EYE.rotation.x=.05*Math.sin(x*1.3);orb(V(0,0,0),0,2,mix(600,430,lin(x,K.r,K.e)),-20);R.render(sc,cam);$('gl').style.opacity=E(x,K.r+.1,.35)*(1-IO(x,K.e,K.e+.25))}
 show('scm',.8*Math.max(vis(x,K.ms+.2,QA),vis(x,K.t+.3,K.r),vis(x,K.r+.4,K.e)));
 show('t1',vis(x,K.t+.1,K.li));show('t2',vis(x,K.li,K.od));show('t3',vis(x,K.od,K.r),pop(x,K.od));show('r1',vis(x,K.r+.1,K.br));show('r2',vis(x,K.br,K.nm2),pop(x,K.br));show('r3',vis(x,K.nm2,K.c));show('rn',vis(x,K.r+.6,K.nm2));
 show('c1',vis(x,K.c+.05,K.cu));show('c2',vis(x,K.cu,K.no),pop(x,K.cu));show('c3',vis(x,K.no,K.e));exam(x,K.e,EN,RW)};
const PX=.505,PY=.165,orbA=x=>Math.PI*(mix(-160,-196,lin(x,K.t,K.r)))/180+Math.PI*0;
await ready();
