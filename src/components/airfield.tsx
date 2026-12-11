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
 // Offset is measured in half-runway widths. All markings share the vanishing point.
 function point(depth: number, offset: number) {
   return [910 + depth * (-210 + offset * 385), 170 + depth * 130];
 }
 function stripe(start: number, end: number, offset: number, halfWidth: number) {
   return [point(start, offset-halfWidth), point(end, offset-halfWidth),
           point(end, offset+halfWidth), point(start, offset+halfWidth)].map(p => p.join(",")).join(" ");
 }
 return <svg className="airfield" viewBox="0 0 1400 300" preserveAspectRatio="none" aria-hidden="true">
   <defs>
     <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
       <stop stopColor="#253441"/><stop offset="1" stopColor="#14202b"/>
     </linearGradient>
   </defs>
   {contours.map((d,j)=><path key={j} d={d} fill="none" stroke="#99b4ca" strokeOpacity={.19-j*.0035} strokeWidth=".8"/>)}
   <polygon points={stripe(0,1,0,1)} fill="url(#ground)"/>
   {[-1,1].map(side=><g key={side}>
     <polygon points={stripe(.018,1,side*.965,.0045)} fill="#afc5d2" opacity=".40"/>
     {Array.from({length:15},(_,i)=>{
       const depth=((i+1)/15)**2;
       const [x,y]=point(depth,side);
       return <g key={i}>
         <ellipse cx={x} cy={y} rx={1.2+depth*4.2} ry={.8+depth*1.4} fill="#a2d9ff" opacity=".22"/>
         <ellipse cx={x} cy={y} rx={.8+depth*1.8} ry={.48+depth*.75} fill="#d5ecff"/>
       </g>;
     })}
   </g>)}
   {Array.from({length:8},(_,i)=>{
     const end=((i+1)/8)**2, start=((i+.62)/8)**2;
     return <polygon key={i} points={stripe(start,end,0,.009)} fill="#cad9e1" opacity=".63"/>;
   })}
 </svg>;
}
