'use client';
import { useEffect, useState } from 'react';
import { PublicKey } from '@solana/web3.js';
import { db, defaults } from '@/lib/content';
const sb = db();
export default function Admin() {
  const [user, setUser] = useState<any>(null), [recover, setRecover] = useState(false);
  const [email, setEmail] = useState(''), [pw, setPw] = useState(''), [msg, setMsg] = useState('');
  const [key, setKey] = useState('token'), [val, setVal] = useState<any>(null), [log, setLog] = useState<any[]>([]);
  useEffect(() => { const { data } = sb.auth.onAuthStateChange((e, s) => { setUser(s?.user ?? null); if (e==='PASSWORD_RECOVERY') setRecover(true); }); return () => data.subscription.unsubscribe(); }, []);
  const history = () => sb.from('audit').select('*').order('at',{ascending:false}).limit(10).then(r => setLog(r.data || []));
  useEffect(() => { if (!user) return; setVal(null); setMsg(''); (async () => {
    const d = await sb.from('drafts').select('data').eq('key',key).maybeSingle();
    const p = await sb.from('published').select('data').eq('key',key).maybeSingle();
    if (d.error || p.error) return setMsg((d.error||p.error).message);
    setVal(d.data?.data ?? p.data?.data ?? defaults[key]); history(); })(); }, [key, user?.id]);
  const say = (r, ok) => setMsg(r.error ? r.error.message : ok);
  if (!user) return <section><h2>Owner login</h2><input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)}/><input type="password" placeholder="Password" value={pw} onChange={e=>setPw(e.target.value)}/>
    <button onClick={async()=>say(await sb.auth.signInWithPassword({email,password:pw}),'')}>Log in</button><button onClick={async()=>say(await sb.auth.resetPasswordForEmail(email,{redirectTo:location.href}),'Check your email.')}>Reset password</button><p>{msg}</p></section>;
  const save = async (table) => {
    if (key==='token') {
      if (val.contract) { try { new PublicKey(val.contract.trim()); } catch { return setMsg('That is not a valid Solana address.'); } }
      if (['buyUrl','dexUrl','telegram','x','website'].some(k => val[k] && !val[k].startsWith('https://'))) return setMsg('Links must start with https://');
      if (table==='published' && !confirm(`Publish these token details?\n\nCA: ${val.contract||'none'}\nBuy URL: ${val.buyUrl||'none'}`)) return;
    }
    const data = key==='token' ? {...val, contract: val.contract.trim()} : val;
    const r = await sb.from(table).upsert({key, data, updated_at: new Date().toISOString()});
    say(r, table==='drafts' ? 'Draft saved. The live site is unchanged.' : 'Published.');
    if (!r.error && table==='published') { await sb.from('drafts').delete().eq('key',key); history(); }
  };
  const upload = async (files, done) => { for (const f of files) { const path = crypto.randomUUID()+'.'+f.name.split('.').pop(); const r = await sb.storage.from('gallery').upload(path, f); if (r.error) return setMsg(r.error.message); done(sb.storage.from('gallery').getPublicUrl(path).data.publicUrl); } setMsg('Uploaded. Publish to show it.'); };
  const fields = (o, change) => Object.keys(o).map(k => <label key={k} style={{display:'block'}}>{k}
    {['body','text','description','a'].includes(k) ? <textarea rows={4} value={o[k]} onChange={e=>change({[k]:e.target.value})}/> : <input value={o[k]} onChange={e=>change({[k]:e.target.value})}/>}
    {['image','url'].includes(k) && <input type="file" accept="image/*" onChange={e=>upload(e.target.files, u=>change({[k]:u}))}/>}</label>);
  const move = (i, n) => setVal(v => { const a=[...v]; const [x]=a.splice(i,1); a.splice(i+n,0,x); return a; });
  return <section>
    {recover && <div><input type="password" placeholder="New password" onChange={e=>setPw(e.target.value)}/><button onClick={async()=>{say(await sb.auth.updateUser({password:pw}),'Password changed.');setRecover(false)}}>Set password</button></div>}
    <nav>{Object.keys(defaults).map(k=><button key={k} aria-pressed={k===key} onClick={()=>setKey(k)}>{k}</button>)}<a href="/" target="_blank">View site</a><button onClick={()=>sb.auth.signOut()}>Log out</button></nav>
    <h2>{key}</h2><p role="status">{msg}</p>
    {val && (Array.isArray(val) ? <>
      {val.map((o,i)=><div key={i} className="plank">{fields(o, c=>setVal(v=>v.map((x,j)=>j===i?{...x,...c}:x)))}<button disabled={!i} onClick={()=>move(i,-1)}>Up</button><button onClick={()=>move(i,1)}>Down</button><button onClick={()=>confirm('Delete this item?') && setVal(val.filter((_,j)=>j!==i))}>Delete</button></div>)}
      <button onClick={()=>setVal([...val, Object.fromEntries(Object.keys(defaults[key][0]).map(k=>[k,k==='hidden'?'no':'']))])}>Add item</button>
      {key==='gallery' && <label>Upload several<input type="file" multiple accept="image/*" onChange={e=>upload(e.target.files, url=>setVal(v=>[...v,{url,caption:'',description:'',hidden:'no'}]))}/></label>}
    </> : fields(val, c=>setVal(v=>({...v,...c}))))}
    {val && <p><button onClick={()=>save('drafts')}>Save draft</button><button onClick={()=>save('published')}>Publish</button><button onClick={async()=>{await sb.from('drafts').delete().eq('key',key); const p=await sb.from('published').select('data').eq('key',key).maybeSingle(); setVal(p.data?.data??defaults[key]); setMsg('Draft discarded.')}}>Discard draft</button></p>}
    <h3>Recent publishes</h3>{log.map(l=><details key={l.id}><summary>{l.key}, {new Date(l.at).toLocaleString()}</summary><pre style={{whiteSpace:'pre-wrap'}}>Before: {JSON.stringify(l.old)}{'\n'}After: {JSON.stringify(l.new)}</pre></details>)}
  </section>;
}
