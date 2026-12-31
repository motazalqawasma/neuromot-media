const CFG={no:25,seed:61,q:'You find the room.',o1:'Go<br>inside',o2:'Walk<br>away',fs1:190,fs2:190,hk:()=>S.ask.start-.15,
src:'Sources: Yale Medicine Magazine, The Search for the Cushing Brains, 2012. Yale Library, Cushing Center. Wahl et al., J Neurosurg 2009;111:1091-5, doi:10.3171/2008.7.JNS08511. Cushing Reflex, StatPearls. Portrait: Wellcome Collection, CC BY 4.0. Brain surface: FreeSurfer fsaverage.'};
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
const K=window.MARKS={h:0,h2:w('hook','hundreds')-.1,a:QA,b:QB,cu:w('who','harvey')-.1,
 c:s('start')-.15,lo:w('start','lost')-.1,kp:w('start','keep')-.1,ev:w('start','more')-.1,tw:w('start','two',1)-.1,
 d:s('dorm')-.15,op:w('dorm','opened')-.15,wi:w('dorm','went')-.15,sg:w('dorm','signed')-.15,
 m:s('home')-.15,mu:w('home','museum')-.15,e:s('exam')-.15,e1:w('exam','pressure')-.05,e2:w('exam','blood')-.05,e3:w('exam','pulse')-.05,e4:w('exam','breathing')-.05,
 z:s('twist')-.15,z2:w('twist','hundreds')-.1,en:EN,nm:NM,end:DUR};
