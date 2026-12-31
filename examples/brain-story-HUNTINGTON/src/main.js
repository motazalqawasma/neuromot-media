const CFG={no:23,seed:41,q:'Which career do you want?',o1:'100<br>papers',o2:'1 that<br>lasts',fs1:170,fs2:180,hk:()=>S.ask.start-.15,
src:'Sources: Wexler et al., Brain 2016;139:2326-33, doi:10.1093/brain/aww165. GeneReviews, Huntington Disease, NBK1305. Huntington, On Chorea, 1872. Photo (c. 1872, unknown author) and page: Wikimedia Commons, public domain in the United States.'};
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
const K=window.MARKS={h:0,p1:w('hook','first')-.1,nm:w('hook','now')-.05,a:QA,b:QB,ea:w('kid','east')-.1,rd:w('kid','rode')-.1,
 n:s('notes')-.15,gf:w('notes','grandfather')-.1,no:w('notes','notes')-.1,p:s('paper')-.15,mv:w('paper','moving')-.7,fa:w('paper','and')-.12,
 d:s('dna')-.15,cag:w('dna','c.')-.05,rp:w('dna','repeated')-.1,e:s('exam')-.15,e1:w('exam','forty')-.05,e2:w('exam','almost')-.1,
 f:s('half')-.15,ff:w('half','fifty')-.1,en:EN,nm2:NM,end:DUR};
