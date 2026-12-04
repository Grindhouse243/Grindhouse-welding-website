import {requireOwner} from "./_auth.js";
export async function onRequestGet({request,env}){if(!await requireOwner(request,env))return Response.json({error:"Unauthorized"},{status:401});const {results}=await env.DB.prepare("SELECT id,name,phone,email,location,details,created_at FROM quotes ORDER BY id DESC LIMIT 100").all();return Response.json(results||[]);}
