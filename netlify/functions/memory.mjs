import { timingSafeEqual } from 'node:crypto';
const out=(statusCode,p)=>({statusCode,headers:{'Content-Type':'application/json','Cache-Control':'no-store'},body:JSON.stringify(p)});
export const handler=async e=>{
if(e.httpMethod!=='POST')return out(405,{error:'POST required'});
const code=process.env.SUFFINITY_ACCESS_CODE,url=process.env.SUPABASE_URL,key=process.env.SUPABASE_SERVICE_ROLE_KEY;
if(!code||!url||!key)return out(503,{error:'Cloud memory needs Supabase setup in Netlify.'});
const a=Buffer.from(e.headers['x-suffinity-code']||''),b=Buffer.from(code);if(a.length!==b.length||!timingSafeEqual(a,b))return out(401,{error:'Incorrect access code.'});
try{if((e.body||'').length>850000)return out(413,{error:'Backup too large.'});const p=JSON.parse(e.body||'{}');const endpoint=url.replace(/\/$/,'')+'/rest/v1/suffinity_memory';const headers={apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json'};
if(p.action==='save'){if(!p.state||p.state.version!==1||!Array.isArray(p.state.custom))return out(400,{error:'Invalid backup.'});const r=await fetch(endpoint+'?on_conflict=id',{method:'POST',headers:{...headers,Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify({id:'personal',state:p.state,updated_at:new Date().toISOString()}),signal:AbortSignal.timeout(12000)});if(!r.ok)return out(502,{error:'Cloud save failed. Check database setup.'});return out(200,{ok:true});}
if(p.action==='load'){const r=await fetch(endpoint+'?id=eq.personal&select=state',{headers,signal:AbortSignal.timeout(12000)});if(!r.ok)return out(502,{error:'Cloud restore failed. Check database setup.'});const j=await r.json();if(!j.length)return out(404,{error:'No cloud backup yet. Save from your first device.'});return out(200,{state:j[0].state});}return out(400,{error:'Unknown action.'});}catch{return out(502,{error:'Cloud memory could not connect.'});}
};