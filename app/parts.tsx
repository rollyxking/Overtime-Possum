'use client';
import { useEffect, useRef, useState } from 'react';
export function CA({ ca }) {
  const [ok, set] = useState(false);
  if (!ca) return <p className="plank">CONTRACT ADDRESS COMING SOON.</p>;
  return <p className="plank">{ca} <button onClick={() => navigator.clipboard.writeText(ca).then(() => set(true))}>{ok ? 'Copied' : 'Copy CA'}</button></p>;
}
export function Countdown({ to }) {
  const [now, set] = useState(0);
  useEffect(() => { const i = setInterval(() => set(Date.now()), 1000); return () => clearInterval(i); }, []);
  const s = Math.floor((Date.parse(to) - now) / 1000);
  if (!to || isNaN(s)) return <p>Launch date coming soon.</p>;
  if (!now || s < 0) return null;
  return <h2>{Math.floor(s/86400)}d {Math.floor(s/3600)%24}h {Math.floor(s/60)%60}m {s%60}s</h2>;
}
export function Gallery({ items }) {
  const [i, set] = useState(0); const d = useRef<HTMLDialogElement>(null);
  const cur = items[i]; const go = n => set((i + n + items.length) % items.length);
  return <><div className="grid">{items.map((g,n)=><figure key={n}><img loading="lazy" src={g.url} alt={g.caption} onClick={()=>{set(n);d.current.showModal()}}/><figcaption>{g.caption}</figcaption></figure>)}</div>
    <dialog ref={d}>{cur && <><img style={{maxHeight:'70vh',objectFit:'contain'}} src={cur.url} alt={cur.caption}/><p>{cur.caption} {cur.description}</p><button onClick={()=>go(-1)}>Previous</button><button onClick={()=>go(1)}>Next</button><a className="btn" href={cur.url} target="_blank">Open image</a><button onClick={()=>d.current.close()}>Close</button></>}</dialog></>;
}
export function Market({ ca, dex }) {
  const [p, set] = useState<any>(null); const [msg, setMsg] = useState('Loading market data…');
  useEffect(() => { if (!ca) return; fetch('https://api.dexscreener.com/latest/dex/tokens/'+ca).then(r=>r.json()).then(j=>{ const best=j.pairs?.sort((a,b)=>(b.liquidity?.usd||0)-(a.liquidity?.usd||0))[0]; best ? set(best) : setMsg('No trading pair found yet.'); }).catch(()=>setMsg('Market data is unavailable. Try again shortly.')); }, [ca]);
  if (!ca) return <p>Live market data appears here after launch.</p>;
  const usd = v => v == null ? 'n/a' : '$' + Number(v).toLocaleString();
  return <>{p ? <p>{p.baseToken.symbol}/{p.quoteToken.symbol} | Price ${p.priceUsd} | Market cap {usd(p.marketCap)} | Liquidity {usd(p.liquidity?.usd)} | 24h volume {usd(p.volume?.h24)} | 24h change {p.priceChange?.h24 ?? 'n/a'}%</p> : <p>{msg}</p>}
    {(p || dex) && <iframe title="DexScreener chart" height={520} loading="lazy" src={(p ? `https://dexscreener.com/${p.chainId}/${p.pairAddress}` : dex.split('?')[0]) + '?embed=1&theme=dark&trades=0&info=0'}/>}
    {p && <p><a className="btn" href={p.url} target="_blank" rel="noreferrer">Open on DexScreener</a></p>}
    </>;
}
