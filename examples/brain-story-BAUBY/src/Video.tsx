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
// voice: BAUBY take 2 (2026-12-03), 58.9 s. Phrase times from silencedetect (-38 dB, 0.12 s).
const scenes = [
  {id:'hook', a:0, b:3.4},{id:'stroke', a:3.4, b:11.15},{id:'awake', a:11.15, b:17.75},{id:'ask', a:17.75, b:23.35},{id:'alpha', a:23.35, b:30.55},
  {id:'book', a:30.55, b:36.4},{id:'lis', a:36.4, b:46.4},{id:'answer', a:46.4, b:52.9},{id:'rule', a:52.9, b:58.95},{id:'end', a:58.95, b:62.0},
];
export const TOTAL = COVER + Math.round(62.0*S);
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

// ---------- Bauby helpers
const LETTERS=['E','S','A','R','I','N','T','U','L'];
const Board: React.FC<{hits:number[]}> = ({hits}) => {
  // hits = frames (scene-relative) when each of the first letters lights up
  const f=useCurrentFrame(); let lit=-1; hits.forEach((h,i)=>{if(f>=h) lit=i;});
  return (<div style={{display:'flex',gap:12,justifyContent:'center'}}>
    {LETTERS.map((l,i)=>{const on=i===lit; const p=on?spring({frame:f-hits[i],fps:30,config:{damping:10,mass:0.5}}):0; return (
      <div key={l} style={{width:96,height:120,borderRadius:14,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:HEAD,fontWeight:900,fontSize:88,
        background:on?C.yellow:'rgba(242,242,244,.10)',color:on?C.bg:'#C9CAD0',border:on?'none':'3px solid #4A4D55',transform:`scale(${1+0.18*p})`,
        boxShadow:on?'0 0 44px rgba(255,210,63,.6)':'none'}}>{l}</div>);})}
  </div>);
};
const Blink: React.FC<{at:number}> = ({at}) => {
  // a dark lid sweeping down over the eye image and back up, at frame `at`
  const f=useCurrentFrame(); const t=f-at; if(t<0||t>10) return null;
  const c=t<5?t/5:(10-t)/5;
  return <AbsoluteFill style={{background:'#0B0B0E',transform:`translateY(${(c-1)*100}%)`}}/>;
};
const Check: React.FC<{at:number; ok:boolean; children:React.ReactNode}> = ({at,ok,children}) => (
  <Row at={at} c={ok?C.green:C.red}><span style={{color:ok?C.green:C.red,marginRight:18}}>{ok?'✓':'✗'}</span>{children}</Row>);

