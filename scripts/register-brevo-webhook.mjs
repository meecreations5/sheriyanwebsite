// Run locally only after deployment. Never expose credentials or use NEXT_PUBLIC_ secrets.
const key=process.env.BREVO_API_KEY,secret=process.env.BREVO_WEBHOOK_SECRET;
if(!key||!secret||secret.length<24)throw Error('Set BREVO_API_KEY and a BREVO_WEBHOOK_SECRET of at least 24 characters.');
const origin=new URL(process.env.NEXT_PUBLIC_SITE_URL||'https://shaneryn.com');
if(origin.protocol!=='https:'||origin.username||origin.password)throw Error('Use the verified HTTPS production domain.');
const url=origin.origin+'/api/webhooks/brevo';
const body={url,description:'SHANERYN website transactional delivery',events:['sent','delivered','hardBounce','softBounce','blocked','spam','invalid','deferred'],type:'transactional',channel:'email',auth:{type:'bearer',token:secret},batched:false};
async function api(path,method='GET',data){const r=await fetch('https://api.brevo.com/v3/webhooks'+path,{method,headers:{'api-key':key,'content-type':'application/json','accept':'application/json'},...(data?{body:JSON.stringify(data)}:{}),signal:AbortSignal.timeout(15000)});if(!r.ok)throw Error('Brevo returned HTTP '+r.status+' for '+method);return r.status===204?null:r.json();}
if(!process.argv.includes('--apply')){console.log('Dry run: '+url+'; transactional delivery events. Add --apply to create or update this exact webhook.');process.exit(0);}
const list=await api('?type=transactional');const existing=(list?.webhooks||[]).filter(x=>x.url===url);
if(existing.length>1)throw Error('Multiple webhooks already exist for this URL; resolve them in Brevo first.');
if(existing.length){await api('/'+existing[0].id,'PUT',body);console.log('Webhook updated: '+existing[0].id);}else{const result=await api('','POST',body);console.log('Webhook created: '+result.id);}
