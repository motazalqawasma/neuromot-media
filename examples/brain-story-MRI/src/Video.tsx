import React from 'react';
import {AbsoluteFill, Sequence, Audio, Img, OffthreadVideo, staticFile, useCurrentFrame, interpolate, spring, useVideoConfig, Easing, random} from 'remotion';
import '@fontsource/barlow-condensed/700.css';
import '@fontsource/barlow-condensed/800.css';
import '@fontsource/barlow-condensed/900.css';
import '@fontsource/barlow/600.css';
import {StickDoc, Cam} from './Stick';

const C = {bg:'#1A1B20', bg2:'#25262E', card:'#2D2F37', line:'#3A3C45', text:'#F2F2F4', mute:'#9C9EA8', red:'#E0263A', orange:'#F28C28', yellow:'#FFD23F', green:'#2DBE6C', gray:'#7A7D88', blue:'#4FA3FF'};
const HEAD = "'Barlow Condensed', sans-serif";
const BODY = "'Barlow', sans-serif";
const S = 30;
const COVER = 12;
// voice: MRI take 2 (2026-12-02 STEP 1), 52.2 s. Times = ElevenLabs alignment.
const scenes = [
  {id:'hook', a:0, b:7.9},{id:'idea', a:7.9, b:14.95},{id:'magnet', a:14.95, b:20.9},{id:'coil', a:20.9, b:23.85},{id:'student', a:23.85, b:31.2},{id:'save', a:31.2, b:33.3},{id:'nobel', a:33.3, b:39.7},{id:'ads', a:39.7, b:42.45},{id:'ask', a:42.45, b:49.65},{id:'end', a:49.65, b:52.25},
];
export const TOTAL = COVER + Math.round(52.25*S);
const cl = {extrapolateLeft:'clamp' as const, extrapolateRight:'clamp' as const};
const ease = (f:number,a:number,b:number)=>interpolate(f,[a,b],[0,1],{...cl, easing:Easing.out(Easing.cubic)});
const useSpring = (delay:number)=>{const f=useCurrentFrame(); const {fps}=useVideoConfig(); return spring({frame:f-delay,fps,config:{damping:12,mass:0.6}});};
// frame inside a scene for an absolute voice time
const at = (scene:string, sec:number)=>{const s=scenes.find(x=>x.id===scene)!; return Math.round((sec-s.a)*S);};

const depth = (c:string)=>Array.from({length:9},(_,i)=>`${i+1}px ${i+1}px 0 ${c}`).join(',')+', 14px 18px 24px rgba(0,0,0,.55)';
const Title: React.FC<{children:React.ReactNode; color?:string; delay?:number; size?:number}> = ({children,color=C.text,delay=0,size=120}) => {
  const f=useCurrentFrame(); const p=delay<=0?1:ease(f,delay,delay+12);
  return <div style={{fontFamily:HEAD,fontWeight:900,fontSize:size,lineHeight:0.95,color,textTransform:'uppercase',textAlign:'center',opacity:p,
    transform:`perspective(1400px) translateY(${(1-p)*40}px) rotateX(${(1-p)*70}deg)`,textShadow:depth('#0B0B0E')}}>{children}</div>;
};
const Label: React.FC<{children:React.ReactNode; color?:string; delay?:number; size?:number}> = ({children,color=C.mute,delay=0,size=46}) => {
  const f=useCurrentFrame(); const p=ease(f,delay,delay+10);
  return <div style={{fontFamily:HEAD,fontWeight:800,fontSize:size,color,textAlign:'center',opacity:p,letterSpacing:1}}>{children}</div>;
};
const Flip: React.FC<{at:number; children:React.ReactNode; axis?:'X'|'Y'}> = ({at,children,axis='X'}) => {
  const s=useSpring(at); return <div style={{transform:`perspective(1200px) rotate${axis}(${(1-s)*90}deg) scale(${0.6+0.4*s})`,opacity:s>0.02?1:0}}>{children}</div>;
};
const Particles: React.FC = () => {
  const f=useCurrentFrame();
  return (<AbsoluteFill style={{overflow:'hidden'}}>
    {Array.from({length:46},(_,i)=>{const z=random('z'+i); const sp=0.4+z*2.2; const x=random('x'+i)*1080+Math.sin(f/60+i)*20*z;
      const y=((random('y'+i)*2100 - f*sp)%2100+2100)%2100-90; const r=2+z*7;
      return <div key={i} style={{position:'absolute',left:x,top:y,width:r*2,height:r*2,borderRadius:r,background:i%7===0?C.orange:'#C9CDD6',opacity:0.06+z*0.16,filter:`blur(${(1-z)*3}px)`}}/>;})}
  </AbsoluteFill>);
};
const NameTag: React.FC<{at:number}> = ({at}) => {const s=useSpring(at); return (
  <div style={{transform:`scale(${s})`,background:C.text,color:C.bg,fontFamily:HEAD,fontWeight:900,fontSize:40,padding:'4px 18px',borderRadius:10,display:'inline-block',boxShadow:'0 6px 0 #0B0B0E'}}>DR. MOT</div>);};
