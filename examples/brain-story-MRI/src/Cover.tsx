import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import '@fontsource/barlow-condensed/800.css';
import '@fontsource/barlow-condensed/900.css';
import '@fontsource/barlow/600.css';
const C={bg:'#1A1B20',red:'#E0263A',orange:'#F28C28',yellow:'#FFD23F',blue:'#7FC8FF',text:'#F2F2F4'};
const H="'Barlow Condensed', sans-serif";
const B="'Barlow', sans-serif";
// Brain Story #14: Indomitable, first full-body MRI scan, 3 July 1977. Background = Gemini keyframe 1 (glass torso in ring magnet, made 2026-12-02 STEP 1).
// Fix from 2026-12-01: twist words on screen at second 0-1 = "5 HOURS" + "NO NOBEL".
export const Cover: React.FC = () => (
  <AbsoluteFill style={{background:C.bg,fontFamily:H,color:C.text}}>
    <Img src={staticFile('kf1.jpg')} style={{position:'absolute',left:0,top:300,width:1080,height:1935,objectFit:'cover',objectPosition:'50% 45%'}}/>
    <div style={{position:'absolute',inset:0,background:'linear-gradient(180deg, rgba(26,27,32,1) 0%, rgba(26,27,32,1) 22%, rgba(26,27,32,.55) 34%, rgba(26,27,32,0) 46%, rgba(26,27,32,0) 62%, rgba(26,27,32,.85) 78%, rgba(26,27,32,1) 100%)'}}/>
    <div style={{position:'absolute',top:66,left:66,fontWeight:800,fontSize:46,color:'#B4B6C0'}}>#NeuroMot</div>
    <div style={{position:'absolute',top:130,left:62,border:`4px solid ${C.orange}`,color:C.orange,fontWeight:900,fontSize:46,padding:'2px 18px',background:'rgba(26,27,32,.6)'}}>BRAIN STORY #14</div>
    <div style={{position:'absolute',top:66,right:60,background:C.red,color:'#fff',fontWeight:900,fontSize:40,padding:'6px 20px',borderRadius:30}}>TRUE CASE · 1977</div>
    <div style={{position:'absolute',top:236,left:62,right:62,fontWeight:900,fontSize:136,lineHeight:0.9,textTransform:'uppercase',textShadow:'0 8px 28px rgba(0,0,0,.85)'}}>
      <span style={{color:C.orange}}>5 hours</span><br/>for one picture.</div>
    <div style={{position:'absolute',top:510,left:66,width:930,fontFamily:B,fontWeight:600,fontSize:46,lineHeight:1.2,color:'#E4E5EA',textShadow:'0 4px 14px rgba(0,0,0,.9)'}}>
      And the man who built the machine <span style={{color:C.yellow}}>never got the Nobel.</span></div>
    <div style={{position:'absolute',left:610,top:1010,border:`5px solid ${C.red}`,background:'rgba(26,27,32,.88)',borderRadius:18,padding:'10px 30px',textAlign:'center',transform:'rotate(-3deg)',boxShadow:'0 20px 50px rgba(0,0,0,.7)'}}>
      <div style={{fontFamily:B,fontWeight:600,fontSize:30,color:'#C9CAD0'}}>the builder</div>
      <div style={{fontWeight:900,fontSize:110,lineHeight:1,color:C.red}}>NO</div>
      <div style={{fontWeight:900,fontSize:110,lineHeight:1,color:C.text}}>NOBEL</div>
    </div>
    <div style={{position:'absolute',top:1400,left:0,right:0,display:'flex',justifyContent:'center'}}>
      <div style={{border:`5px solid ${C.orange}`,background:'rgba(26,27,32,.92)',color:C.text,borderRadius:18,padding:'10px 30px',fontWeight:900,fontSize:54}}>THE FIRST <span style={{color:C.blue}}>BODY MRI</span></div>
    </div>
  </AbsoluteFill>
);
