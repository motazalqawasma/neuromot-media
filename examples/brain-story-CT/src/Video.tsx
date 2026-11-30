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
// voice: CT take (2026-11-29 STEP 1), 56.5 s. Times = Scribe word timestamps.
const scenes = [
  {id:'hook', a:0, b:9.35},{id:'air', a:9.35, b:14.95},{id:'houns', a:14.95, b:18.75},{id:'idea', a:18.75, b:24.4},{id:'proto', a:24.4, b:31.8},{id:'oct', a:31.8, b:35.95},{id:'cyst', a:35.95, b:42.65},{id:'nobel', a:42.65, b:45.25},{id:'ask', a:45.25, b:53.8},{id:'end', a:53.8, b:56.55},
];
export const TOTAL = COVER + Math.round(56.55*S);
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

// ---------- scene 1: 1971, no way to see inside a head -> Beatles' record company -> wait for the first try. Picture change every ~2 s.
const Hook = () => {
  const X='hook'; const f=useCurrentFrame();
  const p1=at(X,2.0), p2=at(X,4.8), p3=at(X,8.1);
  return (<AbsoluteFill>
    {f<p1 && <Still src="kf1.jpg" z0={1.25} z1={1.12} dur={p1}/>}
    {f>=p1&&f<p2 && <Sequence from={p1}><ZoomTo src="kf1.jpg" dur={p2-p1} ox="45%" oy="40%" z0={1.1} z1={1.45}/></Sequence>}
    {f>=p2&&f<p3 && <Sequence from={p2}><Still src="kf7.jpg" z0={1.0} z1={1.18} dur={p3-p2}/></Sequence>}
    {f>=p3 && <Sequence from={p3}><Still src="kf2.jpg" z0={1.15} z1={1.05} dur={40}/><XRing/></Sequence>}
    <Shade/>
    {f<p1 && <AbsoluteFill style={{alignItems:'center',paddingTop:230}}><Title size={240}>1971.</Title></AbsoluteFill>}
    {f>=p1&&f<p2 && <AbsoluteFill style={{alignItems:'center',paddingTop:230,gap:14}}>
      <Title size={110} delay={p1}>DOCTORS COULD <span style={{color:C.red}}>NOT</span> SEE</Title>
      {f>=at(X,3.1) && <Title size={110} color={C.orange} delay={at(X,3.1)}>INSIDE A LIVING HEAD</Title>}</AbsoluteFill>}
    {f>=p2&&f<p3 && <AbsoluteFill style={{alignItems:'center',paddingTop:230,gap:16}}>
      <Pill at={p2} bg={C.text} size={60} rot={-2}>THEN THE BEATLES’ RECORD COMPANY…</Pill>
      {f>=at(X,6.38) && <Title size={130} color={C.yellow} delay={at(X,6.38)}>BUILT A MACHINE<br/>THAT COULD</Title>}</AbsoluteFill>}
    {f>=p3 && <AbsoluteFill style={{alignItems:'center',paddingTop:250}}><Pill at={p3} bg={C.red} color="#fff" size={72} rot={-3}>WAIT FOR THE FIRST TRY</Pill></AbsoluteFill>}
  </AbsoluteFill>);
};
// ---------- scene 2: before: AIR pumped into the head (kf5), painful, still a guess
const Air = () => {
  const A='air'; const f=useCurrentFrame();
  return (<AbsoluteFill>
    <ZoomTo src="kf5.jpg" dur={170} ox="50%" oy="42%" z0={1.0} z1={1.35}/><Shade/>
    <AbsoluteFill style={{alignItems:'center',paddingTop:230,gap:20}}>
      <Pill at={2} bg={C.text} size={58} rot={-2}>BEFORE: TO FIND A TUMOUR…</Pill>
      {f>=at(A,11.3) && <Title size={150} color={C.blue} delay={at(A,11.3)}>AIR INTO<br/>THE HEAD</Title>}
    </AbsoluteFill>
    <AbsoluteFill style={{alignItems:'center',paddingTop:1060,gap:24}}>
      {f>=at(A,13.0) && <Stamp at={at(A,13.0)} c={C.red} size={96}>PAINFUL</Stamp>}
      {f>=at(A,14.0) && <Pill at={at(A,14.0)} bg={C.yellow} size={60} rot={2}>…AND STILL A GUESS</Pill>}
    </AbsoluteFill>
  </AbsoluteFill>);
};
// ---------- scene 3: Godfrey Hounsfield, engineer at EMI, the Beatles' label (real photo)
const Houns = () => {
  const H='houns'; const f=useCurrentFrame();
  return (<Cam keys={[[0,1.08,50,45],[16,1,50,45],[110,1.04,50,45]]}><Particles/>
    <AbsoluteFill style={{alignItems:'center',paddingTop:200,gap:20}}>
      <Title size={120} color={C.orange}>GODFREY HOUNSFIELD</Title>
      <Photo src="hounsfield_1996_crop.jpg" w={640} h={700} at={4} rot={-2} label="engineer at EMI" credit="Witness Seminar 1996 · CC BY-SA 4.0 (Wikimedia Commons)" pos="70% 30%"/>
      {f>=at(H,17.6) && <div style={{position:'absolute',top:1180}}><Pill at={at(H,17.6)} bg={C.yellow} size={60} rot={-3}>EMI = THE BEATLES’ LABEL 🎵</Pill></div>}
    </AbsoluteFill></Cam>);
};
// ---------- scene 4: X-ray from many angles (kf2 + ring) -> computer rebuilds it slice by slice (kf3)
const Idea = () => {
  const I='idea'; const f=useCurrentFrame(); const s=at(I,21.8);
  return (<AbsoluteFill>
    {f<s ? <><Still src="kf2.jpg" z0={1.05} z1={1.15} dur={s}/><XRing/><Shade/>
      <AbsoluteFill style={{alignItems:'center',paddingTop:230,gap:16}}>
        <Pill at={2} bg={C.text} size={56} rot={-2}>HIS IDEA:</Pill>
        {f>=at(I,20.0) && <Title size={130} color={C.blue} delay={at(I,20.0)}>X-RAY FROM<br/>MANY ANGLES</Title>}
      </AbsoluteFill></>
    : <Sequence from={s}><ZoomTo src="kf3.jpg" dur={80} ox="50%" oy="45%" z0={1.0} z1={1.22}/><Shade/>
      <AbsoluteFill style={{alignItems:'center',paddingTop:230,gap:16}}>
        <Title size={110}>A COMPUTER REBUILDS IT</Title>
        <Title size={150} color={C.orange} delay={at(I,23.2)-s}>SLICE BY SLICE</Title>
      </AbsoluteFill></Sequence>}
  </AbsoluteFill>);
};
// ---------- scene 5: first prototype on a lathe bed (kf6) -> real prototype + 9 DAYS -> joke
const Proto = () => {
  const P='proto'; const f=useCurrentFrame(); const d=at(P,27.5), j=at(P,30.0);
  return (<AbsoluteFill>
    {f<d && <><ZoomTo src="kf6.jpg" dur={d} ox="45%" oy="62%" z0={1.0} z1={1.3}/><Shade/>
      <AbsoluteFill style={{alignItems:'center',paddingTop:230,gap:16}}>
        <Pill at={2} bg={C.text} size={58} rot={-2}>HIS FIRST PROTOTYPE…</Pill>
        {f>=at(P,26.2) && <Title size={130} color={C.orange} delay={at(P,26.2)}>ON AN OLD<br/>LATHE BED</Title>}
      </AbsoluteFill></>}
    {f>=d&&f<j && <Sequence from={d}><Particles/><AbsoluteFill style={{alignItems:'center',paddingTop:250,gap:30}}>
      <Photo src="ct_prototype_drawing.png" w={820} h={520} at={2} rot={-1.5} label="Hounsfield’s first CT prototype" credit="AlexGustschin · CC BY-SA 4.0 (Wikimedia Commons)" fit="contain"/>
      {f>=at(P,28.6) && <NumCard at={at(P,28.6)-d} num="9 DAYS" unit="for ONE scan" c={C.red}/>}
    </AbsoluteFill></Sequence>}
    {f>=j && <Sequence from={j}><Particles/><AbsoluteFill style={{alignItems:'center',paddingTop:260,gap:30}}>
      <Title size={110}>MY LAPTOP UPDATES<br/><span style={{color:C.yellow}}>FASTER</span></Title>
      <div style={{display:'flex',gap:20,alignItems:'center',marginTop:40}}><NameTag at={2}/><StickDoc pose="shrug" mood="smirk" size={420} delay={0}/><div style={{fontSize:150}}>💻</div></div>
    </AbsoluteFill></Sequence>}
  </AbsoluteFill>);
};
// ---------- scene 6: Oct 1 1971, London (Atkinson Morley Hospital, real photo)
const Oct = () => {
  const O='oct'; const f=useCurrentFrame();
  return (<AbsoluteFill><Particles/>
    <AbsoluteFill style={{alignItems:'center',paddingTop:220,gap:30}}>
      <NumCard at={2} num="OCT 1, 1971" unit="LONDON" c={C.yellow}/>
      {f>=at(O,34.3) && <Photo src="atkinson_morley_1_crop.jpg" w={760} h={520} at={at(O,34.3)} rot={2} label="Atkinson Morley Hospital" credit="Richard Rogerson · CC BY-SA 2.0 (geograph / Wikimedia Commons)" pos="50% 40%"/>}
      {f>=at(O,35.1) && <div style={{position:'absolute',top:1240}}><Pill at={at(O,35.1)} bg={C.red} color="#fff" size={60} rot={-3}>FIRST PATIENT</Pill></div>}
    </AbsoluteFill></AbsoluteFill>);
};
// ---------- scene 7: on screen a round CYST in the frontal lobe (kf4) -> removed just like the picture -> save that name
const Cyst = () => {
  const Y='cyst'; const f=useCurrentFrame(); const c=at(Y,37.2), r=at(Y,39.26), sv=at(Y,41.74);
  const ring=ease(f,c,c+10); const pulse=1+0.08*Math.sin(f/4);
  return (<AbsoluteFill>
    <ZoomTo src="kf4.jpg" dur={r} ox="36%" oy="31%" z0={1.0} z1={1.45}/>
    <AbsoluteFill style={{background:'linear-gradient(180deg, rgba(16,17,21,0) 45%, rgba(16,17,21,.75) 70%, rgba(16,17,21,.85) 100%)'}}/>
    {f>=c && f<sv && <svg width={1080} height={1920} style={{position:'absolute'}}><circle cx={389} cy={595} r={95*pulse} fill="none" stroke={C.red} strokeWidth={10} opacity={ring} strokeDasharray={`${600*ring} 600`}/></svg>}
    <AbsoluteFill style={{alignItems:'center',paddingTop:980,gap:20}}>
      {f<c && <Pill at={2} bg={C.text} size={58} rot={-2}>ON SCREEN…</Pill>}
      {f>=c && f<r && <Title size={120} color={C.red} delay={c}>A ROUND CYST<br/><span style={{color:'#fff',fontSize:90}}>IN THE FRONTAL LOBE</span></Title>}
      {f>=r && f<sv && <Stamp at={r} c={C.green} size={88}>REMOVED…<br/>JUST LIKE THE PICTURE</Stamp>}
      {f>=sv && <><Pill at={sv} bg={C.yellow} size={66}>SAVE THAT NAME</Pill><Title size={140} color={C.orange} delay={sv+3}>HOUNSFIELD</Title></>}
    </AbsoluteFill>
  </AbsoluteFill>);
};
// ---------- scene 8: Nobel Prize 1979
const Nobel = () => (
  <AbsoluteFill>
    <Full src="hounsfield_1996_crop.jpg" dur={80} z0={1.0} z1={1.1} pos="70% 25%" dark={0.62}/><Shade/>
    <AbsoluteFill style={{alignItems:'center',paddingTop:420}}><NumCard at={2} num="NOBEL PRIZE" unit="1979" c={C.yellow}/></AbsoluteFill>
  </AbsoluteFill>);
