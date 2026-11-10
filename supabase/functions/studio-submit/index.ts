const url=Deno.env.get('SUPABASE_URL');
const secret=Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
const dbHeaders={apikey:secret,Authorization:`Bearer ${secret}`,'Content-Type':'application/json'};
function allowed(origin){try{const u=new URL(origin);return (u.protocol==='https:'&&(u.hostname==='firstform.pro.et'||u.hostname==='www.firstform.pro.et'||u.hostname.endsWith('.e2b.app')||u.hostname.endsWith('.vercel.app')))||(u.protocol==='http:'&&['localhost','127.0.0.1'].includes(u.hostname));}catch{return false;}}
Deno.serve(async(req)=>{
 const origin=req.headers.get('origin')||'';
 const cors={'Access-Control-Allow-Origin':origin&&allowed(origin)?origin:'https://firstform.pro.et','Access-Control-Allow-Headers':'apikey, content-type, authorization, x-client-info','Access-Control-Allow-Methods':'POST, OPTIONS','Vary':'Origin'};
 const reply=(status,data)=>new Response(JSON.stringify(data),{status,headers:{...cors,'Content-Type':'application/json','Cache-Control':'no-store'}});
 if(origin&&!allowed(origin))return reply(403,{error:'Origin not allowed'});
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers:cors});
 if(req.method!=='POST')return reply(405,{error:'POST required'});
 if(!req.headers.get('content-type')?.includes('application/json'))return reply(415,{error:'JSON required'});
 try{
  if(Number(req.headers.get('content-length')||0)>24000)return reply(413,{error:'Too large'});
  const reader=req.body?.getReader();if(!reader)return reply(400,{error:'Body required'});
  let bytes=0;const chunks=[];
  while(true){ const {done,value}=await reader.read();if(done)break;bytes+=value.byteLength;if(bytes>24000){await reader.cancel();return reply(413,{error:'Too large'});}chunks.push(value);}
  const all=new Uint8Array(bytes);let offset=0;for(const chunk of chunks){all.set(chunk,offset);offset+=chunk.length;}
  let data;try{data=JSON.parse(new TextDecoder().decode(all));}catch{return reply(400,{error:'Invalid JSON'});}
  if(!data||typeof data!=='object'||Array.isArray(data))return reply(400,{error:'Invalid data'});
  if(data.website)return reply(200,{ok:true});
  const str=(key,max,required=false)=>{const v=data[key];if(v!==undefined&&typeof v!=='string')throw Error('Invalid field');const s=String(v||'').trim();if(s.length>max||(required&&!s))throw Error('Invalid field');return s;};
  const kind=str('kind',12,true);const name=str('name',120,true);const business=str('business',160,kind==='inquiry');
  if(data.consent!=='on')return reply(400,{error:'Consent required'});
  let table;let payload;
  if(kind==='inquiry'){
   const method=str('contact_method',20,true);const contact=str('contact_value',200,true);if(!['phone','email','whatsapp','telegram'].includes(method))throw Error('Invalid contact method');
   if(method==='email'&&!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(contact))throw Error('Invalid email');
   if(['phone','whatsapp'].includes(method)&&(!/^[+\\d\\s().-]+$/.test(contact)||contact.replace(/\\D/g,'').length<7))throw Error('Invalid phone');
   if(method==='telegram'&&contact.length<3)throw Error('Invalid Telegram');
   const plan=str('package_slug',30);if(plan&&!['launch','business','custom','care'].includes(plan))throw Error('Invalid plan');
   const existingSite=str('existing_site',20);if(!['','none','needs_update'].includes(existingSite))throw Error('Invalid website status');
   table='inquiries';payload={name,business,city:str('city',160),business_type:str('business_type',120),existing_site:existingSite,contact_method:method,contact_value:contact,package_slug:plan||null,message:str('message',4000),status:'new'};
  }else if(kind==='review'){
   const rating=Number(data.rating);const body=str('body',2000,true);const lang=str('lang',2,true);if(!Number.isInteger(rating)||rating<1||rating>5||body.length<4||!['en','am'].includes(lang))throw Error('Invalid review');
   table='reviews';payload={name,business,rating,body,lang,status:'pending'};
  }else return reply(400,{error:'Invalid submission kind'});
  const ip=req.headers.get('x-forwarded-for')?.split(',')[0].trim()||req.headers.get('cf-connecting-ip')||'unknown';
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(secret+ip));const key=Array.from(new Uint8Array(digest)).map(x=>x.toString(16).padStart(2,'0')).join('');
  for(const [p_key,p_limit] of [[key+':'+kind,5],['global:'+kind,200]]){
   const rate=await fetch(url+'/rest/v1/rpc/consume_submission_limit',{method:'POST',headers:dbHeaders,body:JSON.stringify({p_key,p_limit})});
   if(!rate.ok)return reply(503,{error:'Please try again later'});if(await rate.json()!==true)return reply(429,{error:'Please wait 15 minutes'});
  }
  const saved=await fetch(url+'/rest/v1/'+table,{method:'POST',headers:{...dbHeaders,Prefer:'return=minimal'},body:JSON.stringify(payload)});
  if(!saved.ok){console.error('Submission storage failed',saved.status);return reply(503,{error:'Please try again later'});}
  return reply(200,{ok:true});
 }catch(e){console.error('Submission rejected',e instanceof Error?e.name:'Error');return reply(400,{error:'Check your details and try again'});}
});