const Pill: React.FC<{at:number; children:React.ReactNode; bg?:string; color?:string; size?:number; rot?:number}> = ({at,children,bg=C.yellow,color=C.bg,size=52,rot=0}) => {const f=useCurrentFrame(); const p=ease(f,at,at+8); return (
  <div style={{opacity:p,transform:`scale(${0.6+0.4*p}) rotate(${rot}deg)`,background:bg,color,fontFamily:HEAD,fontWeight:900,fontSize:size,padding:'6px 26px',borderRadius:14,display:'inline-block',boxShadow:'0 8px 0 #0B0B0E',whiteSpace:'nowrap'}}>{children}</div>);};
const Stamp: React.FC<{at:number; c?:string; size?:number; children:React.ReactNode}> = ({at,c=C.red,size=120,children}) => {const f=useCurrentFrame(); return (
  <div style={{opacity:ease(f,at,at+6),transform:`scale(${1.5-0.5*ease(f,at,at+8)}) rotate(-5deg)`,border:`10px solid ${c}`,color:c,fontFamily:HEAD,fontWeight:900,fontSize:size,lineHeight:1,padding:'10px 40px',borderRadius:20,background:'rgba(26,27,32,.88)',textAlign:'center'}}>{children}</div>);};
const Row: React.FC<{at:number; c:string; children:React.ReactNode; size?:number}> = ({at,c,children,size=60}) => {const s=useSpring(at); return (
  <div style={{transform:`translateX(${(1-s)*-60}px)`,opacity:s>0.02?1:0,background:C.card,borderLeft:`14px solid ${c}`,borderRadius:16,padding:'12px 28px',fontFamily:HEAD,fontWeight:900,fontSize:size,color:'#fff',boxShadow:'0 8px 0 #0B0B0E'}}>{children}</div>);};
// big number card
const NumCard: React.FC<{at:number; num:string; unit:string; c:string}> = ({at,num,unit,c}) => (
  <Flip at={at}><div style={{background:'rgba(26,27,32,.82)',border:`5px solid ${c}`,borderRadius:28,padding:'14px 44px 18px',textAlign:'center',boxShadow:'0 14px 0 #0B0B0E'}}>
    <div style={{fontFamily:HEAD,fontWeight:900,fontSize:150,lineHeight:0.95,color:c,textShadow:depth('#0B0B0E')}}>{num}</div>
    <div style={{fontFamily:HEAD,fontWeight:900,fontSize:62,color:'#fff',textTransform:'uppercase'}}>{unit}</div>
  </div></Flip>);
// real photo as a tilted print with slow zoom + credit line
const Photo: React.FC<{src:string; w:number; h:number; at:number; rot?:number; label?:string; credit?:string; pos?:string; fit?:'cover'|'contain'}> = ({src,w,h,at,rot=0,label,credit,pos='center',fit='cover'}) => {
  const f=useCurrentFrame(); const p=ease(f,at,at+12); const z=1.02+0.06*ease(f,at,at+150);
  return (<div style={{opacity:p,transform:`perspective(1400px) translateY(${(1-p)*120}px) rotateX(${(1-p)*40}deg) rotate(${rot*p}deg)`,background:'#f4f1ea',padding:'16px 16px 0',borderRadius:6,boxShadow:'0 30px 70px rgba(0,0,0,.6)',width:w}}>
    <div style={{width:w-32,height:h,overflow:'hidden',borderRadius:3,background:fit==='contain'?'#fff':'#111'}}><Img src={staticFile(src)} style={{width:'100%',height:'100%',objectFit:fit,objectPosition:pos,transform:`scale(${z})`}}/></div>
    <div style={{fontFamily:HEAD,fontWeight:900,fontSize:44,color:'#1A1B20',textAlign:'center',padding:'8px 0 0'}}>{label}</div>
    <div style={{fontFamily:BODY,fontWeight:600,fontSize:18,color:'#6b6b6b',textAlign:'center',paddingBottom:10}}>{credit}</div>
  </div>);
};
const QCard: React.FC<{at:number; q:string; o1?:string; o2?:string; sub?:string}> = ({at,q,o1='1 = YES',o2='2 = NOT SURE',sub='comment below'}) => (
  <Flip at={at}><div style={{background:C.card,border:`5px solid ${C.yellow}`,borderRadius:28,padding:'26px 44px',textAlign:'center',boxShadow:'0 14px 0 #0B0B0E'}}>
    <div style={{fontFamily:HEAD,fontWeight:900,fontSize:76,color:C.yellow}}>{q}</div>
    <div style={{display:'flex',gap:22,justifyContent:'center',marginTop:16}}>
      <div style={{fontFamily:HEAD,fontWeight:900,fontSize:70,color:'#fff',background:C.green,padding:'6px 34px',borderRadius:14}}>{o1}</div>
      <div style={{fontFamily:HEAD,fontWeight:900,fontSize:70,color:'#fff',background:C.red,padding:'6px 34px',borderRadius:14}}>{o2}</div>
    </div>
    <div style={{fontFamily:HEAD,fontWeight:800,fontSize:44,color:C.text,marginTop:14}}>{sub}</div>
  </div></Flip>);


