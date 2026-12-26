const ITEM_PRICES={'Bouncy Castle':50000,'Trampoline':35000,'Mascot':40000,'360 Video Booth':60000,'Bubble House':45000,'Fog Machine':25000,'Face Painting':40000,'MC/Host':50000,'Popcorn Machine':30000,'Candyfloss Machine':30000,'Kids Chairs & Tables':15000,'Bubble Machine':10000,'Confetti Cannon':10000};
const PACKAGES={
'Basic Fun':{price:80000,included:['Bouncy Castle','Trampoline','Kids Chairs & Tables','Bubble Machine','Confetti Cannon']},
'Twinkle Pack':{price:150000,included:['Bouncy Castle','Trampoline','Kids Chairs & Tables','Bubble Machine','Confetti Cannon','Mascot','Face Painting','Popcorn Machine','Candyfloss Machine']},
'Grand Celebration':{price:250000,included:Object.keys(ITEM_PRICES)},
'Build my own':{price:0,included:[]}};
export default async function handler(req,res){
 if(req.method!=='POST') return res.status(405).json({ok:false,error:'Method not allowed'});
 const b=req.body||{};const s=v=>String(v||'').trim();
 const name=s(b.name),phone=s(b.phone),date=s(b.date),time=s(b.time),venue=s(b.venue),pkg=s(b.package)||'Build my own';
 if(!PACKAGES[pkg]) return res.status(400).json({ok:false,error:'Unknown package.'});
 const included=PACKAGES[pkg].included;
 const items=[...new Set((Array.isArray(b.items)?b.items.map(String):[]).filter(i=>ITEM_PRICES[i]&&!included.includes(i)))];
 if(name.length<2) return res.status(400).json({ok:false,error:'Please enter your name.'});
 if(!/^(\+?234|0)[789][01]\d{8}$/.test(phone.replace(/[\s-]/g,''))) return res.status(400).json({ok:false,error:'Please enter a valid Nigerian WhatsApp number.'});
 const d=new Date(date+'T00:00:00');const today=new Date();today.setHours(0,0,0,0);
 if(!date||isNaN(d)||d<=today) return res.status(400).json({ok:false,error:'Please choose a future party date.'});
 if(!venue) return res.status(400).json({ok:false,error:'Please enter the venue / area in Enugu.'});
 const total=PACKAGES[pkg].price+items.reduce((sum,i)=>sum+ITEM_PRICES[i],0);
 if(total<=0) return res.status(400).json({ok:false,error:'Choose a package or at least one item.'});
 const deposit=Math.round(total/2);const ref='TM-'+Date.now().toString(36).toUpperCase().slice(-6);
 const lines=[`Hello Twinkle Moments! Booking ${ref}`,`Name: ${name}`,`WhatsApp: ${phone}`,`Date: ${date} ${time}`,`Venue / area: ${venue}`,`Children: ${s(b.children)} Ages: ${s(b.ages)}`,`Power at venue: ${s(b.power)||'Not sure'} (generator not included)`,`Package: ${pkg}`,`Extra items: ${items.join(', ')||'None'}`,`Estimated total: NGN ${total.toLocaleString()}`,`50% deposit: NGN ${deposit.toLocaleString()}`,`Notes: ${s(b.notes)}`];
 let notified=false;
 try{
  const ctrl=new AbortController();const timer=setTimeout(()=>ctrl.abort(),8000);
  const r=await fetch('https://formsubmit.co/ajax/fizyalasdair@hotmail.com',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},signal:ctrl.signal,body:JSON.stringify({
   _subject:`Twinkle Moments booking ${ref} — ${name}, ${date}`,
   _template:'table',
   Reference:ref,Name:name,WhatsApp:phone,Date:date,'Start time':time||'Not given','Venue / area':venue,
   Children:s(b.children)||'Not given',Ages:s(b.ages)||'Not given','Power at venue':s(b.power)||'Not sure',
   Package:pkg,'Extra items':items.join(', ')||'None',
   'Estimated total':`NGN ${total.toLocaleString()}`,'50% deposit':`NGN ${deposit.toLocaleString()}`,
   Notes:s(b.notes)||'None',Message:lines.join('\n')
  })});
  clearTimeout(timer);
  const j=await r.json().catch(()=>null);
  notified=!!(r.ok&&j&&(j.success===true||j.success==='true'));
 }catch(e){notified=false;}
 return res.status(200).json({ok:true,notified,reference:ref,total,deposit,items,whatsapp:`https://wa.me/2347049780829?text=${encodeURIComponent(lines.join('\n'))}`});
}
