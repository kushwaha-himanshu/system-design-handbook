'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {createContext,useContext,useEffect,useState,useRef} from 'react';
import {BookOpen,Network,Boxes,Database,Share2,Code2,Layers3,Search,Sun,Moon,Menu,X,ChevronDown,ChevronRight,Check,Bookmark,Route,LayoutDashboard,BookMarked,MessageSquare,PanelLeftClose,ArrowUpRight,Command} from 'lucide-react';
import {modules,lessons,byModule,pathFor,lessonMarkdown} from '../content/index.mjs';
const iconMap={Network,Boxes,Database,Share2,Code2,Layers3};
const Context=createContext(null);
export const useLearning=()=>useContext(Context);
const nav=[['/','Overview',LayoutDashboard],['/roadmap/','Learning roadmap',Route],['/hld/','High-level design',Network],['/lld/','Low-level design',Code2],['/case-studies/','Case studies',Layers3],['/interview/','Interview questions',MessageSquare],['/glossary/','Glossary',BookOpen],['/progress/','My learning',BookMarked]];
const searchIndex=lessons.map(l=>({l,text:(l.title+' '+lessonMarkdown(l)).toLowerCase()}));
function safeLoad(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
export default function Shell({children}){
 const pathname=usePathname(),[done,setDone]=useState([]),[bookmarks,setBookmarks]=useState([]),[ready,setReady]=useState(false),[theme,setTheme]=useState('light'),[sidebar,setSidebar]=useState(false),[collapsed,setCollapsed]=useState(false),[open,setOpen]=useState(['fundamentals']),[search,setSearch]=useState(false),[q,setQ]=useState(''); const searchInput=useRef(null);
 useEffect(()=>{setDone(safeLoad('sdh-done',[]).filter(x=>lessons.some(l=>l.id===x)));setBookmarks(safeLoad('sdh-bookmarks',[]).filter(x=>lessons.some(l=>l.id===x)));let t='light';try{t=localStorage.getItem('sdh-theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}catch{};t=t==='dark'?'dark':'light';document.documentElement.dataset.theme=t;setTheme(t);setReady(true)},[]);
 useEffect(()=>{if(ready){try{localStorage.setItem('sdh-done',JSON.stringify(done));localStorage.setItem('sdh-bookmarks',JSON.stringify(bookmarks))}catch{}}},[done,bookmarks,ready]);
 useEffect(()=>{setSidebar(false);setSearch(false);const current=lessons.find(l=>pathFor(l)===pathname);if(current)setOpen(o=>o.includes(current.module)?o:[...o,current.module]);},[pathname]);
 useEffect(()=>{const handler=e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();setSearch(s=>!s)}if(e.key==='Escape'){setSearch(false);setSidebar(false)}};window.addEventListener('keydown',handler);return()=>window.removeEventListener('keydown',handler)},[]);
 useEffect(()=>{if(search){searchInput.current?.focus()}else setQ('')},[search]);
 const toggle=(set,id)=>set(prev=>prev.includes(id)?prev.filter(x=>x!==id):[...prev,id]);
 const switchTheme=()=>{const t=theme==='light'?'dark':'light';setTheme(t);document.documentElement.dataset.theme=t;try{localStorage.setItem('sdh-theme',t)}catch{}};
 const terms=q.trim().toLowerCase().split(/\s+/).filter(Boolean);const results=terms.length?searchIndex.filter(x=>terms.every(t=>x.text.includes(t))).sort((a,b)=>Number(b.l.title.toLowerCase().includes(q.toLowerCase()))-Number(a.l.title.toLowerCase().includes(q.toLowerCase()))):searchIndex.slice(0,7);
 return <Context.Provider value={{done,bookmarks,toggleDone:id=>toggle(setDone,id),toggleBookmark:id=>toggle(setBookmarks,id),theme}}>
 <a className="skip" href="#main">Skip to content</a>
 <header className="header">
  <div className="brand-row"><button className="icon-button mobile-menu" aria-label="Open navigation" onClick={()=>setSidebar(s=>!s)}><Menu size={22}/></button><Link className="brand" href="/"><span className="brand-icon"><Network size={23}/></span><span>System Design<span className="brand-sub">Handbook</span></span></Link><button className="icon-button desktop-toggle" aria-label={collapsed?'Expand sidebar':'Collapse sidebar'} onClick={()=>setCollapsed(c=>!c)}><PanelLeftClose size={19}/></button></div>
  <button className="search-trigger" onClick={()=>setSearch(true)}><Search size={17}/><span>Search lessons...</span><kbd>Ctrl K</kbd></button>
  <div className="header-end"><Link className="progress-link" href="/progress/"><span className="progress-ring" style={{'--percent':100*done.length/lessons.length+'%'}}><span/></span><span>{done.length}/{lessons.length} completed</span></Link><button className="icon-button theme-toggle" onClick={switchTheme} aria-label={theme==='light'?'Switch to dark mode':'Switch to light mode'}>{theme==='light'?<Moon size={19}/>:<Sun size={19}/>}</button></div>
 </header>
 <div className={'layout '+(collapsed?'sidebar-collapsed':'')}>
 {sidebar&&<button className="mobile-overlay" aria-label="Close navigation" onClick={()=>setSidebar(false)}/>}
 <aside className={'sidebar '+(sidebar?'sidebar-open':'')}>
 <div className="side-head"><span className="micro">LEARN</span><button className="icon-button mobile-close" aria-label="Close navigation" onClick={()=>setSidebar(false)}><X size={19}/></button></div>
 <nav aria-label="Main navigation" className="main-nav">{nav.map(([href,label,Icon])=><Link key={href} href={href} onClick={()=>setSidebar(false)} className={pathname===href?'nav-link active':'nav-link'}><Icon size={17}/><span>{label}</span></Link>)}</nav>
 <div className="side-head chapter-label"><span className="micro">CURRICULUM</span><span className="muted small">{modules.length} modules</span></div>
 <nav aria-label="Chapters">{modules.map((m,i)=>{const Icon=iconMap[m.icon],all=byModule(m.id),count=all.filter(l=>done.includes(l.id)).length;return <div key={m.id} className="chapter">
 <button className="chapter-toggle" aria-expanded={open.includes(m.id)} onClick={()=>toggle(setOpen,m.id)}><Icon size={17}/><span>{m.title}</span>{open.includes(m.id)?<ChevronDown size={14}/>:<ChevronRight size={14}/>}</button>
 {open.includes(m.id)&&<div className="chapter-links">{all.map(l=><Link key={l.id} href={pathFor(l)} onClick={()=>setSidebar(false)} className={'chapter-link '+(pathname===pathFor(l)?'current':'')}><span className={'lesson-dot '+(done.includes(l.id)?'done':'')}>{done.includes(l.id)?<Check size={11}/>:null}</span><span>{l.title}</span></Link>)}</div>}
 <div className="chapter-progress"><span style={{width:count/all.length*100+'%'}}/></div>
 </div>})}</nav>
 <div className="side-foot"><BookOpen size={16}/><span>Study at your own pace.</span></div>
 </aside>
 <main id="main" className="main-content">{children}</main>
 </div>
 {search&&<div className="modal-backdrop" onClick={()=>setSearch(false)}><section className="search-modal" role="dialog" aria-modal="true" aria-label="Search lessons" onClick={e=>e.stopPropagation()}><div className="modal-input"><Search size={20}/><input ref={searchInput} value={q} onChange={e=>setQ(e.target.value)} placeholder="Search concepts, topics and examples..." onKeyDown={e=>{if(e.key==='Enter'&&results[0])window.location.href=pathFor(results[0].l)}}/><button className="icon-button" aria-label="Close search" onClick={()=>setSearch(false)}><X size={20}/></button></div><div className="search-results"><p className="micro">{q.trim()?results.length+' MATCHES':'SUGGESTED LESSONS'}</p>{results.map(({l})=><Link href={pathFor(l)} key={l.id} onClick={()=>setSearch(false)} className="search-result"><BookOpen size={17}/><span><strong>{l.title}</strong><small>{modules.find(m=>m.id===l.module).title}</small></span><ArrowUpRight size={16}/></Link>)}{!results.length&&<p className="muted">No matching lessons. Try a different term.</p>}</div><div className="modal-foot"><kbd>Enter</kbd> open first result <kbd>Esc</kbd> close</div></section></div>}
 </Context.Provider>
}
