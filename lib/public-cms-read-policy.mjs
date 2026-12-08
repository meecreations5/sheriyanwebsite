// Choose the public CMS read transport without changing private CMS authentication.
export function publicCmsReadOrder(env=process.env){
 const explicitCredentials=[env.CMS_GOOGLE_CREDENTIALS_JSON,env.FIREBASE_ADMIN_SERVICE_ACCOUNT_JSON,env.GOOGLE_APPLICATION_CREDENTIALS].some(value=>typeof value==='string'&&value.trim());
 return env.NODE_ENV==='development'&&!explicitCredentials?['public','admin']:['admin','public'];
}
function reason(error){
 const code=error?.code;
 if(typeof code==='number'||(typeof code==='string'&&/^[a-zA-Z0-9_/-]{1,80}$/.test(code)))return String(code);
 const message=String(error?.message||'');
 if(/default credentials|application default credentials|could not load.*credentials/i.test(message))return 'credentials-unavailable';
 if(/invalid JSON|credentials are incomplete|different Google Cloud project/i.test(message))return 'credential-configuration';
 return 'unknown-error';
}
export async function readPublishedCms({collectionName,operation,admin,publicRead,env=process.env,warn=console.warn}){
 const readers={admin,public:publicRead};
 const failures=[];
 for(const transport of publicCmsReadOrder(env)){
  try{
   const value=await readers[transport]();
   if(failures.length)warn(`[SHANERYN][CMS_READ_RECOVERED] ${operation} ${collectionName}: ${failures.join(', ')}; recovered via ${transport}`);
   return value;
  }catch(error){failures.push(`${transport}=${reason(error)}`)}
 }
 const error=new Error(`Published CMS content cannot be loaded from Firestore (${operation} ${collectionName}; ${failures.join(', ')}). Check Firebase connectivity, project configuration and server credentials.`);
 error.code='SHANERYN_PUBLIC_CMS_UNAVAILABLE';
 throw error;
}