// ---------- scene 9: share + follow + question
const Ask = () => {
  const A='ask'; const f=useCurrentFrame();
  return (<Cam keys={[[0,1.06,50,45],[20,1,50,45],[at(A,53.8),1.04,50,45]]}>
    <AbsoluteFill style={{alignItems:'center',paddingTop:220,gap:36}}>
      {f<at(A,49.0) ? <><Pill at={2} bg={C.green} color="#fff" size={56}>SEND THIS TO AN ENGINEER FRIEND</Pill>
        {f>=at(A,47.16) && <Pill at={at(A,47.16)} bg={C.text} size={52} rot={-2}>FOLLOW: THE NEXT TOOL IS COMING</Pill>}
        <div style={{display:'flex',gap:20,alignItems:'center',marginTop:60}}><NameTag at={4}/><StickDoc pose="point" mood="smile" size={420} delay={2}/></div></>
      : <><QCard at={at(A,49.0)} q="What changed the world more?" o1="1 = BEATLES" o2="2 = CT SCAN" sub="comment 1 or 2"/>
        <div style={{display:'flex',gap:20,alignItems:'center'}}><NameTag at={at(A,49.4)}/><StickDoc pose="think" mood="flat" size={300} delay={at(A,49.2)}/></div></>}
    </AbsoluteFill>
  </Cam>);
};
// ---------- scene 10: end card -> loop
const End = () => {
  const f=useCurrentFrame();
  return (<AbsoluteFill>
    <Full src="kf1.jpg" dur={90} z0={1} z1={1.08} dark={0.7}/>
    <AbsoluteFill style={{alignItems:'center',paddingTop:230,gap:20}}>
      <Flip at={2}><div style={{fontFamily:HEAD,fontWeight:900,fontSize:190,color:C.text,textShadow:depth('#0B0B0E'),lineHeight:1}}>DR. MOT</div></Flip>
      <Label size={74} color={C.orange} delay={8}>one brain story at a time</Label>
      <StickDoc pose="wave" mood="smile" size={240} delay={10}/>
      <div style={{textAlign:'center',padding:'0 70px',opacity:ease(f,12,22)}}>
        <div style={{fontFamily:BODY,fontWeight:600,fontSize:21,color:C.text}}>Sources: Schulz RA, Stein JA, Pelc NJ. How CT happened: the early development of medical computed tomography. J Med Imaging 2021;8(5):052110 · doi:10.1117/1.JMI.8.5.052110 (CC BY 4.0) · Ambrose J, Hounsfield GN. Br J Radiol 1973;46:148–9 · CT was co-funded by the UK Department of Health</div>
        <div style={{fontFamily:BODY,fontWeight:600,fontSize:19,color:C.mute,marginTop:6}}>Photos: Wikimedia Commons (Hounsfield 1996, CC BY-SA 4.0 · CT prototype, AlexGustschin CC BY-SA 4.0 · Atkinson Morley Hospital, Richard Rogerson CC BY-SA 2.0) · 3D scenes: Gemini</div>
        <div style={{fontFamily:BODY,fontWeight:600,fontSize:21,color:C.yellow,marginTop:6}}>For education, not medical advice</div>
      </div>
    </AbsoluteFill>
  </AbsoluteFill>);
};
const MAP: Record<string, React.FC> = {hook:Hook, air:Air, houns:Houns, idea:Idea, proto:Proto, oct:Oct, cyst:Cyst, nobel:Nobel, ask:Ask, end:End};