/* light: a torch that follows the camera, or a lit room */
const U={tp:{value:V(0,0,0)},td:{value:V(0,0,-1)},amb:{value:.05},tor:{value:1}};
const LT=`uniform vec3 tp,td;uniform float amb,tor;float lig(vec3 q){vec3 e=q-tp;float r=length(e),c=dot(e/r,td);return amb*exp(-r/2600.)+tor*(smoothstep(.925,.988,c)*1.25+smoothstep(.72,.97,c)*.16)*exp(-r/1500.);}`;
const VI=`attribute float h;varying float H;varying vec3 n,v,p,q0;void main(){H=h;p=position;mat4 m=modelMatrix;
#ifdef USE_INSTANCING
m=m*instanceMatrix;
#endif
n=normalize(mat3(m)*normal);vec4 q=m*vec4(position,1.);q0=q.xyz;v=cameraPosition-q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`;
const MB=new T.ShaderMaterial({uniforms:U,side:T.DoubleSide,vertexShader:VI,fragmentShader:`${LT}varying float H;varying vec3 n,v,p,q0;void main(){${LIT}float ao=smoothstep(-.8,.55,-H);float l=lig(q0);vec3 b=mix(vec3(.30,.20,.13),vec3(1.,.86,.66),ao);float k=max(dot(N,normalize(tp-q0)),0.)*tor+d*.6;gl_FragColor=vec4(pow(b*(.16+k)*l,vec3(.85)),1.);}`});
const MS=new T.ShaderMaterial({uniforms:U,side:T.DoubleSide,vertexShader:VI,fragmentShader:`${LT}varying float H;varying vec3 n,v,p,q0;void main(){${LIT}float l=lig(q0);vec3 b=vec3(.34,.35,.39);float k=.25+max(dot(N,normalize(tp-q0)),0.)*.75;gl_FragColor=vec4(pow(b*k*l,vec3(.85)),1.);}`});
const MG=new T.ShaderMaterial({uniforms:{...U,ga:{value:1}},side:T.DoubleSide,...blend,depthWrite:false,vertexShader:VI,fragmentShader:`uniform float ga;${LT}varying float H;varying vec3 n,v,p,q0;void main(){${LIT}float l=lig(q0);float rim=pow(1.-max(dot(N,Q),0.),2.2),s=pow(max(dot(N,normalize(normalize(tp-q0)+Q)),0.),60.);float liq=step(p.y,84.)*step(-119.,p.y);vec3 c=vec3(.85,.55,.22)*liq*.10+vec3(.85,.9,1.)*(rim*.55+s*1.1+smoothstep(2.5,0.,abs(p.y-84.))*.35);float a=(liq*.10+rim*.45+s)*ga;gl_FragColor=vec4(c*l*ga,cl0(a*min(l*1.6,1.)));}`.replace('cl0','clamp0').replace('clamp0(a*min(l*1.6,1.))','clamp(a*min(l*1.6,1.),0.,1.)')});
const lathe=P=>new T.LatheGeometry(P.map(q=>new T.Vector2(...q)),40);const addH=g=>{g.setAttribute('h',new T.Float32BufferAttribute(new Float32Array(g.attributes.position.count),1));return g};
const GJ=addH(lathe([[0,-122],[96,-122],[102,-114],[102,84],[100,100],[80,118],[80,128]])),GL=addH(lathe([[0,152],[84,152],[88,146],[88,126],[80,126]]));
const lo=await load('lo.bin',1);lo.rotateX(-Math.PI/2);lo.translate(0,-22,-14);
/* room: two walls of shelves */
const RW2=4,CL=9,NJ=RW2*CL*2,room=new T.Group();sc.add(room);const ib=new T.InstancedMesh(lo,MB,NJ),ig=new T.InstancedMesh(GJ,MG,NJ),il=new T.InstancedMesh(GL,MS,NJ);[ib,ig,il].forEach(m=>{m.frustumCulled=false;room.add(m)});ig.renderOrder=5;
{const M=new T.Matrix4(),Q=new T.Quaternion();let n=0;for(const sd2 of[-1,1])for(let r=0;r<RW2;r++)for(let c=0;c<CL;c++){const P=V(sd2*rr(222,234),-430+r*330+125,-c*245-rr(0,24));Q.setFromAxisAngle(V(0,1,0),rr(0,6.28));const k=rr(.9,1.02);M.compose(P,Q,V(k,k,k));ib.setMatrixAt(n,M);M.compose(P,Q,V(1,1,1));ig.setMatrixAt(n,M);il.setMatrixAt(n,M);n++}
 const box=(a,b,c,x,y,z)=>{const m=new T.Mesh(addH(new T.BoxGeometry(a,b,c,1,1,24)),MS);m.position.set(x,y,z);room.add(m)};
 for(const s2 of[-1,1]){for(let r=0;r<=RW2;r++)box(236,14,CL*250,s2*232,-437+r*330,-CL*122+120);box(12,1360,CL*250,s2*356,220,-CL*122+120);for(let c=0;c<=CL;c+=3)box(236,1330,12,s2*232,220,-c*245+122)}box(800,12,CL*260,0,-440,-CL*122);box(800,1500,12,0,240,-CL*245-40)}