// ---------- scene 1: hook, the eye
const Hook = () => {
  const f=useCurrentFrame(); const H='hook';
  return (<AbsoluteFill>
    <ZoomTo src="kf4.jpg" dur={Math.round(3.4*S)} ox="52%" oy="46%" z0={1.0} z1={1.25}/>
    <Blink at={at(H,2.4)}/>
    <Shade/>
    <AbsoluteFill style={{alignItems:'center',paddingTop:230,gap:20}}>
      <Pill at={0} bg={C.text} size={58} rot={-2}>A TRUE STORY · 1995</Pill>
      <Title size={150}>A WHOLE BOOK</Title>
      {f>=at(H,1.05) && <Title size={170} color={C.orange} delay={at(H,1.05)}>ONE EYELID</Title>}
    </AbsoluteFill>
  </AbsoluteFill>);
};
// ---------- scene 2: December 1995, Bauby 43, editor of Elle -> stroke in the brainstem (glass head -> brainstem)
const Stroke = () => {
  const X='stroke'; const f=useCurrentFrame(); const b=at(X,9.5);
  return (<AbsoluteFill>
    {f<b ? <><ZoomTo src="kf1.jpg" dur={b} ox="45%" oy="45%" z0={1.0} z1={1.35}/><Shade/>
      <AbsoluteFill style={{alignItems:'center',paddingTop:230,gap:22}}>
        <Title size={150}>DECEMBER 1995</Title>
        {f>=at(X,5.7) && <Title size={96} color={C.orange} delay={at(X,5.7)}>JEAN-DOMINIQUE BAUBY</Title>}
        {f>=at(X,7.05) && <Pill at={at(X,7.05)} bg={C.yellow} size={64} rot={-2}>43 · EDITOR OF FRENCH ELLE</Pill>}
      </AbsoluteFill></>
    : <Sequence from={b}><ZoomTo src="kf2.jpg" dur={60} ox="42%" oy="48%" z0={1.0} z1={1.3}/><Shade/>
      <AbsoluteFill style={{alignItems:'center',paddingTop:230,gap:16}}>
        <Label size={60} color="#fff">a stroke in his…</Label>
        <Title size={170} color={C.red}>BRAINSTEM</Title></AbsoluteFill></Sequence>}
  </AbsoluteFill>);
};
// ---------- scene 3: wakes up weeks later (real hospital photo + Gemini room) -> mind awake, body still -> only the left eyelid
const Awake = () => {
  const W='awake'; const f=useCurrentFrame(); const r=at(W,12.75), e=at(W,15.8);
  return (<AbsoluteFill>
    {f<r && <><Particles/><AbsoluteFill style={{alignItems:'center',paddingTop:220,gap:26}}>
      <Title size={130}>WEEKS LATER</Title>
      <Photo src="berck_2024.jpg" w={600} h={720} at={2} rot={-2} label="Hôpital Maritime, Berck" credit="where he was treated · René Hourdry, CC0 (Wikimedia Commons)" pos="50% 40%"/>
    </AbsoluteFill></>}
    {f>=r&&f<e && <Sequence from={r}><Still src="kf5.jpg" z0={1.1} z1={1.0} dur={e-r} dark={0.35}/><Shade/>
      <AbsoluteFill style={{alignItems:'center',paddingTop:300,gap:28}}>
        <Check at={0} ok={true}>MIND: FULLY AWAKE</Check>
        <Check at={at(W,14.3)-r} ok={false}>BODY: ALMOST STILL</Check>
      </AbsoluteFill></Sequence>}
    {f>=e && <Sequence from={e}><ZoomTo src="kf4.jpg" dur={60} ox="52%" oy="46%" z0={1.2} z1={1.45}/><Blink at={40}/><Shade/>
      <AbsoluteFill style={{alignItems:'center',paddingTop:230,gap:16}}>
        <Label size={60} color="#fff">only his…</Label>
        <Title size={150} color={C.orange}>LEFT EYELID</Title></AbsoluteFill></Sequence>}
  </AbsoluteFill>);
};
// ---------- scene 4: the question (answer at the end)
const Ask = () => (
  <AbsoluteFill><Particles/>
    <AbsoluteFill style={{alignItems:'center',paddingTop:300,gap:44}}>
      <QCard at={2} q="Who notices first he's still in there?" o1="1 = DOCTOR" o2="2 = FAMILY" sub="answer at the end"/>
      <div style={{display:'flex',gap:20,alignItems:'center'}}><NameTag at={8}/><StickDoc pose="think" mood="flat" size={360} delay={6}/></div>
    </AbsoluteFill>
  </AbsoluteFill>);
