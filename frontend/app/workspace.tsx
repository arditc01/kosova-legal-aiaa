"use client";
import { useEffect, useState, FormEvent, ReactNode } from "react";
import { LayoutDashboard, MessageSquareText, Search, FileSearch, FileBarChart, CalendarDays, FilePenLine, LibraryBig, FolderOpen, Settings, CircleHelp, BookOpen, Menu, ChevronDown, ChevronRight, Scale, ArrowUpRight, Plus, FileText, Clock3, Database, Globe2, Send, Copy, ThumbsUp, ThumbsDown, RefreshCw, Download, Trash2, Upload, PanelLeftClose, Check, ShieldCheck, BookMarked, Pencil, History, X, ListFilter, Sparkles, ExternalLink } from "lucide-react";
import { Lang, translate } from "./locale";
import { Button } from "../components/ui/button";
import { API, ApiError, request } from "./api-client";
type Row=Record<string,any>;
const nav=[["dashboard",LayoutDashboard],["assistant",MessageSquareText],["search",Search],["analyzer",FileSearch],["reports",FileBarChart],["deadlines",CalendarDays],["generator",FilePenLine],["knowledge",LibraryBig],["documents",FolderOpen]] as const;
const extras=[["sources",Database],["settings",Settings],["help",CircleHelp]] as const;
const views=[...nav,...extras].map(x=>x[0]).concat(["welcome"] as any);
function downloadText(name:string,text:string){
 const url=URL.createObjectURL(new Blob([text],{type:"text/plain;charset=utf-8"}));
 const a=document.createElement("a"); a.href=url; a.download=name; a.click(); setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function Brand(){return <div className="brand"><div className="brandMark"><Scale size={25} strokeWidth={1.8}/></div><div><strong>KOSOVA LEGAL <span>AI</span></strong><small>LEGAL INTELLIGENCE</small></div></div>}
function ScalesArt(){return <svg className="scalesArt" viewBox="0 0 370 230" fill="none" aria-hidden="true">
 <g stroke="#789cdb" opacity=".22" strokeWidth="1"><circle cx="200" cy="114" r="100"/><circle cx="200" cy="114" r="82"/><circle cx="200" cy="114" r="65"/><path d="M75 114h250M200 4v220M110 35l180 158M110 193L290 35"/></g>
 <g stroke="#b7d1ff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
 <path d="M200 38v131m-6-118h12m-14 116h16l9 10h-34l9-10zm-13 10h42v6h-42zM200 35c-6 0-6 9 0 9s6-9 0-9z"/>
 <path d="M200 54c-19 1-34 14-57 10-10-2-17-5-24-2m81-8c19 1 34 14 57 10 10-2 17-5 24-2"/>
 <path d="M144 65l-20 53h40l-20-53zm-23 54c4 10 13 15 23 15s19-5 23-15h-46zm135-54l-20 53h40l-20-53zm-23 54c4 10 13 15 23 15s19-5 23-15h-46z"/>
 <path opacity=".5" d="M195 76v79m10-79v79m-27 31h44M131 125h26m86 0h26"/>
 </g><g fill="#a7c5ff"><circle cx="97" cy="62" r="2"/><circle cx="297" cy="144" r="2"/><circle cx="248" cy="24" r="2"/></g>
 <g stroke="#a7c5ff" opacity=".7"><path d="M92 151h10m-5-5v10m210-76h10m-5-5v10"/></g>
 </svg>}
function Field({label,children}:{label:string,children:ReactNode}){return <label className="field"><span>{label}</span>{children}</label>}
export default function Workspace(){
 const [lang,setLang]=useState<Lang>("sq"), [view,setView]=useState("dashboard"), [mobile,setMobile]=useState(false),[collapsed,setCollapsed]=useState(false);
 const [health,setHealth]=useState<Row|null>(null),[docs,setDocs]=useState<Row[]>([]),[deadlines,setDeadlines]=useState<Row[]>([]),[sources,setSources]=useState<Row[]>([]),[error,setError]=useState(""),[busy,setBusy]=useState(false);
 const [today,setToday]=useState<Date|null>(null);
 const t=(key:string)=>translate(lang,key);
 function go(v:string){setView(v);setMobile(false);setError("");refresh(); if(typeof window!=="undefined") window.location.hash=v;}
 async function refresh(){
  try {const [h,d,dl,s]=await Promise.all([request("/health"),request("/documents"),request("/deadlines"),request("/search")]);setHealth(h);setDocs(d);setDeadlines(dl);setSources(s);}
  catch{setHealth(null);}
 }
 useEffect(()=>{
  setToday(new Date());const l=localStorage.getItem("legal-language"); if(l&&["sq","en","sr"].includes(l))setLang(l as Lang);
  const sync=()=>{const v=location.hash.slice(1);setView(views.includes(v as any)?v:"dashboard");};
  sync(); window.addEventListener("hashchange",sync);refresh();return()=>window.removeEventListener("hashchange",sync);
 },[]);
 useEffect(()=>{document.documentElement.lang=lang;localStorage.setItem("legal-language",lang);},[lang]);
 async function run(fn:()=>Promise<void>){
  setBusy(true);setError("");
  try{await fn();}
  catch(e){
   if(e instanceof ApiError){
    const key=({network:"networkError",timeout:"timeoutError",response:"responseError",http:"httpError"} as const)[e.code];
    setError(t(key)+(e.status?" (HTTP "+e.status+")":"")+(e.detail?" · "+e.detail:""));
   }else setError(t("error"));
  }finally{setBusy(false);}
 }
 async function remove(path:string){if(!window.confirm(t("confirm")))return;await run(async()=>{await request(path,"DELETE");await refresh();});}
 const label=(v:string)=>v==="welcome"?t("welcome"):t(v);
 const sidebarItem=([id,Icon]:readonly [string,any])=><button key={id} className={"navItem "+(view===id?"active":"")} onClick={()=>go(id)} title={t(id)}><Icon size={19} strokeWidth={1.8}/><span>{t(id)}</span>{view===id&&<i/>}</button>;
 return <div className={"shell "+(collapsed?"collapsed":"")}>
 <aside className={"sidebar "+(mobile?"mobileOpen":"")}><button className="brandButton" onClick={()=>go("welcome")}><Brand/></button>
 <div className="sideScroll"><div className="navLabel">{t("general")}</div>{nav.slice(0,1).map(sidebarItem)}
 <div className="navLabel second">{t("tools")}</div>{nav.slice(1).map(sidebarItem)}
 <div className="navLabel second">{t("workspace")}</div>{extras.map(sidebarItem)}</div>
 <div className="sideBottom"><div className="localIcon"><Scale size={19}/></div><div><strong>{t("local")}</strong><small>{t("localNote")}</small></div><button className="collapseBtn" onClick={()=>setCollapsed(!collapsed)} aria-label={t("menu")}><PanelLeftClose size={17}/></button></div>
 </aside>
 {mobile&&<button className="overlay" onClick={()=>setMobile(false)} aria-label={t("cancel")}/>}
 <main className="main"><header className="topbar"><div className="crumb"><button className="iconButton mobileMenu" onClick={()=>setMobile(true)} aria-label={t("menu")}><Menu size={20}/></button><button className="iconButton desktopMenu" onClick={()=>setCollapsed(!collapsed)} aria-label={t("menu")}><Menu size={20}/></button><span>{t("workspace")}</span><ChevronRight size={15}/><strong>{label(view)}</strong></div>
 <div className="topActions"><div className="langSelect"><Globe2 size={17}/><select aria-label={t("language")} value={lang} onChange={e=>setLang(e.target.value as Lang)}><option value="sq">Shqip</option><option value="en">English</option><option value="sr">Srpski</option></select><ChevronDown size={14}/></div><div className="avatar" title={t("local")}>KL</div></div></header>
 <div className="content">
 {error&&<div role="alert" className="error">{error}<button onClick={()=>setError("")} aria-label={t("cancel")}><X size={16}/></button></div>}
 {view==="dashboard"&&<>
 <div className="pageIntro"><div><div className="eyebrow"><span className="eyedot"/>{t("workspace")}</div><h1>{t("dashboard")}</h1></div>{today&&<div className="dateBadge"><CalendarDays size={16}/>{formatDate(today,lang)}</div>}</div>
 <section className="hero"><div className="heroGrid"/><ScalesArt/><div className="heroCopy"><div className="heroTag"><Scale size={14}/>{t("heroTag")}</div><h2>{t("heroTitle")}</h2><p>{t("heroText")}</p><div className="heroActions"><Button onClick={()=>go("assistant")}><MessageSquareText size={17}/>{t("ask")}<ArrowUpRight size={16}/></Button><button className="heroSecondary" onClick={()=>go("search")}><Search size={17}/>{t("explore")}</button></div></div></section>
 <section className="section"><div className="sectionHead"><div><h2>{t("quick")}</h2><p>{t("quickSub")}</p></div></div>
 <div className="quickGrid">{([["assistant",MessageSquareText,"chatDesc","blue"],["search",BookOpen,"searchDesc","violet"],["analyzer",FileSearch,"analyzeDesc","teal"],["generator",FilePenLine,"generateDesc","amber"]] as const).map(([id,Icon,desc,color])=><button className="quickCard" key={id} onClick={()=>go(id)}><div className={"quickIcon "+color}><Icon size={22}/></div><ArrowUpRight className="cardArrow" size={17}/><strong>{t(id)}</strong><p>{t(desc)}</p></button>)}</div></section>
 <div className="dashboardGrid"><section className="panel"><div className="panelHead"><div className="panelTitle"><CalendarDays size={19}/><h3>{t("upcoming")}</h3></div><button className="textBtn" onClick={()=>go("deadlines")}>{t("viewAll")} <ChevronRight size={14}/></button></div>
 {deadlines.filter(d=>d.status==="open"&&d.due>=new Date().toISOString().slice(0,10)).slice(0,3).length?deadlines.filter(d=>d.status==="open"&&d.due>=new Date().toISOString().slice(0,10)).slice(0,3).map(d=><div className="listRow" key={d.id}><strong>{d.title}</strong><span>{d.due}</span></div>):<div className="emptyLine"><div className="emptyIcon"><Clock3 size={20}/></div><div><p>{t("noDeadlines")}</p><button className="textBtn" onClick={()=>go("deadlines")}><Plus size={14}/>{t("addDeadline")}</button></div></div>}</section>
 <section className="panel"><div className="panelHead"><div className="panelTitle"><FolderOpen size={19}/><h3>{t("activity")}</h3></div><button className="textBtn" onClick={()=>go("documents")}>{t("viewAll")} <ChevronRight size={14}/></button></div>
 {docs.length?docs.slice(0,3).map(d=><button className="listRow rowButton" key={d.id} onClick={()=>go("documents")}><strong>{d.title}</strong><FileText size={16}/></button>):<div className="emptyLine"><div className="emptyIcon"><FileText size={20}/></div><p>{t("noDocs")}</p></div>}</section></div>
 <div className="sourceStrip"><div><Database size={17}/><strong>{t("sourcesCount")}</strong><span className="count">{sources.length}</span></div><button className="textBtn" onClick={()=>go("sources")}>{t("sources")} <ChevronRight size={15}/></button></div>
 </>}
 {view==="welcome"&&<section className="hero welcomeHero"><div className="heroGrid"/><ScalesArt/><div className="heroCopy"><div className="heroTag">{t("heroTag")}</div><h2>{t("welcome")}</h2><p>{t("welcomeText")}</p><button className="primary" onClick={()=>go("dashboard")}>{t("startWork")}<ChevronRight size={17}/></button></div></section>}
 {view==="assistant"&&<Chat key={lang} {...{t,lang,run,busy,go,health}}/>}
 {(view==="search"||view==="knowledge")&&<SearchView key={view+lang} {...{t,lang,run,busy,sources,go}} embeddings={!!health?.embeddings_configured} knowledge={view==="knowledge"}/>}
 {view==="analyzer"&&<Analyzer {...{t,lang,run,busy,go}}/>}
 {(view==="generator"||view==="reports")&&<Editor key={view+lang} {...{t,lang,run,busy,refresh}} kind={view==="reports"?"report":"draft"}/>}
 {view==="documents"&&<DocumentList {...{t,lang,run,busy,refresh,docs,remove}}/>}
 {view==="deadlines"&&<DeadlineView {...{t,lang,run,busy,refresh,deadlines,remove}}/>}
 {view==="sources"&&<SourceView {...{t,lang,run,busy,refresh,sources,remove}} embeddings={!!health?.embeddings_configured}/>}
 {view==="settings"&&<><PageTitle title={t(view)} /><div className="panel formPanel"><p>{t("settingsText")}</p><Field label={t("language")}><select value={lang} onChange={e=>setLang(e.target.value as Lang)}><option value="sq">Shqip</option><option value="en">English</option><option value="sr">Srpski</option></select></Field><p>{t("notice")}</p></div></>}
 {view==="help"&&<><PageTitle title={t(view)}/><div className="panel formPanel"><p>{t("helpText")}</p><p>{t("notice")}</p><Official t={t}/></div></>}
 <footer><span>{t("disclaimer")}</span><span className="status"><i className={health?"online":""}/>{health?(health.ai_configured?t("connected"):t("demo")):t("offline")}</span></footer>
 </div></main></div>
}
function PageTitle({title,sub}:{title:string,sub?:string}){return <div className="pageIntro"><div><h1>{title}</h1>{sub&&<p>{sub}</p>}</div></div>}
type Shared={t:(k:string)=>string,lang:Lang,run:(f:()=>Promise<void>)=>Promise<void>,busy:boolean,go?:(v:string)=>void};
function Official({t}:{t:(k:string)=>string}){return <div className="official"><strong>{t("sourceLinks")}</strong><a href="https://gzk.rks-gov.net/" target="_blank" rel="noreferrer">Gazeta Zyrtare <ExternalLink size={14}/></a><a href="https://lawdata.rks-gov.net/sq" target="_blank" rel="noreferrer">Lawdata <ExternalLink size={14}/></a></div>}


function Chat({t,lang,run,busy,go,health}:Shared&{health:Row|null}){
 const [list,setList]=useState<Row[]>([]),[messages,setMessages]=useState<Row[]>([]),[id,setId]=useState<number|null>(null),[q,setQ]=useState(""),[consent,setConsent]=useState(false),[filter,setFilter]=useState("");
 const [gazette,setGazette]=useState(true);
 const [attachment,setAttachment]=useState<Row|null>(null),[useAttachment,setUseAttachment]=useState(true);
 const load=async()=>setList(await request("/conversations"));
 useEffect(()=>{load().catch(()=>{});},[]);
 async function open(n:number){await run(async()=>{const c=await request("/conversations/"+n);setId(n);setMessages(c.messages);const last=[...c.messages].reverse().flatMap((m:Row)=>m.citations||[]).find((r:Row)=>r.attachment);setAttachment(last?.attachment_id?{id:last.attachment_id,filename:last.filename}:null);setUseAttachment(true);});}
 async function attach(file?:File){if(!file)return;await run(async()=>{const f=new FormData();f.append("file",file);f.append("language",lang);f.append("consent","false");const r=await request("/analyze","POST",f);setAttachment({id:r.id,filename:file.name});setUseAttachment(true);});}
 async function send(e?:FormEvent,again?:string){e?.preventDefault();const text=again||q;if(!text.trim())return;
 await run(async()=>{const r=await request("/chat","POST",{question:text,language:lang,conversation_id:id,consent,official_search:gazette,analysis_id:useAttachment?attachment?.id:null,use_attachment:useAttachment});
 setId(r.conversation_id);setMessages(old=>[...old,{role:"user",text,citations:attachment&&useAttachment?[{attachment:true,filename:attachment.filename}]:[]},{role:"assistant",text:r.text||(r.mode==="insufficient"?t("insufficient"):t("localResult")),citations:[...r.citations,...r.official_results],id:r.message_id,mode:r.mode,note:r.note,official_state:r.official_state}]);setQ("");await load();});}
 async function del(n:number){if(!window.confirm(t("confirm")))return;await run(async()=>{await request("/conversations/"+n,"DELETE");if(id===n){setId(null);setMessages([]);}await load();});}
 function draft(){sessionStorage.setItem("draft-context",messages.map(m=>m.text).join("\n").slice(0,12000));go?.("generator");}
 return <><PageTitle title={t("assistant")} sub={t("chatIntro")}/><div className="chatLayout"><aside className="panel chatHistory"><button className="primary full" onClick={()=>{setId(null);setMessages([]);setQ("");setAttachment(null);setUseAttachment(true);}}><Plus size={16}/>{t("newChat")}</button><h3>{t("history")}</h3><input value={filter} onChange={e=>setFilter(e.target.value)} placeholder={t("search")}/>
 {list.filter(c=>c.title.toLowerCase().includes(filter.toLowerCase())).map(c=><div className={"historyItem "+(id===c.id?"selected":"")} key={c.id}><button onClick={()=>open(c.id)}>{c.title}</button><button onClick={()=>del(c.id)} aria-label={t("delete")}><Trash2 size={15}/></button></div>)}{!list.length&&<p className="muted">{t("noHistory")}</p>}</aside>
 <section className="panel chatPanel"><div className={"providerStatus "+(health?.ai_configured?"ready":"needsConfig")}><strong>{health?.ai_configured?t("providerReady"):health?t("providerMissing"):t("backendDisconnected")}</strong>{health&&!health.ai_configured&&<p>{t(!health.provider_url_configured&&!health.model_configured?"missingBoth":!health.provider_url_configured?"missingUrl":!health.model_configured?"missingModel":"providerNotReady")}</p>}{health?.ai_configured&&<p>{t("verifiedSourcesOnly")}{!health.api_key_configured?" "+t("apiKeyMayBeRequired"):""}</p>}</div><GazetteFinder {...{t,run,busy,go}}/><div className="messages">{!messages.length&&<div className="chatEmpty"><div className="quickIcon blue"><Sparkles size={23}/></div><h2>{t("ask")}</h2><p>{t("chatIntro")}</p><div className="suggestions">{t("chatExamples").split("|").map(x=><button className="secondary" key={x} onClick={()=>setQ(x)}>{x}</button>)}</div></div>}
 {messages.map((m,i)=><div className={"bubble "+m.role} key={i}><strong>{m.role==="user"?t("local"):t("assistant")}</strong>{m.text&&<p>{m.text==="No reviewed official article was retrieved."?t("insufficient"):m.text}</p>}
 {m.role==="assistant"&&m.mode==="ai"&&<small className="pill">{t("interpretation")}</small>}
 {m.note&&<small className="muted">{m.note.startsWith("provider_http_")?t(({provider_http_401:"providerAuth",provider_http_403:"providerAuth",provider_http_404:"providerModel",provider_http_429:"providerRate"} as Row)[m.note]||"providerHttp"):t(m.note==="provider_timeout"?"providerTimeout":m.note==="provider_unreachable"?"providerUnavailable":"modelFallback")}</small>}
 {m.citations?.filter((s:Row)=>s.attachment&&s.filename).map((s:Row,i:number)=><small key={i} className="pill">{s.filename}</small>)}
 {m.citations?.some((s:Row)=>!s.discovery&&!s.attachment)&&<div className="citations"><b>{t("officialText")}</b>{m.citations.filter((s:Row)=>!s.discovery&&!s.attachment).map((s:Row)=><div className="citationCard" key={s.id}><a href={s.url} target="_blank" rel="noreferrer">{s.title} <ExternalLink size={12}/></a><small>{s.number} · {s.locator} · {s.version}</small>{s.quote&&<blockquote>{s.quote}</blockquote>}</div>)}</div>}
 {m.citations?.some((s:Row)=>s.discovery)&&<div className="citations"><b>{t("gazetteResults")}</b>{m.citations.filter((s:Row)=>s.discovery).map((s:Row)=><div className="citationCard" key={s.id}><a href={s.url} target="_blank" rel="noreferrer">{s.title} <ExternalLink size={12}/></a><small>{t("unverified")}</small><button className="textBtn" onClick={()=>run(async()=>{await request("/official/import/"+s.act_id,"POST");go?.("sources");})}>{t("importSource")} <ChevronRight size={14}/></button></div>)}</div>}
 {m.official_state==="unavailable"&&<small className="muted">{t("gazetteUnavailable")}</small>}
 {m.role==="assistant"&&<div className="bubbleActions"><button onClick={()=>navigator.clipboard?.writeText(m.text||"")} title={t("copy")}><Copy size={15}/></button>{m.id&&(["up","down"] as const).map(r=><button key={r} onClick={()=>run(async()=>{await request("/feedback","POST",{message_id:m.id,rating:r});})} aria-label={t("feedback")}>{r==="up"?<ThumbsUp size={15}/>:<ThumbsDown size={15}/>}</button>)}</div>}</div>)}</div>
 <form className="composer" onSubmit={send}><textarea value={q} onChange={e=>setQ(e.target.value)} placeholder={t("question")} required rows={3}/><label className="check"><input type="checkbox" checked={gazette} onChange={e=>setGazette(e.target.checked)}/>{t("gazetteAuto")}</label><label className="check"><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/>{t("consent")}</label>
 {attachment&&<div className="actions"><span className="pill">{attachment.filename}</span><button type="button" className="textBtn" onClick={()=>{setAttachment(null);setUseAttachment(false);}}>{t("removeAttachment")}</button></div>}
 <div className="actions"><label className="secondary uploadLabel"><Upload size={16}/>{t("upload")}<input type="file" accept=".pdf,.docx,.txt" disabled={busy} onChange={e=>{attach(e.target.files?.[0]);e.target.value="";}}/></label><button type="button" className="secondary" onClick={()=>go?.("analyzer")}><FileSearch size={16}/>{t("analyzer")}</button>{messages.length>0&&<><button type="button" className="secondary" onClick={draft}><FilePenLine size={16}/>{t("documentDraft")}</button><button type="button" className="secondary" onClick={()=>downloadText("conversation.txt",messages.map(m=>m.text).join("\n\n"))}><Download size={16}/>{t("export")}</button></>}<button className="primary push" disabled={busy||!q.trim()}><Send size={16}/>{t("send")}</button></div></form></section></div></>
}
function SearchView({t,run,busy,sources,go,knowledge,embeddings}:Shared&{sources:Row[],knowledge:boolean,embeddings:boolean}){
 const [q,setQ]=useState(""),[status,setStatus]=useState(""),[results,setResults]=useState<Row[]|null>(null),[semantic,setSemantic]=useState(false);
 async function search(e?:FormEvent,query=q){e?.preventDefault();await run(async()=>{setResults(await request("/search?q="+encodeURIComponent(query)+"&status="+encodeURIComponent(status)+"&semantic="+semantic+"&consent="+semantic));});}
 const rows=results??sources;
 return <><PageTitle title={t(knowledge?"knowledge":"search")}/>{knowledge&&<div className="panel formPanel"><h3>{t("topics")}</h3><div className="topicGrid">{t("topicList").split("|").map(x=><button className="secondary" key={x} onClick={()=>{setQ(x);search(undefined,x);}}><BookMarked size={16}/>{x}</button>)}</div></div>}
 <form className="searchBar" onSubmit={search}><Search size={20}/><input value={q} onChange={e=>setQ(e.target.value)} placeholder={t("searchPlaceholder")}/><select value={status} onChange={e=>{setStatus(e.target.value);setResults(null);}}><option value="">{t("selectStatus")}</option>{["unverified","reviewed","historical","repealed"].map(s=><option key={s} value={s}>{t(s)}</option>)}</select><button className="primary" disabled={busy}>{t("search")}</button></form>
 {embeddings&&<label className="check"><input type="checkbox" checked={semantic} onChange={e=>setSemantic(e.target.checked)}/>{t("consent")}</label>}
 <div className="panel formPanel"><Official t={t}/></div>
 <div className="resultList">{rows.length?rows.map((s,i)=><article className="panel resultCard" key={s.id+"-"+i}><div className="resultTop"><span className="pill">{t(s.status)||s.status}</span><span>{s.number} {s.version}</span></div><h3>{s.title}</h3><p>{s.text?.slice(0,700)}</p>{s.url&&<a href={s.url} target="_blank" rel="noreferrer" className="textBtn">{t("sourceUrl")} <ExternalLink size={14}/></a>}</article>):<div className="panel formPanel"><p>{t("noSource")}</p><button className="secondary" onClick={()=>go?.("sources")}><Plus size={16}/>{t("importSource")}</button></div>}</div></>
}
function Analyzer({t,lang,run,busy,go}:Shared){
 const [file,setFile]=useState<File|null>(null),[consent,setConsent]=useState(false),[result,setResult]=useState<Row|null>(null);
 const [question,setQuestion]=useState(""),[answer,setAnswer]=useState<Row|null>(null);
 const [past,setPast]=useState<Row[]>([]);
 const load=async()=>setPast(await request("/analyses"));
 useEffect(()=>{load().catch(()=>{});},[]);
 async function submit(e:FormEvent){e.preventDefault();if(!file)return;await run(async()=>{const form=new FormData();form.append("file",file);form.append("language",lang);form.append("consent",String(consent));setResult(await request("/analyze","POST",form));setAnswer(null);await load();});}
 return <><PageTitle title={t("analyzer")} sub={t("uploadHint")}/><form className="panel formPanel" onSubmit={submit}><Field label={t("selectedFile")}><input type="file" accept=".pdf,.docx,.txt" required onChange={e=>setFile(e.target.files?.[0]||null)}/></Field><label className="check"><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/>{t("consent")}</label><button className="primary" disabled={busy||!file}><FileSearch size={17}/>{t("analyze")}</button></form>
 {result&&<div className="panel formPanel"><h2>{t("result")}</h2><p className="muted">{result.mode==="local"?t("localResult"):t("connected")}</p>{Object.entries(result.details).map(([k,v])=><div className="detailRow" key={k}><h3>{t(k)}</h3><p>{Array.isArray(v)?v.join(" · "):typeof v==="object"?JSON.stringify(v):String(v)}</p></div>)}<div className="actions"><button className="secondary" onClick={()=>{sessionStorage.setItem("draft-context",JSON.stringify(result.details).slice(0,12000));go?.("generator");}}><FilePenLine size={16}/>{t("documentDraft")}</button><button className="secondary" onClick={()=>{if(window.confirm(t("confirm")))run(async()=>{await request("/analyses/"+result.id,"DELETE");setResult(null);setAnswer(null);});}}><Trash2 size={16}/>{t("delete")}</button></div>
 <form onSubmit={e=>{e.preventDefault();run(async()=>setAnswer(await request("/analyses/"+result.id+"/ask","POST",{question,language:lang,consent})));}}><Field label={t("questions")}><input required value={question} onChange={e=>setQuestion(e.target.value)} placeholder={t("question")}/></Field><button className="primary" disabled={busy}>{t("send")}</button></form>{answer&&<div className="detailRow"><p>{answer.text||t("empty")}</p></div>}</div>}
 {past.length>0&&<div className="panel formPanel"><h3>{t("history")}</h3>{past.map(p=><button className="listRow rowButton" key={p.id} onClick={()=>{setResult({id:p.id,...p.result});setAnswer(null);}}><span>{p.filename}</span><ChevronRight size={16}/></button>)}</div>}</>
}
function Editor({t,lang,run,busy,refresh,kind,initial,onClose}:{kind:string,initial?:Row,onClose?:()=>void,refresh:()=>Promise<void>} & Shared){
 const [title,setTitle]=useState(initial?.title||""),[body,setBody]=useState(initial?.body||""),[id,setId]=useState<number|null>(initial?.id||null);
 const [context,setContext]=useState(""),[consent,setConsent]=useState(false),[type,setType]=useState("0"),[versions,setVersions]=useState<Row[]|null>(null);
 useEffect(()=>{const c=sessionStorage.getItem("draft-context");if(c){setContext(c);sessionStorage.removeItem("draft-context");}},[]);
 async function generate(e:FormEvent){e.preventDefault();await run(async()=>{const name=title||t("templateList").split("|")[Number(type)];const r=await request("/generate","POST",{title:name,context,language:lang,kind,consent,template_index:Number(type)});setTitle(r.title);setBody(r.body);setVersions(null);});}
 async function save(){await run(async()=>{const r=await request(id?"/documents/"+id:"/documents",id?"PUT":"POST",{title,body,kind:initial?.kind||kind,language:lang});setId(r.id);await refresh();});}
 return <><PageTitle title={t(kind==="report"?"reports":"generator")}/><div className="panel formPanel"><form onSubmit={generate}><div className="formGrid"><Field label={t("draftType")}><select value={type} onChange={e=>setType(e.target.value)}>{t("templateList").split("|").map((x,i)=><option value={i} key={x}>{x}</option>)}</select></Field><Field label={t(kind==="report"?"reportTitle":"promptTitle")}><input value={title} onChange={e=>setTitle(e.target.value)} placeholder={t("title")}/></Field></div>
 <Field label={t("context")}><textarea rows={4} value={context} onChange={e=>setContext(e.target.value)}/></Field><label className="check"><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/>{t("consent")}</label><button className="primary" disabled={busy}><Sparkles size={16}/>{t("generate")}</button></form></div>
 <div className="panel formPanel"><div className="panelHead"><h2>{t("draft")}</h2>{onClose&&<button className="secondary" onClick={onClose}>{t("cancel")}</button>}</div><Field label={t("title")}><input value={title} onChange={e=>setTitle(e.target.value)}/></Field><div className="editorGrid"><Field label={t("body")}><textarea className="editorText" value={body} onChange={e=>setBody(e.target.value)}/></Field><div className="preview"><span>{t("preview")}</span><h3>{title||"—"}</h3><p>{body||"—"}</p></div></div>
 <div className="actions"><button className="primary" onClick={save} disabled={busy||!title.trim()||!body.trim()}><Check size={16}/>{t("save")}</button>
 {id&&<><button className="secondary" onClick={()=>run(async()=>setVersions(await request("/documents/"+id+"/versions")))}><History size={16}/>{t("versions")}</button>{["docx","pdf","txt"].map(f=><a className="secondary" key={f} href={API+"/documents/"+id+"/export/"+f}><Download size={15}/>{f.toUpperCase()}</a>)}</>}</div>
 {id&&<p className="muted">{t("exportHint")}</p>}
 {versions?.map(v=><div className="listRow" key={v.id}><span>{v.created_at}</span><button className="textBtn" onClick={()=>{setTitle(v.title);setBody(v.body);setVersions(null);}}>{t("openDoc")}</button></div>)}</div></>
}
function DocumentList({t,lang,run,busy,refresh,docs,remove}:Shared&{refresh:()=>Promise<void>,docs:Row[],remove:(p:string)=>Promise<void>}){
 const [editing,setEditing]=useState<Row|null>(null);
 if(editing)return <Editor {...{t,lang,run,busy,refresh}} kind={editing.kind} initial={editing} onClose={()=>setEditing(null)}/>;
 return <><PageTitle title={t("documents")}/><div className="resultList">{docs.length?docs.map(d=><div className="panel resultCard" key={d.id}><div className="panelHead"><div className="panelTitle"><FileText size={19}/><h3>{d.title}</h3></div><button className="iconButton" onClick={()=>remove("/documents/"+d.id)} aria-label={t("delete")}><Trash2 size={16}/></button></div><p>{d.body.slice(0,160)}</p><button className="secondary" onClick={()=>setEditing(d)}><Pencil size={16}/>{t("edit")}</button></div>):<div className="panel formPanel">{t("noDocs")}</div>}</div></>
}


function DeadlineView({t,lang,run,busy,refresh,deadlines,remove}:Shared&{refresh:()=>Promise<void>,deadlines:Row[],remove:(p:string)=>Promise<void>}){
 const empty={title:"",description:"",procedure:"",start:"",due:"",priority:"normal",status:"open"};
 const [form,setForm]=useState<Row>(empty),[edit,setEdit]=useState<number|null>(null),[month,setMonth]=useState(()=>new Date(new Date().getFullYear(),new Date().getMonth(),1));
 const field=(k:string,v:string)=>setForm((f:Row)=>({...f,[k]:v}));
 async function save(e:FormEvent){e.preventDefault();await run(async()=>{await request(edit?"/deadlines/"+edit:"/deadlines",edit?"PUT":"POST",form);setForm(empty);setEdit(null);await refresh();});}
 const first=(month.getDay()+6)%7,days=new Date(month.getFullYear(),month.getMonth()+1,0).getDate();
 const locale=lang==="sq"?"sq-AL":lang==="sr"?"sr-Latn":"en-GB";
 const dateKey=(n:number)=>month.getFullYear()+"-"+String(month.getMonth()+1).padStart(2,"0")+"-"+String(n).padStart(2,"0");
 return <><PageTitle title={t("deadlines")} sub={t("notice")}/><div className="panel formPanel"><div className="panelHead"><h2>{t("calendar")}</h2><div className="actions"><button className="secondary" onClick={()=>setMonth(new Date(month.getFullYear(),month.getMonth()-1,1))} aria-label={t("previous")}>‹</button><strong>{new Intl.DateTimeFormat(locale,{month:"long",year:"numeric"}).format(month)}</strong><button className="secondary" onClick={()=>setMonth(new Date(month.getFullYear(),month.getMonth()+1,1))} aria-label={t("next")}>›</button></div></div>
 <div className="calendarGrid">{Array.from({length:first},(_,i)=><div className="calBlank" key={"b"+i}/>)}{Array.from({length:days},(_,i)=><div className="calDay" key={i}><b>{i+1}</b>{deadlines.filter(d=>d.due===dateKey(i+1)).map(d=><small key={d.id}>{d.title}</small>)}</div>)}</div></div>
 <form className="panel formPanel" onSubmit={save}><h2>{t(edit?"edit":"addDeadline")}</h2><div className="formGrid">
 <Field label={t("title")}><input required value={form.title} onChange={e=>field("title",e.target.value)}/></Field>
 <Field label={t("procedure")}><input value={form.procedure} onChange={e=>field("procedure",e.target.value)}/></Field>
 <Field label={t("start")}><input type="date" value={form.start} onChange={e=>field("start",e.target.value)}/></Field>
 <Field label={t("due")}><input type="date" required value={form.due} onChange={e=>field("due",e.target.value)}/></Field>
 <Field label={t("priority")}><select value={form.priority} onChange={e=>field("priority",e.target.value)}>{["low","normal","high"].map(v=><option key={v} value={v}>{t(v)}</option>)}</select></Field>
 <Field label={t("status")}><select value={form.status} onChange={e=>field("status",e.target.value)}>{["open","done"].map(v=><option key={v} value={v}>{t(v)}</option>)}</select></Field></div>
 <Field label={t("description")}><textarea value={form.description} onChange={e=>field("description",e.target.value)}/></Field>
 <div className="actions"><button className="primary" disabled={busy}>{t("save")}</button>{edit&&<button type="button" className="secondary" onClick={()=>{setEdit(null);setForm(empty);}}>{t("cancel")}</button>}</div></form>
 {deadlines.map(d=><div className="panel resultCard" key={d.id}><div className="panelHead"><h3>{d.title}</h3><span className="pill">{d.due} · {t(d.status)}</span></div><p>{d.description}</p><div className="actions"><button className="secondary" onClick={()=>{setEdit(d.id);setForm(d);window.scrollTo({top:0,behavior:"smooth"});}}><Pencil size={15}/>{t("edit")}</button><button className="secondary" onClick={()=>remove("/deadlines/"+d.id)}><Trash2 size={15}/>{t("delete")}</button></div></div>)}</>
}
function SourceView({t,lang,run,busy,refresh,sources,remove,embeddings}:Shared&{refresh:()=>Promise<void>,sources:Row[],remove:(p:string)=>Promise<void>,embeddings:boolean}){
 const initial={title:"",number:"",url:"",version:"",status:"unverified",text:"",language:lang,published:"",effective:"",demo:false};
 const [form,setForm]=useState<Row>(initial),[show,setShow]=useState(false),[consent,setConsent]=useState(false);
 const field=(k:string,v:string)=>setForm((f:Row)=>({...f,[k]:v}));
 async function save(e:FormEvent){e.preventDefault();await run(async()=>{await request("/sources","POST",form);setForm(initial);setShow(false);await refresh();});}
 return <><PageTitle title={t("sources")} sub={t("sourceNote")}/><div className="actions"><button className="primary" onClick={()=>setShow(!show)}><Plus size={16}/>{t("importSource")}</button></div>
 {show&&<form className="panel formPanel" onSubmit={save}><h2>{t("sourceImport")}</h2><div className="formGrid">
 {["title","number","url","version","published","effective"].map(k=><Field key={k} label={t(({url:"sourceUrl",published:"published",effective:"effective"} as Row)[k]||k)}><input required={k==="title"} value={form[k]} type={k==="published"||k==="effective"?"date":k==="url"?"url":"text"} onChange={e=>field(k,e.target.value)}/></Field>)}
 <Field label={t("language")}><select value={form.language} onChange={e=>field("language",e.target.value)}><option value="sq">Shqip</option><option value="en">English</option><option value="sr">Srpski</option></select></Field>
 <Field label={t("sourceStatus")}><select value={form.status} onChange={e=>field("status",e.target.value)}>{["unverified","historical","repealed"].map(v=><option key={v} value={v}>{t(v)}</option>)}</select></Field></div>
 <Field label={t("sourceText")}><textarea required rows={8} value={form.text} onChange={e=>field("text",e.target.value)}/></Field>
 <p className="muted">{t("sourceRequired")}</p><button className="primary" disabled={busy}>{t("save")}</button></form>}
 <div className="panel formPanel"><Official t={t}/></div>
 {embeddings&&<label className="check"><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/>{t("consent")}</label>}
 {sources.map(s=><div className="panel resultCard" key={s.id}><div className="panelHead"><h3>{s.title}</h3><button className="iconButton" onClick={()=>remove("/sources/"+s.id)} aria-label={t("delete")}><Trash2 size={16}/></button></div><span className="pill">{t(s.status)} · {s.version}</span>{s.url&&<a className="textBtn" href={s.url} target="_blank" rel="noreferrer">{t("sourceUrl")} <ExternalLink size={13}/></a>}
 <details><summary>{t("sourceText")}</summary><p className="sourceBody">{s.text}</p></details>
 {s.status==="unverified"&&!s.demo&&<SourceReview {...{t,run,busy,refresh}} source={s}/>}
 {embeddings&&<button className="secondary" disabled={!consent||busy} onClick={()=>run(async()=>{await request("/sources/"+s.id+"/embed?consent=true","POST");})}>{t("indexSource")}</button>}</div>)}</>
}


function formatDate(date:Date,lang:Lang){
 const months={sq:["janar","shkurt","mars","prill","maj","qershor","korrik","gusht","shtator","tetor","nëntor","dhjetor"],en:["January","February","March","April","May","June","July","August","September","October","November","December"],sr:["januar","februar","mart","april","maj","jun","jul","avgust","septembar","oktobar","novembar","decembar"]};
 return date.getDate()+" "+months[lang][date.getMonth()]+" "+date.getFullYear();
}



function GazetteFinder({t,run,busy,go}:Pick<Shared,"t"|"run"|"busy"|"go">){
 const [term,setTerm]=useState(""),[results,setResults]=useState<Row[]|null>(null);
 async function search(e:FormEvent){e.preventDefault();await run(async()=>setResults((await request("/official/search?q="+encodeURIComponent(term.trim()))).results));}
 return <details className="gazetteFinder"><summary><BookOpen size={16}/>{t("gazetteSearch")}</summary>
 <p className="muted">{t("gazetteHint")}</p><form className="actions" onSubmit={search}><input value={term} minLength={2} maxLength={100} required onChange={e=>setTerm(e.target.value)} placeholder={t("gazettePlaceholder")}/><button className="secondary" disabled={busy}><Search size={16}/>{t("search")}</button></form>
 {results?.length===0&&<p>{t("empty")}</p>}{results?.map(s=><div className="citationCard" key={s.act_id}><a href={s.url} target="_blank" rel="noreferrer">{s.title} <ExternalLink size={13}/></a><small>{t("unverified")}</small><button className="textBtn" disabled={busy} onClick={()=>run(async()=>{await request("/official/import/"+s.act_id,"POST");go?.("sources");})}>{t("importSource")} <ChevronRight size={14}/></button></div>)}</details>
}
function SourceReview({t,run,busy,refresh,source}:Pick<Shared,"t"|"run"|"busy">&{refresh:()=>Promise<void>,source:Row}){
 const [number,setNumber]=useState(source.number||""),[version,setVersion]=useState(source.version||""),[confirmed,setConfirmed]=useState(false);
 async function save(e:FormEvent){e.preventDefault();await run(async()=>{await request("/sources/"+source.id+"/review","PUT",{number,version,confirmed});await refresh();});}
 return <details className="reviewBox"><summary>{t("reviewSource")}</summary><form onSubmit={save}><p className="muted">{t("reviewHint")}</p><div className="formGrid"><Field label={t("number")}><input required value={number} onChange={e=>setNumber(e.target.value)}/></Field><Field label={t("version")}><input required value={version} onChange={e=>setVersion(e.target.value)}/></Field></div><label className="check"><input type="checkbox" required checked={confirmed} onChange={e=>setConfirmed(e.target.checked)}/>{t("reviewConfirm")}</label><button className="secondary" disabled={!confirmed||busy}>{t("reviewSource")}</button></form></details>
}

