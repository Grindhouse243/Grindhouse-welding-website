export async function onRequestGet({env}) {
  if(!env.PHOTOS) return Response.json([]);
  const list=await env.PHOTOS.list({prefix:"gallery/",limit:100});
  return Response.json(list.objects.map(o=>({key:o.key,caption:o.customMetadata?.caption||"",url:"/api/photo/"+encodeURIComponent(o.key)})));
}