import React from 'react';
import {AbsoluteFill, useCurrentFrame, Img, staticFile} from 'remotion';
import '@fontsource/barlow-condensed/800.css';
import '@fontsource/barlow-condensed/900.css';
import '@fontsource/barlow/600.css';
// Carousel for Sat 2026-12-05 Bauby / locked-in syndrome (Brain Story #15): slides 1-3 = Gemini keyframes, 4-6 = paper card + real Berck photos
const C={bg:'#1A1B20',card:'#2D2F37',red:'#E0263A',orange:'#F28C28',yellow:'#FFD23F',green:'#2DBE6C',text:'#F2F2F4',mute:'#9C9EA8'};
const H="'Barlow Condensed', sans-serif", B="'Barlow', sans-serif";
const depth='4px 4px 0 #0B0B0E, 8px 8px 0 #0B0B0E, 12px 16px 30px rgba(0,0,0,.7)';
const T: React.FC<{s?:number;c?:string;children:React.ReactNode}> = ({s=110,c=C.text,children}) => <div style={{fontFamily:H,fontWeight:900,fontSize:s,lineHeight:0.92,color:c,textTransform:'uppercase',textShadow:depth}}>{children}</div>;
const P: React.FC<{s?:number;c?:string;children:React.ReactNode}> = ({s=46,c=C.text,children}) => <div style={{fontFamily:B,fontWeight:600,fontSize:s,lineHeight:1.25,color:c}}>{children}</div>;
const Box: React.FC<{bg:string;children:React.ReactNode;w?:number}> = ({bg,children,w}) => <div style={{background:bg,borderRadius:26,padding:'24px 34px',width:w,boxShadow:'0 10px 0 #0B0B0E'}}>{children}</div>;
const Ph: React.FC<{src:string;w:number;h:number;cap:string;label?:string;pos?:string;fit?:'cover'|'contain'}> = ({src,w,h,cap,label,pos='center',fit='cover'}) => (
  <div style={{background:'#f4f1ea',padding:12,borderRadius:6,width:w,boxShadow:'0 24px 50px rgba(0,0,0,.6)'}}>
    <div style={{width:w-24,height:h,overflow:'hidden',background:fit==='contain'?'#fff':'#111'}}><Img src={staticFile(src)} style={{width:'100%',height:'100%',objectFit:fit,objectPosition:pos,display:'block'}}/></div>
    {label && <div style={{fontFamily:H,fontWeight:900,fontSize:40,color:'#1A1B20',textAlign:'center',paddingTop:6}}>{label}</div>}
    <div style={{fontFamily:B,fontWeight:600,fontSize:19,color:'#666',textAlign:'center',paddingTop:4}}>{cap}</div></div>);