// burned-in captions (voice time, s). *word* = yellow key word
const CAPS:[number,number,string][] = [
  [0.1,1.8,'*1971*.'],[2.0,4.6,'Doctors could *NOT* see inside a living head.'],[4.84,6.3,'Then the *Beatles’* record company…'],[6.38,7.9,'built a machine that *could*.'],[8.14,9.2,'Wait for the *first try*.'],
  [9.46,11.1,'Before, to find a tumour…'],[11.14,12.9,'they pumped *AIR* into the head.'],[13.02,14.8,'*Painful*… and still a guess.'],
  [15.06,16.3,'*Godfrey Hounsfield*,'],[16.38,18.7,'engineer at *EMI*, the Beatles’ label.'],[18.86,21.6,'His idea: X-ray the head from *many angles*.'],[21.8,24.3,'A computer rebuilds it, *slice by slice*.'],
  [24.54,27.3,'His first prototype sat on an old *LATHE* bed.'],[27.58,29.9,'One scan took… *9 DAYS*.'],[30.02,31.7,'My laptop updates *faster*.'],
  [31.9,34.2,'*October 1st, 1971*,'],[34.36,35.9,'London. *First patient*.'],[36.22,39.1,'On screen: a round *CYST* in the frontal lobe.'],[39.26,41.6,'Surgeons removed it… just like the *picture*.'],[41.74,42.6,'Save that *name*.'],
  [42.8,45.1,'*Nobel Prize*, 1979.'],[45.38,47.0,'Send this to an *engineer friend*…'],[47.16,48.8,'and follow, the *next tool* is coming.'],
  [49.0,50.5,'What changed the world *more*?'],[50.66,51.9,'*1*, the Beatles…'],[52.12,53.7,'*2*, the CT scanner?'],[53.92,56.3,'*Dr. Mot*, one brain story at a time.'],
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
      {t>=45.25&&t<53.8 ? <Particles/> : null}
      {scenes.map((s,i)=>{const from=Math.round(s.a*S), dur=Math.round((s.b-s.a)*S); const Comp=MAP[s.id];
        return <Sequence key={s.id} from={from} durationInFrames={dur}><SceneTrans dur={dur} first={i===0} last={i===scenes.length-1} soft={i===0}><Comp/></SceneTrans></Sequence>;})}
      <AbsoluteFill style={{opacity:capO}}><Captions/></AbsoluteFill>
      <div style={{position:'absolute',top:56,left:70,fontFamily:HEAD,fontWeight:800,fontSize:40,color:C.mute}}>#NeuroMot</div>
      <div style={{position:'absolute',top:110,left:70,border:`3px solid ${C.orange}`,color:C.orange,fontFamily:HEAD,fontWeight:900,fontSize:32,padding:'2px 14px',borderRadius:10,letterSpacing:1,background:'rgba(26,27,32,.5)'}}>BRAIN STORY #13</div>
      <div style={{position:'absolute',top:50,right:70,background:C.red,color:'#fff',fontFamily:HEAD,fontWeight:800,fontSize:32,padding:'8px 20px',borderRadius:30,letterSpacing:2}}>TRUE CASE · 1971</div>
      <div style={{position:'absolute',bottom:0,left:0,height:14,width:`${((f-COVER)/(TOTAL-COVER))*100}%`,background:`linear-gradient(90deg, ${C.red}, ${C.orange})`}}/>
    </Sequence>
    <CommentBar/>
    <AbsoluteFill style={{opacity:loop}}><Img src={staticFile('cover.png')} style={{width:1080,height:1920}}/></AbsoluteFill>
  </AbsoluteFill>);
};
