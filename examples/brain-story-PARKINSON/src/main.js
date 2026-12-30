const CFG={no:21,seed:31,q:'What do you leave behind?',o1:'Your<br>face',o2:'Your<br>work',fs1:200,fs2:180,hk:()=>S.ask.start-.15,
src:'Sources: Palacios-Sánchez et al., Arq Neuropsiquiatr 2017, doi:10.1590/0004-282X20170108. Goetz, Cold Spring Harb Perspect Med 2011, doi:10.1101/cshperspect.a008862. Parkinson, An Essay on the Shaking Palsy, 1817. Image: Wikimedia Commons, public domain. Brain surface: FreeSurfer fsaverage.'};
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
const K=window.MARKS={h:0,wr:w('hook','wrong')-.1,no:w('hook','no')-.05,a:QA,b:QB,pub:w('year','publishes')-.1,
 x:s('six')-.15,p6:w('six','six')-.05,st:w('six','three')-.05,one:w('six','one')-.05,far:w('six','far')-.1,
 c:s('saw')-.15,c1:w('saw','hand')-.1,c2:w('saw','bent')-.1,c3:w('saw','small')-.1,
 y:s('why')-.15,mid:w('why','deep')-.05,die:w('why','cells')-.05,e:s('exam')-.15,e1:w('exam','substantia')-.05,e2:w('exam','less')-.05,e3:w('exam','tremor')-.1,
 t:s('twist')-.15,t2:w('twist','every')-.05,en:EN,nm:NM,end:DUR};