const Still: React.FC<{src:string; z0?:number; z1?:number; dur:number; dark?:number}> = ({src,z0=1,z1=1.06,dur,dark=0}) => {
  const f=useCurrentFrame(); const z=interpolate(f,[0,dur],[z0,z1],cl);
  return <AbsoluteFill><Img src={staticFile(src)} style={{width:1080,height:1920,objectFit:'cover',transform:`scale(${z})`}}/>{dark>0 && <AbsoluteFill style={{background:`rgba(16,17,21,${dark})`}}/>}</AbsoluteFill>;
};
const Shade = () => <AbsoluteFill style={{background:'linear-gradient(180deg, rgba(16,17,21,.55) 0%, rgba(16,17,21,0) 26%, rgba(16,17,21,0) 62%, rgba(16,17,21,.55) 100%)'}}/>;
const Fade: React.FC<{a:number; b:number; children:React.ReactNode; style?:React.CSSProperties}> = ({a,b,children,style}) => {
  const f=useCurrentFrame(); if(f<a||f>b) return null;
  return <AbsoluteFill style={{alignItems:'center',paddingTop:230,gap:24,opacity:ease(f,a,a+6)*(1-ease(f,b-6,b)),...style}}>{children}</AbsoluteFill>;
};

const Full: React.FC<{src:string; dur:number; z0?:number; z1?:number; pos?:string; dark?:number}> = ({src,dur,z0=1.05,z1=1.15,pos='center',dark=0.45}) => {
  const f=useCurrentFrame(); const z=interpolate(f,[0,dur],[z0,z1],cl);
  return <AbsoluteFill><Img src={staticFile(src)} style={{width:1080,height:1920,objectFit:'cover',objectPosition:pos,transform:`scale(${z})`,filter:'grayscale(.3)'}}/><AbsoluteFill style={{background:`rgba(16,17,21,${dark})`}}/></AbsoluteFill>;
};

// ---------- CT helpers: rotating X-ray source on a ring around the glass head (kf2), cyst ring (kf4)
const XRing: React.FC<{cy?:number; rx?:number; ry?:number}> = ({cy=880, rx=470, ry=70}) => {
  const f=useCurrentFrame(); const a=f/9;
  const sx=540+rx*Math.cos(a), sy=cy+ry*Math.sin(a);
  const dx=540-rx*Math.cos(a), dy=cy-ry*Math.sin(a);
  return (<AbsoluteFill><svg width={1080} height={1920} style={{position:'absolute'}}>
    <defs><filter id="xg"><feGaussianBlur stdDeviation="8"/></filter></defs>
    <ellipse cx={540} cy={cy} rx={rx} ry={ry} fill="none" stroke="#9FD3FF" strokeWidth={6} opacity={0.6}/>
    {[-0.18,-0.09,0,0.09,0.18].map((o,i)=><line key={i} x1={sx} y1={sy} x2={540-rx*Math.cos(a+o)} y2={cy-ry*Math.sin(a+o)} stroke="#CFEAFF" strokeWidth={3} opacity={0.55}/>)}
    <circle cx={sx} cy={sy} r={30} fill="#BDE3FF" filter="url(#xg)"/><circle cx={sx} cy={sy} r={12} fill="#fff"/>
    <rect x={dx-34} y={dy-14} width={68} height={28} rx={8} fill="#F28C28" opacity={0.9}/>
  </svg></AbsoluteFill>);
};
const ZoomTo: React.FC<{src:string; dur:number; ox:string; oy:string; z0:number; z1:number; dark?:number}> = ({src,dur,ox,oy,z0,z1,dark=0}) => {
  const f=useCurrentFrame(); const z=interpolate(f,[0,dur],[z0,z1],{...cl, easing:Easing.inOut(Easing.cubic)});
  return <AbsoluteFill><Img src={staticFile(src)} style={{width:1080,height:1920,objectFit:'cover',transform:`scale(${z})`,transformOrigin:`${ox} ${oy}`}}/>{dark>0 && <AbsoluteFill style={{background:`rgba(16,17,21,${dark})`}}/>}</AbsoluteFill>;
};


