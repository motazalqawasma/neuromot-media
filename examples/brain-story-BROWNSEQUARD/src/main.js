const CFG={no:22,seed:37,q:'Who tests your idea?',o1:'Yourself',o2:'Someone<br>else',fs1:150,fs2:165,hk:()=>S.ask.start-.15,
src:'Sources: Shams and Arain, Brown-Séquard syndrome, StatPearls, NBK538135. International Journal of Medicine Update, history article on C.-E. Brown-Séquard (varnish). Portrait: Haeseler, Wikimedia Commons, public domain.'};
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
const K=window.MARKS={h:0,v:w('hook','varnish')-.15,al:w('hook','almost')-.25,a:QA,b:QB,ma:w('who','mauritius')-.1,own:w('who','own',1)-.1,
 c:s('cut')-.15,hf:w('cut','cut')-.1,sm:s('same')-.15,m1:w('same','movement')-.08,m2:w('same','position')-.1,o:s('opp')-.15,o1:w('opp','pain')-.1,o2:w('opp','temperature')-.1,
 y:s('why')-.15,cr:w('why','cross')-.1,mv:w('why','movement')-.1,hi:w('why','higher')-.25,e:s('exam')-.15,e1:w('exam','same')-.05,e2:w('exam','opposite')-.05,en:EN,nm:NM,end:DUR};
const G=new T.Group();sc.add(G);
const CUTV=`varying vec3 n,v,p;varying float D0;attribute float d;void main(){p=position;D0=d;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);v=cameraPosition-q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`;
const gap={value:0},tm={value:0};
const cutGlass=(c,k)=>new T.ShaderMaterial({side:T.DoubleSide,...blend,depthWrite:false,uniforms:{c:{value:new T.Color(...c)},gap,a:{value:1}},vertexShader:NV,fragmentShader:`uniform vec3 c;uniform float a,gap;varying vec3 n,v,p;void main(){if(p.x>0.&&abs(p.y)<gap)discard;${LIT}float e=p.x>0.?smoothstep(3.,0.,abs(p.y)-gap)*step(.2,gap):0.;float g=(${k.toFixed(3)}+.6*f+sp*.35+e*.25)*a;g*=smoothstep(-215.,-150.,p.y)*smoothstep(330.,270.,p.y);gl_FragColor=vec4((c*(.5+.6*d)+f*.35+e*vec3(.5,.12,.05))*g,g);}`});
const rad=y=>1+.55*cl((y-140)/90)*(1-.25*cl((y-250)/80));
{const N=64,M=120,P=[],I=[],Nn=[];for(let j=0;j<=M;j++){const y=-215+545*j/M,k=rad(y);for(let i=0;i<=N;i++){const q=i/N*6.28318;P.push(29*k*Math.cos(q),y,23*k*Math.sin(q));Nn.push(Math.cos(q)/29,0,Math.sin(q)/23);if(j&&i){const a=(j-1)*(N+1)+i-1,b=a+N+1;I.push(a,b,a+1,a+1,b,b+1)}}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(Nn,3).clone());g.setIndex(I);g.computeVertexNormals();const m=new T.Mesh(g,cutGlass([.72,.77,.86],.07));m.renderOrder=6;G.add(m)}
/* gray butterfly */
{const sh=new T.Shape();const q=[[1.6,2.2],[5,5],[9,11.5],[12.5,11],[12.5,5],[9,0],[8.5,-6],[10.5,-14],[8,-16],[5,-8],[1.8,-2.2]];sh.moveTo(q[0][0],q[0][1]);sh.splineThru(q.slice(1).map(a=>new T.Vector2(...a)));sh.lineTo(-1.8,-2.2);sh.splineThru(q.slice(0,-1).reverse().map(a=>new T.Vector2(-a[0],a[1])));sh.closePath();
 const g=new T.ExtrudeGeometry(sh,{depth:360,bevelEnabled:false,curveSegments:30,steps:90});g.rotateX(-Math.PI/2);g.scale(1,1,-1);g.translate(0,-215,0);g.computeVertexNormals();const m=new T.Mesh(g,cutGlass([.62,.64,.70],.10));m.renderOrder=4;G.add(m)}
