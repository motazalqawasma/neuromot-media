import React from 'react';
import {AbsoluteFill, useCurrentFrame, Img, staticFile} from 'remotion';
import '@fontsource/barlow-condensed/800.css';
import '@fontsource/barlow-condensed/900.css';
import '@fontsource/barlow/600.css';
// Carousel for Thu 2026-12-03 "The first full-body MRI, 1977" (Brain Story #14): slides 1-3 = Gemini keyframes from STEP 1 (no new Nano Banana images, late run), 4-6 = paper card + real photos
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
          <div style={{border:`3px solid ${C.orange}`,color:C.orange,fontFamily:H,fontWeight:900,fontSize:34,padding:'2px 14px',borderRadius:10,background:'rgba(26,27,32,.6)'}}>BRAIN STORY #14</div>
          <div style={{background:C.red,color:'#fff',fontFamily:H,fontWeight:900,fontSize:34,padding:'4px 16px',borderRadius:10}}>TRUE CASE · 1977</div>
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
  if(f===0) return (<Frame n={1} bg="kf1.jpg">
    <div><P s={46}>The first full-body MRI took almost <b style={{color:C.yellow}}>5 hours</b>. The man who built the machine never got the <b style={{color:C.yellow}}>Nobel</b>.</P><T s={124}>Who deserves it <span style={{color:C.orange}}>more?</span></T></div>
    <div style={{display:'flex',flexDirection:'column',gap:22}}><div style={{display:'flex',gap:22,flexWrap:'wrap'}}><Opt t="1 = THE FIRST IDEA" c={C.green}/><Opt t="2 = MADE IT WORK" c={C.red}/></div>
    <T s={54} c={C.yellow}>swipe: the full story →</T></div>
  </Frame>);
  if(f===1) return (<Frame n={2} bg="kf4.jpg">
    <div><P s={44}>1971: Raymond Damadian found tumours send back a longer magnetic signal. His team built a homemade magnet called…</P><T s={150} c={C.orange}>Indomitable</T></div>
    <Box bg="rgba(45,47,55,.92)"><P s={40}>Damadian went in first. <b style={{color:C.red}}>No signal.</b> They thought he was too big for the coil. So his graduate student went in.</P></Box>
  </Frame>);
  if(f===2) return (<Frame n={3} bg="kf7.jpg">
    <div><P s={44}>July 3, 1977:</P><T s={190} c={C.red}>≈ 5 hours</T><T s={90}>for one picture</T></div>
    <Box bg="rgba(45,47,55,.92)"><P s={40}>The first full-body MRI: one picture of the student’s <b style={{color:C.yellow}}>chest</b>. (A team in Nottingham had imaged a finger about a year earlier.)</P></Box>
  </Frame>);
  if(f===3) return (<Frame n={4}>
    <T s={100} c={C.orange}>The paper</T>
    <div style={{background:'#f4f1ea',borderRadius:8,padding:'26px 36px',transform:'rotate(-1.2deg)',boxShadow:'0 24px 50px rgba(0,0,0,.6)'}}>
      <div style={{fontFamily:B,fontWeight:600,fontSize:24,color:'#8a1c25',letterSpacing:2}}>SCIENCE · 1971</div>
      <div style={{fontFamily:H,fontWeight:900,fontSize:72,lineHeight:0.98,color:'#1A1B20',marginTop:8}}>Tumor detection by nuclear magnetic resonance</div>
      <div style={{fontFamily:B,fontWeight:600,fontSize:30,color:'#333',marginTop:10}}>Damadian R · 171(3976):1151–3</div>
    </div>
    <div style={{display:'flex',flexDirection:'column',gap:14}}>
      <Row c={C.yellow}>1971 · tumours: longer signal</Row>
      <Row c={C.red}>3 July 1977 · ≈ 5 hours, 1 picture</Row>
      <Row c={C.green}>Nobel 2003 · Lauterbur + Mansfield</Row>
    </div>
  </Frame>);
  if(f===4) return (<Frame n={5}>
    <T s={96} c={C.orange}>Save this for your exam</T>
    <div style={{display:'flex',gap:24,justifyContent:'center',alignItems:'flex-start'}}>
      <Ph src="lauterbur_chalkboard_crop.jpg" w={420} h={440} label="Paul Lauterbur" cap="Stony Brook Univ. · no restrictions" pos="12% 30%"/>
      <Ph src="mansfield_leipzig_2006.jpg" w={360} h={440} label="Peter Mansfield" cap="Prolineserver · GFDL 1.2"/>
    </div>
    <Box bg={C.card}><P s={40}><b style={{color:C.yellow}}>2003 Nobel Prize</b> in Physiology or Medicine: Lauterbur and Mansfield, for the methods that made MRI pictures <b style={{color:C.orange}}>sharp and fast</b>. Not Damadian.</P></Box>
  </Frame>);
  return (<Frame n={6}>
    <T s={100}>So… <span style={{color:C.orange}}>1 or 2?</span></T>
    <div style={{display:'flex',gap:24,justifyContent:'center',alignItems:'flex-start'}}>
      <Ph src="damadian_2009.jpg" w={380} h={400} label="Raymond Damadian" cap="Madkennyboy · CC BY-SA 3.0" pos="50% 25%"/>
      <Ph src="damadian_patent_magnet_crop.jpg" w={340} h={400} label="his patent (1974)" cap="public domain" fit="contain"/>
    </div>
    <Box bg={C.card}><P s={38}>His company paid for full-page ads: “The Shameful Wrong That Must Be Righted”. Who deserves it more: <b style={{color:C.green}}>1 = the first idea</b>, <b style={{color:C.red}}>2 = the one who made it work</b>? Send this to the friend who never gets credit.</P></Box>
    <P s={20} c={C.mute}>Sources: Damadian R. Tumor detection by nuclear magnetic resonance. Science 1971;171(3976):1151–3. doi:10.1126/science.171.3976.1151 · Smithsonian Magazine, “The Indomitable MRI” · nobelprize.org (2003) · AuntMinnie, CBS News. Images: Wikimedia Commons (Damadian, Madkennyboy CC BY-SA 3.0; patent drawing public domain; Lauterbur, Stony Brook Univ.; Mansfield, Prolineserver GFDL 1.2); 3D scenes: Gemini. For education, not medical advice.</P>
  </Frame>);
};