// ---------- scene 1: the twist in second 1: 5 HOURS + NO NOBEL
const Hook = () => {
  const X='hook'; const f=useCurrentFrame();
  const p1=at(X,4.1), p2=at(X,6.8);
  return (<AbsoluteFill>
    {f<p1 && <ZoomTo src="kf1.jpg" dur={p1} ox="40%" oy="52%" z0={1.0} z1={1.3}/>}
    {f>=p1&&f<p2 && <Sequence from={p1}><Still src="kf2.jpg" z0={1.15} z1={1.03} dur={p2-p1}/></Sequence>}
    {f>=p2 && <Sequence from={p2}><ZoomTo src="kf1.jpg" dur={40} ox="40%" oy="52%" z0={1.3} z1={1.6}/></Sequence>}
    <Shade/>
    {f<p1 && <AbsoluteFill style={{alignItems:'center',paddingTop:230,gap:18}}>
      <Pill at={0} bg={C.text} size={58} rot={-2}>THE FIRST FULL-BODY MRI</Pill>
      <Title size={250} color={C.yellow}>5 HOURS</Title>
      {f>=at(X,2.0) && <Label size={64} color="#fff" delay={at(X,2.0)}>for ONE picture</Label>}</AbsoluteFill>}
    {f>=p1&&f<p2 && <AbsoluteFill style={{alignItems:'center',paddingTop:230,gap:30}}>
      <Title size={110} delay={p1}>THE MAN WHO BUILT IT…</Title>
      {f>=at(X,5.2) && <Stamp at={at(X,5.2)} c={C.red} size={150}>NO NOBEL</Stamp>}</AbsoluteFill>}
    {f>=p2 && <AbsoluteFill style={{alignItems:'center',paddingTop:250}}><Pill at={p2} bg={C.red} color="#fff" size={72} rot={-3}>WAIT FOR THE REASON</Pill></AbsoluteFill>}
  </AbsoluteFill>);
};
// ---------- scene 2: 1971, Damadian (real photo), tumours send back a longer signal (kf3)
const Idea = () => {
  const I='idea'; const f=useCurrentFrame(); const d=at(I,9.4), t=at(I,11.7);
  return (<AbsoluteFill>
    {f<d && <><Still src="kf3.jpg" z0={1.2} z1={1.1} dur={d} dark={0.2}/><Shade/><AbsoluteFill style={{alignItems:'center',paddingTop:250}}><Title size={240}>1971.</Title></AbsoluteFill></>}
    {f>=d&&f<t && <Sequence from={d}><Particles/><AbsoluteFill style={{alignItems:'center',paddingTop:210,gap:20}}>
      <Title size={110} color={C.orange}>RAYMOND DAMADIAN</Title>
      <Photo src="damadian_2009.jpg" w={600} h={680} at={2} rot={-2} label="a New York doctor" credit="Madkennyboy · CC BY-SA 3.0 (Wikimedia Commons), 2009" pos="50% 25%"/>
    </AbsoluteFill></Sequence>}
    {f>=t && <Sequence from={t}><ZoomTo src="kf3.jpg" dur={100} ox="50%" oy="48%" z0={1.0} z1={1.4}/><Shade/>
      <AbsoluteFill style={{alignItems:'center',paddingTop:230,gap:16}}>
        <Pill at={0} bg={C.text} size={58} rot={-2}>HE FOUND: TUMOURS SEND BACK…</Pill>
        {f>=at(I,13.4) && <Title size={140} color={C.orange} delay={at(I,13.4)-t}>A LONGER<br/>SIGNAL</Title>}
      </AbsoluteFill></Sequence>}
  </AbsoluteFill>);
};
// ---------- scene 3: homemade magnet INDOMITABLE (kf4) -> he went in first -> NO SIGNAL (kf6)
const Magnet = () => {
  const M='magnet'; const f=useCurrentFrame(); const n=at(M,19.9);
  return (<AbsoluteFill>
    {f<n ? <><ZoomTo src="kf4.jpg" dur={n} ox="50%" oy="40%" z0={1.0} z1={1.3}/><Shade/>
      <AbsoluteFill style={{alignItems:'center',paddingTop:230,gap:16}}>
        <Pill at={2} bg={C.text} size={58} rot={-2}>A HOMEMADE MAGNET CALLED…</Pill>
        {f>=at(M,17.6) && <Title size={150} color={C.orange} delay={at(M,17.6)}>INDOMITABLE</Title>}
      </AbsoluteFill>
      {f>=at(M,18.7) && <AbsoluteFill style={{alignItems:'center',paddingTop:1080}}><Pill at={at(M,18.7)} bg={C.yellow} size={66} rot={2}>HE WENT IN FIRST</Pill></AbsoluteFill>}</>
    : <Sequence from={n}><ZoomTo src="kf6.jpg" dur={40} ox="38%" oy="36%" z0={1.0} z1={1.25}/><Shade/>
      <AbsoluteFill style={{alignItems:'center',paddingTop:1000}}><Stamp at={0} c={C.red} size={120}>NO SIGNAL</Stamp></AbsoluteFill></Sequence>}
  </AbsoluteFill>);
};
// ---------- scene 4: too big for the coil (kf5) -> Relatable. (Dr. Mot)
const Coil = () => {
  const K='coil'; const f=useCurrentFrame(); const j=at(K,22.95);
  return (<AbsoluteFill>
    {f<j ? <><ZoomTo src="kf5.jpg" dur={j} ox="50%" oy="45%" z0={1.0} z1={1.2}/><Shade/>
      <AbsoluteFill style={{alignItems:'center',paddingTop:230,gap:16}}>
        <Label size={56} color="#fff">they thought he was…</Label>
        <Title size={150} color={C.yellow} delay={at(K,21.7)}>TOO BIG<br/>FOR THE COIL</Title></AbsoluteFill></>
    : <Sequence from={j}><Particles/><AbsoluteFill style={{alignItems:'center',paddingTop:300,gap:30}}>
      <Title size={170} color={C.yellow}>RELATABLE.</Title>
      <div style={{display:'flex',gap:20,alignItems:'center',marginTop:30}}><NameTag at={2}/><StickDoc pose="shrug" mood="smirk" size={420} delay={0}/></div>
    </AbsoluteFill></Sequence>}
  </AbsoluteFill>);
};
// ---------- scene 5: his student went in -> July 3 1977 -> almost 5 hours -> one picture of his chest (kf7)
const Student = () => {
  const T='student'; const f=useCurrentFrame(); const d=at(T,25.15), c=at(T,29.4);
  return (<AbsoluteFill>
    {f<d && <><ZoomTo src="kf1.jpg" dur={d} ox="40%" oy="52%" z0={1.1} z1={1.3}/><Shade/>
      <AbsoluteFill style={{alignItems:'center',paddingTop:250}}><Title size={140} color={C.orange}>HIS STUDENT<br/>WENT IN</Title></AbsoluteFill></>}
    {f>=d&&f<c && <Sequence from={d}><Particles/><AbsoluteFill style={{alignItems:'center',paddingTop:250,gap:40}}>
      <NumCard at={0} num="JULY 3, 1977" unit="the first full-body scan" c={C.yellow}/>
      {f>=at(T,27.5) && <NumCard at={at(T,27.5)-d} num="≈ 5 HOURS" unit="later…" c={C.red}/>}
    </AbsoluteFill></Sequence>}
    {f>=c && <Sequence from={c}><ZoomTo src="kf7.jpg" dur={60} ox="50%" oy="50%" z0={1.25} z1={1.05}/><Shade/>
      <AbsoluteFill style={{alignItems:'center',paddingTop:230}}><Title size={120}>ONE PICTURE<br/><span style={{color:C.blue}}>OF HIS CHEST</span></Title></AbsoluteFill></Sequence>}
  </AbsoluteFill>);
};
// ---------- scene 6: save that word + Damadian's patent drawing (real, public domain)
const Save = () => (
  <AbsoluteFill><Particles/>
    <AbsoluteFill style={{alignItems:'center',paddingTop:220,gap:26}}>
      <Pill at={0} bg={C.yellow} size={66}>SAVE THAT WORD</Pill>
      <Title size={150} color={C.orange} delay={at('save',32.3)}>INDOMITABLE</Title>
      <Photo src="damadian_patent_drawing.jpg" w={860} h={520} at={4} rot={-1.5} label="Damadian’s patent drawing (1974)" credit="US patent 3,789,832 · public domain (Wikimedia Commons)" fit="contain"/>
    </AbsoluteFill>
  </AbsoluteFill>);
