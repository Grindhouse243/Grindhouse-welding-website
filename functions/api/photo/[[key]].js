export async function onRequestGet({params,env}) {
  const key=decodeURIComponent(params.key||"");
  if(!key.startsWith("gallery/")||key.includes("..")) return new Response("Not found",{status:404});
  const object=await env.PHOTOS?.get(key);
  if(!object) return new Response("Not found",{status:404});
  const headers=new Headers(); object.writeHttpMetadata(headers); headers.set("etag",object.httpEtag); headers.set("Cache-Control","public, max-age=3600");
  return new Response(object.body,{headers});
}