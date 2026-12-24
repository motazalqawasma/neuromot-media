import * as T from 'three';
const $=i=>document.getElementById(i),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,k)=>a+(b-a)*k;
const lin=(t,a,b)=>cl((t-a)/(b-a)),out=x=>1-Math.pow(1-x,4),io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const E=(t,a,d)=>out(lin(t,a,a+d)),IO=(t,a,b)=>io(lin(t,a,b));
const back=x=>{const c=1.4;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const TM=await(await fetch('timing.json')).json();const S={};TM.lines.forEach(l=>S[l.scene]=l);
const w=(s,q,n=0)=>{const m=S[s].words.filter(x=>x[0].toLowerCase().includes(q));return m[n][1]};
const DUR=TM.dur;window.DUR=DUR;
/* ---------- 3D ---------- */
const R=new T.WebGLRenderer({canvas:$('gl'),alpha:true,antialias:true,preserveDrawingBuffer:true,premultipliedAlpha:true});
R.setSize(1080,1920,false);R.setClearColor(0,0);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(26,1080/1920,10,4000);cam.up.set(0,0,1);
const TG=new T.Vector3(0,3,-20);
const U={glow:{value:0},ghost:{value:0},lit:{value:1}};
const bmat=(side)=>new T.ShaderMaterial({uniforms:{...U,op:{value:1},clip:{value:-999},cap:{value:side}},transparent:true,side:T.DoubleSide,
vertexShader:`attribute float h;varying float vh;varying vec3 n,p,v;void main(){vh=h;p=position;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);v=cameraPosition-q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,
fragmentShader:`uniform float glow,op,clip,cap,lit,ghost;varying float vh;varying vec3 n,p,v;
void main(){ if(p.x<clip)discard; vec3 V=normalize(v),N=normalize(n);bool b=!gl_FrontFacing; if(b)N=-N; 
 float f=pow(1.-max(dot(N,V),0.),2.6);
 vec3 L1=normalize(vec3(-.5,.45,.95)),L2=normalize(vec3(.8,.2,.1));
 float d1=max(dot(N,L1),0.),d2=max(dot(N,L2),0.);float ao=smoothstep(-.8,.55,-vh);
 vec3 base=mix(vec3(.15,.155,.17),vec3(.86,.87,.89),ao);
 vec3 c=base*(.20+.98*d1+.28*d2);
 vec3 H=normalize(L1+V);c+=pow(max(dot(N,H),0.),38.)*.34*ao;
 c+=vec3(.55,.66,.8)*f*.55;
 if(b&&cap>.5)c=vec3(.52,.525,.54)*(.75+.25*N.z);
 vec3 dl=vec3(0.,3.,-20.)-p;float D=length(dl);float at=glow*(900./(D*D+260.));
 c+=vec3(1.,.5,.13)*at*(.25+max(dot(N,dl/D),0.))*(.35+.65*ao);
 c*=lit; float a=op*mix(1.,.10+.9*f,ghost); gl_FragColor=vec4(pow(c,vec3(.88))*a,a);}`,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor});
const brain=new T.Group();sc.add(brain);const M={};
for(const n of 'LRC'){const b=await(await fetch(n+'.bin')).arrayBuffer();const [nv,nf]=new Uint32Array(b,0,2);let o=8;const g=new T.BufferGeometry();
 const f=(k)=>{const a=new Float32Array(b,o,k);o+=k*4;return a};g.setAttribute('position',new T.BufferAttribute(f(nv*3),3));g.setAttribute('normal',new T.BufferAttribute(f(nv*3),3));g.setAttribute('h',new T.BufferAttribute(f(nv),1));
 g.setIndex(new T.BufferAttribute(new Uint32Array(b,o,nf*3),1));M[n]=new T.Mesh(g,bmat(n=='C'?1:0));brain.add(M[n]);}
// tumor
const tum=new T.Mesh(new T.IcosahedronGeometry(11.5,5),new T.ShaderMaterial({uniforms:{e:{value:1},tt:{value:0}},transparent:true,
vertexShader:`uniform float tt;varying vec3 n,v;void main(){vec3 p=position;float k=sin(p.x*.42+1.)*sin(p.y*.5)*sin(p.z*.46+.6);p*=1.+.07*k;p.z*=1.08;n=normalize(mat3(modelMatrix)*normalize(p+normal*k*2.));vec4 q=modelMatrix*vec4(p,1.);v=cameraPosition-q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,
fragmentShader:`uniform float e;varying vec3 n,v;void main(){vec3 N=normalize(n),V=normalize(v);float f=max(dot(N,V),0.);vec3 c=mix(vec3(.95,.36,.06),vec3(1.,.74,.38),pow(f,3.))*(.45+.75*max(dot(N,normalize(vec3(-.5,.4,.9))),0.)+.25*f);c=mix(c,vec3(1.,.9,.72),e*pow(f,1.3));gl_FragColor=vec4(c,1.);}`}));tum.position.copy(TG);sc.add(tum);
// pituitary (schematic)
const pit=new T.Mesh(new T.SphereGeometry(5,32,24),new T.MeshBasicMaterial({color:0xbfd9ee}));pit.scale.set(1.2,1,.75);pit.position.set(0,2,-40);sc.add(pit);
const stalk=new T.Mesh(new T.CylinderGeometry(1.1,1.4,9,16),pit.material);stalk.rotation.x=Math.PI/2;stalk.position.set(0,2,-34.5);sc.add(stalk);
// 179 directions
const NB=179,dirs=[];for(let i=0;i<NB;i++){const z=.10+.885*(1-(i+.5)/NB),r=Math.sqrt(1-z*z),a=i*2.399963;dirs.push(new T.Vector3(r*Math.cos(a),r*Math.sin(a),z));}
const RAD=168;
const mkBeams=(dt,al)=>{const g=new T.CylinderGeometry(1,1,1,8,1,true);g.translate(0,.5,0);const m=new T.InstancedMesh(g,new T.ShaderMaterial({uniforms:{al:{value:al},tt:{value:0},pw:{value:1}},transparent:true,depthWrite:false,depthTest:dt,side:T.FrontSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,
vertexShader:`attribute float on;varying float y,o;varying vec3 n,v;void main(){y=position.y;o=on;vec4 q=modelMatrix*instanceMatrix*vec4(position,1.);n=normalize(mat3(instanceMatrix)*vec3(normal.x,0.,normal.z));v=normalize(cameraPosition-q.xyz);gl_Position=projectionMatrix*viewMatrix*q;}`,
fragmentShader:`uniform float al,tt,pw;varying float y,o;varying vec3 n,v;void main(){float f=pow(abs(dot(normalize(n),normalize(v))),1.6);float head=smoothstep(1.-o-.02,1.-o+.02,y);float pulse=.72+.28*sin((y*9.+tt*7.));float near=smoothstep(.22,0.,y);vec3 c=mix(vec3(.60,.78,.97),vec3(1.,.72,.40),near);gl_FragColor=vec4(c*f*al*pw*head*pulse*step(.001,o)*(.8+near*.9),0.);}`}),NB);
 const q=new T.Quaternion(),m4=new T.Matrix4();dirs.forEach((d,i)=>{q.setFromUnitVectors(new T.Vector3(0,1,0),d);m4.compose(TG,q,new T.Vector3(.62,RAD,.62));m.setMatrixAt(i,m4)});
 m.geometry.setAttribute('on',new T.InstancedBufferAttribute(new Float32Array(NB),1));m.frustumCulled=false;sc.add(m);return m};
const b1=mkBeams(true,.55),b2=mkBeams(false,.17);b1.renderOrder=5;b2.renderOrder=6;
// collimator dome
const cg=new T.CylinderGeometry(6.4,4.6,26,20,1,false);const colM=new T.ShaderMaterial({uniforms:{op:{value:1}},transparent:true,
vertexShader:`varying vec3 n,v,l;void main(){l=position;vec4 q=modelMatrix*instanceMatrix*vec4(position,1.);n=normalize(mat3(instanceMatrix)*normal);v=normalize(cameraPosition-q.xyz);gl_Position=projectionMatrix*viewMatrix*q;}`,
fragmentShader:`uniform float op;varying vec3 n,v,l;void main(){vec3 N=normalize(n),V=normalize(v);float d=max(dot(N,normalize(vec3(-.5,.45,.95))),0.);float s=pow(max(dot(N,normalize(normalize(vec3(-.5,.45,.95))+V)),0.),24.);float f=pow(1.-abs(dot(N,V)),3.);vec3 c=vec3(.27,.28,.305)*(.3+1.1*d)+s*.55+f*vec3(.4,.48,.58)*.5;if(abs(l.y)>12.9&&length(l.xz)<2.7)c=vec3(.03);c+=smoothstep(11.6,11.9,abs(l.y))*.07;gl_FragColor=vec4(c*op,op);}`,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor});
const col=new T.InstancedMesh(cg,colM,NB);col.frustumCulled=false;sc.add(col);
const ring=new T.Mesh(new T.TorusGeometry(RAD+13,5,16,160),new T.ShaderMaterial({uniforms:colM.uniforms,transparent:true,vertexShader:colM.vertexShader.replace(/instanceMatrix\*/g,'').replace('mat3(instanceMatrix)','mat3(modelMatrix)'),fragmentShader:colM.fragmentShader,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor}));ring.position.copy(TG).add(new T.Vector3(0,0,8));sc.add(ring);
// dust
const dg=new T.BufferGeometry(),dp=[];let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;for(let i=0;i<260;i++)dp.push((rnd()-.5)*620,(rnd()-.5)*620,(rnd()-.5)*760);dg.setAttribute('position',new T.Float32BufferAttribute(dp,3));
const dust=new T.Points(dg,new T.PointsMaterial({color:0x8f98a5,size:2.1,transparent:true,opacity:.55,depthWrite:false}));sc.add(dust);
const Q=new T.Quaternion(),M4=new T.Matrix4(),Y=new T.Vector3(0,1,0);
const setBeams=(f,pw,t)=>{for(const b of[b1,b2]){const a=b.geometry.attributes.on;for(let i=0;i<NB;i++)a.array[i]=f(i);a.needsUpdate=true;b.material.uniforms.pw.value=pw;b.material.uniforms.tt.value=t}};
const VD=new T.Vector3();const setCol=(k,op)=>{VD.copy(cam.position).sub(TG).normalize();col.visible=ring.visible=op>.01;colM.uniforms.op.value=op;colM.depthWrite=op>.95;if(!col.visible)return;for(let i=0;i<NB;i++){const u=out(cl(k*2.1-i/NB*1.1)),d=dirs[i];const cut=1-lin(d.dot(VD),.18,.42);Q.setFromUnitVectors(Y,d);M4.compose(new T.Vector3().copy(d).multiplyScalar(RAD+13+(1-u)*330).add(TG),Q,new T.Vector3(u,1,u).multiplyScalar(u>0?Math.max(cut,.0001):.0001));col.setMatrixAt(i,M4)}col.instanceMatrix.needsUpdate=true;ring.scale.setScalar(mix(1.7,1,out(cl(k*1.4))))};
/* ---------- time marks ---------- */
const s=k=>S[k].start,e=k=>S[k].end;
const t={h:0,p:s('patient')-.12,a:s('ask')-.18,tu:s('tumor')-.2,pl:s('place')-.15,mach:w('place','built')-.05,one:s('one')-.1,all:s('all')-.1,wo:s('word')-.15,ho:s('honest')-.18,go:s('good'),td:s('today')-.2,en:s('end')-.18};
window.MARKS={...t,nocut:w('hook','no'),tw:w('patient','twenty'),ff:w('patient','fifty'),pa:w('ask','one'),su:w('ask','two'),tumor:w('tumor','tumor'),beam:w('one','one'),c0:w('all','one',0),aim:w('all','aimed'),huge:w('all','huge'),rs:w('word','radio'),cy:w('honest','cysts'),vi:w('honest','vision'),st:w('good','solid'),se:w('good','seventy'),bm:w('today','two'),nm:w('end','this',1),send:w('end','send'),end:DUR};
const K=window.MARKS;
/* camera keys: time, az, el, dist, look xyz, vertical shift */
const C=[[0,-128,16,610,0,-14,24],[t.p-.2,-112,18,565,0,-14,24],[t.p+1.1,-160,14,660,0,-16,34],[t.a,-205,10,630,0,-16,34],
[t.tu,-215,12,640,0,-14,8],[t.tu+1.5,-180,5,460,0,-14,2],[K.tumor+.2,-180,3,480,0,-8,4],[t.pl,-178,3,455,0,-8,3],
[t.pl+.05,-150,20,900,0,0,40],[t.mach,-150,22,900,0,0,40],[t.one,-124,20,800,0,0,42],[t.one+2,-104,10,560,0,0,20],[t.all-.1,-96,8,540,0,0,20],
[K.aim,-140,24,780,0,0,42],[K.huge-.25,-160,14,700,0,0,34],[K.huge+.25,-164,9,400,0,1,-4],[t.wo-.1,-170,8,430,0,0,0],
[t.wo+1.1,-128,16,690,0,-14,16],[t.ho,-100,18,650,0,-14,16],[t.en-.1,-170,16,700,0,-14,26],[t.en+1.6,-138,16,650,0,-14,26],[DUR,-128,16,610,0,-14,24]];
const camAt=x=>{let i=0;while(i<C.length-2&&x>=C[i+1][0])i++;const a=C[i],b=C[i+1],k=io(lin(x,a[0],b[0]));const v=a.map((q,j)=>mix(q,b[j],k));
 const az=v[1]*Math.PI/180,el=v[2]*Math.PI/180,L=new T.Vector3(v[4],v[5],v[6]);cam.position.set(L.x+v[3]*Math.cos(el)*Math.cos(az),L.y+v[3]*Math.cos(el)*Math.sin(az),L.z+v[3]*Math.sin(el));cam.lookAt(L);cam.setViewOffset(1080,1920,0,95,1080,1920)};
const proj=v=>{const p=v.clone().project(cam);return[(p.x+1)*540,(1-p.y)*960]};
/* ---------- DOM ---------- */
const D={};const mk=(p,id,cls,html,st='')=>{const d=document.createElement('div');d.className='a '+cls;d.innerHTML=html;d.style.cssText=st;$(p).append(d);D[id]=d;return d};
const show=(id,o,tr='')=>{const d=D[id];d.style.visibility=o>.004?'visible':'hidden';d.style.opacity=o;d.style.transform=tr};
mk('back','y','huge','1968','top:165px;font-size:610px;color:#e9ebee');
mk('back','n21','huge','21','top:150px;font-size:640px;color:#e9ebee');
mk('front','nyr','hd sh','years old','top:640px;left:0;width:1080px;text-align:center;font-size:110px');
mk('front','n55','hd sh','','top:1120px;left:60px;width:960px;padding:30px 34px 34px;background:rgba(20,21,25,.88)');
mk('front','nocut','hd sh','A brain tumor,<br>treated with <span class=or>no cut.</span>','top:1140px;left:0;width:1080px;text-align:center;font-size:130px;white-space:nowrap');
mk('mid','pA','','<div class="a hd" style="left:80px;top:215px;font-size:520px;line-height:.8">1</div><div class="a hd" style="left:410px;top:420px;font-size:175px">The<br>patient</div>','left:0;top:0;width:1080px;height:1040px;background:#e6e7ea;color:#1a1b1f;clip-path:polygon(0 0,100% 0,100% 78%,0 100%)');
mk('mid','pB','','<div class="a hd" style="right:80px;top:330px;font-size:520px;line-height:.8">2</div><div class="a hd" style="left:90px;top:415px;font-size:175px">The<br>surgeon</div>','left:0;top:800px;width:1080px;height:1120px;background:#26282e;clip-path:polygon(0 22%,100% 0,100% 100%,0 100%)');
mk('front','askh','hd','Who was braver?','left:80px;top:128px;font-size:92px;color:#1a1b1f');
mk('front','lt','hd sh','<span class=or>Craniopharyngioma</span><div class=tag style="font-size:52px;font-weight:700;margin-top:8px">2 × 2.5 cm, in a 21-year-old</div>','left:60px;top:150px;font-size:118px;width:960px;padding:22px 26px 26px;background:rgba(20,21,25,.86)');
mk('front','lp','hd sh','Pituitary gland','font-size:66px;color:#cfe3f4');
const sv=document.createElementNS('http://www.w3.org/2000/svg','svg');sv.setAttribute('width',1080);sv.setAttribute('height',1920);sv.style.cssText='position:absolute;left:0;top:0';sv.innerHTML='<path id=l1 fill=none stroke=#ff9a3c stroke-width=5 /><path id=l2 fill=none stroke=#cfe3f4 stroke-width=5 />';$('front').append(sv);
mk('mid','ph1','print','<img src=soph.jpg style="width:856px;height:760px;object-fit:cover;display:block;filter:grayscale(.75) contrast(1.05)"><div style="color:#1b1c20;font-weight:700;font-size:44px;padding:18px 4px 6px;line-height:1.05">Sophiahemmet Hospital, Stockholm</div><div style="color:#5b5d64;font-weight:600;font-size:29px;padding:0 4px 20px">Photo 2006: FriskoKry, Wikimedia Commons, CC BY-SA 2.5</div>','left:90px;top:330px;width:900px');
mk('front','mh','hd sh','The first<br>Gamma Knife','left:0;width:1080px;text-align:center;top:190px;font-size:150px');
mk('front','nb','huge sh','1','top:165px;font-size:440px;color:#fff');
mk('front','nbl','hd sh','','left:0;width:1080px;text-align:center;top:535px;font-size:100px');
mk('front','gy','hd sh','<span class=or>50 Gy</span>','left:0;width:1080px;text-align:center;top:1010px;font-size:330px;line-height:.85');
mk('back','r1','huge','RADIO','top:160px;font-size:452px;color:#e9ebee');mk('front','r2','huge sh','SURGERY','top:1085px;font-size:318px;color:#ff9a3c');
mk('mid','card','card',`<div class=tag style="font-size:36px;color:#5b5d64">Neurosurgery 2024;95(3):e71-e78</div><div class=hd style="font-size:67px;margin:14px 0 14px;line-height:.98">55-Year Follow-Up of the First Adult Patient With Craniopharyngioma Treated With Gamma Knife Radiosurgery</div><div class=tag style="font-size:36px;color:#5b5d64">Buwaider A, Backlund EO, Almqvist P, et al.<br>doi:10.1227/neu.0000000000002973</div><div id=rows></div>`,'left:60px;top:170px;width:960px;height:1160px;padding:46px 50px;box-shadow:0 60px 120px rgba(0,0,0,.6)');
const RW=[['4×','Cysts came back,<br>each one treated',K.cy,0],['','Vision and<br>hormone problems',K.vi,0],['','Solid tumor stayed stable',K.st,1],['76','Living an active life',K.se,1]];
RW[1][0]='<svg width=110 height=80 viewBox="0 0 110 80"><path d="M8 40Q55-8 102 40Q55 88 8 40Z" fill=none stroke=#1b1c20 stroke-width=8 /><circle cx=55 cy=40 r=14 fill=#1b1c20 /></svg>';RW[2][0]='<svg width=110 height=80 viewBox="0 0 110 80"><path d="M4 40H106" stroke=#fff stroke-width=10 /><circle cx=55 cy=40 r=17 fill=#ff9a3c stroke=#fff stroke-width=7 /></svg>';
D.card.querySelector('#rows').innerHTML=RW.map((r,i)=>`<div class=a style="left:50px;width:860px;top:${520+i*152}px;height:138px;background:${r[3]?'#26282e':'#d3d3cf'};color:${r[3]?'#fff':'#1b1c20'};display:flex;align-items:center"><div class=hd style="width:190px;text-align:center;font-size:104px;display:flex;justify-content:center">${r[0]}</div><div class=hd style="font-size:58px;line-height:.98">${r[1]}</div></div>`).join('');
const rows=[...D.card.querySelectorAll('#rows>div')];
mk('mid','ph2','','<img id=pf src=perf.jpg style="position:absolute;height:1920px;left:0;top:0">','inset:0;overflow:hidden');
mk('front','tdh','hd','<span style="font-size:235px;line-height:.82">192 or 201<br></span><span style="font-size:118px">beams today</span>','left:64px;top:150px;width:980px;color:#1a1b1f');
mk('front','tdc','tag','Gamma Knife, Moscow. Photo: Mos.ru, CC BY 4.0','left:64px;top:1332px;font-size:34px;color:#fff;text-shadow:0 2px 10px #000,0 0 3px #000');
mk('front','q1','','<div class=hd style="font-size:230px;line-height:.8">1</div><div class=hd style="font-size:88px;margin-top:26px">The patient</div>','left:60px;top:1010px;width:470px;height:350px;background:#e6e7ea;color:#1a1b1f;padding:32px 36px;white-space:nowrap');
mk('front','q2','','<div class=hd style="font-size:230px;line-height:.8">2</div><div class=hd style="font-size:88px;margin-top:26px">The surgeon</div>','left:550px;top:1010px;width:470px;height:350px;background:#ff9a3c;color:#1a1b1f;padding:32px 36px;white-space:nowrap');
mk('front','eh','hd sh','Who was braver?','left:0;width:1080px;text-align:center;top:180px;font-size:150px;white-space:nowrap');
mk('front','src','tag',`Sources: Buwaider et al., Neurosurgery 2024, doi:10.1227/neu.0000000000002973. Elekta, The Early Years. Mayo Clinic, Gamma Knife. Photos: FriskoKry (CC BY-SA 2.5), Mos.ru (CC BY 4.0). Brain surface: FreeSurfer fsaverage. 3D scenes are schematic. Music-free. For education, not medical advice.`.replace(' Music-free.',''),'left:70px;top:960px;width:940px;padding:34px 36px;background:rgba(20,21,25,.86);font-size:37px;font-weight:600;line-height:1.22;text-align:center;text-shadow:0 2px 10px #000');
mk('front','nm','hd sh','#NeuroMot','left:0;width:1080px;text-align:center;top:180px;font-size:200px');
mk('front','top','tag sh','<span style="font-weight:800">#NeuroMot</span><span class=a style="right:0;top:0;white-space:nowrap;opacity:.85">Brain Story 16</span>','left:70px;top:66px;width:940px;font-size:42px');
/* captions */
const CH=[];TM.lines.forEach(l=>{let c=[];const fl=()=>{if(c.length)CH.push({s:c[0][1],e:c[c.length-1][2],w:c});c=[]};l.words.forEach((x,i)=>{const len=c.reduce((q,y)=>q+y[0].length+1,0);if(len+x[0].length>21)fl();c.push(x);if(/[.,?!]$/.test(x[0]))fl()});fl()});
CH.forEach((c,i)=>{c.x=i<CH.length-1?Math.min(CH[i+1].s,c.e+.45):c.e+.3});
let lastCap='';
const caps=x=>{const c=x<t.p-.1||(x>t.a&&x<t.tu)||(x>=K.nm-.05)?null:CH.find(c=>x>=c.s-.04&&x<c.x-.04);const h=c?c.w.map(q=>`<span style="color:${x>=q[1]-.04&&x<q[2]+.02?'#ff9a3c':'#fff'}">${q[0].replace("'",'’')}</span>`).join(''):'';if(h!==lastCap)$('cap').innerHTML=lastCap=h;if(c)$('cap').style.transform=`scale(${mix(.93,1,E(x,c.s-.04,.16))})`};
const bx=$('bloom').getContext('2d'),tmp=document.createElement('canvas');tmp.width=270;tmp.height=480;const tx=tmp.getContext('2d');
/* ---------- frame ---------- */
window.frame=x=>{
 const loop=lin(x,DUR-.42,DUR-.04); // return to the opening picture
 camAt(x);
 const inPhoto1=x>t.pl&&x<t.mach, card=E(x,t.ho,.45)*(1-IO(x,t.td-.02,t.td+.02)), ph2=x>=t.td&&x<t.en;
 const need=!(x>t.ho+.5&&x<t.en)&&!(x>t.a+.55&&x<t.tu-.05)&&!(x>t.pl+.35&&x<t.mach-.05);
 // brain state
 const open=IO(x,t.tu+.25,t.tu+1.35)*(1-(x>=t.pl+.3?1:0));
 M.L.position.x=-150*open;M.L.material.uniforms.op.value=1-lin(open,.25,.9);M.L.visible=open<.9;M.C.material.uniforms.clip.value=open>.02?mix(-70,0,cl(open*1.3)):-999;
 const xr=(x>=t.mach-.1&&x<t.wo+.2)?1-IO(x,t.wo-.1,t.wo+.6)*1:0; const hookx=x<t.p?1-IO(x,t.p-.3,t.p):0, endx=x>t.en?IO(x,t.en+.1,t.en+.9):0;
 U.ghost.value=Math.max(xr*.86,hookx*.62,endx*.62);for(const n of'LRC'){M[n].material.depthWrite=U.ghost.value<.3;M[n].material.side=U.ghost.value<.3?T.DoubleSide:T.FrontSide;M[n].material.uniforms.cap.value=n=='C'&&U.ghost.value<.3?1:0}
 // beams
 U.lit.value=mix(1,.74,Math.max(U.ghost.value,x>=t.p-.2&&x<t.a+.6?IO(x,t.p-.2,t.p+.4):0,x>=t.tu&&x<t.pl+.4?.75:0));
 const cnt=x<K.c0?1:Math.max(1,Math.round(1+178*io(lin(x,K.c0,K.aim+.55))));
 let f=()=>0,pw=1;
 if(x<t.p){f=()=>1-IO(x,t.p-.35,t.p-.05);pw=.62+.1*Math.sin(x*5)}
 else if(x>=t.one&&x<t.all+.02||x>=t.all&&x<t.wo+.6){f=i=>{const j=(i*47+20)%NB;const k=x<K.c0?(j==0?io(lin(x,K.beam,K.beam+.9)):0):(j<cnt?1:0);return k*(1-IO(x,t.wo,t.wo+.5))};pw=x<K.c0?4.2:mix(4.2,.62,cl(cnt/60))+.5*Math.exp(-Math.max(0,x-K.huge)*5)*(x>=K.huge?1:0)}
 else if(x>=t.en){f=i=>cl(IO(x,t.en+.2,t.en+1.5)*1.6-i/NB*.6);pw=.62+.1*Math.sin(x*5)}
 setBeams(f,pw,x);
 const hot=x<t.p?1-IO(x,t.p-.35,t.p):x>=t.all&&x<t.wo+.6?mix(.05,1.25,Math.pow(cnt/179,2))*(1-IO(x,t.wo,t.wo+.5))+(x>=K.huge?1.6*Math.exp(-(x-K.huge)*3):0):x>=t.en?IO(x,t.en+.5,t.en+1.6):0;
 U.glow.value=hot*.85+(x>=t.tu&&x<t.pl+.35?.55*E(x,K.tumor-.1,.5):0)+(x>=t.one&&x<t.all?.08:0);
 tum.material.uniforms.e.value=cl(hot*.8);tum.visible=x<t.p||x>=t.tu+.2;tum.scale.setScalar(x>=t.tu&&x<t.pl?.001+back(lin(x,t.tu+.7,K.tumor+.2)):x>=t.wo-.1&&x<t.en?Math.max(.001,1-IO(x,t.wo-.1,t.wo+.3)):x>=t.en?Math.max(.001,IO(x,t.en+.4,t.en+.9)):1);
 const showT=x<t.p||(x>=t.mach-.2&&x<t.wo+.5)||x>=t.en;tum.material.depthTest=!showT;tum.renderOrder=showT?4:0;
 pit.visible=stalk.visible=open>.6&&x<t.pl+.35;
 setCol(x<t.mach?0:lin(x,t.mach-.1,t.one+.15),x>=t.mach-.1&&x<t.wo+.6?1-IO(x,t.wo-.1,t.wo+.45):0);
 for(const n of'LRC')if(x<t.wo+.6&&x>=t.mach-.1){} 
 dust.rotation.z=x*.03;dust.position.z=(x*5)%40;
 $('gl').style.visibility=$('bloom').style.visibility=need?'visible':'hidden';
 const flash=x>=K.huge?Math.exp(-(x-K.huge)*6):0;
 if(need){R.render(sc,cam);const bl=.35+.9*cl(hot)+flash*.5;tx.globalCompositeOperation='copy';tx.filter='brightness(.82) contrast(2.3)';tx.drawImage($('gl'),0,0,270,480);tx.filter='none';
  bx.globalCompositeOperation='copy';bx.globalAlpha=1;bx.filter='blur(5px)';bx.drawImage(tmp,0,0);bx.globalCompositeOperation='lighter';bx.filter='blur(16px)';bx.drawImage(tmp,0,0);bx.filter='none';$('bloom').style.opacity=cl(bl*.62)}
 const sk=flash*16;document.body.style.transform=`translate(${Math.sin(x*91)*sk}px,${Math.cos(x*77)*sk}px)`;
 $('bg').style.filter=`brightness(${1+flash*1.3+.0})`;
 // hook
 const ho=x<t.p?1-IO(x,t.p-.22,t.p+.02):0;show('y',Math.max(ho,loop),`translateY(${-40*(x<5?lin(x,0,t.p):0)}px)`);
 const nc=x<5?E(x,.0,.01):0;show('nocut',Math.max(x<t.p?1-IO(x,t.p-.22,t.p):0,loop),`scale(${1+.07*Math.exp(-Math.max(0,x-K.nocut)*7)*(x>K.nocut&&x<5?1:0)})`);
 // patient
 const pin=E(x,K.tw-.12,.5)*(1-IO(x,t.a-.1,t.a+.12));const yr=Math.round(55*io(lin(x,K.ff-.05,K.ff+1.3)));D.n21.textContent=21+yr;show('n21',x<t.a+.2?pin:0,`translateY(${(1-E(x,K.tw-.12,.5))*140}px)`);show('nyr',x<t.a+.2?pin:0);
 if(x>=K.ff-.2&&x<t.a+.2){D.n55.innerHTML='<div style="display:flex;justify-content:space-between;font-size:64px;margin-bottom:14px"><span>1968</span><span class=or>'+(yr?'+'+yr+' years':'')+'</span></div><div style="display:flex;gap:5px;height:92px;align-items:flex-end">'+Array.from({length:55},(_,i)=>`<div style="flex:1;height:${i<yr?(i%10==9?92:62):14}px;background:${i<yr?'#ff9a3c':'#777b84'}"></div>`).join('')+'</div>'}
 show('n55',x<t.a+.2?E(x,K.ff-.2,.3)*(1-IO(x,t.a-.1,t.a+.1)):0);
 // ask
 const ia=x<t.tu+1?E(x,t.a,.5):0,oa=IO(x,t.tu-.05,t.tu+.6);const v=ia>0&&oa<1?1:0;
 const pk=(a)=>1+.05*Math.exp(-Math.max(0,x-a)*6)*(x>=a?1:0);
 show('pA',v,`translate(${-1100*(1-ia)}px,${-1150*oa}px)`);show('pB',v,`translate(${1100*(1-ia)}px,${1150*oa}px)`);
 [['pA',K.pa],['pB',K.su]].forEach(([p,a])=>{D[p].children[0].style.transform=`scale(${pk(a)*1})`;D[p].style.filter=x<K.pa?'none':x<K.su?(p=='pB'?'brightness(.72)':'none'):(p=='pA'?'brightness(.8)':'none');D[p].children[0].style.color=x>=a?(p=='pA'?'#d96b0b':'#ff9a3c'):''});
 show('askh',v*(1-IO(x,t.tu-.1,t.tu+.1)),`translateX(${-1100*(1-ia)}px)`);
 // tumor labels
 const l=x>=t.tu&&x<t.pl+.3?E(x,w('tumor','cranio'),.5)*(1-IO(x,t.pl-.12,t.pl+.1)):0;show('lt',l,`translateY(${(1-l)*-40}px)`);
 const pl=x>=t.tu&&x<t.pl+.3?E(x,w('tumor','pituitary')-.1,.35)*(1-IO(x,t.pl-.12,t.pl+.1)):0;
 const a=proj(TG),b=proj(pit.position);D.lp.style.left='640px';D.lp.style.top=(b[1]-38)+'px';show('lp',pl);
 const la=x>=t.tu&&x<t.pl?E(x,K.tumor+.05,.4):0;$('l1').setAttribute('d',la>0?`M${a[0]} ${a[1]-105}V${mix(a[1]-105,430,la)}`:'');$('l1').style.opacity=l;$('l2').setAttribute('d',pl>0?`M${b[0]+52} ${b[1]}L${mix(b[0]+52,625,pl)} ${b[1]}`:'');$('l2').style.opacity=pl;
 // place
 const p1=x>=t.pl&&x<t.one?E(x,t.pl,.55):0,o1=IO(x,t.mach-.12,t.mach+.42);show('ph1',p1*(1-lin(o1,.6,1)),`perspective(1600px) translateY(${(1-p1)*900-o1*1500}px) rotate(${mix(9,-3,p1)}deg) rotateX(${(1-p1)*30+o1*30}deg) scale(${1+.03*(x-t.pl)})`);
 const mh=x>=t.mach&&x<t.one+.2?E(x,t.mach+.35,.4)*(1-IO(x,t.one-.1,t.one+.15)):0;show('mh',mh);
 // count
 const nb=x>=t.one&&x<t.wo+.2?E(x,K.beam-.05,.4)*(1-IO(x,t.wo-.2,t.wo)):0;D.nb.textContent=cnt;D.nb.style.fontSize='470px';show('nb',nb,`scale(${1+flash*.12})`);
 D.nbl.textContent=x<K.c0?'beam: almost nothing':'beams, one point';show('nbl',nb*(x<K.c0?E(x,w('one','weak')-.1,.3)*(1-IO(x,K.c0-.15,K.c0)):E(x,K.aim-.1,.3)));
 const gy=x>=K.huge-.05&&x<t.wo+.2?back(lin(x,K.huge-.05,K.huge+.3)):0;show('gy',gy>0?cl(gy)*(1-IO(x,t.wo-.2,t.wo)):0,`scale(${mix(1.5,1,gy)})`);
 // word
 const r=x>=t.wo&&x<t.ho+.5?1:0,rk=E(x,K.rs-.1,.5),rk2=E(x,K.rs+.22,.5);show('r1',r*cl(rk*2),`translateX(${(1-rk)*-900}px)`);show('r2',r*cl(rk2*2)*(1-IO(x,t.ho-.25,t.ho+.02)),`translateX(${(1-rk2)*900}px)`);
 // card
 const c1=x>=t.ho&&x<t.td+.4?E(x,t.ho,.6):0,c2=IO(x,t.td-.1,t.td+.3);show('card',c1>0&&c2<1?1:0,`perspective(1800px) translateY(${(1-c1)*1700-c2*0}px) rotateX(${(1-c1)*-28}deg) rotate(${mix(-5,0,c1)}deg)`);
 rows.forEach((d,i)=>{const k=E(x,RW[i][2]-.1,.35);d.style.opacity=cl(k*2);d.style.transform=`translateX(${(1-k)*120}px)`;d.style.filter=i<2&&x>K.st?'opacity(.75)':'none'});
 // today
 const wi=IO(x,t.td-.12,t.td+.38),wo=IO(x,t.en-.12,t.en+.35);show('ph2',x>t.td-.12&&x<t.en+.36?1:0);D.ph2.style.clipPath=`polygon(${100-wi*135+0}% 0,${100}% 0,100% 100%,${135-wi*135}% 100%)`;if(wo>0)D.ph2.style.clipPath=`polygon(0 0,${100-wo*135}% 0,${135-wo*135}% 100%,0 100%)`;
 const kz=lin(x,t.td-.1,t.en+.3);$('pf').style.transform=`translate(${mix(-1130,-1210,kz)}px,${mix(110,60,kz)}px) scale(${mix(1.06,1.15,kz)})`;
 const td=x>t.td&&x<t.en?E(x,K.bm-.15,.4)*(1-IO(x,t.en-.15,t.en)):0;show('tdh',td,`translateY(${(1-td)*-50}px)`);show('tdc',x>t.td+.3&&x<t.en-.02?1:0);
 // end
 const en=x>=t.en?1:0,qo=1-IO(x,K.nm-.25,K.nm);const q=(k)=>back(lin(x,t.en+.15+k*.18,t.en+.6+k*.18));
 show('q1',en*cl(q(0))*qo,`translateY(${(1-q(0))*500}px)`);show('q2',en*cl(q(1))*qo,`translateY(${(1-q(1))*500}px)`);show('eh',en*E(x,t.en+.1,.4)*qo);
 const so=en*E(x,K.nm-.02,.3)*(1-loop);show('src',so);show('nm',so);
 show('top',(x>t.a&&x<t.tu+.3)||(x>t.td&&x<t.en+.2)?0:1);
 $('vig').style.opacity=x>t.a&&x<t.tu?0:1;
 caps(x);
};
await document.fonts.ready;await Promise.all([900,800,700,600].map(k=>document.fonts.load(k+' 40px BC')));await Promise.all([...document.images].map(i=>i.decode().catch(()=>0)));
window.READY=1;