const Frame: React.FC<{n:number;bg?:string;pos?:string;children:React.ReactNode}> = ({n,bg,pos='50% 45%',children}) => (
  <AbsoluteFill style={{background:`radial-gradient(circle at 50% 70%, #25262E 0%, ${C.bg} 70%)`,color:C.text}}>
    {bg && <><Img src={staticFile(bg)} style={{position:'absolute',inset:0,width:1080,height:1350,objectFit:'cover',objectPosition:pos,filter:'grayscale(.15)'}}/>
      <AbsoluteFill style={{background:'linear-gradient(180deg, rgba(26,27,32,.85) 0%, rgba(26,27,32,.25) 40%, rgba(26,27,32,.1) 60%, rgba(26,27,32,.85) 100%)'}}/></>}
    <AbsoluteFill style={{padding:'60px 70px 90px',display:'flex',flexDirection:'column'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div style={{fontFamily:H,fontWeight:800,fontSize:40}}>#NeuroMot</div>
        <div style={{display:'flex',gap:14}}>
          <div style={{border:`3px solid ${C.orange}`,color:C.orange,fontFamily:H,fontWeight:900,fontSize:34,padding:'2px 14px',borderRadius:10,background:'rgba(26,27,32,.6)'}}>BRAIN STORY #15</div>
          <div style={{background:C.red,color:'#fff',fontFamily:H,fontWeight:900,fontSize:34,padding:'4px 16px',borderRadius:10}}>TRUE CASE · 1995</div>
        </div>
      </div>
      <div style={{flex:1,display:'flex',flexDirection:'column',justifyContent:bg?'space-between':'center',gap:bg?18:34,paddingTop:bg?36:0,paddingBottom:bg?40:0}}>{children}</div>
    </AbsoluteFill>
    <div style={{position:'absolute',right:70,bottom:50,fontFamily:H,fontWeight:900,fontSize:44,color:C.mute}}>{n}/6</div>
  </AbsoluteFill>);
const Opt: React.FC<{t:string;c:string}> = ({t,c}) => <div style={{background:c,borderRadius:18,padding:'10px 30px',fontFamily:H,fontWeight:900,fontSize:70,color:'#fff',boxShadow:'0 8px 0 #0B0B0E'}}>{t}</div>;
const Row: React.FC<{c:string;children:React.ReactNode}> = ({c,children}) => <div style={{background:C.card,borderLeft:`14px solid ${c}`,borderRadius:16,padding:'12px 26px',fontFamily:H,fontWeight:900,fontSize:56,color:'#fff'}}>{children}</div>;

export const Slides: React.FC = () => {
  const f=useCurrentFrame();
  if(f===0) return (<Frame n={1} bg="kf4.jpg" pos="50% 40%">
    <div><P s={46}>He could not speak or move. His mind was fully awake. Only his left eyelid still obeyed him.</P><T s={116}>Who noticed first <span style={{color:C.orange}}>he was still in there?</span></T></div>
    <div style={{display:'flex',flexDirection:'column',gap:22}}><div style={{display:'flex',gap:22,flexWrap:'wrap'}}><Opt t="1 = THE DOCTOR" c={C.green}/><Opt t="2 = THE FAMILY" c={C.red}/></div>
    <T s={54} c={C.yellow}>swipe: the answer →</T></div>
  </Frame>);
  if(f===1) return (<Frame n={2} bg="kf2.jpg">
    <div><P s={44}>December 1995: Jean-Dominique Bauby, 43, editor of French Elle, had a stroke in his</P><T s={160} c={C.red}>brainstem</T></div>
    <Box bg="rgba(45,47,55,.92)"><P s={40}>He woke up about <b style={{color:C.yellow}}>20 days</b> later. No voice, almost no movement. Mind fully awake.</P></Box>
  </Frame>);
  if(f===2) return (<Frame n={3} bg="kf6.jpg" pos="62% 20%">
    <div><P s={44}>Someone read him the alphabet, most-used French letters first:</P><T s={112} c={C.yellow}>E S A R I N T U L…</T></div>
    <Box bg="rgba(45,47,55,.95)"><P s={40}>He blinked at the letter he wanted. That is how he wrote <b style={{color:C.orange}}>The Diving Bell and the Butterfly</b>. He died two days after it was published.</P></Box>
  </Frame>);
  if(f===3) return (<Frame n={4}>
    <T s={100} c={C.orange}>The answer: 2</T>
    <div style={{background:'#f4f1ea',borderRadius:8,padding:'26px 36px',transform:'rotate(-1.2deg)',boxShadow:'0 24px 50px rgba(0,0,0,.6)'}}>
      <div style={{fontFamily:B,fontWeight:600,fontSize:24,color:'#8a1c25',letterSpacing:2}}>PROGRESS IN BRAIN RESEARCH · 2005</div>
      <div style={{fontFamily:H,fontWeight:900,fontSize:60,lineHeight:0.98,color:'#1A1B20',marginTop:8}}>The locked-in syndrome: what is it like to be conscious but paralyzed and voiceless?</div>
      <div style={{fontFamily:B,fontWeight:600,fontSize:28,color:'#333',marginTop:10}}>Laureys S, Pellas F, Van Eeckhout P, et al. · 150:495–511</div>
    </div>
    <div style={{display:'flex',flexDirection:'column',gap:14}}>
      <Row c={C.green}>Family noticed first · 55%</Row>
      <Row c={C.red}>Doctor noticed first · 23%</Row>
      <Row c={C.yellow}>Diagnosis took ≈ 2.5 months</Row>
    </div>
    <P s={30} c={C.mute}>French survey of 44 patients (ALIS).</P>
  </Frame>);
  if(f===4) return (<Frame n={5} bg="kf3.jpg" pos="50% 55%">
    <T s={96} c={C.orange}>Save this for your exam</T>
    <Box bg="rgba(45,47,55,.94)"><P s={42}><b style={{color:C.yellow}}>Locked-in syndrome:</b> damage to the front (ventral) pons, most often a stroke. It cuts the paths to the body and face. <b style={{color:C.green}}>Spared:</b> consciousness, vertical eye movements and blinking.</P></Box>
  </Frame>);
  return (<Frame n={6}>
    <T s={92}>Before you write <span style={{color:C.yellow}}>“unresponsive”</span></T>
    <div style={{display:'flex',gap:24,justifyContent:'center',alignItems:'flex-start'}}>
      <Ph src="berck_1900_crop.jpg" w={470} h={360} label="Hôpital Maritime, Berck" cap="c. 1900 postcard · public domain"/>
      <Ph src="berck_2024.jpg" w={330} h={360} label="where he was treated" cap="René Hourdry · CC0" pos="50% 35%"/>
    </div>
    <Box bg={C.card}><P s={40}>Ask the patient: <b style={{color:C.yellow}}>look up. Look down. Blink twice.</b> Send this to your study partner.</P></Box>
    <P s={20} c={C.mute}>Sources: Laureys S, et al. Prog Brain Res. 2005;150:495–511. doi:10.1016/S0079-6123(05)50034-7 · León-Carrión J, et al. Brain Inj. 2002;16(7):571–582. doi:10.1080/02699050110119781. Images: Wikimedia Commons (Berck postcard c. 1900, public domain; René Hourdry, CC0); 3D scenes: Gemini. No photos of Bauby used. For education, not medical advice.</P>
  </Frame>);
};
