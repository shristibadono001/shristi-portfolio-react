import { useEffect } from 'react';

// Moving hair, leaves, fireflies and shooting star on the header canvas
export function useHeroEffects(canvasRef, dayRef, moonRef) {
  useEffect(() => {
const c=canvasRef.current,x=c.getContext("2d"),R=Math.random;
let frame;
const bits=Array.from({length:34},()=>({x:R(),y:R(),p:R()*7,s:.5+R()}));
const imgs=[dayRef.current,moonRef.current];
// moving parts, in picture pixels: left, right, top, bottom, sway, speed
const parts=[
  [185,435,515,790,7,2.2], // hair
  [280,435,730,866,5,2.6], // scarf ends
  [792,902,826,978,6,3.0], // squirrel tail
  [108,212,692,766,4,3.4]  // rabbit ears
];
function hair(t,W,H){
  const iw=imgs[0].naturalWidth,ih=imgs[0].naturalHeight;if(!iw)return;
  const s=Math.max(W/iw,H/ih),[ax,ay]=getComputedStyle(imgs[0]).objectPosition.split(" ").map(v=>parseFloat(v)/100);
  const ox=(W-iw*s)*ax,oy=(H-ih*s)*ay,k=iw/1402,dx=10,dy=3;
  const layers=[[imgs[0],1],[imgs[1],+getComputedStyle(imgs[1]).opacity]];
  for(const [im,a] of layers){
    if(!a||!im.complete)continue;x.globalAlpha=a;
    for(const [x0,x1,y0,y1,amp,sp] of parts){
      for(let y=y0;y<y1;y+=dy){
        const v=Math.sin(Math.PI*(y-y0)/(y1-y0)),wave=Math.sin(t*sp-y*.035)+.4*Math.sin(t*sp*1.7-y*.06);
        const d=px=>amp*v*wave*Math.sin(Math.PI*Math.min(1,(px-x0)/(x1-x0)));
        for(let px=x0;px<x1;px+=dx){
          const w=Math.min(dx,x1-px),a1=px+d(px),b1=px+w+d(px+w);
          x.drawImage(im,px*k,y*k,w*k,dy*k,ox+a1*k*s,oy+y*k*s,(b1-a1)*k*s+.6,dy*k*s+.6);
        }
      }
    }
  }
}
function draw(t){
  const W=c.width=c.clientWidth,H=c.height=c.clientHeight,n=document.documentElement.classList.contains("night");t/=1000;
  hair(t,W,H);
  bits.forEach((b,i)=>{
    if(n){ // fireflies low down, twinkling stars up high
      const star=i%2,px=(star?b.x:b.x+Math.sin(t*.3*b.s+b.p)*.03)*W,py=(star?b.y*.3:.6+b.y*.38+Math.cos(t*.5*b.s+b.p)*.02)*H,a=.5+.5*Math.sin(t*2*b.s+b.p);
      x.globalAlpha=a;x.fillStyle=star?"#fff":"#ffe66b";x.shadowColor=x.fillStyle;x.shadowBlur=star?6:16;
      x.beginPath();x.arc(px,py,star?1.4*b.s:2.2*b.s,0,7);x.fill();
    }else{ // leaves and petals on the breeze
      const px=((b.x+t*.025*b.s)%1.1-.05)*W,py=((b.y+t*.04*b.s)%1.1-.05)*H+Math.sin(t+b.p)*12;
      x.globalAlpha=.9;x.shadowBlur=0;x.fillStyle=i%3?"#b9d65a":"#fff0f5";
      x.beginPath();x.ellipse(px,py,7*b.s,3.5*b.s,t*b.s+b.p,0,7);x.fill();
    }
  });
  const k=(t%7)/1.1;
  if(n&&k<1){const sx=W*(.75-k*.3),sy=H*(.05+k*.18);x.globalAlpha=1-k;x.strokeStyle="#fff";x.lineWidth=2;x.beginPath();x.moveTo(sx,sy);x.lineTo(sx+70,sy-42);x.stroke();}
  frame=requestAnimationFrame(draw);
}
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) frame = requestAnimationFrame(draw);
return () => cancelAnimationFrame(frame);
  }, [canvasRef, dayRef, moonRef]);
}
