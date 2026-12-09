// Keep the public Bespoke page available if a CMS read or one optional gallery
// enhancement fails. All exceptions still appear in Vercel's server logs.
function reportBespokeError(stage,error){
 // A recovered local CMS read is a warning, not a Next.js error overlay.
 // Render failures and production incidents still report as errors.
 if(stage==='CMS_READ'&&process.env.NODE_ENV==='development'){
  console.warn(`[SHANERYN][BESPOKE_${stage}]`,error?.message||error);
  return;
 }
 console.error(`[SHANERYN][BESPOKE_${stage}]`,error?.stack||error?.message||error);
}
export async function withBespokeReadFallback(slug,read,fallback){
 try{return await read()}
 catch(error){
  if(slug!=='bespoke')throw error;
  reportBespokeError('CMS_READ',error);
  return fallback();
 }
}
export function withBespokeRenderFallback(slug,render,fallback){
 try{return render()}
 catch(error){
  if(slug!=='bespoke')throw error;
  reportBespokeError('RENDER',error);
  return fallback();
 }
}
