import React, {useEffect, useState} from 'react'
import {createRoot} from 'react-dom/client'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import '@fontsource/poppins/latin-400.css'
import '@fontsource/poppins/latin-500.css'
import '@fontsource/playfair-display/latin-500.css'
import '@fontsource/playfair-display/latin-500-italic.css'
import {CafeStory, Noticeboard, VisitorGuide} from './Sections.jsx'
import './style.css'

const instagram='https://www.instagram.com/dhaaga_cafe/'
const maps='https://www.google.com/maps/search/?api=1&query=Dhaaga+Caf%C3%A9+131+Vidya+Nagar+Bhopal'
const menuUrl='https://www.zomato.com/bhopal/dhaaga-cafe-hoshangabad-road/menu'
const highlights=[
  {name:'Coffee', group:'Drinks', image:'coffee',alt:'Coffee in warm natural light'},
  {name:'Verdure Di Casa Pizza', group:'Savoury', image:'pizza',alt:'A freshly baked vegetable pizza'},
  {name:'Lotus Biscoff Waffle', group:'Sweet', image:'waffle',alt:'Golden waffles on a breakfast plate'}
]
function Pin(){return <svg aria-hidden="true" width="16" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>}
function Thread(){return <svg className="thread" viewBox="0 0 400 90" aria-hidden="true"><path d="M-18 68C54 88 95 12 158 22c44 7 45 44 19 45-24 1-28-44 14-56 51-15 82 63 147 46 30-8 45-20 69-12" /></svg>}
function Brand(){return <a className="brand flex items-center gap-3" href="#top" aria-label="Dhaaga Café home"><img src="/assets/dhaaga-logo.jpg" alt=""/><span>Dhaaga Café</span></a>}
function Stamp(){return <svg className="stamp" viewBox="0 0 110 110" aria-hidden="true"><defs><path id="ring" d="M55 55m-40 0a40 40 0 1 1 80 0a40 40 0 1 1-80 0"/></defs><circle cx="55" cy="55" r="54" fill="#690f18"/><circle cx="55" cy="55" r="50" fill="none" stroke="#e8c89a" strokeDasharray="2 4"/><text fill="#ffedce" fontSize="9.3" letterSpacing="2.1"><textPath href="#ring" textLength="250">DHAAGA CAFÉ ✳ BHOPAL ✳ </textPath></text><g stroke="#ffedce" strokeWidth="2" fill="none" strokeLinecap="round"><path d="M35 52h34l-4 14q-11 13-25 0zM68 54q15-4 9 6-3 4-10 4M33 74h40M44 46q-5-5 0-10m9 10q-5-5 0-12m9 12q-5-5 0-10"/></g></svg>}
function useMotion(){
 useEffect(()=>{
  const pref=matchMedia('(prefers-reduced-motion: reduce)')
  let lenis,observer
  function update(){
   lenis?.destroy();observer?.disconnect();document.documentElement.classList.remove('motion')
   if(pref.matches)return
   lenis=new Lenis({autoRaf:true,anchors:true,duration:1.05})
   document.documentElement.classList.add('motion')
   observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{if(isIntersecting){target.classList.add('shown');observer.unobserve(target)}}),{threshold:.08})
   document.querySelectorAll('.reveal').forEach(el=>observer.observe(el))
  }
  update();pref.addEventListener('change',update)
  return ()=>{lenis?.destroy();observer?.disconnect();pref.removeEventListener('change',update);document.documentElement.classList.remove('motion')}
 },[])
}
function App(){
 useMotion()
 const [filter,setFilter]=useState('All')
 const [nav,setNav]=useState(false)
 return <div id="top"><a className="skip" href="#menu">Skip to menu</a>
 <header><div className="navwrap"><Brand/><nav id="nav" className={nav?'open':''} aria-label="Main navigation" onClick={()=>setNav(false)}><a href="#cafe">The café</a><a href="#menu">Menu highlights</a><a href="#visit">Visit us</a></nav><a className="btn location" href={maps}><Pin/> Find us</a><button className="toggle" aria-controls="nav" aria-expanded={nav} onClick={()=>setNav(!nav)}>{nav?'Close':'Menu'}</button></div></header>
 <main><section className="hero" id="cafe"><div className="intro"><div className="eyebrow"><i/> ROOFTOP CAFÉ IN BHOPAL</div><h1>Woven over<br/><em>coffee.</em></h1><p>Chai bun maska, a table of friends, and a little rooftop sky in the heart of Vidya Nagar.</p><div className="actions flex flex-wrap items-center gap-7"><a className="btn" href="#menu">Explore the menu</a><a className="textlink" href="#visit">Visit the café</a></div><Thread/></div>
 <figure className="hero-photo"><img fetchPriority="high" src="/assets/hero.jpg" alt="A barista pouring hot water over freshly ground coffee"/><figcaption><span className="line"/>The coffee ritual</figcaption><Stamp/></figure></section>
 <div className="ribbon" aria-hidden="true"><div>{Array.from({length:4},(_,i)=><React.Fragment key={i}><span>Rooftop evenings</span><b>✳</b><span>Chai bun maska</span><b>✳</b><span>Coffee &amp; company</span><b>✳</b></React.Fragment>)}</div></div>
 <section id="menu" className="menu-section"><div className="reveal"><div className="eyebrow"><i/> FROM THE MENU</div><div className="sectionhead"><h2>At the <em>table.</em></h2><a className="textlink" href={menuUrl}>View full menu</a></div></div><div className="filters flex flex-wrap gap-2" aria-label="Filter menu highlights">{['All','Drinks','Savoury','Sweet'].map(f=><button key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}</div><div className="cards" aria-live="polite">{highlights.filter(x=>filter==='All'||filter===x.group).map(x=><article key={x.name}><div><img loading="lazy" src={'/assets/'+x.image+'.jpg'} alt={x.alt}/></div><small>{x.group}</small><h3>{x.name}</h3></article>)}</div></section>
 <CafeStory />
 <Noticeboard instagram={instagram} />
 <VisitorGuide instagram={instagram} />
 <section id="visit" className="visit"><div className="reveal"><div className="eyebrow"><i/> VIDYA NAGAR, BHOPAL</div><h2>Meet us on<br/>the <em>rooftop.</em></h2></div><div className="visitdetails"><address>Plot 131, Sector B, Vidya Nagar<br/>Opposite Barkatullah University<br/>Narmadapuram Road, Bhopal</address><a href="tel:+918839172225">+91 88391 72225</a><a className="btn light" href={maps}><Pin/> Get directions</a></div></section></main><footer className="flex items-center justify-between flex-wrap gap-5"><Brand/><a className="textlink" href={instagram}>Instagram · @dhaaga_cafe</a></footer></div>
}
createRoot(document.getElementById('root')).render(<App/>)