/* fibre bundles; dir +1 up, -1 down; dead side of the cut */
const tract=(c,dir,dead)=>new T.ShaderMaterial({side:T.DoubleSide,...blend,uniforms:{c:{value:new T.Color(...c)},gap,tm,on:{value:0},lit:{value:1},a:{value:1}},vertexShader:CUTV,fragmentShader:`uniform vec3 c;uniform float gap,tm,on,lit,a;varying vec3 n,v,p;varying float D0;void main(){if(p.x>0.&&abs(p.y)<gap)discard;${LIT}float die=on*step(0.,p.x)*${dead==0?'0.':dead>0?'step(0.,p.y)':'step(p.y,0.)'};float w0=fract((D0*${dir<0?'-1.':'1.'}*${dir<0?'-1.':'1.'}-tm*120.)/70.);float pu=smoothstep(.0,.06,w0)*smoothstep(.34,.06,w0)*(1.-die);vec3 b=mix(c,vec3(.16,.16,.18),die);vec3 q=b*(.22+.8*d+.2*d2)+pu*(c*.9+.25)+sp*.15+f*.18;float A=mix(.13,1.,lit)*a*smoothstep(-215.,-150.,p.y)*smoothstep(330.,270.,p.y);gl_FragColor=vec4(q*A,A);}`});
const OR=[1,.5,.14],SI=[.80,.84,.92],RD=[.86,.20,.10];
const bundle=(fn,n,r,m,sp)=>{const M=new Mesh0();for(let i=0;i<n;i++){const jx=rr(-sp,sp),jz=rr(-sp,sp),P=[],Q=[];for(let k=0;k<=110;k++){const q=fn(k/110,i);P.push(V(q[0]+jx,q[1],q[2]+jz));Q.push(r)}M.tube(P,Q,rr(0,70),7)}const h=new T.Mesh(M.geo(),m);h.renderOrder=3;G.add(h);return m};
const T0={};const sm=(a,b,x)=>{const t=cl((x-a)/(b-a));return t*t*(3-2*t)};
for(const sgn of[1,-1]){
 T0['m'+sgn]=bundle((t,i)=>{const y=330-545*t,k=rad(y),c=sm(222,172-(i%3)*6,y);return[sgn*mix(-13,15.5,c)*(y>150?mix(1,k,.6):1),y,mix(16,-5,c)*(y>150?1.15:1)]},9,.85,tract(OR,-1,sgn>0?-1:0),2.6);
 T0['p'+sgn]=bundle(t=>{const y=-215+545*t;return[sgn*4.4*rad(y),y,-14.5*rad(y)]},7,.8,tract(SI,1,sgn>0?1:0),1.9);
 T0['s'+sgn]=bundle((t,i)=>{const lv=[-128,-108,-88,-68,-48][i%5];/* enters on the other side, crosses, climbs */const a=cl(t/.32),b=cl((t-.32)/.68);if(t<.32){const X=mix(-62,13.5,a);return[sgn*X,lv+(a<.4?-26*(1-a/.4):0)+a*8,(a<.35?mix(-17,-9,a/.35):mix(-9,13,sm(.35,1,a)))]}return[sgn*13.5,mix(lv+8,330,b),13]},10,.75,tract(RD,1,sgn>0?1:0),1.7)}
