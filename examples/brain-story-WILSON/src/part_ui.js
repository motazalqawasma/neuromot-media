const HL='line-height:.88;',R1='<span style="color:#ff6b4f">',B1='<span style="color:#7fb0ff">',O1='<span class=or>',Z='</span>';
const tt=(id,h,z,Y=165)=>mk('front',id,'hd sh',h,C+`top:${Y}px;font-size:${z}px;`+HL+SH);
const cd=(id,Y,a,b,z,bg,fg,H=300)=>mk('mid',id,'',`<div class=hd style="font-size:80px;opacity:.85">${a}</div><div class=hd style="font-size:${z}px;margin-top:6px;line-height:.95">${b}</div>`,`left:90px;top:${Y}px;width:900px;height:${H}px;padding:32px 46px;background:${bg};color:${fg};box-shadow:0 24px 60px rgba(0,0,0,.5)`);
const OR=['#ff9a3c','#1b1c20'],WH=['#e6e7ea','#1b1c20'],DK=['#26282e','#fff'],BL=['#4f86f0','#fff'],RD=['#a3230f','#fff'];
const slide=(x,id,t,e,d=-1)=>show(id,vis(x,t,e),`translateX(${(1-E(x,t,.4))*1000*d}px)`);
const fadeB=id=>D[id].children[0].style.webkitMaskImage='linear-gradient(180deg,#000 70%,transparent 98%)';
const credit=h=>mk('front','pc','tag',h,C+'top:1560px;font-size:34px;'+SH);
const GL=(x,on)=>{$('gl').style.visibility=on?'visible':'hidden'};const gop=(x,a,b)=>{$('gl').style.opacity=E(x,a,.35)*(1-IO(x,b,b+.25))};
