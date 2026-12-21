import { db, defaults } from '@/lib/content';
import { CA, Countdown, Market } from './parts';
import { Nav, Hero, Gallery } from './ui';
export const dynamic = 'force-dynamic';
async function load() {
  const { data } = await db().from('published').select('key,data');
  const c = { ...defaults }; data?.forEach(r => c[r.key] = r.data); return c;
}
export async function generateMetadata() {
  const { home } = await load();
  return { title: home.seoTitle, description: home.seoDescription, openGraph: { title: home.seoTitle, description: home.seoDescription, images: [home.image] } };
}
const Btn = ({ href, children }) => href ? <a className="btn" href={href} target="_blank" rel="noreferrer">{children}</a> : <span className="btn" aria-disabled="true">{children} (coming soon)</span>;
const show = a => a.filter(i => i.hidden !== 'yes');
export default async function Page() {
  const { token: t, home: h, story, gallery, tokenomics, roadmap, news, faq } = await load();
  const social = <><Btn href={t.telegram}>{h.joinLabel}</Btn><Btn href={t.x}>{h.xLabel}</Btn></>;
  return <main>
    <Nav brand={t.name} buy={t.buyUrl} label={h.buyLabel}/>
    <Hero art={h.image} alt={t.name}><h1>{h.headline.split('. ').map((l,n,a)=><span key={n}>{l}{n<a.length-1 && '.'}</span>)}</h1><p>{h.text}</p><Btn href={t.buyUrl}>{h.buyLabel}</Btn>{social}{h.countdownOn==='yes' && <Countdown to={h.countdownTo}/>}</Hero>
    <div className="tape" aria-hidden>The night shift never ends. Built by the grind, united by overtime.</div>
    <section id="story" className="story"><h2>{story.heading}</h2><p>{story.body}</p></section>
    <section id="gallery"><h2>From the job site</h2><Gallery items={show(gallery)}/></section>
    <section id="market"><h2>{t.ticker || 'Ticker coming soon'}</h2><CA ca={t.contract}/><Market ca={t.contract} dex={t.dexUrl}/><Btn href={t.buyUrl}>{h.buyLabel}</Btn></section>
    <section id="tokenomics"><h2>Tokenomics</h2><p>Network: {t.chain}. Total supply: {t.supply || 'to be confirmed'}. Decimals: {t.decimals || 'to be confirmed'}. Liquidity: {t.liquidity || 'to be confirmed'}. Launch: {t.launchDate || 'to be announced'}.</p>
      {tokenomics.filter(i=>i.label).map((i,n)=><div key={n} className="plank"><b>{i.label}</b>: {i.value}{parseFloat(i.value)>0 && i.value.includes('%') && <meter style={{width:'100%'}} max={100} value={parseFloat(i.value)}/>}</div>)}</section>
    <section id="roadmap"><h2>Roadmap</h2><div className="road">{show(roadmap).map((m,n)=><div key={n} className="plank">{m.image && <img src={m.image} alt=""/>}<h3>{m.title}</h3><p>{m.description}</p><small>{m.date} ({m.status})</small></div>)}</div>{!show(roadmap).length && <p>Milestones will be posted here.</p>}</section>
    <section id="news"><h2>News</h2><div className="news">{show(news).map((a,n)=><article key={n} className="plank">{a.image && <img src={a.image} alt=""/>}<h3>{a.title}</h3><small>{a.date}</small><p>{a.body}</p></article>)}</div></section>
    <section id="community" className="crew"><h2>The night shift is stronger together.</h2>{social}</section>
    <section id="faq"><h2>Questions</h2>{show(faq).map((f,n)=><details key={n} className="plank"><summary>{f.q}</summary><p>{f.a}</p></details>)}</section>
    <section><p>{h.footer}</p><CA ca={t.contract}/>{social}<p><small>A meme coin. No promise of returns. Not affiliated with Solana.</small></p></section>
  </main>;
}