/* blade */
const bl=new T.Mesh(new T.BoxGeometry(90,1.1,74),mat([.72,.75,.8],{a:1}));bl.renderOrder=7;sc.add(bl);
/* DOM */
bgpic('bs','bs.jpg','grayscale(1) contrast(1.08) brightness(1.05)');mk('back','vr','','','inset:0;background:linear-gradient(115deg,rgba(200,110,20,.55),rgba(255,190,90,.75) 42%,rgba(255,236,190,.55) 50%,rgba(210,120,30,.6) 58%,rgba(140,70,10,.6));mix-blend-mode:color');mk('back','vs','','','inset:0;background:linear-gradient(112deg,transparent 40%,rgba(255,225,170,.55) 48%,rgba(255,245,220,.7) 50%,rgba(255,225,170,.45) 53%,transparent 62%);mix-blend-mode:screen');
mk('front','h1','hd sh','He covered himself',C+'top:1080px;font-size:142px;'+SH);mk('front','h2','huge sh','<span class=or>in varnish</span>',C+'top:1225px;font-size:236px;'+SH);
mk('front','h3','hd sh','It almost<br><span class=or>killed him</span>',C+'top:1070px;font-size:230px;line-height:.88;'+SH);
mk('front','w1','hd sh','Charles<br>Brown-Séquard',C+'top:890px;font-size:172px;line-height:.92;'+SH);mk('front','w2','hd','Born in Mauritius',C+'left:150px;width:780px;top:1235px;font-size:98px;padding:4px 0 16px;background:#ff9a3c;color:#1b1c20');mk('front','w3','hd','Tested on his own body',C+'left:80px;width:920px;top:1235px;font-size:98px;padding:4px 0 16px;background:#e6e7ea;color:#1b1c20');
mk('front','bc','tag','Portrait: Haeseler, Wikimedia Commons, public domain',C+'top:1560px;font-size:34px;'+SH);
mk('front','q1','hd sh','Cut <span class=or>half</span> the cord?',C+'top:150px;font-size:150px;'+SH);
const card=(id,L,bg,fg,h,a,b)=>mk('front',id,'',`<div class=hd style="font-size:78px;opacity:.9">${h}</div><div class=hd id=${id}a style="font-size:112px;margin-top:14px;white-space:nowrap">${a}</div><div class=hd id=${id}b style="font-size:112px;white-space:nowrap">${b}</div>`,`left:${L}px;top:985px;width:500px;height:400px;padding:26px 32px;background:${bg};color:${fg}`);
card('cr','550','#ff9a3c','#1b1c20','Same side','Movement','Position');card('cl','30','#a3230f','#fff','Other side','Pain','Heat, cold');
mk('front','sl','hd sh','Lost on the <span class=or>same</span> side',C+'top:150px;font-size:122px;'+SH);mk('front','ol','hd sh','Lost on the <span style="color:#ff6b4f">other</span> side',C+'top:150px;font-size:122px;'+SH);
mk('front','y1','hd sh','<span style="color:#ff6b4f">Pain fibers</span><br>cross in the cord',C+'top:150px;font-size:138px;line-height:.95;'+SH);mk('front','y2','hd sh','<span class=or>Movement fibers</span><br>cross higher up',C+'top:150px;font-size:138px;line-height:.95;'+SH);
const RW=examCard([{a:'Same side',b:'Movement',bg:'#ff9a3c',fg:'#1b1c20',t:K.e1,fs:160},{a:'Opposite side',b:'Pain',bg:'#a3230f',fg:'#fff',t:K.e2,fs:160}]);
/* camera keys: time, look y, az, el, dist, shift */
const CK=[[K.c,20,-24,16,640,40],[K.hf+.6,0,24,20,420,60],[K.sm+.6,0,30,16,440,170],[K.o,0,22,14,450,170],[K.o+.7,-40,-22,16,460,170],[K.y,-40,-14,14,460,120],[K.cr+.5,-84,-20,22,300,-60],[K.mv-.1,-84,-6,20,290,-60],[K.mv+1.1,190,10,10,380,-60],[K.e+.4,196,20,10,370,-60]];
window.frame=x=>{$('paper').style.visibility='hidden';const loop=common(x,false,false);
 const po=x<QA+.3?1-IO(x,QA-.05,QA+.2):x>=QB-.05&&x<K.c+.4?E(x,QB-.05,.4)*(1-IO(x,K.c-.05,K.c+.3)):x>=EN?Math.max(loop,E(x,NM-.05,.3)*.9):0;
 const k=x<QA?lin(x,0,QA):lin(x,QB,K.c);const fin=x>=EN&&loop<=0;place('bs',x<QA+.3||x>EN?mix(1500,1610,x>EN?0:k):mix(1420,1300,k),.5,.36,650,fin?.72:.04,po);
 const vk=x<QA+.3?IO(x,K.v,K.v+1.0):0;show('vr',po*vk*(x<QA+.3?1:0));D.vr.style.clipPath=`inset(0 0 ${100-100*vk}% 0)`;show('vs',vk*po*.8);D.vs.style.clipPath=`inset(0 0 ${100-100*vk}% 0)`;D.vs.style.backgroundPosition=`${(x*160)%1080}px 0`;
 const h=x<K.al?1-IO(x,K.al-.15,K.al):loop;show('h1',h);show('h2',h,x<K.al?`scale(${1+.09*Math.exp(-Math.max(0,x-K.v)*5)*(x>K.v?1:0)})`:'');show('h3',vis(x,K.al,QA+.1,.3),pop(x,K.al));
 show('w1',vis(x,QB+.1,K.c));show('w2',vis(x,K.ma,K.own-.05));show('w3',vis(x,K.own,K.c));show('bc',.85*vis(x,QB+.3,K.c));
 const g=x>=K.c-.02&&x<K.e+.4;$('gl').style.visibility=g?'visible':'hidden';
 if(g){let i=0;while(i<CK.length-2&&x>CK[i+1][0])i++;const a=CK[i],b=CK[i+1],t=io(lin(x,a[0],b[0])),q=j=>mix(a[j],b[j],t);orb(V(0,q(1),0),q(2)+2*Math.sin(x*.7),q(3),q(4),q(5));
  tm.value=x;const ck=IO(x,K.hf+.15,K.hf+.55);gap.value=ck*mix(3.2,3.2,ck);const on=E(x,K.hf+.4,.4);for(const n in T0)T0[n].uniforms.on.value=on;
  const bx=x<K.hf+.6?mix(170,47,out(lin(x,K.hf-.25,K.hf+.35))):mix(47,230,IO(x,K.hf+.75,K.hf+1.35));bl.visible=x>K.hf-.3&&x<K.hf+1.4;bl.position.set(bx,0,0);
  const f=(m,p,s)=>{for(const z of[1,-1]){T0['m'+z].uniforms.lit.value=m;T0['p'+z].uniforms.lit.value=p;T0['s'+z].uniforms.lit.value=s}};
  const A=IO(x,K.sm,K.sm+.4),B=IO(x,K.o,K.o+.4),Y=IO(x,K.y,K.y+.4),Z=IO(x,K.mv-.2,K.mv+.4);f(mix(mix(1,.08,B),1,Z),mix(1,.08,B),mix(mix(mix(1,.08,A),1,B),.05,Z));
  R.render(sc,cam);$('gl').style.opacity=E(x,K.c,.35)*(1-IO(x,K.e,K.e+.3))}
 show('scm',.8*vis(x,K.c+.3,K.e));show('q1',vis(x,K.c+.2,K.sm));
 show('sl',vis(x,K.sm,K.o));show('ol',vis(x,K.o,K.y));
 show('cr',vis(x,K.sm+.1,K.y),`translateX(${(1-E(x,K.sm+.1,.4))*600}px)`);show('cl',vis(x,K.o+.1,K.y),`translateX(${(1-E(x,K.o+.1,.4))*-600}px)`);
 [['cra',K.m1],['crb',K.m2],['cla',K.o1],['clb',K.o2]].forEach(r=>{const e=$(r[0]),k=E(x,r[1],.3);e.style.opacity=k;e.style.transform=`translateY(${(1-k)*30}px)`});
 show('y1',vis(x,K.cr-.3,K.mv-.05));show('y2',vis(x,K.mv,K.e));exam(x,K.e,EN,RW)};
await ready();