// ---------- scene 7: 2003 Nobel -> Lauterbur + Mansfield (real photos) -> NOT DAMADIAN
const Nobel = () => {
  const N='nobel'; const f=useCurrentFrame(); const p=at(N,34.6), no=at(N,38.6);
  return (<AbsoluteFill><Particles/>
    {f<p && <AbsoluteFill style={{alignItems:'center',paddingTop:420}}><NumCard at={0} num="2003" unit="Nobel Prize goes to…" c={C.yellow}/></AbsoluteFill>}
    {f>=p&&f<no && <Sequence from={p}><AbsoluteFill style={{alignItems:'center',paddingTop:220,gap:26}}>
      <div style={{display:'flex',gap:24,alignItems:'flex-start'}}>
        <Photo src="lauterbur_chalkboard_crop.jpg" w={520} h={560} at={2} rot={-2} label="Paul Lauterbur" credit="Stony Brook Univ. · no restrictions (Commons)" pos="12% 30%"/>
        <Photo src="mansfield_leipzig_2006.jpg" w={420} h={500} at={at(N,36.1)-p} rot={2} label="Peter Mansfield" credit="Prolineserver · GFDL 1.2 (Commons)"/>
      </div>
      {f>=at(N,37.0) && <Pill at={at(N,37.0)-p} bg={C.blue} color="#fff" size={64} rot={-2}>FOR SHARP, FAST PICTURES</Pill>}
    </AbsoluteFill></Sequence>}
    {f>=no && <Sequence from={no}><Full src="damadian_2009.jpg" dur={40} z0={1.0} z1={1.08} pos="50% 25%" dark={0.55}/><Shade/>
      <AbsoluteFill style={{alignItems:'center',paddingTop:900}}><Stamp at={0} c={C.red} size={130}>NOT DAMADIAN</Stamp></AbsoluteFill></Sequence>}
  </AbsoluteFill>);
};
// ---------- scene 8: full-page newspaper ads
const Ads = () => (
  <AbsoluteFill>
    <Full src="damadian_2009.jpg" dur={90} z0={1.08} z1={1.16} pos="50% 25%" dark={0.72}/><Shade/>
    <AbsoluteFill style={{alignItems:'center',paddingTop:250,gap:30}}>
      <Pill at={0} bg={C.text} size={58} rot={-2}>HIS COMPANY BOUGHT…</Pill>
      <Title size={140} color={C.yellow} delay={at('ads',40.5)}>FULL-PAGE<br/>NEWSPAPER ADS</Title>
      <Flip at={at('ads',41.3)}><div style={{background:'#f4f1ea',color:'#1A1B20',fontFamily:"Georgia, serif",fontWeight:700,fontSize:52,padding:'22px 36px',borderRadius:6,textAlign:'center',transform:'rotate(-2deg)',boxShadow:'0 20px 50px rgba(0,0,0,.6)',maxWidth:820}}>“The Shameful Wrong<br/>That Must Be Righted”<div style={{fontFamily:BODY,fontSize:22,color:'#666',marginTop:8}}>ad headline, 2003 (NYT, Washington Post)</div></div></Flip>
    </AbsoluteFill>
  </AbsoluteFill>);
