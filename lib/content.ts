import { createClient } from '@supabase/supabase-js';
export const db = () => createClient(process.env.NEXT_PUBLIC_SUPABASE_URL || 'http://localhost:54321', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'setup-required');
// Shape of every editable section. Arrays become add/remove/reorder lists in /admin.
export const defaults: Record<string, any> = {
  token: { name:'Overtime Possum', ticker:'$OTIME', contract:'4But7MdtsKMtimCKemw3htg9scRBSvjXMw1kB2C2pump', chain:'Solana', supply:'', decimals:'', launchDate:'', dexUrl:'https://dexscreener.com/solana/4But7MdtsKMtimCKemw3htg9scRBSvjXMw1kB2C2pump', buyUrl:'https://pump.fun/coin/4But7MdtsKMtimCKemw3htg9scRBSvjXMw1kB2C2pump', liquidity:'', telegram:'https://t.me/+GXTNQaol7mIzNGIx', x:'https://x.com/funnypossut4o2?s=11', website:'' },
  home: { headline:'NO SLEEP. JUST OVERTIME.', text:'For everyone putting in the hours. The workers, the builders, the hustlers and the night crew. Welcome to Overtime Possum.', image:'/possum.jpg', buyLabel:'BUY $OTIME', joinLabel:'JOIN THE NIGHT SHIFT', xLabel:'FOLLOW ON X', countdownOn:'no', countdownTo:'', footer:'FOR EVERYONE PUTTING IN THE HOURS.', seoTitle:'Overtime Possum | The night shift never ends', seoDescription:'A Solana community for night-shift workers, builders and hustlers.' },
  story: { heading:'Clocked out. Not done.', body:'Some people finish a shift and go to bed. Others eat whatever is left, open the laptop and start on the thing that is theirs.\n\nOvertime Possum is for them: blue-collar hands, night crews, crypto builders and anyone building after the regular job. He is tired, he is muddy, and he is still here.' },
  gallery: [{ url:'/possum.jpg', caption:'Still workin’ overtime', description:'', hidden:'no' }],
  tokenomics: [{ label:'', value:'' }],
  roadmap: [{ title:'', description:'', date:'', status:'upcoming', image:'', hidden:'yes' }],
  news: [{ title:'The night shift is open', date:'', body:'Overtime Possum is for everyone putting in the hours. Join us on Telegram and X.', image:'', hidden:'no' }],
  faq: ['What is Overtime Possum?|A Solana meme coin community for people who put in the hours.','What does it represent?|The grind, dedication, overtime and community.','Which blockchain?|Solana.','Where is the community?|Telegram and X, linked on this page.','Where are announcements?|In the News section and on our official X.','How do I find the contract address?|Only trust the address shown on this website.'].map(s=>({q:s.split('|')[0],a:s.split('|')[1],hidden:'no'})),
};
