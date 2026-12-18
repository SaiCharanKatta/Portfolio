import React,{useEffect,useRef} from 'react';
/** Image-driven pixel particle portrait. Replace public/images/profile.jpg without changing this component. */
type Dot={x:number;y:number;ox:number;oy:number;r:number;g:number;b:number;a:number;phase:number};
export default function ParticlePortrait(){
 const canvas=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  const el=canvas.current;if(!el)return;const ctx=el.getContext('2d');if(!ctx)return;
  const img=new Image();img.src=import.meta.env.BASE_URL+'images/profile.jpg';
  let dots:Dot[]=[];let raf=0;let visible=true;let pointer={x:-1000,y:-1000};
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const onMove=(e:PointerEvent)=>{const b=el.getBoundingClientRect();pointer={x:(e.clientX-b.left)*el.width/b.width,y:(e.clientY-b.top)*el.height/b.height}};
  const onScroll=()=>{visible=true};window.addEventListener('pointermove',onMove);window.addEventListener('scroll',onScroll,{passive:true});
  const W=420,H=510;el.width=W;el.height=H;
  img.onload=()=>{
   const off=document.createElement('canvas');off.width=W;off.height=H;const c=off.getContext('2d');if(!c)return;
   const scale=Math.max(W/img.width,H/img.height);const iw=img.width*scale,ih=img.height*scale;c.drawImage(img,(W-iw)/2,(H-ih)/2,iw,ih);
   const data=c.getImageData(0,0,W,H).data;dots=[];
   const step=4;for(let y=step;y<H-step;y+=step)for(let x=step;x<W-step;x+=step){const i=(y*W+x)*4;const r=data[i],g=data[i+1],b=data[i+2];const brightness=(r+g+b)/3;
    if(data[i+3]<120||brightness<12||Math.random()>.87)continue;
    dots.push({x,y,ox:x+(Math.random()-.5)*W*1.8,oy:y+(Math.random()-.5)*H*1.8,r,g,b,a:0,phase:Math.random()*6.28});
   }
   if(reduced){draw(performance.now());return}raf=requestAnimationFrame(draw);
  };
  img.onerror=()=>{if(ctx){ctx.fillStyle='#a9a2ff';ctx.font='15px sans-serif';ctx.textAlign='center';ctx.fillText('Portrait image pending',W/2,H/2)}};
  const start=performance.now();
  function draw(now:number){if(!ctx)return;ctx.clearRect(0,0,W,H);const t=(now-start)/1000;const assemble=reduced?1:Math.min(1,Math.max(0,(t-0.2)/2.6));
   const ease=1-Math.pow(1-assemble,3);const scroll=window.scrollY;const disperse=reduced?0:Math.min(.9,Math.max(0,(scroll-160)/650));
   for(const p of dots){const dx=p.x-pointer.x,dy=p.y-pointer.y;const d=Math.hypot(dx,dy);const push=d<75?(1-d/75)*20:0;const wave=Math.sin(t*1.2+p.phase)*1.5;
    const x=p.ox*(1-ease)+p.x*ease+(p.x-W/2)*disperse*.45+(d?dx/d*push:0)+wave;
    const y=p.oy*(1-ease)+p.y*ease+(p.y-H/2)*disperse*.45+(d?dy/d*push:0);
    ctx.fillStyle='rgba('+p.r+','+p.g+','+p.b+','+(Math.min(1,.25+ease*.85)*(1-disperse*.5))+')';
    ctx.fillRect(x,y,2.8,2.8);
   }if(!reduced&&visible)raf=requestAnimationFrame(draw)}
  return()=>{cancelAnimationFrame(raf);window.removeEventListener('pointermove',onMove);window.removeEventListener('scroll',onScroll)};
 },[]);
 return <div className="portrait-stage portrait-pixel-stage"><canvas className="portrait-particles" ref={canvas} width={420} height={510} role="img" aria-label="Pixel particle portrait of Sai Charan Katta"/></div>;
}
