import React from 'react';
import {AbsoluteFill, useCurrentFrame, Img, staticFile} from 'remotion';
import '@fontsource/barlow-condensed/800.css';
import '@fontsource/barlow-condensed/900.css';
import '@fontsource/barlow/600.css';
// Carousel for Sun 2026-11-29 "The electric knife, 1926" (Brain Story #12): no Gemini (no browser) -> real photos as backgrounds (1-3) + paper card / real images (4-6)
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
const Frame: React.FC<{n:number;bg?:string;children:React.ReactNode}> = ({n,bg,children}) => (
  <AbsoluteFill style={{background:`radial-gradient(circle at 50% 70%, #25262E 0%, ${C.bg} 70%)`,color:C.text}}>
    {bg && <><Img src={staticFile(bg)} style={{position:'absolute',inset:0,width:1080,height:1350,objectFit:'cover',objectPosition:'50% 25%',filter:'grayscale(.4)'}}/>
      <AbsoluteFill style={{background:'linear-gradient(180deg, rgba(26,27,32,.85) 0%, rgba(26,27,32,.25) 40%, rgba(26,27,32,.1) 60%, rgba(26,27,32,.85) 100%)'}}/></>}
    <AbsoluteFill style={{padding:'60px 70px 90px',display:'flex',flexDirection:'column'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div style={{fontFamily:H,fontWeight:800,fontSize:40}}>#NeuroMot</div>
        <div style={{display:'flex',gap:14}}>
          <div style={{border:`3px solid ${C.orange}`,color:C.orange,fontFamily:H,fontWeight:900,fontSize:34,padding:'2px 14px',borderRadius:10,background:'rgba(26,27,32,.6)'}}>BRAIN STORY #12</div>
          <div style={{background:C.red,color:'#fff',fontFamily:H,fontWeight:900,fontSize:34,padding:'4px 16px',borderRadius:10}}>TRUE CASE · 1926</div>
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
  if(f===0) return (<Frame n={1} bg="bovie_unit_02.jpg">
    <div><P s={46}>1926: an electric knife stopped brain surgery bleeding. Its inventor sold the rights for <b style={{color:C.yellow}}>1 dollar</b>.</P><T s={124}>Your idea saves lives.<br/><span style={{color:C.orange}}>What do you do?</span></T></div>
    <div style={{display:'flex',flexDirection:'column',gap:22}}><div style={{display:'flex',gap:22,flexWrap:'wrap'}}><Opt t="1 = GIVE IT AWAY" c={C.green}/><Opt t="2 = SELL IT" c={C.red}/></div>
    <T s={54} c={C.yellow}>swipe: the full story →</T></div>
  </Frame>);
  if(f===1) return (<Frame n={2} bg="cushing_portrait.jpg">
    <div><T s={150} c={C.text}>The enemy:</T><T s={170} c={C.red}>Blood</T></div>
    <Box bg="rgba(45,47,55,.92)"><P s={40}><b>Harvey Cushing</b>, the father of neurosurgery: cut the brain and it <b style={{color:C.red}}>bleeds</b>. Some tumours were called <b style={{color:C.yellow}}>inoperable</b>. So he asked a Harvard physicist, <b style={{color:C.orange}}>William T. Bovie</b>: could electricity stop the bleeding?</P></Box>
  </Frame>);
  if(f===2) return (<Frame n={3} bg="cushing_theatre_gown.jpg">
    <div><P s={44}>Boston, Peter Bent Brigham Hospital:</P><T s={150} c={C.orange}>Oct 1, 1926</T></div>
    <Box bg="rgba(45,47,55,.92)"><P s={40}>One machine, two currents: one <b style={{color:C.red}}>CUTS</b>, one <b style={{color:C.yellow}}>SEALS</b>. Tumours once called inoperable could now come out. Cushing never really learned the physics… like driving without knowing the engine.</P></Box>
  </Frame>);
  if(f===3) return (<Frame n={4}>
    <T s={100} c={C.orange}>The paper</T>
    <div style={{background:'#f4f1ea',borderRadius:8,padding:'26px 36px',transform:'rotate(-1.2deg)',boxShadow:'0 24px 50px rgba(0,0,0,.6)'}}>
      <div style={{fontFamily:B,fontWeight:600,fontSize:24,color:'#8a1c25',letterSpacing:2}}>SURGERY, GYNECOLOGY AND OBSTETRICS · 1928</div>
      <div style={{fontFamily:H,fontWeight:900,fontSize:66,lineHeight:0.98,color:'#1A1B20',marginTop:8}}>Electro-surgery as an aid to the removal of intracranial tumors</div>
      <div style={{fontFamily:B,fontWeight:600,fontSize:30,color:'#333',marginTop:10}}>Cushing H, Bovie WT · 47:751–84</div>
    </div>
    <div style={{display:'flex',flexDirection:'column',gap:14}}>
      <Row c={C.yellow}>1926 · first use in Boston</Row>
      <Row c={C.red}>Current 1 cuts</Row>
      <Row c={C.green}>Current 2 seals the vessels</Row>
    </div>
  </Frame>);
  if(f===4) return (<Frame n={5}>
    <T s={96} c={C.orange}>Save this for your exam</T>
    <div style={{display:'flex',gap:24,justifyContent:'center',alignItems:'flex-start'}}>
      <Ph src="bovie_unit_01.jpg" w={420} h={460} label="early Bovie unit" cap="Musée André Vésale · Jmh2o, CC BY-SA 4.0" pos="50% 40%"/>
      <Ph src="cushing_portrait.jpg" w={420} h={460} label="Harvey Cushing" cap="public domain (Wikimedia Commons)" pos="50% 25%"/>
    </div>
    <Box bg={C.card}><P s={40}><b style={{color:C.yellow}}>Electrosurgery:</b> high-frequency current that can <b style={{color:C.red}}>cut</b> tissue and <b style={{color:C.green}}>coagulate</b> (seal) bleeding vessels. Surgeons still call the tool <b style={{color:C.orange}}>“the Bovie”</b>.</P></Box>
  </Frame>);
  return (<Frame n={6}>
    <T s={100}>So… <span style={{color:C.orange}}>1 or 2?</span></T>
    <div style={{display:'flex',justifyContent:'center'}}>
      <div style={{width:300,height:300,borderRadius:'50%',background:'radial-gradient(circle at 35% 30%, #F6E7A8 0%, #E0B84A 45%, #9C7A22 100%)',border:'8px solid #7A5C14',display:'flex',alignItems:'center',justifyContent:'center',transform:'rotate(-8deg)',boxShadow:'0 24px 60px rgba(0,0,0,.8)'}}><div style={{fontFamily:H,fontWeight:900,fontSize:170,color:'#5A420C'}}>$1</div></div>
    </div>
    <Box bg={C.card}><P s={40}>Bovie sold the rights for 1 dollar. Your idea saves lives: <b style={{color:C.green}}>1 = give it away</b>, <b style={{color:C.red}}>2 = sell it and build the next one</b>? Send this to your friend with the million-dollar idea.</P></Box>
    <P s={21} c={C.mute}>Sources: Cushing H, Bovie WT. Electro-surgery as an aid to the removal of intracranial tumors. Surg Gynecol Obstet 1928;47:751–84 · Voorhees JR et al. J Neurosurg 2005;102(4):745–52. doi:10.3171/jns.2005.102.4.0745 · Meals RA et al. Clin Orthop Relat Res 2010. doi:10.1007/s11999-009-1221-z. Images: Wikimedia Commons (Cushing, public domain; Cushing in theatre gown, Wellcome Collection CC BY 4.0; Bovie unit, Jmh2o CC BY-SA 4.0). For education, not medical advice.</P>
  </Frame>);
};
