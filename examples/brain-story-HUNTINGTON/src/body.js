const CFG={no:23,seed:41,q:'Which career do you want?',o1:'100<br>papers',o2:'1 that<br>lasts',fs1:170,fs2:180,hk:()=>S.ask.start-.15,
src:'Sources: Wexler et al., Brain 2016;139:2326-33, doi:10.1093/brain/aww165. GeneReviews, Huntington Disease, NBK1305. Huntington, On Chorea, 1872. Photo: c. 1872, unknown author, Wikimedia Commons, public domain in the United States.'};
//BODY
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
mk('front','h1','hd sh','<span class=or>1 year</span> out of school',C+'top:150px;font-size:134px;'+SH);mk('front','h2','hd sh','His name is on<br><span class=or>a disease</span>',C+'top:1330px;font-size:150px;line-height:.92;'+SH);
mk('front','fc','tag','Photo: c. 1872, unknown author, Wikimedia Commons',C+'top:1560px;font-size:34px;'+SH);
mk('front','k1','hd sh','East Hampton,<br><span class=or>New York</span>',C+'top:150px;font-size:170px;line-height:.92;'+SH);
mk('mid','rd','','<svg width=1080 height=1920><path id=rp fill=none stroke=#6d7079 stroke-width=54 stroke-linecap=round d="M-40 1330C240 1330 180 1080 420 1060S760 1160 820 940S560 760 420 800S160 760 260 610S760 640 1130 560"/><path id=rq fill=none stroke=#ff9a3c stroke-width=54 stroke-linecap=round d="M-40 1330C240 1330 180 1080 420 1060S760 1160 820 940S560 760 420 800S160 760 260 610S760 640 1130 560"/><g id=hs></g></svg>','inset:0');
const HP=[[300,1000],[720,1230],[930,860],[500,700],[130,700],[640,500]];$('hs').innerHTML=HP.map(p=>`<g transform="translate(${p[0]},${p[1]})"><path d="M-62 0L0 -58L62 0V74H-62Z" fill="#e6e7ea"/><rect x=-15 y=26 width=30 height=48 fill="#1b1c20"/></g>`).join('');
mk('front','k2','hd sh','House to house,<br><span class=or>with his father</span>',C+'top:150px;font-size:146px;line-height:.94;'+SH);
const GN=[['Grandfather','#3a3d45','#fff',K.n+.1],['Father','#c9ccd3','#1b1c20',K.n+.45],['George','#ff9a3c','#1b1c20',K.no+.9]];GN.forEach((r,i)=>mk('front','gn'+i,'hd',r[0],`left:${70+i*70}px;top:${190+i*300}px;width:800px;height:250px;background:${r[1]};color:${r[2]};font-size:170px;line-height:228px;padding-left:44px`));
mk('front','gt','hd sh','Same families, <span class=or>3 doctors</span>',C+'top:1130px;font-size:102px;'+SH);
mk('front','y1','huge sh','1872',C+'top:140px;font-size:400px;'+SH);mk('front','y2','hd sh','On Chorea',C+'top:520px;font-size:170px;color:#ff9a3c;'+SH);
mk('mid','wv','','<svg width=1080 height=520><path id=wp fill=none stroke=#ff9a3c stroke-width=16 stroke-linecap=round stroke-linejoin=round /></svg>','left:0;top:780px');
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
 show('y1',vis(x,K.p+.1,K.mv));show('y2',vis(x,K.p+.5,K.mv));show('y3',vis(x,K.mv,K.fa));const wv=vis(x,K.p+.6,K.fa);show('wv',wv);if(wv){let d='';const am=x<K.mv?mix(20,60,lin(x,K.p,K.mv)):190;for(let i=0;i<=54;i++){const u=i/54,n=Math.sin(i*1.9+x*13)+Math.sin(i*.83-x*17)*.8+Math.sin(i*2.7+x*7.3)*.6;d+=(i?'L':'M')+(60+960*u).toFixed(1)+' '+(260+n*am*.5*Math.sin(u*3.1416)).toFixed(1)}$('wp').setAttribute('d',d)}
 show('tr',vis(x,K.fa,K.d),`translateY(-10px) scale(${.92+.012*(x-K.fa)})`);show('t1',vis(x,K.fa,K.d));NDE.forEach((g,i)=>{const row=ND[i][1]==560?0:ND[i][1]==860?1:2,k=E(x,K.fa+.15+row*.38,.35);g.firstChild.setAttribute('fill',ND[i][2]&&k>.4?'#ff9a3c':'#d5d7dd');g.style.transformOrigin=ND[i][0]+'px '+ND[i][1]+'px';g.style.transform=`scale(${mix(.7,1,k)*(ND[i][2]?1+.12*Math.exp(-Math.max(0,x-K.fa-.3-row*.38)*4)*(k>.4?1:0):1)})`});
 const g=x>=K.d-.02&&x<K.e+.4;$('gl').style.visibility=g?'visible':'hidden';
 if(g){const k=IO(x,K.cag-.7,K.cag+.6),cnt=lin(x,K.rp-.15,K.rp+.7),lit=E(x,K.cag-.1,.3);G.rotation.y=x*.55;for(let i=0;i<BP;i++){const j=i-18,on=j>=0&&j<3+Math.floor(cnt*130)?lit:0;for(let h=0;h<2;h++){const c=LET[((j%3)+3)%3],g0=.44;CO.setRGB(mix(g0,c[0],on),mix(g0+.02,c[1],on),mix(g0+.06,c[2],on));bars.setColorAt(i*2+h,CO)}}bars.instanceColor.needsUpdate=true;
  const y0=(18-BP/2)*DY,cy=x<K.rp?mix(y0+90,y0+6,k):mix(y0+6,y0+190,io(lin(x,K.rp-.05,K.rp+1.6)));orb(V(0,cy,0),14,mix(-14,4,k),x<K.rp?mix(250,95,k):mix(95,300,IO(x,K.rp,K.rp+1.3)),x<K.rp?-90:-40);G.rotation.z=.0;R.render(sc,cam);$('gl').style.opacity=E(x,K.d,.35)*(1-IO(x,K.e,K.e+.3));D.d4.innerHTML=cnt<.999?String(Math.round(mix(3,40,cnt))):'40<span class=or>+</span>'}
 show('scm',.8*vis(x,K.d+.3,K.e));show('d1',vis(x,K.d+.1,K.cag-.3));show('d2',vis(x,K.d+.6,K.cag-.3));show('d3',vis(x,K.cag-.1,K.e,.3),pop(x,K.cag-.1));show('d4',vis(x,K.rp,K.e));show('d5',vis(x,K.rp+.1,K.e));
 exam(x,K.e,K.f,RW);show('f1',vis(x,K.ff,EN,.3),pop(x,K.ff));show('f2',vis(x,K.f+.2,EN));show('kc',vis(x,K.f+.1,EN));HC.forEach((e,i)=>{const k=E(x,K.ff+.1+i*.12,.4);e.style.transform=`scale(${k})`;e.style.opacity=k;e.parentNode.setAttribute('transform',`translate(${165+i*250},190) rotate(${-90+90*k+8*Math.sin(x*1.3+i)})`)});
};
await ready();
