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
// voice: take 2 (2026-11-27 STEP 1), 54.9 s. Times = ElevenLabs Scribe word timestamps.
const scenes = [
  {id:'hook', a:0, b:9.95},{id:'cushing', a:9.95, b:16.95},{id:'lab', a:16.95, b:22.45},{id:'oct', a:22.45, b:33.65},{id:'physics', a:33.65, b:39.85},{id:'bovie', a:39.85, b:44.3},{id:'ask', a:44.3, b:52.2},{id:'end', a:52.2, b:54.95},
];
export const TOTAL = COVER + Math.round(54.95*S);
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


// ---------- Remotion graphics (no Gemini this time): brain that bleeds, electric tip that seals, $1 coin
const Brain: React.FC<{bleed?:number; seal?:number; z?:number; tumour?:number}> = ({bleed=0, seal=0, z=1, tumour=0}) => {
  const f=useCurrentFrame();
  const drops = Array.from({length:14},(_,i)=>{const x=330+random('dx'+i)*420; const sp=3+random('ds'+i)*5; const ph=random('dp'+i)*200; const y=((f*sp+ph)%520); return {x,y,r:9+random('dr'+i)*9};});
  const sulci = ['M300 560 C380 500 460 620 540 540 S700 520 760 600','M260 700 C360 650 420 760 520 700 S680 660 800 740','M300 840 C400 800 470 900 560 840 S720 820 780 880','M380 470 C420 560 400 640 450 700','M640 470 C600 560 650 640 610 720','M540 420 L540 960'];
  const vessels = ['M540 960 C520 860 470 800 420 720 S360 600 340 520','M540 960 C560 860 620 790 660 700 S720 600 740 520','M420 720 C460 690 500 690 520 650','M660 700 C620 680 590 650 580 610'];
  const glow = 0.5+0.5*Math.sin(f/5);
  return (<AbsoluteFill style={{transform:`scale(${z})`}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute',top:0}}>
      <defs>
        <radialGradient id="bg1" cx="50%" cy="45%" r="60%"><stop offset="0%" stopColor="#3A3C47"/><stop offset="100%" stopColor="#1A1B20"/></radialGradient>
        <radialGradient id="br" cx="45%" cy="40%" r="65%"><stop offset="0%" stopColor="#B9BCC6"/><stop offset="70%" stopColor="#6E717C"/><stop offset="100%" stopColor="#3E4049"/></radialGradient>
        <filter id="gl"><feGaussianBlur stdDeviation="10"/></filter>
      </defs>
      <rect width={1080} height={1920} fill="url(#bg1)"/>
      <g transform="translate(0,260)">
        <ellipse cx={540} cy={690} rx={330} ry={300} fill="url(#br)" stroke="#2A2B31" strokeWidth={8}/>
        {sulci.map((d,i)=><path key={i} d={d} fill="none" stroke="#4A4C56" strokeWidth={10} strokeLinecap="round" opacity={0.8}/>)}
        {vessels.map((d,i)=><path key={i} d={d} fill="none" stroke={seal>0.5?'#7A2630':'#C21F33'} strokeWidth={i<2?14:8} strokeLinecap="round"/>)}
        {tumour>0 && <circle cx={650} cy={620} r={60*tumour} fill="#8E8A80" stroke="#5B574F" strokeWidth={6} opacity={tumour}/>}
        {bleed>0 && <ellipse cx={520} cy={760} rx={60+260*bleed*(1-seal)} ry={40+170*bleed*(1-seal)} fill="#B3122A" opacity={0.85*(1-seal)}/>}
        {bleed>0 && seal<0.5 && drops.map((d,i)=><circle key={i} cx={d.x} cy={360+d.y} r={d.r} fill="#D41B34" opacity={bleed}/>)}
        {seal>0 && <g opacity={Math.min(1,seal*2)}>
          <rect x={560} y={240} width={34} height={420} rx={14} fill="#C9CCD4" transform="rotate(28 577 660)"/>
          <circle cx={520} cy={700} r={70+20*glow} fill="#9FD3FF" opacity={0.55} filter="url(#gl)"/>
          <polyline points={`520,700 ${505+10*glow},680 530,660 ${510-8*glow},640 535,620`} fill="none" stroke="#EAF6FF" strokeWidth={8}/>
        </g>}
      </g>
    </svg>
  </AbsoluteFill>);
};
const Coin: React.FC<{at:number; size?:number}> = ({at,size=380}) => {
  const f=useCurrentFrame(); const s=useSpring(at); const turn=Math.cos((f-at)/14);
  return <div style={{width:size,height:size,borderRadius:'50%',background:'radial-gradient(circle at 35% 30%, #F6E7A8 0%, #E0B84A 45%, #9C7A22 100%)',border:'10px solid #7A5C14',boxShadow:'0 30px 70px rgba(0,0,0,.8), inset 0 0 30px rgba(0,0,0,.35)',display:'flex',alignItems:'center',justifyContent:'center',transform:`scale(${s}) scaleX(${0.35+0.65*Math.abs(turn)})`}}>
    <div style={{fontFamily:HEAD,fontWeight:900,fontSize:size*0.55,color:'#5A420C'}}>$1</div></div>;
};
const Full: React.FC<{src:string; dur:number; z0?:number; z1?:number; pos?:string; dark?:number}> = ({src,dur,z0=1.05,z1=1.15,pos='center',dark=0.45}) => {
  const f=useCurrentFrame(); const z=interpolate(f,[0,dur],[z0,z1],cl);
  return <AbsoluteFill><Img src={staticFile(src)} style={{width:1080,height:1920,objectFit:'cover',objectPosition:pos,transform:`scale(${z})`,filter:'grayscale(.3)'}}/><AbsoluteFill style={{background:`rgba(16,17,21,${dark})`}}/></AbsoluteFill>;
};

// ---------- scene 1: 1926, BLOOD, electric knife, $1. Picture change every ~2 s.
const Hook = () => {
  const X='hook'; const f=useCurrentFrame();
  const p1=at(X,2.0), p2=at(X,4.72), p3=at(X,7.08);
  return (<AbsoluteFill>
    {f<p2 && <Brain bleed={interpolate(f,[0,p2],[0.25,1],cl)} z={interpolate(f,[0,p2],[1,1.25],cl)}/>}
    {f>=p2&&f<p3 && <Sequence from={p2}><Full src="bovie_unit_02.jpg" dur={p3-p2} z0={1.25} z1={1.05} dark={0.4}/></Sequence>}
    {f>=p3 && <Particles/>}
    <Shade/>
    {f<p1 && <AbsoluteFill style={{alignItems:'center',paddingTop:230,gap:10}}>
      <Title size={210}>1926.</Title><Title size={130} color={C.red} delay={3}>ENEMY: BLOOD</Title></AbsoluteFill>}
    {f>=p1&&f<p2 && <AbsoluteFill style={{alignItems:'center',paddingTop:230,gap:16}}>
      <Pill at={p1} bg={C.text} size={58} rot={-2}>BRAIN SURGERY’S BIG ENEMY</Pill>
      {f>=at(X,3.76) && <Title size={220} color={C.red} delay={at(X,3.76)}>BLOOD</Title>}</AbsoluteFill>}
    {f>=p2&&f<p3 && <AbsoluteFill style={{alignItems:'center',paddingTop:230,gap:16}}>
      <Pill at={p2} bg={C.blue} color="#fff" size={58} rot={-2}>A PHYSICIST BUILT…</Pill>
      {f>=at(X,6.08) && <Title size={140} color={C.yellow} delay={at(X,6.08)}>AN ELECTRIC KNIFE</Title>}</AbsoluteFill>}
    {f>=p3 && <AbsoluteFill style={{alignItems:'center',paddingTop:230,gap:30}}>
      <Title size={130} color={C.text} delay={p3}>SOLD FOR…</Title>
      {f>=at(X,8.0) && <Coin at={at(X,8.0)}/>}
      {f>=at(X,9.16) && <Pill at={at(X,9.16)} bg={C.red} color="#fff" size={64} rot={-3}>WAIT FOR IT</Pill>}
    </AbsoluteFill>}
  </AbsoluteFill>);
};
// ---------- scene 2: Harvey Cushing (real photo) -> cut the brain, it bleeds -> inoperable
const Cushing = () => {
  const K='cushing'; const f=useCurrentFrame(); const cut=at(K,12.92);
  return (<AbsoluteFill>
    {f<cut ? <Cam keys={[[0,1.08,50,45],[16,1,50,45],[cut,1.04,50,45]]}>
      <AbsoluteFill style={{alignItems:'center',paddingTop:200,gap:18}}>
        <Title size={130} color={C.orange}>HARVEY CUSHING</Title>
        <Photo src="cushing_portrait.jpg" w={700} h={720} at={4} rot={-2} label="father of neurosurgery" credit="Harvey Cushing · public domain (Wikimedia Commons)" pos="50% 25%"/>
      </AbsoluteFill></Cam>
    : <><Brain bleed={interpolate(f,[cut,cut+40],[0.2,1],cl)} z={1.1}/><Shade/>
      <AbsoluteFill style={{alignItems:'center',paddingTop:230,gap:30}}>
        <Title size={140}>CUT THE BRAIN…</Title>
        {f>=at(K,14.16) && <Title size={170} color={C.red} delay={at(K,14.16)}>IT BLEEDS</Title>}
        {f>=at(K,15.6) && <div style={{marginTop:20}}><Stamp at={at(K,15.6)} c={C.yellow} size={100}>“INOPERABLE”</Stamp></div>}
      </AbsoluteFill></>}
  </AbsoluteFill>);
};
// ---------- scene 3: Harvard lab, William Bovie, physicist. Could electricity stop it?
const Lab = () => {
  const L='lab'; const f=useCurrentFrame(); const q=at(L,20.72);
  return (<AbsoluteFill>
    {f<q ? <><Particles/><AbsoluteFill style={{alignItems:'center',paddingTop:240,gap:40}}>
      <Pill at={4} bg={C.text} size={64} rot={-2}>A HARVARD LAB</Pill>
      {f>=at(L,18.88) && <Flip at={at(L,18.88)}><div style={{background:C.card,border:`5px solid ${C.blue}`,borderRadius:28,padding:'26px 50px',textAlign:'center',boxShadow:'0 14px 0 #0B0B0E'}}>
        <div style={{fontFamily:HEAD,fontWeight:900,fontSize:120,color:C.text,lineHeight:1}}>WILLIAM T. BOVIE</div>
        <div style={{fontFamily:HEAD,fontWeight:900,fontSize:70,color:C.blue}}>PHYSICIST ⚡</div></div></Flip>}
    </AbsoluteFill></>
    : <><Brain bleed={1} seal={interpolate(f,[q+10,q+40],[0,0.45],cl)} z={1.15}/><Shade/>
      <AbsoluteFill style={{alignItems:'center',paddingTop:230,gap:20}}>
        <Title size={130} color={C.blue}>ELECTRICITY</Title>
        {f>=at(L,21.6) && <Title size={110} delay={at(L,21.6)}>STOP THE BLEEDING?</Title>}
      </AbsoluteFill></>}
  </AbsoluteFill>);
};
// ---------- scene 4: Oct 1 1926, one machine, CUT + SEAL, inoperable -> out, save word
const Oct = () => {
  const O='oct'; const f=useCurrentFrame(); const m=at(O,25.2), o=at(O,28.92), sv=at(O,31.48);
  return (<AbsoluteFill>
    {f<m && <><Particles/><AbsoluteFill style={{alignItems:'center',paddingTop:300,gap:30}}>
      <NumCard at={2} num="OCT 1, 1926" unit="BOSTON · FIRST USE" c={C.yellow}/></AbsoluteFill></>}
    {f>=m&&f<o && <Sequence from={m}><AbsoluteFill style={{alignItems:'center',paddingTop:200,gap:24}}>
      <Title size={110}>ONE MACHINE</Title>
      <Photo src="bovie_unit_01.jpg" w={600} h={680} at={2} rot={2} label="an early Bovie unit" credit="Musée André Vésale · Jmh2o, CC BY-SA 4.0 (Wikimedia Commons)" pos="50% 40%"/>
      <div style={{position:'absolute',top:1180,left:0,right:0,display:'flex',justifyContent:'center',gap:30}}>
        {f>=at(O,27.04) && <Row at={at(O,27.04)-m} c={C.red} size={80}>CUTS ✂</Row>}
        {f>=at(O,27.92) && <Row at={at(O,27.92)-m} c={C.blue} size={80}>SEALS ⚡</Row>}
      </div></AbsoluteFill></Sequence>}
    {f>=o&&f<sv && <Sequence from={o}><Brain bleed={0.3} seal={1} tumour={interpolate(f,[o,o+40,o+70],[1,1,0],cl)} z={1.1}/><Shade/>
      <AbsoluteFill style={{alignItems:'center',paddingTop:230,gap:24}}>
        <Title size={120} color={C.mute}>“INOPERABLE”…</Title>
        {f>=at(O,30.6) && <Stamp at={at(O,30.6)-o} c={C.green} size={130}>CAME OUT</Stamp>}
      </AbsoluteFill></Sequence>}
    {f>=sv && <><Particles/><AbsoluteFill style={{alignItems:'center',paddingTop:420,gap:30}}>
      <Pill at={sv} bg={C.yellow} size={70}>SAVE THAT WORD</Pill>
      <Title size={150} color={C.orange} delay={at(O,32.4)}>ELECTRO­SURGERY</Title></AbsoluteFill></>}
  </AbsoluteFill>);
};
// ---------- scene 5: Cushing never learned the physics (theatre gown photo) + joke
const Physics = () => {
  const P='physics'; const f=useCurrentFrame(); const j=at(P,38.0);
  return (<Cam keys={[[0,1.06,50,45],[20,1,50,45],[at(P,39.8),1.05,50,45]]}>
    <AbsoluteFill style={{alignItems:'center',paddingTop:200,gap:18}}>
      {f<at(P,35.92) ? <Title size={110}>NEVER LEARNED<br/><span style={{color:C.orange}}>THE PHYSICS</span></Title>
       : <Title size={96} delay={at(P,35.92)}>DRIVING WITHOUT<br/>KNOWING <span style={{color:C.yellow}}>THE ENGINE</span></Title>}
      {f<j ? <Photo src="cushing_theatre_gown.jpg" w={640} h={700} at={4} rot={-2} label="Cushing, ready to operate" credit="Wellcome Collection, CC BY 4.0 (Wikimedia Commons)" pos="50% 25%"/>
       : <div style={{display:'flex',gap:20,alignItems:'center',marginTop:60}}><NameTag at={j}/><StickDoc pose="shrug" mood="smile" size={420} delay={j}/>
           <div style={{fontSize:150}}>📱</div></div>}
    </AbsoluteFill>
  </Cam>);
};
// ---------- scene 6: "the Bovie" ... rights sold for $1
const Bovie = () => {
  const B='bovie'; const f=useCurrentFrame(); const r=at(B,41.96);
  return (<AbsoluteFill>
    <Full src="bovie_unit_02.jpg" dur={140} z0={1.0} z1={1.12} dark={0.55}/><Shade/>
    <AbsoluteFill style={{alignItems:'center',paddingTop:230,gap:30}}>
      {f<r ? <><Pill at={4} bg={C.text} size={60} rot={-2}>SURGEONS STILL CALL IT</Pill><Title size={190} color={C.orange} delay={at(B,41.1)}>“THE BOVIE”</Title></>
       : <><Title size={130} delay={r}>THE RIGHTS?</Title>{f>=at(B,42.88) && <Coin at={at(B,42.88)} size={420}/>}
          {f>=at(B,43.68) && <Stamp at={at(B,43.68)} c={C.red} size={96}>SOLD FOR 1 DOLLAR</Stamp>}</>}
    </AbsoluteFill>
  </AbsoluteFill>);
};
// ---------- scene 7: share + question
const Ask = () => {
  const A='ask';
  return (<Cam keys={[[0,1.06,50,45],[20,1,50,45],[at(A,52.2),1.04,50,45]]}>
    <AbsoluteFill style={{alignItems:'center',paddingTop:220,gap:36}}>
      <Pill at={2} bg={C.green} color="#fff" size={44}>SEND TO YOUR FRIEND WITH THE MILLION-DOLLAR IDEA</Pill>
      <QCard at={at(A,46.88)} q="Your idea saves lives:" o1="1 = GIVE IT AWAY" o2="2 = SELL IT" sub="…and build the next one? comment 1 or 2"/>
      <div style={{display:'flex',gap:20,alignItems:'center'}}><NameTag at={at(A,47.2)}/><StickDoc pose="think" mood="flat" size={280} delay={at(A,47)}/></div>
    </AbsoluteFill>
  </Cam>);
};
// ---------- scene 8: end card -> loop
const End = () => {
  const f=useCurrentFrame();
  return (<AbsoluteFill>
    <Full src="cushing_portrait.jpg" dur={90} z0={1} z1={1.08} dark={0.7} pos="50% 20%"/>
    <AbsoluteFill style={{alignItems:'center',paddingTop:230,gap:20}}>
      <Flip at={2}><div style={{fontFamily:HEAD,fontWeight:900,fontSize:190,color:C.text,textShadow:depth('#0B0B0E'),lineHeight:1}}>DR. MOT</div></Flip>
      <Label size={74} color={C.orange} delay={8}>one brain story at a time</Label>
      <StickDoc pose="wave" mood="smile" size={240} delay={10}/>
      <div style={{textAlign:'center',padding:'0 70px',opacity:ease(f,12,22)}}>
        <div style={{fontFamily:BODY,fontWeight:600,fontSize:21,color:C.text}}>Sources: Cushing H, Bovie WT. Electro-surgery as an aid to the removal of intracranial tumors. Surg Gynecol Obstet 1928;47:751–84 · Voorhees JR et al. J Neurosurg 2005;102(4):745–52 · doi:10.3171/jns.2005.102.4.0745 · Meals RA et al. Clin Orthop Relat Res 2010 · doi:10.1007/s11999-009-1221-z</div>
        <div style={{fontFamily:BODY,fontWeight:600,fontSize:19,color:C.mute,marginTop:6}}>Images: Harvey Cushing, public domain · Cushing in theatre gown, Wellcome Collection CC BY 4.0 · Bovie unit, Musée André Vésale, Jmh2o CC BY-SA 4.0 (Wikimedia Commons)</div>
        <div style={{fontFamily:BODY,fontWeight:600,fontSize:21,color:C.yellow,marginTop:6}}>For education, not medical advice</div>
      </div>
    </AbsoluteFill>
  </AbsoluteFill>);
};
const MAP: Record<string, React.FC> = {hook:Hook, cushing:Cushing, lab:Lab, oct:Oct, physics:Physics, bovie:Bovie, ask:Ask, end:End};
const SceneTrans: React.FC<{dur:number; first?:boolean; last?:boolean; soft?:boolean; children:React.ReactNode}> = ({dur, first, last, soft, children}) => {
  const f=useCurrentFrame();
  if(soft) return <AbsoluteFill>{children}</AbsoluteFill>;
  const inP=first?1:interpolate(f,[0,10],[0,1],{...cl, easing:Easing.bezier(0.16,1,0.3,1)}), outP=last?0:ease(f,dur-6,dur);
  return <AbsoluteFill style={{opacity:Math.min(inP,1-outP), overflow:'hidden',
    transform:`perspective(2000px) translateX(${(1-inP)*160}px) rotateY(${(1-inP)*-22}deg) scale(${1-0.06*outP})`}}>{children}</AbsoluteFill>;
};

// burned-in captions (voice time, s). *word* = yellow key word
const CAPS:[number,number,string][] = [
  [0.16,1.6,'*1926*.'],[2.04,4.5,'Brain surgery’s big enemy was *BLOOD*.'],[4.72,6.9,'Then a physicist built an *electric knife*…'],
  [7.08,8.9,'and sold it for *1 DOLLAR*.'],[9.16,9.8,'Wait for it.'],
  [10.08,12.6,'*Harvey Cushing*, the father of neurosurgery.'],[12.92,14.7,'Cut the brain… it *BLEEDS*.'],[15.08,16.8,'Some tumours were called *inoperable*.'],
  [17.04,18.6,'So he popped into a *Harvard* lab.'],[18.88,20.5,'*William Bovie*, physicist.'],[20.72,22.3,'Could *electricity* stop the bleeding?'],
  [22.56,24.8,'*October 1, 1926*.'],[25.2,26.9,'One machine, *two currents*…'],[27.04,28.7,'one *CUTS*, one *SEALS*.'],
  [28.92,31.2,'Tumours called inoperable… came *OUT*.'],[31.48,33.4,'Save that word: *electrosurgery*.'],
  [33.75,35.7,'Cushing never really learned the *physics*.'],[35.92,37.8,'Like driving… without knowing the *ENGINE*.'],[38.0,39.7,'Honestly, me with my *phone*.'],
  [40.12,41.8,'Surgeons still call it *“the Bovie.”*'],[41.96,42.7,'And the *rights*?'],[42.88,44.2,'Sold for *1 DOLLAR*.'],
  [44.4,46.7,'Send this to your friend with the *million-dollar idea*.'],[46.88,48.6,'Your idea *saves lives*:'],[48.8,50.1,'*1*, give it away…'],[50.28,52.1,'*2*, sell it and build the next one?'],
  [52.32,54.7,'*Dr. Mot*, one brain story at a time.'],
];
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
export const Video: React.FC = () => {
  const f=useCurrentFrame(); const t=(f-COVER)/S;
  const loop=interpolate(f,[TOTAL-9,TOTAL-2],[0,1],cl);
  const capO=1-interpolate(f,[TOTAL-14,TOTAL-9],[0,1],cl);
  const white=false; const mute=C.mute;
  return (<AbsoluteFill style={{background:`radial-gradient(circle at 50% 40%, ${C.bg2} 0%, ${C.bg} 70%)`}}>
    <Sequence from={0} durationInFrames={COVER}><Img src={staticFile('cover.png')} style={{width:1080,height:1920}}/></Sequence>
    <Sequence from={COVER}>
      <Audio src={staticFile('voice.mp3')}/>
      <Audio src={staticFile('sfx.wav')} volume={0.35}/>
      {t>=44.3&&t<52.2 ? <Particles/> : null}
      {scenes.map((s,i)=>{const from=Math.round(s.a*S), dur=Math.round((s.b-s.a)*S); const Comp=MAP[s.id];
        return <Sequence key={s.id} from={from} durationInFrames={dur}><SceneTrans dur={dur} first={i===0} last={i===scenes.length-1} soft={i===0}><Comp/></SceneTrans></Sequence>;})}
      <AbsoluteFill style={{opacity:capO}}><Captions/></AbsoluteFill>
      <div style={{position:'absolute',top:56,left:70,fontFamily:HEAD,fontWeight:800,fontSize:40,color:mute}}>#NeuroMot</div>
      <div style={{position:'absolute',top:110,left:70,border:`3px solid ${C.orange}`,color:C.orange,background:white?'rgba(255,255,255,.8)':'transparent',fontFamily:HEAD,fontWeight:900,fontSize:32,padding:'2px 14px',borderRadius:10,letterSpacing:1}}>BRAIN STORY #12</div>
      <div style={{position:'absolute',top:50,right:70,background:C.red,color:'#fff',fontFamily:HEAD,fontWeight:800,fontSize:32,padding:'8px 20px',borderRadius:30,letterSpacing:2}}>TRUE CASE · 1926</div>
      <div style={{position:'absolute',bottom:0,left:0,height:14,width:`${((f-COVER)/(TOTAL-COVER))*100}%`,background:`linear-gradient(90deg, ${C.red}, ${C.orange})`}}/>
    </Sequence>
    <AbsoluteFill style={{opacity:loop}}><Img src={staticFile('cover.png')} style={{width:1080,height:1920}}/></AbsoluteFill>
  </AbsoluteFill>);
};
