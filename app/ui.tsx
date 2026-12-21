'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, MotionConfig, useScroll, useTransform } from 'framer-motion';
const links = [['story','Story'],['gallery','Gallery'],['tokenomics','Tokenomics'],['roadmap','Roadmap'],['news','Updates'],['community','Community']];
export function Nav({ brand, buy, label }) {
  const [open, setOpen] = useState(false), [on, setOn] = useState('');
  useEffect(() => { const o = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setOn(e.target.id)), { rootMargin:'-40% 0px -55%' }); document.querySelectorAll('section[id]').forEach(s => o.observe(s)); return () => o.disconnect(); }, []);
  return <header><a className="brand" href="#top">{brand}</a><button className="menu" aria-expanded={open} onClick={()=>setOpen(!open)}>Menu</button>
    <nav className={open?'open':''} onClick={()=>setOpen(false)}>{links.map(([id,t])=><a key={id} href={'#'+id} className={on===id?'on':''}>{t}</a>)}{buy ? <a className="btn" href={buy} target="_blank" rel="noreferrer">{label}</a> : <span className="btn off">Buy soon</span>}</nav></header>;
}
export function Hero({ art, alt, children }) {
  const { scrollY } = useScroll(); const y = useTransform(scrollY, [0,600], [0,70]);
  return <MotionConfig reducedMotion="user"><div className="hero" id="top">
    <div className="air" aria-hidden>{Array.from({length:24},(_,i)=><i key={i} style={{left:(i*41)%100+'%',animationDelay:-i*1.3+'s',animationDuration:9+i%7+'s'}}/>)}<b/><b/></div>
    <motion.div className="copy" initial={{opacity:0,x:-40}} animate={{opacity:1,x:0}} transition={{duration:.8}}>{children}</motion.div>
    <motion.div style={{y}} initial={{opacity:0,scale:.94}} animate={{opacity:1,scale:1}} transition={{duration:1,delay:.2}}><img className="art" src={art} alt={alt}/></motion.div>
  </div></MotionConfig>;
}
export function Gallery({ items }) {
  const [i,setI] = useState(0); const d = useRef<HTMLDialogElement>(null), x = useRef(0);
  const go = n => setI(v => (v+n+items.length)%items.length); const c = items[i];
  return <><div className="shots">{items.map((g,n)=><figure key={n}><button onClick={()=>{setI(n);d.current.showModal()}}><img loading="lazy" src={g.url} alt={g.caption}/></button><figcaption>{g.caption}</figcaption></figure>)}</div>
    <dialog ref={d} aria-label="Artwork viewer" onKeyDown={e=>{if(e.key==='ArrowLeft')go(-1); if(e.key==='ArrowRight')go(1)}} onTouchStart={e=>x.current=e.touches[0].clientX} onTouchEnd={e=>{const m=e.changedTouches[0].clientX-x.current; if(Math.abs(m)>50)go(m<0?1:-1)}}>
      {c && <><img src={c.url} alt={c.caption}/><p>{c.caption} {c.description}</p><button onClick={()=>go(-1)}>Previous</button><button onClick={()=>go(1)}>Next</button><a className="btn" href={c.url} target="_blank">Full size</a><button onClick={()=>d.current.close()}>Close</button></>}</dialog></>;
}