/* one jar */
const one=new T.Group();sc.add(one);const obr=new T.Group();one.add(obr);{const g=new T.Group();g.rotation.x=-Math.PI/2;g.position.set(0,-22,-14);for(const n of'LRC')g.add(new T.Mesh(await load(n+'.bin',1),MB));obr.add(g)}
const lumpG=new T.SphereGeometry(30,80,56);{const a=lumpG.attributes.position;for(let i=0;i<a.count;i++){const v=V(a.getX(i),a.getY(i),a.getZ(i)),k=1+.13*Math.sin(v.x*.16+1)*Math.cos(v.y*.19)+.09*Math.sin(v.z*.27+v.y*.12)+.0*v.x;a.setXYZ(i,v.x*k*1.15,v.y*k*.85,v.z*k)}lumpG.computeVertexNormals();addH(lumpG)}const lump=new T.Mesh(lumpG,MB);one.add(lump);const MG1=MG.clone();MG1.uniforms={...U,ga:{value:1.5}};const oj=new T.Mesh(GJ,MG1);oj.renderOrder=6;one.add(oj,new T.Mesh(GL,MS));
/* DOM */
mk('front','h1','hd sh','Under a student dorm',C+'top:1130px;font-size:118px;'+SH);mk('front','hh','huge sh','Hundreds<br><span class=or>of brains</span>',C+'top:1250px;font-size:215px;line-height:.86;'+SH);
bgpic('cu','cush.jpg','grayscale(1) contrast(1.05)');mk('front','w1','hd sh','Harvey<br>Cushing',C+'top:930px;font-size:230px;line-height:.86;'+SH);mk('front','cc','tag','Portrait: Wellcome Collection, CC BY 4.0',C+'top:1560px;font-size:34px;'+SH);
mk('front','y1','huge sh','1902',C+'top:130px;font-size:400px;'+SH);mk('front','y2','hd sh','One specimen<br><span class=or>is lost</span>',C+'top:130px;font-size:160px;line-height:.9;'+SH);
mk('front','y5','hd sh','He keeps<br><span class=or>everything</span>',C+'top:130px;font-size:170px;line-height:.9;'+SH);mk('front','y3','huge sh','2,000<span class=or>+</span>',C+'top:130px;font-size:360px;'+SH);mk('front','y4','hd sh','cases saved',C+'top:480px;font-size:150px;'+SH);
mk('mid','dr','',`<div class=a style="inset:0;background:linear-gradient(90deg,#4a4d56,#5d606a 45%,#3b3e46)"></div><div class=a style="left:110px;top:120px;width:560px;height:290px;border:10px solid #2c2e35"></div><div class=a style="left:110px;top:470px;width:560px;height:310px;background:#555862;border:10px solid #2c2e35"></div>${[[140,500],[590,500],[140,700],[590,700]].map(q=>`<svg class=scw width=60 height=60 style="position:absolute;left:${q[0]}px;top:${q[1]}px"><circle cx=30 cy=30 r=27 fill=#c9ccd3 /><rect x=7 y=25 width=46 height=10 fill=#2a2c33 /></svg>`).join('')}<div class=a style="right:26px;top:360px;width:34px;height:120px;border-radius:17px;background:#ff9a3c"></div>`,'left:150px;top:250px;width:780px;height:850px;transform-origin:0 50%;box-shadow:0 0 0 26px #1b1c21,0 40px 120px rgba(0,0,0,.8)');const SCW=[...D.dr.querySelectorAll('.scw')];
mk('front','d1','hd sh','The jars go to<br><span class=or>a basement</span>',C+'top:1118px;font-size:130px;line-height:.92;'+SH);mk('front','d2','hd sh','The way in:<br><span class=or>a screwdriver</span>',C+'top:1118px;font-size:130px;line-height:.92;'+SH);
const SG=[];for(let i=0;i<13;i++){const x0=110+(i%2)*430+rr(-20,20),y0=330+(i/2|0)*118+rr(-14,14);let d=`M${x0} ${y0}`,x=x0;const n=4+(rnd()*3|0);for(let j=0;j<n;j++){const a=rr(26,44),b=rr(-46,18);d+=`c${a*.2} ${-rr(30,66)} ${a*.8} ${-rr(20,60)} ${a} ${b*.3}s${a*.1} ${rr(20,46)} ${a*.5} ${-b*.3}`}SG.push(`<path d="${d}" fill=none stroke=${i==5?'#d96b0b':'#22242a'} stroke-width=8 stroke-linecap=round pathLength=1 stroke-dasharray=1 />`)}
mk('mid','po','',`<div class=hd style="font-size:92px;color:#1b1c20;text-align:center;padding-top:34px">Leave your name</div><svg width=960 height=1120 style="position:absolute;left:0;top:0">${SG.join('')}</svg>`,'left:60px;top:200px;width:960px;height:1130px;background:#ecebe5;box-shadow:0 40px 100px rgba(0,0,0,.7)');const SP=[...D.po.querySelectorAll('path')];
mk('front','m1','huge sh','2010',C+'top:130px;font-size:400px;'+SH);mk('front','m2','hd sh','The Cushing Center,<br><span class=or>Yale</span>',C+'top:1090px;font-size:130px;line-height:.95;'+SH);
const RW=examCard([{b:'Skull pressure<svg width=70 height=96 viewBox="0 0 70 96" style="float:right"><path d="M35 0L70 44H48V96H22V44H0Z" fill="currentColor"/></svg>',bg:'#26282e',fg:'#fff',t:K.e1,fs:112},{b:'Blood pressure<svg width=70 height=96 viewBox="0 0 70 96" style="float:right"><path d="M35 0L70 44H48V96H22V44H0Z" fill="currentColor"/></svg>',bg:'#a3230f',fg:'#fff',t:K.e2,fs:112},{b:'Slow pulse',bg:'#ff9a3c',fg:'#1b1c20',t:K.e3,fs:112},{b:'Irregular breathing',bg:'#26282e',fg:'#fff',t:K.e4,fs:96}]);D.ex.firstChild.textContent='The Cushing reflex';
mk('front','z1','hd sh','<span class=or>1</span> was lost',C+'top:1130px;font-size:220px;'+SH);mk('front','z2','hd sh','Hundreds were<br><span class=or>forgotten</span>',C+'top:1040px;font-size:172px;line-height:.9;'+SH);
const torch=(az,el)=>{const f=new T.Vector3();cam.getWorldDirection(f);f.applyAxisAngle(V(0,1,0),az).add(V(0,el,0)).normalize();U.td.value.copy(f);U.tp.value.copy(cam.position)};
const fov=f=>{if(cam.fov!==f){cam.fov=f;cam.updateProjectionMatrix()}};const walk=(z,x,y,yaw,sh)=>setCam(V(x,y,z),V(x+Math.sin(yaw)*600,y-40,z-Math.cos(yaw)*600),sh);
window.frame=x=>{$('paper').style.visibility='hidden';const loop=common(x,false,false);
 const hA=x<QA+.3||loop>0,rA=x>=K.ev-.1&&x<K.d+.3,rB=x>=K.wi-.1&&x<K.sg+.35,rC=x>=K.m-.05&&x<K.e+.4,rD=x>=K.z-.05&&x<EN+.35,jar=x>=K.c-.05&&x<K.ev+.02;
 const rm=hA||rA||rB||rC||rD;room.visible=rm&&!jar;one.visible=jar;$('gl').style.visibility=rm||jar?'visible':'hidden';
 if(rm||jar){let o=1;fov(jar?28:60);U.amb.value=.05;U.tor.value=1;
  if(jar){U.amb.value=.75;U.tor.value=.55;orb(V(0,0,0),-18+(x-K.c)*7,10,mix(980,860,lin(x,K.c,K.ev)),-60);torch(-.05,.04);const k=IO(x,K.lo+.1,K.lo+.7),b=x>=K.kp?back(lin(x,K.kp,K.kp+.45)):0;lump.visible=k<.99;lump.scale.setScalar(Math.max(.001,(1-k)*1.5));lump.position.set(0,-40+8*Math.sin(x*1.5)+k*60,0);lump.rotation.y=x*.6;obr.visible=b>.01;obr.scale.setScalar(Math.max(.001,b));obr.rotation.y=x*.4;o=E(x,K.c,.35)*(1-IO(x,K.ev-.15,K.ev))}
  else if(hA){const q=x<QA+.3?x:0;walk(470-q*72,Math.sin(q*.9)*14,110+Math.sin(q*2.2)*7,-.06+.05*Math.sin(q*.8),60);torch(.12+.30*Math.sin(q*1.25-.3),.03*Math.sin(q*1.7));U.amb.value=.22;o=x<QA+.3?1-IO(x,QA-.05,QA+.2):loop}
  else if(rA){const q=lin(x,K.ev,K.d);walk(mix(-300,620,io(q)),0,150,0,-40);U.amb.value=.62;torch(0,0);U.tor.value=.5;o=E(x,K.ev-.05,.35)*(1-IO(x,K.d-.05,K.d+.25))}
  else if(rB){const q=x-K.wi;walk(380-q*190,Math.sin(q*3)*16,120+Math.abs(Math.sin(q*5))*12,.05,0);torch(.42*Math.sin(q*2.6+.6),.02);U.amb.value=.10;o=E(x,K.wi-.1,.2)*(1-IO(x,K.sg,K.sg+.3))}
  else if(rC){const q=lin(x,K.m,K.e);walk(mix(600,250,q),0,130,mix(-.09,.09,q),-40);U.amb.value=mix(.2,1.35,IO(x,K.m,K.m+.9));U.tor.value=.35;torch(0,0);o=E(x,K.m-.05,.3)*(1-IO(x,K.e,K.e+.3))}
  else{const q=lin(x,K.z,EN);walk(mix(150,560,q),0,130,0,-40);U.amb.value=mix(.55,.04,IO(x,K.z2,K.z2+1.1));U.tor.value=mix(.7,.42,IO(x,K.z2,K.z2+1.1));torch(.1*Math.sin(x*1.4),0);o=E(x,K.z-.05,.35)*(1-IO(x,EN,EN+.3))}
  R.render(sc,cam);$('gl').style.opacity=o}
 const h=x<QA+.2?1-IO(x,QA-.1,QA+.1):loop;show('h1',h);show('hh',h,x<QA?`scale(${1+.08*Math.exp(-Math.max(0,x-K.h2)*5)*(x>K.h2?1:0)})`:'');
 const po=x>=QB-.05&&x<K.c+.4?E(x,QB-.05,.4)*(1-IO(x,K.c-.05,K.c+.3)):0;place('cu',mix(1400,1500,lin(x,QB,K.c)),.44,.27,450,.04,po);show('w1',vis(x,K.cu,K.c));show('cc',.85*vis(x,QB+.3,K.c));
 show('y1',vis(x,K.c+.1,K.lo-.05));show('y2',vis(x,K.lo,K.kp),pop(x,K.lo));show('y5',vis(x,K.kp,K.ev),pop(x,K.kp));show('y3',vis(x,K.tw,K.d,.3),pop(x,K.tw));show('y4',vis(x,K.tw+.2,K.d));
 const dv=x>=K.d-.05&&x<K.wi+.3?E(x,K.d-.05,.4):0,opn=IO(x,K.wi-.35,K.wi+.2);show('dr',dv*(1-IO(x,K.wi,K.wi+.3)),`perspective(1800px) rotateY(${-78*opn}deg) scale(${1+.01*(x-K.d)})`);SCW.forEach((e,i)=>{const k=lin(x,K.op+i*.16,K.op+.6+i*.16);e.style.transform=`rotate(${i*37-k*720}deg) translateY(0)`;e.style.opacity=1-lin(x,K.op+.6+i*.16,K.op+.75+i*.16)});
 show('d1',vis(x,K.d+.3,K.op));show('d2',vis(x,K.op,K.wi-.05));
 const pv=vis(x,K.sg-.1,K.m,.3);show('po',pv,`rotate(${-1.5}deg) scale(${1+.012*(x-K.sg)})`);SP.forEach((p,i)=>p.setAttribute('stroke-dashoffset',1-lin(x,K.sg+.05+i*.07,K.sg+.45+i*.07)));
 show('m1',vis(x,K.m+.1,K.e));show('m2',vis(x,K.mu,K.e));exam(x,K.e,K.z,RW);show('scm',.8*Math.max(vis(x,K.c+.2,K.d),vis(x,K.m,K.e)));show('z1',vis(x,K.z+.1,K.z2));show('z2',vis(x,K.z2,EN,.3),pop(x,K.z2))};
await ready();