// ---------- scene 5: the alphabet in French frequency order, he blinks
const Alpha = () => {
  const A='alpha'; const f=useCurrentFrame(); const b=at(A,29.3);
  return (<AbsoluteFill>
    <ZoomTo src="kf6.jpg" dur={Math.round(7.2*S)} ox="62%" oy="24%" z0={1.7} z1={1.95} dark={0.55}/>
    <AbsoluteFill style={{background:'linear-gradient(180deg, rgba(16,17,21,0) 0%, rgba(16,17,21,0) 52%, rgba(16,17,21,.97) 64%, rgba(16,17,21,.97) 100%)'}}/>
    <Shade/>
    <AbsoluteFill style={{alignItems:'center',paddingTop:230,gap:30}}>
      <Pill at={0} bg={C.text} size={54} rot={-2}>THE ALPHABET, MOST-USED FRENCH LETTERS FIRST</Pill>
      <div style={{marginTop:330}}><Board hits={[at(A,27.14),at(A,27.86),at(A,28.68)]}/></div>
      {f>=b && <Title size={110} color={C.yellow} delay={b}>HE BLINKS AT HIS LETTER</Title>}
    </AbsoluteFill>
  </AbsoluteFill>);
};
// ---------- scene 6: letter by letter, a book -> died two days after it came out
const Book = () => {
  const K='book'; const f=useCurrentFrame(); const d=at(K,34.4);
  return (<AbsoluteFill><Particles/>
    <AbsoluteFill style={{alignItems:'center',paddingTop:240,gap:34}}>
      <Label size={70} color="#fff">letter by letter, a book</Label>
      <Flip at={at(K,32.4)}><div style={{background:'#f4f1ea',color:'#1A1B20',padding:'46px 56px',borderRadius:8,textAlign:'center',transform:'rotate(-2deg)',boxShadow:'0 30px 70px rgba(0,0,0,.6)',width:760}}>
        <div style={{fontFamily:"Georgia, serif",fontWeight:700,fontSize:72,lineHeight:1.1}}>The Diving Bell<br/>and the Butterfly</div>
        <div style={{fontFamily:"Georgia, serif",fontStyle:'italic',fontSize:38,color:'#555',marginTop:16}}>Le Scaphandre et le Papillon · 1997</div>
      </div></Flip>
      {f>=d && <Flip at={d}><div style={{background:'rgba(26,27,32,.9)',border:`4px solid ${C.mute}`,borderRadius:22,padding:'14px 40px',textAlign:'center'}}>
        <div style={{fontFamily:HEAD,fontWeight:900,fontSize:78,color:C.text}}>HE DIED 2 DAYS</div>
        <div style={{fontFamily:HEAD,fontWeight:800,fontSize:52,color:C.mute}}>after it came out</div></div></Flip>}
    </AbsoluteFill>
  </AbsoluteFill>);
};
// ---------- scene 7: locked-in syndrome, ventral pons
const Lis = () => {
  const L='lis'; const f=useCurrentFrame(); const p=at(L,38.4), s=at(L,42.1), x=at(L,45.6);
  return (<AbsoluteFill>
    <ZoomTo src="kf3.jpg" dur={Math.round(10*S)} ox="50%" oy="52%" z0={1.0} z1={1.25} dark={f>=s?0.45:0.1}/>
    <Shade/>
    <AbsoluteFill style={{alignItems:'center',paddingTop:230,gap:22}}>
      <Title size={140} color={C.orange}>LOCKED-IN SYNDROME</Title>
      {f>=p&&f<s && <><Pill at={p} bg={C.red} color="#fff" size={62} rot={-2}>STROKE: FRONT OF THE PONS</Pill>
        <div style={{marginTop:520}}><Check at={at(L,40.0)} ok={false}>WIRES TO BODY + FACE</Check></div></>}
      {f>=s && <div style={{display:'flex',flexDirection:'column',gap:22,marginTop:40,alignItems:'center'}}>
        <Check at={s} ok={true}>AWARENESS</Check>
        <Check at={at(L,43.3)} ok={true}>UP-DOWN EYE MOVEMENTS</Check>
        <Check at={at(L,44.4)} ok={true}>BLINKING</Check>
        {f>=x && <Pill at={x} bg={C.yellow} size={64} rot={-2}>SAVE THIS · EXAM FACT</Pill>}
      </div>}
    </AbsoluteFill>
  </AbsoluteFill>);
};
// ---------- scene 8: answer 2 + the paper (Laureys 2005)
const Answer = () => {
  const N='answer'; const f=useCurrentFrame(); const c=at(N,47.6);
  return (<AbsoluteFill><Particles/>
    {f<c ? <AbsoluteFill style={{alignItems:'center',paddingTop:440,gap:30}}>
      <Label size={70} color="#fff">answer</Label>
      <Stamp at={at(N,46.57)} c={C.red} size={200}>2 · FAMILY</Stamp></AbsoluteFill>
    : <Sequence from={c}><AbsoluteFill style={{alignItems:'center',paddingTop:220,gap:26}}>
      <Flip at={0}><div style={{background:'#f4f1ea',color:'#1A1B20',padding:'26px 36px',borderRadius:8,width:900,boxShadow:'0 30px 70px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily:BODY,fontWeight:600,fontSize:24,color:'#8a2b2b'}}>Progress in Brain Research · 2005 · 150:495–511</div>
        <div style={{fontFamily:"Georgia, serif",fontWeight:700,fontSize:42,lineHeight:1.15,marginTop:8}}>The locked-in syndrome: what is it like to be conscious but paralyzed and voiceless?</div>
        <div style={{fontFamily:BODY,fontWeight:600,fontSize:24,color:'#555',marginTop:8}}>Laureys S, Pellas F, Van Eeckhout P, et al. · French ALIS survey, 44 patients</div>
      </div></Flip>
      <div style={{display:'flex',flexDirection:'column',gap:22,alignItems:'center',marginTop:20}}>
        <Row at={at(N,49.0)-c} c={C.green} size={70}>FAMILY NOTICED FIRST: <span style={{color:C.yellow}}>55%</span></Row>
        <Row at={at(N,51.5)-c} c={C.red} size={70}>DOCTOR NOTICED FIRST: <span style={{color:C.orange}}>23%</span></Row>
      </div>
    </AbsoluteFill></Sequence>}
  </AbsoluteFill>);
};
// ---------- scene 9: Dr. Mot's bedside rule
const Rule = () => {
  const R='rule'; const f=useCurrentFrame(); const m=at(R,55.2);
  return (<AbsoluteFill>
    {f<m ? <><Full src="berck_1900_crop.jpg" dur={m} z0={1.0} z1={1.08} dark={0.62}/><Shade/>
      <AbsoluteFill style={{alignItems:'center',paddingTop:300,gap:24}}>
        <Label size={64} color="#fff">before you write</Label>
        <Title size={150} color={C.yellow}>“UNRESPONSIVE”…</Title>
        <div style={{position:'absolute',bottom:560,fontFamily:BODY,fontWeight:600,fontSize:20,color:'#bbb'}}>Hôpital Maritime, Berck, c. 1900 · L. Courtoisnon postcard, public domain (Wikimedia Commons)</div>
      </AbsoluteFill></>
    : <Sequence from={m}><Particles/><AbsoluteFill style={{alignItems:'center',paddingTop:220,gap:22}}>
      <div style={{display:'flex',gap:20,alignItems:'center'}}><NameTag at={0}/><Label size={64} color={C.text}>’S RULE</Label></div>
      <Row at={at(R,56.35)-m} c={C.blue} size={84}>↑ LOOK UP</Row>
      <Row at={at(R,57.1)-m} c={C.blue} size={84}>↓ LOOK DOWN</Row>
      <Row at={at(R,58.0)-m} c={C.yellow} size={84}>◉ BLINK TWICE</Row>
      <StickDoc pose="point" mood="smile" size={300} delay={4}/>
    </AbsoluteFill></Sequence>}
  </AbsoluteFill>);
};
// ---------- scene 10: end card (after the voice) -> loop
const End = () => {
  const f=useCurrentFrame();
  return (<AbsoluteFill>
    <Full src="kf4.jpg" dur={90} z0={1} z1={1.08} dark={0.72}/>
    <AbsoluteFill style={{alignItems:'center',paddingTop:230,gap:18}}>
      <Flip at={2}><div style={{fontFamily:HEAD,fontWeight:900,fontSize:190,color:C.text,textShadow:depth('#0B0B0E'),lineHeight:1}}>DR. MOT</div></Flip>
      <Label size={74} color={C.orange} delay={8}>one brain story at a time</Label>
      <Pill at={10} bg={C.green} color="#fff" size={44} rot={-2}>SEND THIS TO YOUR STUDY PARTNER</Pill>
      <StickDoc pose="wave" mood="smile" size={220} delay={10}/>
      <div style={{textAlign:'center',padding:'0 70px',opacity:ease(f,12,22)}}>
        <div style={{fontFamily:BODY,fontWeight:600,fontSize:21,color:C.text}}>Sources: Laureys S, Pellas F, Van Eeckhout P, et al. The locked-in syndrome: what is it like to be conscious but paralyzed and voiceless? Prog Brain Res. 2005;150:495–511 · doi:10.1016/S0079-6123(05)50034-7 · León-Carrión J, et al. Brain Inj. 2002;16(7):571–582 · doi:10.1080/02699050110119781</div>
        <div style={{fontFamily:BODY,fontWeight:600,fontSize:19,color:C.mute,marginTop:6}}>Photos: Hôpital Maritime, Berck (René Hourdry, CC0 · c. 1900 postcard, public domain), Wikimedia Commons · 3D scenes: Gemini · No photos of Bauby are used</div>
        <div style={{fontFamily:BODY,fontWeight:600,fontSize:21,color:C.yellow,marginTop:6}}>For education, not medical advice</div>
      </div>
    </AbsoluteFill>
  </AbsoluteFill>);
};
const MAP: Record<string, React.FC> = {hook:Hook, stroke:Stroke, awake:Awake, ask:Ask, alpha:Alpha, book:Book, lis:Lis, answer:Answer, rule:Rule, end:End};

// burned-in captions (voice time, s). *word* = yellow key word
const CAPS:[number,number,string][] = [
  [0.0,0.95,'He wrote a whole *book*…'],[1.05,3.1,'with *ONE* eyelid.'],
  [3.57,5.15,'*December 1995*.'],[5.71,7.68,'Jean-Dominique *Bauby*, 43,'],[7.94,9.12,'editor of French *Elle*.'],[9.61,10.94,'A stroke in his *brainstem*.'],
  [11.3,12.51,'He wakes up *weeks* later:'],[12.79,14.02,'mind fully *awake*,'],[14.32,15.51,'body almost *still*.'],[15.82,17.62,'Only his *LEFT* eyelid obeys.'],
  [17.89,18.36,'*Guess*:'],[18.51,20.51,'who notices first he’s still *in there*?'],[20.78,21.93,'*1*, the doctor…'],[22.2,23.21,'*2*, the family?'],
  [23.5,24.9,'Someone reads him the *alphabet*,'],[25.12,26.83,'most common *French* letters first.'],[27.14,29.06,'*E*… *S*… *A*…'],[29.38,30.39,'He *blinks* at his letter.'],
  [30.7,32.16,'Letter by letter, a *book*:'],[32.49,34.07,'*The Diving Bell and the Butterfly*.'],[34.46,36.16,'He died two days after it *came out*.'],
  [36.57,38.18,'*Locked-in* syndrome.'],[38.43,40.1,'A stroke in the front of the *PONS*'],[40.1,41.96,'cuts the wires to the *body* and *face*.'],[42.14,45.26,'Awareness, *up-and-down* eye movements and *blinking* survive.'],[45.61,46.2,'*Exam* fact.'],
  [46.57,47.52,'Answer: *2*.'],[47.76,51.18,'In a French survey, *families* noticed first in *55* percent.'],[51.5,52.76,'Doctors: *23*.'],
  [53.01,55.01,'So before you write *“unresponsive”*…'],[55.2,56.15,'*Dr. Mot’s* rule:'],[56.35,56.82,'look *up*.'],[57.11,57.73,'Look *down*.'],[58.0,58.85,'*Blink* twice.'],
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
export const Video: React.FC = () => {
  const f=useCurrentFrame();
  const loop=interpolate(f,[TOTAL-9,TOTAL-2],[0,1],cl);
  const capO=1-interpolate(f,[TOTAL-14,TOTAL-9],[0,1],cl);
  return (<AbsoluteFill style={{background:`radial-gradient(circle at 50% 40%, ${C.bg2} 0%, ${C.bg} 70%)`}}>
    <Sequence from={0} durationInFrames={COVER}><Img src={staticFile('cover.png')} style={{width:1080,height:1920}}/></Sequence>
    <Sequence from={COVER}>
      <Audio src={staticFile('voice.mp3')}/>
      <Audio src={staticFile('sfx.wav')} volume={0.35}/>
      {scenes.map((s,i)=>{const from=Math.round(s.a*S), dur=Math.round((s.b-s.a)*S); const Comp=MAP[s.id];
        return <Sequence key={s.id} from={from} durationInFrames={dur}><SceneTrans dur={dur} first={i===0} last={i===scenes.length-1} soft={i===0}><Comp/></SceneTrans></Sequence>;})}
      <AbsoluteFill style={{opacity:capO}}><Captions/></AbsoluteFill>
      <div style={{position:'absolute',top:56,left:70,fontFamily:HEAD,fontWeight:800,fontSize:40,color:C.mute}}>#NeuroMot</div>
      <div style={{position:'absolute',top:110,left:70,border:`3px solid ${C.orange}`,color:C.orange,fontFamily:HEAD,fontWeight:900,fontSize:32,padding:'2px 14px',borderRadius:10,letterSpacing:1,background:'rgba(26,27,32,.5)'}}>BRAIN STORY #15</div>
      <div style={{position:'absolute',top:50,right:70,background:C.red,color:'#fff',fontFamily:HEAD,fontWeight:800,fontSize:32,padding:'8px 20px',borderRadius:30,letterSpacing:2}}>TRUE CASE · 1995</div>
      <div style={{position:'absolute',bottom:0,left:0,height:14,width:`${((f-COVER)/(TOTAL-COVER))*100}%`,background:`linear-gradient(90deg, ${C.red}, ${C.orange})`}}/>
    </Sequence>
    <AbsoluteFill style={{opacity:loop}}><Img src={staticFile('cover.png')} style={{width:1080,height:1920}}/></AbsoluteFill>
  </AbsoluteFill>);
};
