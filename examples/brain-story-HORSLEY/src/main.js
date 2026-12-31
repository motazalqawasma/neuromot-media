const CFG={no:32,seed:41,q:'Almost nobody has done it.',o1:'Say yes',o2:'Say no',fs1:240,fs2:235,hk:()=>S.ask.start-.15,
src:'Source: Gowers WR, Horsley V. A case of tumour of the spinal cord. Removal; recovery. Med Chir Trans 1888;71:377-430. History: PMC5281932. Photo: Victor Horsley, about 1887, Wellcome Collection, CC BY 4.0, cropped.'};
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
const K=window.MARKS={h:0,lg:w('hook','legs')-.35,a:QA,b:QB,ns:w('who','no')-.2,go:w('who','william')-.15,tu:w('who','tumor')-.15,
 o:s('op')-.15,th:w('op','thirty')-.25,op:w('op','opens')-.15,fi:w('op','finds')-.1,tk:w('op','takes')-.15,p:s('pap')-.15,p1:w('pap','tumor')-.1,p2:w('pap','removal')-.1,p3:w('pap','recovery')-.1,
 e:s('exam')-.15,e1:w('exam','back')-.05,e2:w('exam','weak')-.05,e3:w('exam','trouble')-.05,e4:w('exam','pressure')-.15,en:EN,nm:NM,end:DUR};
