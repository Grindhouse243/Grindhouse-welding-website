export async function onRequestPost({request,env}) {
  let b; try { b=await request.json(); } catch { return Response.json({error:"Please check the form and try again."},{status:400}); }
  const clean=(v,n)=>typeof v==="string"?v.trim().slice(0,n):"";
  if(clean(b.website,200)) return Response.json({ok:true});
  const name=clean(b.name,100),phone=clean(b.phone,40),email=clean(b.email,160),location=clean(b.location,180),details=clean(b.details,5000);
  if(!name||!phone||!details||!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) return Response.json({error:"Please complete the required fields with a valid email."},{status:400});
  if(!env.DB||!env.RESEND_API_KEY||!env.FROM_EMAIL) return Response.json({error:"The online quote form is being connected. Please call (210) 789-5510 or email Grindhousewelding@gmail.com for now."},{status:503});
  await env.DB.prepare("INSERT INTO quotes (name,phone,email,location,details,created_at) VALUES (?,?,?,?,?,?)").bind(name,phone,email,location,details,new Date().toISOString()).run();
  const send=(to,subject,text)=>fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:`Bearer ${env.RESEND_API_KEY}`,"Content-Type":"application/json"},body:JSON.stringify({from:env.FROM_EMAIL,to:[to],subject,text})});
  const msg=`Name: ${name}\\nPhone: ${phone}\\nEmail: ${email}\\nLocation: ${location}\\n\\nProject details:\\n${details}`;
  const owner=await send("Grindhousewelding@gmail.com","New website quote request",msg);
  const customer=await send(email,"We received your Grindhouse quote request",`Hi ${name},\\n\\nWe received your request. Grindhouse Welding & Construction will follow up with you. For immediate assistance call (210) 789-5510.`);
  if(!owner.ok||!customer.ok) return Response.json({error:"Your request was saved, but email delivery needs attention. Please call (210) 789-5510 to confirm."},{status:502});
  return Response.json({ok:true});
}