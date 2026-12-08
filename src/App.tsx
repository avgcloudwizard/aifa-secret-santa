"use client";
import {useEffect,useRef,useState} from "react";
import {SantaFlight} from "./components/santa-flight";
import {Airfield,Snow} from "./components/airfield";
import {fields,roster} from "./lib/exchange";
type Person=typeof roster[number]&{sample?:boolean};
type State={list:Person[],count:number,drawn:boolean,me:string,owner?:boolean,notes:string[]|null};
const empty=["","","",""];
type DemoAction={action:string,id?:number,password?:string,notes?:string[]};
const sampleList=roster.map(p=>({...p,sample:true}));
let activeId="";
const saved=new Map<string,string[]>();
async function api(data?:DemoAction):Promise<any>{
 if(!data)return {list:sampleList,count:saved.size,drawn:true,me:activeId,notes:saved.get(activeId)||["","","",""]};
 if(data.action==="login"){activeId=String(data.id);return}
 if(data.action==="logout"){activeId="";return}
 if(data.action==="save"&&activeId&&data.notes?.some(n=>n.trim())){saved.set(activeId,data.notes.map(n=>n.trim()));return}
 if(data.action==="reveal"&&activeId){const recipient=sampleList[Number(activeId)%sampleList.length];return {recipient,notes:saved.get(String(recipient.id))||["Flying and photography","","A pocket notebook",""]}}
 throw Error("Add at least one sample preference.");
}
function Lock(){return <svg aria-hidden="true" width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4"><rect x="4" y="8" width="12" height="9" rx="2"/><path d="M7 8V6a3 3 0 0 1 6 0v2"/></svg>}
export default function Home(){
 const [s,S]=useState<State>({list:roster.map(p=>({...p,sample:true})),count:0,drawn:false,me:"",notes:null});
 const [ready,Ready]=useState(false),[panel,P]=useState(""),[batch,B]=useState(1),[search,Q]=useState(""),[selected,Select]=useState<Person>(roster[0]),[password,Password]=useState(""),[notes,Notes]=useState(empty),[msg,M]=useState(""),[failure,F]=useState(""),[busy,Busy]=useState(false),[reveal,Reveal]=useState<{recipient:Person,notes:string[]}|null>(null),[names,Names]=useState(""),[issued,Issued]=useState("");
 const dialog=useRef<HTMLDialogElement>(null);
 async function refresh(){const data=await api();S(data);Ready(true);F("");return data as State}
 useEffect(()=>{function load(){if(!document.hidden)refresh().catch(()=>F("Progress is unavailable. Please retry."))}load();const t=setInterval(load,30000);window.addEventListener("focus",load);return()=>{clearInterval(t);window.removeEventListener("focus",load)}},[]);
 useEffect(()=>{if(panel&&!dialog.current?.open)dialog.current?.showModal();if(!panel&&dialog.current?.open)dialog.current.close();document.body.style.overflow=panel?"hidden":"";return()=>{document.body.style.overflow=""}},[panel]);
 function open(page:string){M("");Password("");Reveal(null);Issued("");Q("");P(page)}
 function account(){if(s.me==="admin")open("organiser");else if(s.me){Notes(s.notes||empty);open("profile")}else open("batches")}
 function list(b:number){B(b);open("list")}
 async function run(fn:()=>Promise<void>){Busy(true);M("");try{await fn()}catch(e){M(e instanceof Error?e.message:"Please try again.")}finally{Busy(false)}}
 const members=s.list.filter(p=>p.batch===batch), mine=s.list.find(p=>String(p.id)===s.me);
 function rows(){return <div className="batchrows">{[1,2,3].map(b=><button key={b} className="batchrow" onClick={()=>list(b)}><span className="insignia" aria-hidden="true">{Array.from({length:b},(_,i)=><i key={i}/>)}</span><span>Batch {b}</span><small>{b===1?27:28} cadets</small><span className="plus" aria-hidden="true">+</span></button>)}</div>}
 function login(){return <><p>This is a sample account. Preferences last until you refresh the page.</p><button className="primary" onClick={()=>run(async()=>{await api({action:"login",id:selected.id});const state=await refresh();Notes(state.notes||empty);open("profile")})}>Open sample profile</button></>}
 return <><Snow/><SantaFlight/><header className="wrap"><a className="brand" href="#" aria-label="AIFA home"><img src="./favicon.svg" alt=""/>AIFA</a><nav><button onClick={()=>open("how")}>How it works</button><button className="auth" onClick={account}><Lock/>{s.me?"My profile":"Try demo"}</button></nav></header>
 <main><section className="hero"><Airfield/><div className="wrap heroInner"><div className="eyebrow"><i/> AIFA <b>/</b> SECRET SANTA <b>/</b> 2026</div><h1>A little mystery.<br/><em>Between cadets.</em></h1><p>Three batches. One Secret Santa.</p><button className="primary" onClick={()=>open("batches")}>Find your name</button></div></section>
 <section className="directory wrap"><div><div className="eyebrow">CADET DIRECTORY</div><h2>Choose your batch.</h2>{s.list.some(p=>p.sample)&&<small className="sample">Demo · Sample names and pairings</small>}</div>{rows()}</section>
 <section className="progress wrap"><div><div className="eyebrow">DEMO PROGRESS</div><h2>Preferences submitted</h2></div><div><div className="meterlabel"><span>{ready?s.count:"—"} <small>/ 83 cadets</small></span><small>{ready?Math.round(s.count/83*100)+"%":"Loading"}</small></div><progress value={s.count} max="83" aria-label="Cadets with saved preferences"/>{failure&&<button onClick={()=>run(async()=>{await refresh()})}>{failure}</button>}</div></section></main>
 <footer className="wrap"><span>AIFA / Secret Santa 2026</span><span>Interactive demo</span></footer>
 <dialog aria-label="Secret Santa account and event details" ref={dialog} onCancel={e=>{if(busy)e.preventDefault();else P("")}} onClose={()=>P("")}><div className="modal"><div className="dialogtop"><span className="eyebrow">AIFA / SECRET SANTA</span><button aria-label="Close" disabled={busy} onClick={()=>P("")}>×</button></div>
 {panel==="how"&&<><h2>How it works</h2><ol><li>Choose your batch and find your name.</li><li>Open a sample profile and add a few gift preferences.</li><li>Preview a sample recipient. The live event draw is separate.</li></ol></>}
 {panel==="batches"&&<><h2>Choose your batch.</h2>{rows()}</>}
 {panel==="list"&&<><button className="back" onClick={()=>open("batches")}>All batches</button><h2>Batch {batch}</h2><p>{members.length} cadets{members.some(p=>p.sample)?" · Sample roster":""}</p><label>Search by name<input type="search" value={search} onChange={e=>Q(e.target.value)} placeholder="Enter a name"/></label><div className="names">{members.filter(p=>p.name.toLowerCase().includes(search.trim().toLowerCase())).map(p=><button key={p.id} onClick={()=>{Select(p);open("login")}}>{p.name}</button>)}{!members.some(p=>p.name.toLowerCase().includes(search.trim().toLowerCase()))&&<p>No matching cadets.</p>}</div></>}
 {panel==="login"&&<><button className="back" onClick={()=>list(batch)}>Batch {batch}</button><h2>{selected.name}</h2>{login()}</>}
 {panel==="profile"&&<><div className="eyebrow">BATCH {mine?.batch}</div><h2>{mine?.name}</h2><h3>Your preferences</h3><form onSubmit={e=>{e.preventDefault();run(async()=>{await api({action:"save",notes});await refresh();M("Preferences saved.")})}}>{fields.map((f,i)=><label key={f}>{f}<textarea maxLength={600} rows={2} value={notes[i]} onChange={e=>Notes(notes.map((n,j)=>i===j?e.target.value:n))}/></label>)}<button className="primary" disabled={busy}>Save preferences</button></form><div className="subsection"><h3>Your recipient</h3>{!s.drawn?<p>The organiser hasn’t run the draw yet.</p>:reveal?<div className="reveal"><h2>{reveal.recipient.name}</h2><p>Batch {reveal.recipient.batch}</p>{reveal.notes.some(Boolean)?reveal.notes.map((n,i)=>n&&<div key={i}><h4>{fields[i]}</h4><p>{n}</p></div>):<p>They haven’t added preferences yet.</p>}</div>:<button disabled={busy} className="secondary" onClick={()=>run(async()=>Reveal(await api({action:"reveal"})))}>Preview sample recipient</button>}</div></>}
 {msg&&<p role="status" className="message">{msg}</p>}{busy&&<small role="status">Working…</small>}
 {(panel==="organiser"||panel==="profile")&&<button className="back logout" disabled={busy} onClick={()=>run(async()=>{await api({action:"logout"});await refresh();Notes(empty);open("")})}>Sign out</button>}
 </div></dialog></>
}
