import React,{useMemo,useState} from 'react';import{createRoot}from'react-dom/client';import'./style.css';
const WA='2347049780829';const fmt=n=>'₦'+n.toLocaleString('en-NG');
export const ITEMS=[
['Bouncy Castle',50000,'🏰'],['Trampoline',35000,'🤸'],['Mascot',40000,'🐻'],['360 Video Booth',60000,'🎥'],['Bubble House',45000,'🫧'],['Fog Machine',25000,'🌫️'],['Face Painting',40000,'🎨'],['MC/Host',50000,'🎤'],['Popcorn Machine',30000,'🍿'],['Candyfloss Machine',30000,'🍭'],['Kids Chairs & Tables',15000,'🪑'],['Bubble Machine',10000,'🫧'],['Confetti Cannon',10000,'🎉']
].map(([name,price,emoji])=>({name,price,emoji}));
const basicInc=['Bouncy Castle','Trampoline','Kids Chairs & Tables','Bubble Machine','Confetti Cannon'];
const twinkleInc=[...basicInc,'Mascot','Face Painting','Popcorn Machine','Candyfloss Machine'];
const grandInc=ITEMS.map(i=>i.name);
const PACKAGES=[
{name:'Basic Fun',price:80000,emoji:'🎈',desc:'A sweet starter party',included:basicInc,features:['Bouncy castle','Trampoline','Kids chairs & tables','Bubble machine','Confetti cannon','Free setup']},
{name:'Twinkle Pack',price:150000,emoji:'✨',desc:'Most popular',popular:true,included:twinkleInc,features:['Bouncy castle','Trampoline','Mascot','Face painting','Kids chairs & tables','Bubble machine','Confetti cannon','5 popcorn','5 candyfloss','Free setup']},
{name:'Grand Celebration',price:250000,emoji:'👑',desc:'The full magical experience',included:grandInc,features:['Everything in Twinkle Pack','10 popcorn','10 candyfloss','360 booth','Fog machine','Bubble house','MC/host','Free setup & delivery']},
{name:'Build my own',price:0,emoji:'🧩',desc:'Pick exactly what you want',included:[],features:['Choose from the price list below','Free setup on packages','Generator not included — client provides power']}];
function App(){
 const[pkg,setPkg]=useState('Twinkle Pack');const[sel,setSel]=useState([]);
 const[form,setForm]=useState({name:'',phone:'',date:'',time:'',venue:'',children:'',ages:'',power:'Not sure',notes:''});
 const[status,setStatus]=useState(null);const[busy,setBusy]=useState(false);
 const chosen=PACKAGES.find(p=>p.name===pkg);const included=chosen?.included||[];
 const extras=sel.filter(n=>!included.includes(n));
 const total=useMemo(()=>(chosen?.price||0)+extras.reduce((s,n)=>s+(ITEMS.find(i=>i.name===n)?.price||0),0),[pkg,sel]);
 const deposit=Math.round(total/2);
 const choosePackage=name=>{setPkg(name);const inc=PACKAGES.find(p=>p.name===name)?.included||[];setSel(s=>s.filter(n=>!inc.includes(n)));};
 const toggle=n=>{if(included.includes(n))return;setSel(s=>s.includes(n)?s.filter(x=>x!==n):[...s,n]);};
 const summaryLines=[`Package: ${pkg}`,`Extra items: ${extras.join(', ')||'None'}`,`Estimated total: ${fmt(total)}`,`50% deposit to secure date: ${fmt(deposit)}`];
 const waText=encodeURIComponent(`Hello Twinkle Moments! I'd like to book a kids party in Enugu.\nName: ${form.name}\nWhatsApp: ${form.phone}\nDate: ${form.date} ${form.time}\nVenue / area: ${form.venue}\nChildren: ${form.children} Ages: ${form.ages}\nPower at venue: ${form.power} (generator not included)\n${summaryLines.join('\n')}\nNotes: ${form.notes}`);
 const submit=async e=>{e.preventDefault();setStatus(null);
  if(form.name.trim().length<2)return setStatus({err:'Please enter your name.'});
  if(!/^(\+?234|0)[789][01]\d{8}$/.test(form.phone.replace(/[\s-]/g,'')))return setStatus({err:'Please enter a valid Nigerian WhatsApp number (e.g. 0803 123 4567).'});
  const d=new Date(form.date+'T00:00:00'),t=new Date();t.setHours(0,0,0,0);
  if(!form.date||isNaN(d)||d<=t)return setStatus({err:'Please choose a future party date.'});
  if(!form.venue.trim())return setStatus({err:'Please enter the venue / area in Enugu.'});
  if(total<=0)return setStatus({err:'Choose a package or at least one item.'});
  setBusy(true);
  try{const r=await fetch('/api/booking',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...form,package:pkg,items:extras})});const j=await r.json();if(!r.ok||!j.ok)throw new Error(j.error||'Booking failed');setStatus({ok:j});}
  catch(err){setStatus({err:err.message==='Failed to fetch'?'Could not reach booking service — please send via WhatsApp below.':err.message});}
  setBusy(false);};
 const itemCard=i=>{const inc=included.includes(i.name);const on=extras.includes(i.name);return <article key={i.name} className={'card '+(on||inc?'active':'')}><div className="emoji">{i.emoji}</div><h3>{i.name}</h3><p className="price">{fmt(i.price)}</p><button type="button" className="btn ghost" disabled={inc} aria-pressed={on} onClick={()=>toggle(i.name)}>{inc?i.name+' — included':on?'Added ✓ Remove':'Add'}</button></article>};
 return <div>
 <header><a className="logo" href="#top">✨ Twinkle Moments <span>Kids Party Rentals • Enugu</span></a><nav><a href="#packages">Packages</a><a href="#items">Price list</a><a href="#addons">Add-ons</a><a href="#book">Book</a><a href="https://instagram.com/Twinkle_momentsent" target="_blank" rel="noreferrer">Instagram</a></nav><a className="btn small" href="#book">Book now</a></header>
 <main id="top">
 <section className="hero"><div><p className="pill">🎉 Free delivery within Enugu · Setup & pack-down included · Cleaned & sanitised every time</p><h1>Enugu's happiest kids' party rentals</h1><p>We bring the party. You enjoy the smiles.</p><div className="row"><a className="btn" href="#book">Book your party</a><a className="btn ghost" href={`https://wa.me/${WA}?text=${encodeURIComponent('Hello Twinkle Moments! I would like to book a kids party in Enugu.')}`} target="_blank" rel="noreferrer">Chat on WhatsApp</a></div><p className="muted">Call <a href="tel:+2347049780829">0704 978 0829</a> · <a href="https://instagram.com/Twinkle_momentsent" target="_blank" rel="noreferrer">@Twinkle_momentsent</a></p></div><div className="heroArt" aria-hidden="true"><span>🎈</span><span>🏰</span><span>🎂</span><span>✨</span></div></section>
 <section id="packages"><h2>Pick a package, we handle the rest</h2><div className="grid">{PACKAGES.map(p=><article key={p.name} className={'card '+(pkg===p.name?'active':'')}><div className="emoji">{p.emoji}</div>{p.popular&&<p className="pill">Most popular</p>}<h3>{p.name}</h3><p>{p.desc}</p>{p.price>0&&<p className="price">{fmt(p.price)}</p>}<ul>{p.features.map(f=><li key={f}>✓ {f}</li>)}</ul><button type="button" className="btn" onClick={()=>{choosePackage(p.name);document.getElementById('book').scrollIntoView({behavior:'smooth'})}}>{pkg===p.name?'Selected ✓':'Book '+p.name}</button></article>)}</div></section>
 <section id="items"><h2>Build your own party</h2><p className="muted">Tap Add/Added — items already included in your chosen package are disabled and never charged twice. Generator not included; client provides power. 50% deposit secures your date, balance on event day.</p><div className="grid items">{ITEMS.map(itemCard)}</div></section>
 <section id="addons"><h2>Make it extra special</h2><div className="grid items">{ITEMS.filter(i=>['Face Painting','Popcorn Machine','Candyfloss Machine','360 Video Booth','Fog Machine','Bubble House'].includes(i.name)).map(itemCard)}</div></section>
 <section><h2>How it works</h2><div className="grid"><article className="card"><h3>1. Pick package & date</h3></article><article className="card"><h3>2. Confirm on WhatsApp</h3></article><article className="card"><h3>3. We deliver, set up & pack down</h3></article><article className="card"><h3>Cleaned & sanitised · Free Enugu delivery · On-time setup · 50% deposit</h3></article></div></section>
 <section id="book" className="book"><div><h2>Tell us about your party</h2><p>Send a booking request and we confirm availability on WhatsApp. A 50% deposit secures your date; balance on event day. Generator not included.</p>
 <div className="summary"><h3>Your party</h3>{summaryLines.map(l=><p key={l}>{l}</p>)}<a className="btn ghost" href={`https://wa.me/${WA}?text=${waText}`} target="_blank" rel="noreferrer">Or send it on WhatsApp</a></div></div>
 <form onSubmit={submit} noValidate>
 <fieldset><legend>Package</legend>{PACKAGES.map(p=><label key={p.name} className="radio"><input type="radio" name="package" checked={pkg===p.name} onChange={()=>choosePackage(p.name)}/> {p.name}{p.price?` — ${fmt(p.price)}`:''}</label>)}</fieldset>
 <fieldset><legend>Extra items</legend><div className="chips">{ITEMS.map(i=>{const inc=included.includes(i.name);return <button type="button" key={i.name} disabled={inc} aria-pressed={extras.includes(i.name)} className={'chip '+(extras.includes(i.name)?'on':'')} onClick={()=>toggle(i.name)}>{inc?`${i.name} — included`:`${i.name} ${fmt(i.price)}`}</button>})}</div></fieldset>
 <label>Your name *<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="e.g. Adaeze O."/></label>
 <label>WhatsApp number *<input required inputMode="tel" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="0803 123 4567"/></label>
 <label>Party date *<input required type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/></label>
 <label>Start time<input type="time" value={form.time} onChange={e=>setForm({...form,time:e.target.value})}/></label>
 <label>Venue / area in Enugu *<input required value={form.venue} onChange={e=>setForm({...form,venue:e.target.value})} placeholder="e.g. Independence Layout"/></label>
 <label>Number of children<input type="number" min="0" value={form.children} onChange={e=>setForm({...form,children:e.target.value})}/></label>
 <label>Children's ages<input value={form.ages} onChange={e=>setForm({...form,ages:e.target.value})} placeholder="e.g. 3–7"/></label>
 <fieldset><legend>Do you have power at the venue? (generator not included)</legend>{['Yes','No','Not sure'].map(v=><label key={v} className="radio"><input type="radio" name="power" checked={form.power===v} onChange={()=>setForm({...form,power:v})}/> {v}</label>)}</fieldset>
 <label>Notes<textarea value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} placeholder="Theme, anything else…"/></label>
 {status?.err&&<p className="error" role="alert">{status.err}</p>}
 {status?.ok&&<div className="success" role="status"><h3>{status.ok.notified?'🎉 Booking request emailed to Twinkle Moments!':'🎉 Almost done — one last step!'}</h3><p>Reference: <b>{status.ok.reference}</b></p><p>Total {fmt(status.ok.total)} · Deposit (50%) {fmt(status.ok.deposit)}</p><p>{status.ok.notified?'We have emailed your booking details to Twinkle Moments. For the fastest confirmation, tap below to also send it on WhatsApp.':'Your booking is not sent yet — tap below to send it to Twinkle Moments on WhatsApp so we can confirm your date.'}</p><a className="btn" href={status.ok.whatsapp} target="_blank" rel="noreferrer">{status.ok.notified?'Confirm on WhatsApp (fastest)':'Tap to send on WhatsApp'}</a></div>}
 <button className="btn big" disabled={busy||total===0}>{busy?'Sending…':'Send booking request'}</button>
 {total===0&&<p className="error">Choose a package or at least one item above.</p>}
 </form></section>
 </main>
 <footer><p>✨ Twinkle Moments — Kids Party Rentals • Enugu</p><p><a href="tel:+2347049780829">0704 978 0829</a> · <a href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer">WhatsApp</a> · <a href="https://instagram.com/Twinkle_momentsent" target="_blank" rel="noreferrer">@Twinkle_momentsent</a></p><p>Serving Enugu & environs · © 2026 Twinkle Moments</p><p><a href="#packages">Packages</a> · <a href="#items">Price list</a> · <a href="#book">Book</a> · <a href="#top">Back to top</a></p></footer>
 <a className="fab" href="#book">Book your party</a>
 </div>}
createRoot(document.getElementById('root')).render(<App/>);
