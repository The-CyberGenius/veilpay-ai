// VeilPay AI — demo MVP. Production swap point: shieldedLink() -> AnomaPay/Hinkal SDK call (BNB testnet).
// aiNote() is the single LLM swap point; local tone-aware generation keeps the demo key-free.
const $=id=>document.getElementById(id);
let current=null, seq=1;

function aiNote(c,w,a,cur,due,tone){
  if(tone==='professional')return `Dear ${c}, please find your payment request of ${a} ${cur} for ${w}, due within ${due}. The link below settles privately on BNB Chain — the amount is shielded from public explorers, and both of us receive a verifiable receipt. Thank you for your business.`;
  if(tone==='short')return `${c} — ${a} ${cur} for ${w}, due in ${due}. Pay privately via the shielded link below. Receipt included, amount hidden on-chain. 🙏`;
  return `Hi ${c}! 👋 Here's your payment request of ${a} ${cur} for ${w} (due in ${due}). This link pays privately on BNB Chain — nobody browsing a public explorer can see the amount, and we both get a proper receipt. Thanks a ton!`;
}
async function sha(s){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
function shieldedLink(inv,hash){return `veilpay://pay?chain=bnb-testnet&invoice=${inv}&commit=${hash.slice(0,24)}&note=SHIELDED`}
function drawQR(seed){ // deterministic demo QR-style pattern from commitment hash (labelled demo in UI)
  const cv=$('qr'),x=cv.getContext('2d'),n=21,s=cv.width/n;x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height);x.fillStyle='#111';
  let h=0;for(const ch of seed)h=(h*31+ch.charCodeAt(0))>>>0;
  const rnd=()=>{h=(h*1103515245+12345)>>>0;return h/2**32};
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(rnd()>.52)x.fillRect(i*s,j*s,s,s);
  const eye=(a,b)=>{x.fillStyle='#111';x.fillRect(a*s,b*s,7*s,7*s);x.fillStyle='#fff';x.fillRect((a+1)*s,(b+1)*s,5*s,5*s);x.fillStyle='#111';x.fillRect((a+2)*s,(b+2)*s,3*s,3*s)};
  eye(0,0);eye(n-7,0);eye(0,n-7);
}
async function make(){
  const c=$('client').value.trim()||'Client',w=$('work').value.trim()||'services',a=$('amt').value||'0',cur=$('cur').value,due=$('due').value,tone=$('tone').value;
  const inv='INV-'+String(seq++).padStart(4,'0');
  const hash=await sha(`${inv}|${c}|${w}|${a}|${cur}|${Date.now()}`);
  current={inv,c,w,a,cur,link:shieldedLink(inv,hash)};
  $('invNo').textContent=inv;$('invAmt').textContent=`${a} ${cur}`;$('invFor').textContent=`For ${c} · ${w} · due in ${due}`;
  $('note').textContent=aiNote(c,w,a,cur,due,tone);$('link').textContent=current.link;$('hash').textContent=hash.slice(0,32)+'…';
  drawQR(hash);$('receipt').classList.add('hidden');
}
function copyLink(){if(current)navigator.clipboard?.writeText(current.link)}
function simulatePay(){
  if(!current){make().then(simulatePay);return}
  $('rAmt').textContent=`${current.a} ${current.cur}`;$('rFrom').textContent=current.c;$('rInv').textContent=current.inv;
  $('receipt').classList.remove('hidden');$('receipt').scrollIntoView({behavior:'smooth'});
}
make();
