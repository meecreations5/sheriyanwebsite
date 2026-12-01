import {createSign} from 'node:crypto';
const scope='https://www.googleapis.com/auth/analytics.readonly';
const b64=x=>Buffer.from(JSON.stringify(x)).toString('base64url');
export function gaConfig(env=process.env){
 const property=String(env.GA4_PROPERTY_ID||'').trim();
 if(!/^\d{5,20}$/.test(property))return null;
 const raw=env.GA4_SERVICE_ACCOUNT_JSON||env.CMS_GOOGLE_CREDENTIALS_JSON||env.FIREBASE_ADMIN_SERVICE_ACCOUNT_JSON;
 if(!raw)return null;
 try{const key=JSON.parse(raw);if(!key.client_email||!key.private_key)return null;return {property,email:key.client_email,key:key.private_key.replace(/\\n/g,'\n')}}catch{return null}
}
export async function accessToken(config,fetcher=fetch){
 const now=Math.floor(Date.now()/1000),header=b64({alg:'RS256',typ:'JWT'}),body=b64({iss:config.email,scope,aud:'https://oauth2.googleapis.com/token',iat:now,exp:now+3600});
 const data=header+'.'+body;const signature=createSign('RSA-SHA256').update(data).sign(config.key,'base64url');
 const r=await fetcher('https://oauth2.googleapis.com/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({grant_type:'urn:ietf:params:oauth:grant-type:jwt-bearer',assertion:data+'.'+signature}),cache:'no-store',signal:AbortSignal.timeout(10000)});
 if(!r.ok)throw Error('Analytics authentication failed');const token=(await r.json()).access_token;if(!token)throw Error('Analytics authentication failed');return token;
}
export async function analyticsReport(config,days=30,fetcher=fetch){
 const token=await accessToken(config,fetcher);
 const run=async (metrics,dimensions=[],filter=null)=>{
  const payload={dateRanges:[{startDate:`${days}daysAgo`,endDate:'yesterday'}],metrics:metrics.map(name=>({name})),dimensions:dimensions.map(name=>({name})),limit:10,...(dimensions.length?{orderBys:[{metric:{metricName:metrics[0]},desc:true}]}:{}),...(filter?{dimensionFilter:filter}:{})};
  const r=await fetcher(`https://analyticsdata.googleapis.com/v1beta/properties/${config.property}:runReport`,{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(payload),cache:'no-store',signal:AbortSignal.timeout(15000)});
  if(!r.ok)throw Error('Analytics report unavailable');return (await r.json()).rows||[];
 };
 const [totals,devices,sources,pages,events,locations,products]=await Promise.all([
  run(['totalUsers','sessions','screenPageViews']),run(['sessions'],['deviceCategory']),run(['sessions'],['sessionDefaultChannelGroup']),run(['screenPageViews'],['pagePath']),run(['eventCount'],['eventName'],{filter:{fieldName:'eventName',inListFilter:{values:['generate_lead','appointment_request','view_item','select_garment','select_service','whatsapp_click','buy_now_click']}}}),run(['sessions'],['country']),run(['itemsViewed'],['itemId']).catch(()=>[])]);
 const rows=list=>list.map(x=>({label:String(x.dimensionValues?.[0]?.value||''),value:Number(x.metricValues?.[0]?.value||0)}));
 const values=totals[0]?.metricValues||[];
 return {users:Number(values[0]?.value||0),sessions:Number(values[1]?.value||0),pageViews:Number(values[2]?.value||0),devices:rows(devices),sources:rows(sources),pages:rows(pages),events:rows(events),locations:rows(locations),products:rows(products)};
}