// ---------- scene 9: share + question
const Ask = () => {
  const A='ask'; const f=useCurrentFrame(); const q=at(A,44.7);
  return (<Cam keys={[[0,1.06,50,45],[20,1,50,45],[at(A,49.6),1.04,50,45]]}>
    <AbsoluteFill style={{alignItems:'center',paddingTop:220,gap:36}}>
      {f<q ? <><Pill at={2} bg={C.green} color="#fff" size={46}>SEND THIS TO THE FRIEND WHO NEVER GETS CREDIT</Pill>
        <div style={{display:'flex',gap:20,alignItems:'center',marginTop:60}}><NameTag at={4}/><StickDoc pose="point" mood="smile" size={420} delay={2}/></div></>
      : <><QCard at={q} q="Who deserves it more?" o1="1 = FIRST IDEA" o2="2 = MADE IT WORK" sub="comment 1 or 2"/>
        <div style={{display:'flex',gap:20,alignItems:'center'}}><NameTag at={q+6}/><StickDoc pose="think" mood="flat" size={300} delay={q+4}/></div></>}
    </AbsoluteFill>
  </Cam>);
};
// ---------- scene 10: end card -> loop
const End = () => {
  const f=useCurrentFrame();
  return (<AbsoluteFill>
    <Full src="kf1.jpg" dur={80} z0={1} z1={1.08} dark={0.7}/>
    <AbsoluteFill style={{alignItems:'center',paddingTop:230,gap:18}}>
      <Flip at={2}><div style={{fontFamily:HEAD,fontWeight:900,fontSize:190,color:C.text,textShadow:depth('#0B0B0E'),lineHeight:1}}>DR. MOT</div></Flip>
      <Label size={74} color={C.orange} delay={8}>one brain story at a time</Label>
      <Pill at={10} bg={C.text} size={46} rot={-2}>NEXT: THE NEXT TOOL · FOLLOW</Pill>
      <StickDoc pose="wave" mood="smile" size={220} delay={10}/>
      <div style={{textAlign:'center',padding:'0 70px',opacity:ease(f,12,22)}}>
        <div style={{fontFamily:BODY,fontWeight:600,fontSize:21,color:C.text}}>Sources: Damadian R. Tumor detection by nuclear magnetic resonance. Science 1971;171(3976):1151–3 · doi:10.1126/science.171.3976.1151 · Smithsonian Magazine, “The Indomitable MRI” · Nobel Prize in Physiology or Medicine 2003 (nobelprize.org) · AuntMinnie / CBS News on the 2003 ads</div>
        <div style={{fontFamily:BODY,fontWeight:600,fontSize:19,color:C.mute,marginTop:6}}>Images: Wikimedia Commons (Damadian, Madkennyboy CC BY-SA 3.0 · patent drawing, public domain · Lauterbur, Stony Brook Univ., no restrictions · Mansfield, Prolineserver GFDL 1.2) · 3D scenes: Gemini</div>
        <div style={{fontFamily:BODY,fontWeight:600,fontSize:21,color:C.yellow,marginTop:6}}>For education, not medical advice</div>
      </div>
    </AbsoluteFill>
  </AbsoluteFill>);
};
const MAP: Record<string, React.FC> = {hook:Hook, idea:Idea, magnet:Magnet, coil:Coil, student:Student, save:Save, nobel:Nobel, ads:Ads, ask:Ask, end:End};