/* DNA */
const G=new T.Group();sc.add(G);const BP=170,DY=3.4,TW=.6,RD=11;
{for(const o of[0,2.5]){const M=new Mesh0(),P=[],Q=[];for(let i=0;i<=BP*4;i++){const j=i/4,a=j*TW+o;P.push(V(RD*Math.cos(a),(j-BP/2)*DY,RD*Math.sin(a)));Q.push(1.15)}M.tube(P,Q,0,12);G.add(new T.Mesh(M.geo(),mat([.74,.77,.84])))}}
const bars=new T.InstancedMesh(new T.CylinderGeometry(.62,.62,1,12),mat([1,1,1],{inst:1}),BP*2);bars.frustumCulled=false;G.add(bars);
const M4=new T.Matrix4(),QQ=new T.Quaternion(),CO=new T.Color(),LET=[[1,.52,.14],[.93,.93,.95],[.88,.24,.12]];
for(let i=0;i<BP;i++){const a=i*TW,A=V(RD*Math.cos(a),(i-BP/2)*DY,RD*Math.sin(a)),B=V(RD*Math.cos(a+2.5),(i-BP/2)*DY,RD*Math.sin(a+2.5)),m=A.clone().lerp(B,.5);[[A,m],[m,B]].forEach((q,k)=>{const d=q[1].clone().sub(q[0]);QQ.setFromUnitVectors(V(0,1,0),d.clone().normalize());M4.compose(q[0].clone().lerp(q[1],.5),QQ,V(1,d.length()*.97,1));bars.setMatrixAt(i*2+k,M4)})}
/* DOM */
mk('mid','fr','','<div class=a style="inset:24px 24px 150px;overflow:hidden;background:#33353c"><img src=gh.jpg style="position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.05)"></div><div class="a hd" style="left:0;right:0;bottom:16px;text-align:center;font-size:88px;color:#1b1c20">George Huntington</div>','left:175px;top:330px;width:730px;height:980px;background:#f1f0ec;box-shadow:0 50px 90px rgba(0,0,0,.6)');
mk('front','h1','hd sh','<span class=or>1 year</span> out of school',C+'top:150px;font-size:134px;'+SH);mk('front','h2','hd sh','His name is on<br><span class=or>a disease</span>',C+'top:1350px;font-size:146px;line-height:.92;'+SH);
mk('front','fc','tag','Photo: c. 1872, unknown author, Wikimedia Commons',C+'top:1560px;font-size:34px;'+SH);
mk('front','k1','hd sh','East Hampton,<br><span class=or>New York</span>',C+'top:150px;font-size:170px;line-height:.92;'+SH);
mk('mid','rd','','<svg width=1080 height=1920><path id=rp fill=none stroke=#6d7079 stroke-width=54 stroke-linecap=round d="M-40 1330C240 1330 180 1080 420 1060S760 1160 820 940S560 760 420 800S160 760 260 610S760 640 1130 560"/><path id=rq fill=none stroke=#ff9a3c stroke-width=54 stroke-linecap=round d="M-40 1330C240 1330 180 1080 420 1060S760 1160 820 940S560 760 420 800S160 760 260 610S760 640 1130 560"/><g id=hs></g></svg>','inset:0');
const HP=[[300,1000],[720,1230],[930,860],[500,700],[130,700],[640,500]];$('hs').innerHTML=HP.map(p=>`<g transform="translate(${p[0]},${p[1]})"><path d="M-62 0L0 -58L62 0V74H-62Z" fill="#e6e7ea"/><rect x=-15 y=26 width=30 height=48 fill="#1b1c20"/></g>`).join('');
mk('front','k2','hd sh','House to house,<br><span class=or>with his father</span>',C+'top:150px;font-size:146px;line-height:.94;'+SH);
const GN=[['Grandfather','#3a3d45','#fff',K.n+.1],['Father','#c9ccd3','#1b1c20',K.n+.45],['George','#ff9a3c','#1b1c20',K.no+.9]];GN.forEach((r,i)=>mk('front','gn'+i,'hd',r[0],`left:${70+i*70}px;top:${190+i*300}px;width:800px;height:250px;background:${r[1]};color:${r[2]};font-size:154px;line-height:232px;padding-left:44px`));
mk('front','gt','hd sh','Same families, <span class=or>3 doctors</span>',C+'top:1130px;font-size:102px;'+SH);
mk('front','y1','huge sh','1872',C+'top:140px;font-size:400px;'+SH);mk('front','y2','hd sh','On Chorea',C+'top:520px;font-size:170px;color:#ff9a3c;'+SH);
mk('mid','pp','','<img src=pap.jpg style="width:100%;display:block">','left:50px;top:755px;width:980px;padding:14px;background:#fff;box-shadow:0 40px 80px rgba(0,0,0,.6)');mk('mid','wv','','<svg width=1080 height=520><path id=wp fill=none stroke=#ff9a3c stroke-width=16 stroke-linecap=round stroke-linejoin=round /></svg>','left:0;top:780px');
mk('front','y3','hd sh','They could not<br>stop moving',C+'top:150px;font-size:170px;line-height:.92;'+SH);
/* family tree */
const ND=[[330,560,1,1],[600,560,0,0],[160,860,1,1],[380,860,0,0],[600,860,0,0],[820,860,1,1],[1010,860,0,0],[260,1160,0,0],[480,1160,1,1],[760,1160,1,0],[960,1160,0,1]];
mk('mid','tr','',`<svg width=1080 height=1920><g stroke=#a9adb7 stroke-width=8 fill=none><path d="M330 560H600M465 560V710M160 860V710H820V860M600 710V860M380 710V860"/><path d="M820 860H1010M915 860V1010M760 1160V1010H960V1160M160 860H380"  style="display:none"/><path d="M820 860H1010M905 860V1010M760 1160V1010H960V1160"/><path d="M160 860V1010M160 1010H480M260 1010V1160M480 1010V1160"/></g>${ND.map((q,i)=>`<g class=nd>${q[3]?`<rect x=${q[0]-62} y=${q[1]-62} width=124 height=124 />`:`<circle cx=${q[0]} cy=${q[1]} r=66 />`}</g>`).join('')}</svg>`,'inset:0');const NDE=[...D.tr.querySelectorAll('.nd')];
mk('front','t1','hd sh','It ran in <span class=or>families</span>',C+'top:170px;font-size:156px;'+SH);
mk('front','d1','huge sh','1993',C+'top:140px;font-size:400px;'+SH);mk('front','d2','hd sh','The cause is found',C+'top:520px;font-size:118px;'+SH);
mk('front','d3','huge sh','<span class=or>C</span> A <span style="color:#ff6b4f">G</span>',C+'top:140px;font-size:380px;'+SH);mk('front','d4','huge sh','',C+'top:890px;font-size:330px;'+SH);mk('front','d5','hd','repeats',C+'left:310px;width:460px;top:1212px;font-size:92px;padding:0 0 12px;background:#ff9a3c;color:#1b1c20');
const RW=examCard([{a:'CAG repeats',b:'40 or more',bg:'#ff9a3c',fg:'#1b1c20',t:K.e1,fs:170},{a:'The disease',b:'almost always<br>comes',bg:'#a3230f',fg:'#fff',t:K.e2,fs:128}]);
mk('front','f1','huge sh','50<span style="font-size:300px">%</span>',C+'top:130px;font-size:480px;color:#ff9a3c;'+SH);mk('front','f2','hd sh','for each child',C+'top:560px;font-size:150px;'+SH);
mk('mid','kc','','<svg width=1080 height=700>'+[0,1,2,3].map(i=>`<g transform="translate(${165+i*250},190)"><circle r=105 fill=#c9ccd3 /><path class=hc d="M0 -105A105 105 0 0 1 0 105Z" fill=#ff9a3c /></g>`).join('')+'</svg>','left:0;top:850px');const HC=[...D.kc.querySelectorAll('.hc')];
const SV=[$('rp'),$('rq')],RL=$('rq').getTotalLength();
window.frame=x=>{$('paper').style.visibility='hidden';const loop=common(x,false,false);
 const po=x<QA+.3?1-IO(x,QA-.05,QA+.2):x>=QB-.05&&x<K.rd+.3?E(x,QB-.05,.4)*(1-IO(x,K.rd-.05,K.rd+.2)):loop,z=x<QA+.3?1+.012*x:1+.012*(x-QB);const up=x>=QB-.05&&x<K.rd+.3?110:0;
 show('fr',po,`translateY(${up}px) rotate(${mix(-2.4,-1.6,x<QA?x/QA:0)}deg) scale(${(up?.86:1)*z})`);show('h1',x<K.nm?1-IO(x,K.nm-.15,K.nm):loop);show('h2',vis(x,K.nm,QA+.1,.3),pop(x,K.nm));show('k1',vis(x,K.ea,K.rd));show('fc',.85*vis(x,QB+.3,K.rd));
 const rv=vis(x,K.rd,K.n);show('rd',rv);show('k2',vis(x,K.rd+.05,K.n));const rp=lin(x,K.rd+.1,K.n-.1);SV[1].style.strokeDasharray=RL;SV[1].style.strokeDashoffset=RL*(1-io(rp)*.96-.02);[...$('hs').children].forEach((g,i)=>{const k=[.18,.38,.52,.66,.78,.93][i];g.children[0].setAttribute('fill',io(rp)>k?'#ff9a3c':'#e6e7ea')});
 GN.forEach((r,i)=>{const k=E(x,r[3],.45);show('gn'+i,vis(x,r[3],K.p),`translateX(${(1-k)*(i%2?900:-900)+6*(x-r[3])}px)`)});show('gt',vis(x,K.no+.3,K.p),`scale(${1+.01*(x-K.no)})`);
 show('y1',vis(x,K.p+.1,K.mv));show('y2',vis(x,K.p+.5,K.mv));show('y3',vis(x,K.mv,K.fa));show('pp',vis(x,K.p+.25,K.mv,.4,.15),`rotate(-1.5deg) scale(${1+.02*(x-K.p)})`);const wv=vis(x,K.mv-.05,K.fa);show('wv',wv);if(wv){let d='';const am=x<K.mv?mix(20,60,lin(x,K.p,K.mv)):190;for(let i=0;i<=54;i++){const u=i/54,n=Math.sin(i*1.9+x*13)+Math.sin(i*.83-x*17)*.8+Math.sin(i*2.7+x*7.3)*.6;d+=(i?'L':'M')+(60+960*u).toFixed(1)+' '+(260+n*am*.5*Math.sin(u*3.1416)).toFixed(1)}$('wp').setAttribute('d',d)}
 show('tr',vis(x,K.fa,K.d),`translateY(-10px) scale(${.92+.012*(x-K.fa)})`);show('t1',vis(x,K.fa,K.d));NDE.forEach((g,i)=>{const row=ND[i][1]==560?0:ND[i][1]==860?1:2,k=E(x,K.fa+.15+row*.38,.35);g.firstChild.setAttribute('fill',ND[i][2]&&k>.4?'#ff9a3c':'#d5d7dd');g.style.transformOrigin=ND[i][0]+'px '+ND[i][1]+'px';g.style.transform=`scale(${mix(.7,1,k)*(ND[i][2]?1+.12*Math.exp(-Math.max(0,x-K.fa-.3-row*.38)*4)*(k>.4?1:0):1)})`});
 const g=x>=K.d-.02&&x<K.e+.4;$('gl').style.visibility=g?'visible':'hidden';
 if(g){const k=IO(x,K.cag-.7,K.cag+.6),cnt=lin(x,K.rp-.15,K.rp+.7),lit=E(x,K.cag-.1,.3);G.rotation.y=x*.55;for(let i=0;i<BP;i++){const j=i-18,on=j>=0&&j<3+Math.floor(cnt*130)?lit:0;for(let h=0;h<2;h++){const c=LET[((j%3)+3)%3],g0=.44;CO.setRGB(mix(g0,c[0],on),mix(g0+.02,c[1],on),mix(g0+.06,c[2],on));bars.setColorAt(i*2+h,CO)}}bars.instanceColor.needsUpdate=true;
  const y0=(18-BP/2)*DY,cy=x<K.rp?mix(y0+90,y0+6,k):mix(y0+6,y0+190,io(lin(x,K.rp-.05,K.rp+1.6)));orb(V(0,cy,0),14,mix(-14,4,k),x<K.rp?mix(250,95,k):mix(95,300,IO(x,K.rp,K.rp+1.3)),x<K.rp?-90:-40);G.rotation.z=.0;R.render(sc,cam);$('gl').style.opacity=E(x,K.d,.35)*(1-IO(x,K.e,K.e+.3));D.d4.innerHTML=cnt<.999?String(Math.round(mix(3,40,cnt))):'40<span class=or>+</span>'}
 show('scm',.8*vis(x,K.d+.3,K.e));show('d1',vis(x,K.d+.1,K.cag-.3));show('d2',vis(x,K.d+.6,K.cag-.3));show('d3',vis(x,K.cag-.1,K.e,.3),pop(x,K.cag-.1));show('d4',vis(x,K.rp,K.e));show('d5',vis(x,K.rp+.1,K.e));
 exam(x,K.e,K.f,RW);show('f1',vis(x,K.ff,EN,.3),pop(x,K.ff));show('f2',vis(x,K.f+.2,EN));show('kc',vis(x,K.f+.1,EN));HC.forEach((e,i)=>{const k=E(x,K.ff+.1+i*.12,.4);e.style.transform=`scale(${k})`;e.style.opacity=k;e.parentNode.setAttribute('transform',`translate(${165+i*250},190) rotate(${-90+90*k+8*Math.sin(x*1.3+i)})`)});
};
await ready();
