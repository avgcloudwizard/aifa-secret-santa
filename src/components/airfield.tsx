"use client";
import {useEffect,useRef} from "react";
export function Snow(){
 const ref=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
 const c=ref.current!,ctx=c.getContext("2d");if(!ctx)return;
 const motion=matchMedia("(prefers-reduced-motion: reduce)");
 let w=0,h=0,frame=0,last=0,flakes:{x:number,y:number,r:number,a:number,s:number}[]=[];
 function paint(time:number){
 const dt=Math.min((time-last)/1000,.05);last=time;ctx!.clearRect(0,0,w,h);
 for(const f of flakes){if(!motion.matches){f.y=(f.y+dt*f.s)%h;f.x=(f.x+dt*(2+Math.sin(f.y/80)*2)+w)%w}
 ctx!.beginPath();ctx!.arc(f.x,f.y,f.r,0,Math.PI*2);ctx!.fillStyle="rgba(202,222,239,"+f.a+")";ctx!.fill()}
 if(!motion.matches&&!document.hidden)frame=requestAnimationFrame(paint)}
 function start(){cancelAnimationFrame(frame);if(!document.hidden)paint(performance.now())}
 function size(){w=innerWidth;h=innerHeight;const d=Math.min(devicePixelRatio,2);c.width=w*d;c.height=h*d;ctx!.setTransform(d,0,0,d,0,0);flakes=Array.from({length:Math.min(115,Math.ceil(w*h/8000))},()=>({x:Math.random()*w,y:Math.random()*h,r:.4+Math.random()**2*1.25,a:.16+Math.random()*.52,s:4+Math.random()*13}));start()}
 size();window.addEventListener("resize",size);document.addEventListener("visibilitychange",start);motion.addEventListener("change",start);return()=>{cancelAnimationFrame(frame);window.removeEventListener("resize",size);document.removeEventListener("visibilitychange",start);motion.removeEventListener("change",start)}
 },[]);return <canvas ref={ref} className="snow" aria-hidden="true"/>;
}
export function Airfield(){
 const ridge=(x:number)=> 44*Math.exp(-((x-980)**2)/11000)+38*Math.exp(-((x-1110)**2)/13000)+21*Math.exp(-((x-855)**2)/19000)+12*Math.exp(-((x-130)**2)/12000);
 const contours=Array.from({length:34},(_,j)=>{
 const t=j/33;return Array.from({length:281},(_,i)=>{const x=i*5;const y=157+t*63-(1-t*.9)*ridge(x)*(1+.11*Math.sin(x*.05+t*7)+.07*Math.cos(x*.14+t*12))+(3+t*5)*Math.sin(x*.016+t*11)+1.5*Math.cos(x*.075+t*6);return (i?"L":"M")+x+" "+y.toFixed(1)}).join(" ")
 });
 return <svg className="airfield" viewBox="0 0 1400 300" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="ground" x2="0" y2="1"><stop stopColor="#0d1721"/><stop offset="1" stopColor="#080b10"/></linearGradient></defs>{contours.map((d,j)=><path key={j} d={d} fill="none" stroke="#99b4ca" strokeOpacity={.19-j*.0035} strokeWidth=".8"/>)}<path d="M910 170 L1070 300 H300 Z" fill="url(#ground)"/>{[-1,1].map(side=><g key={side}>{Array.from({length:15},(_,i)=>{const t=((i+1)/15)**2;const x=910+t*(-210+side*385),y=170+t*130;return <g key={i}><ellipse cx={x} cy={y} rx={1+t*4} ry={.7+t} fill="#91cef5" opacity=".13"/><ellipse cx={x} cy={y} rx={.7+t*1.8} ry={.4+t*.6} fill="#b8dfff" opacity=".8"/></g>})}</g>)}{Array.from({length:8},(_,i)=>{const t=((i+1)/8)**2;return <path key={i} d={`M${910-210*t} ${170+130*t}l${-2-t*16} ${1+t*10}`} stroke="#8c9fab" strokeWidth={.5+t*1.6} opacity=".37"/>})}</svg>
}