// burned-in captions (voice time, s). *word* = yellow key word
const CAPS:[number,number,string][] = [
  [0.13,1.7,'The first full-body *MRI*'],[1.76,3.9,'took almost *5 HOURS*…'],[4.12,6.6,'and the man who built it never got the *NOBEL*.'],[6.84,7.8,'Wait for the *reason*.'],
  [8.0,9.3,'In *1971*,'],[9.48,11.6,'Raymond *Damadian*, a New York doctor,'],[11.76,14.8,'found that tumours send back a *LONGER* magnetic signal.'],
  [15.04,16.9,'So his team built a *homemade* magnet'],[16.96,18.5,'called… *INDOMITABLE*.'],[18.72,19.9,'He went in *first*.'],[20.0,20.8,'No *signal*.'],[20.96,22.8,'They thought he was too *BIG* for the coil.'],[23.0,23.8,'*Relatable*.'],
  [23.9,25.1,'His *student* went in.'],[25.2,27.4,'*July 3, 1977*…'],[27.56,29.3,'almost *5 hours* later…'],[29.44,31.1,'one picture of his *CHEST*.'],[31.32,33.2,'Save that word: *Indomitable*.'],
  [33.43,34.5,'*2003*.'],[34.6,36.8,'The Nobel goes to *Lauterbur* and *Mansfield*,'],[36.88,38.5,'for *SHARP*, fast pictures.'],[38.64,39.6,'Not *Damadian*.'],[39.76,42.3,'His company bought full-page *newspaper ads*.'],
  [42.53,44.6,'Send this to the friend who never gets *credit*.'],[44.76,45.9,'Who deserves it *more*?'],[46.08,47.7,'*1*, the FIRST idea…'],[47.88,49.6,'*2*, the one who made it *WORK*?'],[49.76,52.1,'*Dr. Mot*, one brain story at a time.'],
];
const SceneTrans: React.FC<{dur:number; first?:boolean; last?:boolean; soft?:boolean; children:React.ReactNode}> = ({dur, first, last, soft, children}) => {
  const f=useCurrentFrame();
  if(soft) return <AbsoluteFill>{children}</AbsoluteFill>;
  const inP=first?1:interpolate(f,[0,10],[0,1],{...cl, easing:Easing.bezier(0.16,1,0.3,1)}), outP=last?0:ease(f,dur-6,dur);
  return <AbsoluteFill style={{opacity:Math.min(inP,1-outP), overflow:'hidden',
    transform:`perspective(2000px) translateX(${(1-inP)*160}px) rotateY(${(1-inP)*-22}deg) scale(${1-0.06*outP})`}}>{children}</AbsoluteFill>;
};
const Captions: React.FC = () => {
  const f=useCurrentFrame(); const t=f/S; const {fps}=useVideoConfig();
  const i=CAPS.findIndex(([a,b])=>t>=a-0.05&&t<=b+0.2); if(i<0) return null;
  const [a,b,txt]=CAPS[i]; const words=txt.split(' ');
  const shown=Math.max(1,Math.ceil(words.length*Math.min(1,(t-a)/Math.max(0.3,(b-a)*0.85))));
  const pop=spring({frame:f-Math.round(a*S),fps,config:{damping:11,mass:0.5}});
  return (<div style={{position:'absolute',left:60,right:60,top:1420,display:'flex',flexWrap:'wrap',justifyContent:'center',gap:'0 18px',transform:`scale(${0.85+0.15*pop})`}}>
    {(()=>{let on=false; return words.map((w,j)=>{const st=w.replace(/^[“"]/,'').startsWith('*'); if(st) on=true; const key=on; if(w.replace(/[.,…?!:”"]+$/,'').endsWith('*')) on=false; const clean=w.replace(/\*/g,''); return (
      <span key={j} style={{fontFamily:HEAD,fontWeight:900,fontSize:74,lineHeight:1.08,textTransform:'uppercase',color:key?C.yellow:'#fff',
        WebkitTextStroke:'12px #000',paintOrder:'stroke fill',opacity:j<shown?1:0,transform:`translateY(${j===shown-1?-4:0}px)`}}>{clean}</span>);});})()}
  </div>);
};
const CommentBar: React.FC = () => {
  const f=useCurrentFrame(); const t=(f-COVER)/S; if(t<20||t>25) return null;
  const o=Math.min(ease(f,COVER+20*S,COVER+20*S+8), 1-ease(f,COVER+25*S-8,COVER+25*S));
  return <div style={{position:'absolute',top:1300,left:0,right:0,display:'flex',justifyContent:'center',opacity:o}}>
    <div style={{background:'rgba(26,27,32,.88)',border:`3px solid ${C.yellow}`,borderRadius:30,padding:'6px 26px',fontFamily:HEAD,fontWeight:800,fontSize:40,color:C.yellow}}>💬 Comment 1 or 2 at the end</div></div>;
};
export const Video: React.FC = () => {
  const f=useCurrentFrame(); const t=(f-COVER)/S;
  const loop=interpolate(f,[TOTAL-9,TOTAL-2],[0,1],cl);
  const capO=1-interpolate(f,[TOTAL-14,TOTAL-9],[0,1],cl);
  return (<AbsoluteFill style={{background:`radial-gradient(circle at 50% 40%, ${C.bg2} 0%, ${C.bg} 70%)`}}>
    <Sequence from={0} durationInFrames={COVER}><Img src={staticFile('cover.png')} style={{width:1080,height:1920}}/></Sequence>
    <Sequence from={COVER}>
      <Audio src={staticFile('voice.mp3')}/>
      <Audio src={staticFile('sfx.wav')} volume={0.35}/>
      {t>=42.45&&t<49.65 ? <Particles/> : null}
      {scenes.map((s,i)=>{const from=Math.round(s.a*S), dur=Math.round((s.b-s.a)*S); const Comp=MAP[s.id];
        return <Sequence key={s.id} from={from} durationInFrames={dur}><SceneTrans dur={dur} first={i===0} last={i===scenes.length-1} soft={i===0}><Comp/></SceneTrans></Sequence>;})}
      <AbsoluteFill style={{opacity:capO}}><Captions/></AbsoluteFill>
      <div style={{position:'absolute',top:56,left:70,fontFamily:HEAD,fontWeight:800,fontSize:40,color:C.mute}}>#NeuroMot</div>
      <div style={{position:'absolute',top:110,left:70,border:`3px solid ${C.orange}`,color:C.orange,fontFamily:HEAD,fontWeight:900,fontSize:32,padding:'2px 14px',borderRadius:10,letterSpacing:1,background:'rgba(26,27,32,.5)'}}>BRAIN STORY #14</div>
      <div style={{position:'absolute',top:50,right:70,background:C.red,color:'#fff',fontFamily:HEAD,fontWeight:800,fontSize:32,padding:'8px 20px',borderRadius:30,letterSpacing:2}}>TRUE CASE · 1977</div>
      <div style={{position:'absolute',bottom:0,left:0,height:14,width:`${((f-COVER)/(TOTAL-COVER))*100}%`,background:`linear-gradient(90deg, ${C.red}, ${C.orange})`}}/>
    </Sequence>
    <CommentBar/>
    <AbsoluteFill style={{opacity:loop}}><Img src={staticFile('cover.png')} style={{width:1080,height:1920}}/></AbsoluteFill>
  </AbsoluteFill>);
};
