import React from 'react';
import {AbsoluteFill, useCurrentFrame, Img, staticFile} from 'remotion';
import '@fontsource/barlow-condensed/800.css';
import '@fontsource/barlow-condensed/900.css';
import '@fontsource/barlow/600.css';
// Carousel for Tue 2026-12-01 "The first CT scan, 1971" (Brain Story #13): slides 1-3 = Gemini keyframes from STEP 1 (no new Nano Banana images), 4-6 = paper card + real photos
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
          <div style={{border:`3px solid ${C.orange}`,color:C.orange,fontFamily:H,fontWeight:900,fontSize:34,padding:'2px 14px',borderRadius:10,background:'rgba(26,27,32,.6)'}}>BRAIN STORY #13</div>
          <div style={{background:C.red,color:'#fff',fontFamily:H,fontWeight:900,fontSize:34,padding:'4px 16px',borderRadius:10}}>TRUE CASE · 1971</div>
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
  if(f===0) return (<Frame n={1} bg="kf7.jpg">
    <div><P s={46}>1971: the first CT scan of a living head was made by an engineer at <b style={{color:C.yellow}}>EMI</b>, the Beatles’ record company.</P><T s={124}>What changed the world <span style={{color:C.orange}}>more?</span></T></div>
    <div style={{display:'flex',flexDirection:'column',gap:22}}><div style={{display:'flex',gap:22,flexWrap:'wrap'}}><Opt t="1 = THE BEATLES" c={C.green}/><Opt t="2 = CT SCANNER" c={C.red}/></div>
    <T s={54} c={C.yellow}>swipe: the full story →</T></div>
  </Frame>);
  if(f===1) return (<Frame n={2} bg="kf6.jpg">
    <div><P s={44}>Godfrey Hounsfield’s first prototype sat on an old lathe bed.</P><T s={190} c={C.red}>9 days</T><T s={90}>for one scan</T></div>
    <Box bg="rgba(45,47,55,.92)"><P s={40}>Before CT, doctors found brain tumours by pumping <b style={{color:C.yellow}}>air</b> into the head (painful, and still a guess). His idea: X-ray the head from <b style={{color:C.orange}}>many angles</b>, and let a computer rebuild it, <b>slice by slice</b>.</P></Box>
  </Frame>);
  if(f===2) return (<Frame n={3} bg="kf4.jpg" pos="40% 8%">
    <div><P s={44}>Atkinson Morley Hospital, London:</P><T s={150} c={C.orange}>Oct 1, 1971</T></div>
    <Box bg="rgba(45,47,55,.92)"><P s={40}>First patient. On screen: a round <b style={{color:C.red}}>cyst</b> in the frontal lobe. Surgeons removed it… just like the picture. Nobel Prize: <b style={{color:C.yellow}}>1979</b>.</P></Box>
  </Frame>);
  if(f===3) return (<Frame n={4}>
    <T s={100} c={C.orange}>The paper</T>
    <div style={{background:'#f4f1ea',borderRadius:8,padding:'26px 36px',transform:'rotate(-1.2deg)',boxShadow:'0 24px 50px rgba(0,0,0,.6)'}}>
      <div style={{fontFamily:B,fontWeight:600,fontSize:24,color:'#8a1c25',letterSpacing:2}}>J MED IMAGING · 2021 · CC BY 4.0</div>
      <div style={{fontFamily:H,fontWeight:900,fontSize:66,lineHeight:0.98,color:'#1A1B20',marginTop:8}}>How CT happened: the early development of medical computed tomography</div>
      <div style={{fontFamily:B,fontWeight:600,fontSize:30,color:'#333',marginTop:10}}>Schulz RA, Stein JA, Pelc NJ · 8(5):052110</div>
    </div>
    <div style={{display:'flex',flexDirection:'column',gap:14}}>
      <Row c={C.yellow}>1 Oct 1971 · first head scan</Row>
      <Row c={C.red}>Lathe-bed prototype: 9 days / scan</Row>
      <Row c={C.green}>Nobel Prize 1979 (with Cormack)</Row>
    </div>
  </Frame>);
  if(f===4) return (<Frame n={5}>
    <T s={96} c={C.orange}>Save this for your exam</T>
    <div style={{display:'flex',gap:24,justifyContent:'center',alignItems:'flex-start'}}>
      <Ph src="hounsfield_1996_crop.jpg" w={400} h={460} label="Godfrey Hounsfield" cap="Witness Seminar 1996 · CC BY-SA 4.0" pos="70% 30%"/>
      <Ph src="ct_prototype_drawing.png" w={440} h={460} label="first CT prototype" cap="AlexGustschin · CC BY-SA 4.0" fit="contain"/>
    </div>
    <Box bg={C.card}><P s={40}><b style={{color:C.yellow}}>CT:</b> X-rays from many angles + a computer that rebuilds the body in <b style={{color:C.orange}}>slices</b>. CT density units are called <b style={{color:C.orange}}>Hounsfield units</b>, after him.</P></Box>
  </Frame>);
  return (<Frame n={6}>
    <T s={100}>So… <span style={{color:C.orange}}>1 or 2?</span></T>
    <div style={{display:'flex',justifyContent:'center'}}><Ph src="atkinson_morley_1_crop.jpg" w={620} h={400} label="Atkinson Morley Hospital" cap="Richard Rogerson · CC BY-SA 2.0"/></div>
    <Box bg={C.card}><P s={40}>What changed the world more: <b style={{color:C.green}}>1 = the Beatles</b>, <b style={{color:C.red}}>2 = the CT scanner</b>? Send this to an engineer friend.</P></Box>
    <P s={21} c={C.mute}>Sources: Schulz RA, Stein JA, Pelc NJ. How CT happened: the early development of medical computed tomography. J Med Imaging 2021;8(5):052110. doi:10.1117/1.JMI.8.5.052110 (CC BY 4.0) · Ambrose J, Hounsfield GN. Br J Radiol 1973;46:148–9. CT was co-funded by the UK Department of Health. Images: Wikimedia Commons (Hounsfield 1996 CC BY-SA 4.0; prototype AlexGustschin CC BY-SA 4.0; hospital R. Rogerson CC BY-SA 2.0); 3D scenes: Gemini. For education, not medical advice.</P>
  </Frame>);
};