/* brain with the black substance inside */
const brain=new T.Group(),bi=new T.Group();sc.add(brain);brain.add(bi);bi.rotation.x=-Math.PI/2;bi.position.set(0,-12,-18);
const BM=new T.ShaderMaterial({...blend,depthWrite:false,uniforms:{gh:{value:0}},vertexShader:`attribute float h;varying float H;varying vec3 n,v,p;void main(){H=h;p=position;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);v=cameraPosition-q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`uniform float gh;varying float H;varying vec3 n,v,p;void main(){${LIT}float ao=smoothstep(-.8,.55,-H);vec3 g=mix(vec3(.17,.17,.19),vec3(.86,.86,.88),ao)*(.2+.95*d)+f*vec3(.5,.6,.75)*.5;float a=mix(1.,.05+.62*f,gh);gl_FragColor=vec4(pow(g,vec3(.9))*a,a);}`});
for(const n of 'LRC'){const m=new T.Mesh(await load(n+'.bin',1),BM);m.renderOrder=5;bi.add(m)}
const NC=420,cells=new T.InstancedMesh(new T.IcosahedronGeometry(1,2),mat([1,1,1],{inst:1}),NC);cells.frustumCulled=false;cells.renderOrder=2;bi.add(cells);
const cd=Array.from({length:NC},(_,i)=>{const sd2=i%2?1:-1,t=rr(-1,1),r=rr(-1,1);return{p:V(sd2*(9+7*(1-t*t)*.6+ (t+1)*4.2+r*1.7),-18+t*7.5-Math.abs(r)*1.2+rr(-.8,.8),-13+rr(-3.4,3.4)-t*1.5),o:rnd(),z:rr(.62,1.0),j:V(rr(-1,1),rr(-1,1),rr(-1,1))}});
const mb=new T.Mesh(new T.SphereGeometry(1,40,28),glass([.75,.8,.9],.10));mb.scale.set(24,17,17);mb.position.set(0,-20,-13);mb.renderOrder=3;bi.add(mb);
const M4=new T.Matrix4(),QI=new T.Quaternion(),CO=new T.Color();
/* DOM */
mk('mid','fr','','<div class=a style="inset:26px;background:radial-gradient(ellipse at 50% 38%,#5b5e67,#2a2c33 70%)"></div><div class="a huge" style="top:170px;width:760px;font-size:760px;color:#ff9a3c">?</div><div class="a hd" style="left:26px;right:26px;bottom:26px;padding:20px 0 26px;text-align:center;font-size:92px;background:#f1f0ec;color:#1b1c20">James Parkinson</div>','left:160px;top:330px;width:760px;height:980px;background:#f1f0ec;box-shadow:0 50px 90px rgba(0,0,0,.6)');
mk('front','h1','hd sh','Nobody knows',C+'top:150px;font-size:178px;');mk('front','h1b','hd sh','<span class=or>his face</span>',C+'top:1360px;font-size:230px;');
mk('front','nh','hd','Wrong man',C+'left:130px;width:820px;top:760px;font-size:180px;padding:10px 0 26px;background:#a3230f;color:#fff');
bgpic('es','essay.png','grayscale(.2) contrast(1.05)');
mk('front','y17','huge sh','1817',C+'top:150px;font-size:480px;'+SH);D.es.style.background='#e4e4e2';
mk('front','esc','tag','Title page, 1817. Wikimedia Commons, public domain',C+'top:1560px;font-size:34px;'+SH);
mk('front','s6','hd sh','<span class=or>6</span> patients',C+'top:150px;font-size:240px');
mk('mid','dots','','','inset:0');const DT=Array.from({length:6},(_,i)=>{const d=document.createElement('div');d.className='a';d.style.cssText=`left:${135+(i%3)*290}px;top:${510+(i/3|0)*400}px;width:230px;height:330px`;d.innerHTML='<svg width=230 height=330 viewBox="0 0 230 330"><circle cx=115 cy=165 r=108 /></svg>';D.dots.append(d);return d});
mk('front','s3','hd sh','<span class=or>3</span> met in the street',C+'top:180px;font-size:140px');mk('front','s1','hd sh','<span class=or>1</span> seen from far away',C+'top:180px;font-size:132px');
mk('front','cl','hd sh','But he saw it<br><span class=or>clearly</span>',C+'top:560px;font-size:210px;line-height:.92');const SG=[['Shakes at rest',K.c1],['Bent back',K.c2],['Small, fast steps',K.c3]];SG.forEach((r,i)=>mk('front','g'+i,'','<div class=hd style="font-size:128px;white-space:nowrap">'+r[0]+'</div><svg width=960 height=150 style="display:block;margin-top:6px"><path fill=none stroke-width=9 stroke-linecap=round stroke-linejoin=round /></svg>',`left:60px;top:${170+i*390}px;width:960px;height:350px;padding:26px 40px;background:${['#ff9a3c','#e6e7ea','#3a3d45'][i]};color:${i==2?'#fff':'#1b1c20'}`));
mk('front','bt','hd sh','The black substance',C+'top:150px;font-size:126px');mk('front','bt2','hd sh','Substantia nigra',C+'top:310px;font-size:104px;color:#ff9a3c');mk('front','bd','hd','Dopamine cells die',C+'left:90px;width:900px;top:1170px;font-size:120px;padding:10px 0 24px;background:#a3230f;color:#fff');
const RW=examCard([{b:'Substantia nigra',bg:'#26282e',fg:'#fff',t:K.e1,fs:108},{b:'Less dopamine',bg:'#ff9a3c',fg:'#1b1c20',t:K.e2,fs:112},{b:'Tremor at rest',bg:'#26282e',fg:'#fff',t:K.e3,fs:112}]);
mk('front','t1','hd sh','We lost his face.',C+'top:1090px;font-size:150px;'+SH);mk('front','t2','hd sh','Every doctor<br><span class=or>knows his name.</span>',C+'top:1030px;font-size:156px;line-height:.92;'+SH);
window.frame=x=>{$('paper').style.visibility='hidden';
 const pE=x>=EN,loop=common(x,false,false);
 const h=x<QA+.3?1-IO(x,QA-.05,QA+.2):0,hh=Math.max(h,loop),tw=x>=K.t&&x<EN+.4?E(x,K.t,.5)*(1-IO(x,EN-.05,EN+.3)):0;
 const fo=Math.max(hh,tw);const sh=x>=K.wr&&x<QA?Math.exp(-(x-K.wr)*7)*Math.sin(x*70)*16:0;show('fr',fo,`translate(${sh}px,${tw>0?-230+(1-tw)*900:0}px) rotate(${tw>0?2:-2.5}deg) scale(${(tw>0?.80:1)*(1+.02*(x<QA?x:0))})`);
 show('h1',hh);show('h1b',x<K.wr?hh:x<QA?vis(x,K.no+.1,QA):loop);show('nh',vis(x,K.wr,K.no+.05,.22,.12),`rotate(-6deg) ${pop(x,K.wr,1.6)}`);
 const eo=x>=QB-.05&&x<K.x+.4?E(x,QB-.05,.4)*(1-IO(x,K.x-.05,K.x+.3)):0;{const k=lin(x,QB,K.x);const e2=x>=EN?E(x,NM-.05,.3)*(1-loop):0;place('es',mix(1230,1320,x<K.x+1?k:.5),.5,.30,mix(960,900,k),e2>0?.90:.10,Math.max(eo,e2))}
 show('y17',vis(x,QB+.15,K.x));show('esc',eo*.9);
 /* six patients */
 const dv=vis(x,K.x+.05,K.c);show('dots',dv);show('s6',vis(x,K.p6-.2,K.st));show('s3',vis(x,K.st,K.one));show('s1',vis(x,K.one,K.c));
 DT.forEach((d,i)=>{const k=E(x,K.x+.1+i*.09,.35),st=i>=3?E(x,K.st+(i-3)*.12,.3):0,fa=i==5?IO(x,K.one,K.far+.35):0,dim=i<5?.75*E(x,K.one,.3)*1:0;d.style.opacity=k*(1-dim*(i<5?1:0));d.style.transform=`translate(0px,${(1-k)*200}px) scale(${mix(k,.17,fa)*(1+(i==5?0:.0))})`;d.style.filter=i==5&&fa>0?`blur(${(1-Math.abs(fa*2-1))*3}px)`:'none';d.firstChild.style.fill=st>.5?'#ff9a3c':'#c9ccd3'});
 /* signs */show('cl',vis(x,K.c+.05,K.c1,.3,.12),pop(x,K.c+.05));
 SG.forEach((r,i)=>{const k=vis(x,r[1],K.y,.4,.2);show('g'+i,k,`translateX(${(1-E(x,r[1],.4))*(i%2?700:-700)}px)`);let d='';const N=160;if(i==0)for(let j=0;j<=N;j++)d+=(j?'L':'M')+(20+j*5.6)+' '+(75+46*Math.sin(j*.62-x*30)*(.8+.2*Math.sin(j*.05)));
  else if(i==1){const q=IO(x,r[1]+.15,r[1]+.9);d=`M120 140Q${mix(120,150,q)} ${mix(70,60,q)} ${mix(120,330,q)} ${mix(8,40,q)}`}
  else{const q=lin(x,r[1],K.y)*1.15;for(let j=0;j<13;j++){const X=30+820*(1-Math.pow(1-j/13,1.6));if(j/13<q)d+=`M${X} ${j%2?52:104}h34`}}
  const P=D['g'+i].querySelector('path');P.setAttribute('d',d||'M0 0');P.setAttribute('stroke',i==2?'#ff9a3c':'#1b1c20');P.setAttribute('stroke-width',i==1?26:i==2?26:9)});
 /* brain */
 const g3=x>=K.y-.02&&x<K.e+.4;$('gl').style.visibility=g3?'visible':'hidden';
 if(g3){const k=IO(x,K.mid-.1,K.mid+1.2);BM.depthWrite=x<K.mid-.25;BM.uniforms.gh.value=IO(x,K.mid-.3,K.mid+.4);const dead=lin(x,K.die-.2,K.die+1.0);
  cd.forEach((c,i)=>{const die=c.o<.62?cl((dead*1.5-c.o*.8)*2.2):0,z=c.z*mix(1,.42,die)*(1+.06*Math.sin(x*5+c.o*40)*(1-die));M4.compose(c.p.clone().addScaledVector(c.j,die*1.6),QI,V(z,z,z));cells.setMatrixAt(i,M4);CO.setRGB(mix(1.15,.20,die),mix(.55,.20,die),mix(.12,.23,die));cells.setColorAt(i,CO)});cells.instanceMatrix.needsUpdate=true;cells.instanceColor.needsUpdate=true;
  const L=V(0,0,0).lerp(V(0,-25,0),k);orb(L,mix(-60,8,k)+10*lin(x,K.mid,K.e),mix(10,16,k),mix(560,235,k),mix(-40,-20,k));R.render(sc,cam);$('gl').style.opacity=E(x,K.y,.35)*(1-IO(x,K.e,K.e+.3))}
 show('bt',vis(x,K.mid+.3,K.e));show('bt2',vis(x,K.mid+.6,K.e));show('bd',vis(x,K.die,K.e,.3),pop(x,K.die));show('scm',.8*vis(x,K.y+.3,K.e));
 exam(x,K.e,K.t,RW);show('t1',vis(x,K.t+.1,K.t2));show('t2',vis(x,K.t2,EN,.3),pop(x,K.t2));
};
await ready();