const OP={value:0};
/* lower spine, cut in half */
const SP=new T.Group();sc.add(SP);
const cut=(c,cc)=>new T.ShaderMaterial({side:T.DoubleSide,uniforms:{op:OP,c:{value:new T.Color(...c)},cc:{value:new T.Color(...cc)}},vertexShader:`varying vec3 n,v,p,q0;void main(){vec4 q=modelMatrix*vec4(position,1.);q0=q.xyz;p=position;n=normalize(mat3(modelMatrix)*normal);v=cameraPosition-q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`uniform vec3 c,cc;uniform float op;varying vec3 n,v,p,q0;float h(vec3 a){return fract(sin(dot(floor(a),vec3(12.9,78.2,37.7)))*43758.5);}void main(){if(q0.x>0.)discard;if(op>0.&&q0.y-p.y>-1.&&q0.y-p.y<31.&&q0.z<mix(-95.,-20.5,op))discard;vec3 g=normalize(n);if(dot(g,normalize(v))<0.){float s=h(q0*2.6)*.09+.05*sin(q0.y*.9+q0.z*.7)*sin(q0.z*1.1-q0.y*.4);gl_FragColor=vec4(cc*(.94+s),1.);return;}${LIT}gl_FragColor=vec4(pow(c*(.22+.8*d+.25*d2)+f*.25,vec3(.94)),1.);}`});
const vg=await load('vert.bin'),bone=cut([.84,.82,.78],[.66,.56,.44]),disc=cut([.45,.48,.55],[.30,.33,.40]);const YS=[-90,-60,-30,0,30,60,90];
YS.forEach(y=>{const m=new T.Mesh(vg,bone);m.position.y=y;SP.add(m);const d=new T.Mesh(new T.CylinderGeometry(17.6,17.6,8.2,48),disc);d.scale.z=.82;d.position.set(0,y+15,8);SP.add(d)});

const SG=glass([.55,.68,.95],.10),sac=new T.Mesh(new T.CylinderGeometry(7.2,7.2,250,40,1,true),SG);sac.position.set(0,0,-14.5);sac.renderOrder=6;SP.add(sac);
const CU={tm:{value:0},bl:{value:0},pn:{value:0},c:{value:new T.Color(.95,.86,.62)}};const CM=new T.ShaderMaterial({uniforms:CU,vertexShader:NV,fragmentShader:`uniform vec3 c;uniform float tm,bl,pn;varying vec3 n,v,p;void main(){${LIT}float below=1.-smoothstep(-6.,6.,p.y);float k=pow(.5+.5*sin(p.y*.16+tm*7.),6.)*(1.-below*bl);vec3 b=mix(c,vec3(.42,.42,.46),below*bl*.8);b=mix(b,vec3(1.3,.75,.25),k*.85);b=mix(b,vec3(1.25,.16,.06),pn*exp(-p.y*p.y*.004));gl_FragColor=vec4(pow(b*(.28+.8*d+.2*d2+.35*k)+sp*.2,vec3(.93)),1.);}`});
let cord;const setCord=q=>{if(cord){SP.remove(cord);cord.geometry.dispose()}const P=[],Q=[];for(let i=0;i<=90;i++){const y=122-i*244/90,g=q*Math.exp(-y*y/110);P.push(V(0,y,-14.6+3.6*g));Q.push(4.7-1.9*g)}const M=new Mesh0();M.tube(P,Q,0,28);cord=new T.Mesh(M.geo(),CM);SP.add(cord)};
const tm=mat([.72,.16,.14]),TU=new T.Mesh(new T.SphereGeometry(1,64,48),tm);{const a=TU.geometry.attributes.position;for(let i=0;i<a.count;i++){const v=V(a.getX(i),a.getY(i),a.getZ(i)),k=1+.05*Math.sin(v.x*3+1)*Math.sin(v.y*4)+.04*Math.sin(v.z*3+v.y*3);a.setXYZ(i,v.x*k,v.y*k,v.z*k)}TU.geometry.computeVertexNormals()}SP.add(TU);
bgpic('bp','hors.jpg');D.bp.children[0].style.webkitMaskImage='linear-gradient(180deg,#000 70%,transparent 98%)';
const HL='line-height:.88;',tt=(id,h,z,Y=165)=>mk('front',id,'hd sh',h,C+`top:${Y}px;font-size:${z}px;`+HL+SH);
tt('h1','Almost 3 years<br><span class=or>of back pain</span>',190,150);tt('h2','Then his <span style="color:#ff6b4f">legs</span><br>stop working',200,150);
tt('w0','London, <span class=or>1887</span>',210);tt('w1','No scans',270,150);tt('w2','Gowers: <span class=or>a tumor</span>',165);tt('w3','It presses the cord',142);
tt('o1','Victor Horsley',185,1040);tt('o2','Only <span class=or>30</span> years old',150,1230);tt('o3','He <span class=or>opens</span> the spine',146);tt('o4','He <span class=or>finds</span> it',210);tt('o5','He <span class=or>takes it out</span>',170);
mk('mid','jr','',`<div class=hd style="font-size:72px;color:#5b5d64">Gowers and Horsley, 1888</div><div class="a hd" id=j1 style="left:50px;top:180px;width:800px;font-size:128px;line-height:.95">Tumour of the<br>spinal cord.</div><div class="a hd" id=j2 style="left:50px;top:480px;width:800px;height:180px;background:#26282e;color:#fff;font-size:140px;padding:12px 36px">Removal;</div><div class="a hd" id=j3 style="left:50px;top:700px;width:800px;height:210px;background:#ff9a3c;font-size:165px;padding:12px 36px">recovery.</div>`,'left:90px;top:330px;width:900px;height:970px;padding:60px 50px;background:#eceef1;color:#1b1c20;box-shadow:0 40px 90px rgba(0,0,0,.6)');tt('p0','How it ended',165,150);
const RW=examCard([{a:'First',b:'Back pain',bg:'#e6e7ea',fg:'#1b1c20',t:K.e1,fs:140},{a:'Then',b:'Weak legs',bg:'#ff9a3c',fg:'#1b1c20',t:K.e2,fs:140},{a:'Then',b:'Can’t pass urine',bg:'#a3230f',fg:'#fff',t:K.e3,fs:118}]);D.ex.children[1].style.border='4px solid #c9ccd3';
mk('front','em','huge','Emergency','left:120px;top:168px;width:840px;text-align:center;font-size:165px;color:#fff;background:#d3341c;padding:14px 0 30px;box-shadow:0 30px 80px rgba(0,0,0,.6)');
mk('front','pc','tag','Photo, about 1887: Wellcome Collection, CC BY 4.0',C+'top:1560px;font-size:34px;'+SH);
const LK=(x,A)=>{let i=0;while(i<A.length-2&&x>A[i+1][0])i++;const a=A[i],b=A[i+1],t=io(lin(x,a[0],b[0]));return a.map((q,j)=>mix(q,b[j],t))};
const CK=[[0,-6,-18,66,8,690,-250],[QA,-10,-18,78,6,600,-250],[K.b,4,-20,70,8,600,-80],[K.tu,0,-16,82,6,420,-80],[K.o,0,-15,86,5,300,-60],[K.op,0,-34,74,10,470,-70],[K.fi,0,-18,84,6,310,-60],[K.tk,0,-20,82,6,330,-60],[K.p,0,-38,72,8,480,-60]];
window.frame=x=>{$('paper').style.visibility='hidden';const loop=common(x,false,false);const L=x>=EN,X=L?0:x;
 const pv=vis(x,K.o,K.op);place('bp',mix(1500,1640,lin(x,K.o,K.op)),.53,.30,585,.05,pv);show('pc',.85*pv);
 const A=x<QA+.3,B=x>=K.b-.02&&x<K.o+.3,H=x>=K.op-.05&&x<K.p+.35,on=A||B||H||loop>0;$('gl').style.visibility=on?'visible':'hidden';
 if(on){const q=LK(X,CK);orb(V(0,q[1],q[2]),q[3]+2*Math.sin(X*.7),q[4],q[5],q[6]);const gone=H?IO(x,K.tk+.15,K.tk+1.05):0,pr=(A||L)?.55+.45*lin(X,0,QA):1-gone;setCord(H?1-IO(x,K.tk+.3,K.tk+.9):pr);
  TU.visible=!(A||L)&&(H||x>K.tu-.1);const g=H?1:E(x,K.tu-.05,.7);TU.scale.set(5*g,12.5*g,4.6*g);TU.position.set(gone*-6,gone*10,mix(-19.4,-125,gone));tm.uniforms.hot.value=.35*(H?vis(x,K.fi,K.tk+.2):vis(x,K.tu,K.o))*(.6+.4*Math.sin(x*8));
  OP.value=H?IO(x,K.op+.1,K.op+.9):0;CU.tm.value=X;CU.bl.value=A||L?IO(X,K.lg,K.lg+.5):H?1-IO(x,K.tk+.8,K.tk+1.4):1;CU.pn.value=A||L?.85*(.7+.3*Math.sin(X*8)):B?.6*(1-E(x,K.tu,.4)):0;
  R.render(sc,cam);$('gl').style.opacity=A?1-IO(x,QA-.05,QA+.2):B?E(x,K.b,.4)*(1-IO(x,K.o,K.o+.25)):H?E(x,K.op,.35)*(1-IO(x,K.p,K.p+.3)):loop}
 show('scm',.8*Math.max(vis(x,.3,QA),vis(x,K.b+.3,K.o),vis(x,K.op+.2,K.p)));
 show('h1',x<QA?1-IO(x,K.lg-.12,K.lg+.02):loop);show('h2',vis(x,K.lg,QA+.1,.3),pop(x,K.lg,1.15));
 show('w0',vis(x,K.b+.1,K.ns));show('w1',vis(x,K.ns,K.go));show('w2',vis(x,K.go,K.tu+.5));show('w3',vis(x,K.tu+.5,K.o));
 show('o1',vis(x,K.o+.1,K.op));show('o2',vis(x,K.th,K.op),pop(x,K.th));show('o3',vis(x,K.op,K.fi));show('o4',vis(x,K.fi,K.tk));show('o5',vis(x,K.tk,K.p));
 show('p0',vis(x,K.p+.05,K.e));show('jr',vis(x,K.p,K.e),`translateY(${(1-E(x,K.p,.5))*900}px) rotate(${mix(-4,0,E(x,K.p,.6))}deg)`);[['j1',K.p1],['j2',K.p2],['j3',K.p3]].forEach(([i,t])=>{const k=E(x,t,.3);$(i).style.opacity=k;$(i).style.transform=`scale(${mix(1.2,1,k)})`});
 exam(x,K.e,EN,RW);show('em',vis(x,K.e4,EN),`rotate(-3deg) scale(${mix(1.8,1,E(x,K.e4,.25))})`)};
await ready();
