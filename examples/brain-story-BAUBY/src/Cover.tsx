import React from 'react';
import {AbsoluteFill} from 'remotion';
import '@fontsource/barlow-condensed/800.css';
import '@fontsource/barlow-condensed/900.css';
import '@fontsource/barlow/600.css';
const C={bg:'#1A1B20',red:'#E0263A',orange:'#F28C28',yellow:'#FFD23F',blue:'#7FC8FF',text:'#F2F2F4'};
const H="'Barlow Condensed', sans-serif";
const B="'Barlow', sans-serif";
// Brain Story #15: Jean-Dominique Bauby, locked-in syndrome (stroke Dec 8, 1995).
// Code-only cover (no photo of Bauby: his photos and the 2007 film are under copyright).
// Twist words on screen at second 0-1: "ONE EYELID" + "A WHOLE BOOK".
const LETTERS=['E','S','A','R','I','N','T','U','L'];

const Eye: React.FC = () => (
  <svg width={900} height={520} viewBox="0 0 900 520">
    <defs>
      <radialGradient id="glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#7FC8FF" stopOpacity="0.35"/>
        <stop offset="100%" stopColor="#7FC8FF" stopOpacity="0"/>
      </radialGradient>
      <radialGradient id="iris" cx="50%" cy="45%" r="55%">
        <stop offset="0%" stopColor="#CFE9FF"/>
        <stop offset="45%" stopColor="#6E8FA8"/>
        <stop offset="100%" stopColor="#2B323B"/>
      </radialGradient>
      <linearGradient id="lid" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#4A4D55"/>
        <stop offset="100%" stopColor="#2A2C32"/>
      </linearGradient>
      <clipPath id="almond"><path d="M60 270 Q450 30 840 270 Q450 510 60 270 Z"/></clipPath>
    </defs>
    <ellipse cx="450" cy="270" rx="440" ry="250" fill="url(#glow)"/>
    <path d="M60 270 Q450 30 840 270 Q450 510 60 270 Z" fill="#D9DCE2"/>
    <g clipPath="url(#almond)">
      <circle cx="450" cy="285" r="150" fill="url(#iris)"/>
      <circle cx="450" cy="285" r="62" fill="#0D0E11"/>
      <circle cx="405" cy="240" r="22" fill="#FFFFFF" opacity="0.85"/>
      {/* upper lid half lowered: the blink */}
      <path d="M40 60 L860 60 L860 250 Q450 150 40 250 Z" fill="url(#lid)"/>
      <path d="M60 250 Q450 152 840 250" stroke="#16171B" strokeWidth="10" fill="none"/>
    </g>
    <path d="M60 270 Q450 30 840 270 Q450 510 60 270 Z" fill="none" stroke="#A9ADB6" strokeWidth="8"/>
    {Array.from({length:13}).map((_,i)=>{const t=(i+1)/14;const x=60+780*t;const y=250-100*Math.sin(Math.PI*t)*0.98;
      return <line key={i} x1={x} y1={y} x2={x+(t-0.5)*60} y2={y-58} stroke="#8D919A" strokeWidth="7" strokeLinecap="round"/>;})}
  </svg>
);

export const Cover: React.FC = () => (
  <AbsoluteFill style={{background:`radial-gradient(circle at 50% 52%, #2E323B 0%, ${C.bg} 62%)`,fontFamily:H,color:C.text}}>
    <div style={{position:'absolute',top:66,left:66,fontWeight:800,fontSize:46,color:'#B4B6C0'}}>#NeuroMot</div>
    <div style={{position:'absolute',top:130,left:62,border:`4px solid ${C.orange}`,color:C.orange,fontWeight:900,fontSize:46,padding:'2px 18px'}}>BRAIN STORY #15</div>
    <div style={{position:'absolute',top:66,right:60,background:C.red,color:'#fff',fontWeight:900,fontSize:40,padding:'6px 20px',borderRadius:30}}>TRUE CASE · 1995</div>
    <div style={{position:'absolute',top:236,left:62,right:62,fontWeight:900,fontSize:140,lineHeight:0.9,textTransform:'uppercase',textShadow:'0 8px 28px rgba(0,0,0,.85)'}}>
      A whole book.<br/><span style={{color:C.orange}}>One eyelid.</span></div>
    <div style={{position:'absolute',top:520,left:66,width:940,fontFamily:B,fontWeight:600,fontSize:46,lineHeight:1.2,color:'#E4E5EA'}}>
      No voice. No movement. <span style={{color:C.yellow}}>Mind fully awake.</span></div>
    <div style={{position:'absolute',top:690,left:90}}><Eye/></div>
    <div style={{position:'absolute',top:1225,left:0,right:0,display:'flex',justifyContent:'center',gap:14}}>
      {LETTERS.map((l,i)=>(
        <div key={l} style={{width:92,height:112,borderRadius:14,display:'flex',alignItems:'center',justifyContent:'center',fontWeight:900,fontSize:84,
          background:i===0?C.yellow:'rgba(242,242,244,.08)',color:i===0?C.bg:'#C9CAD0',border:i===0?'none':'3px solid #4A4D55',
          boxShadow:i===0?'0 0 40px rgba(255,210,63,.55)':'none'}}>{l}</div>))}
    </div>
    <div style={{position:'absolute',top:1400,left:0,right:0,display:'flex',justifyContent:'center'}}>
      <div style={{border:`5px solid ${C.orange}`,background:'rgba(26,27,32,.92)',color:C.text,borderRadius:18,padding:'10px 30px',fontWeight:900,fontSize:58}}>LOCKED-IN <span style={{color:C.blue}}>SYNDROME</span></div>
    </div>
  </AbsoluteFill>
);
