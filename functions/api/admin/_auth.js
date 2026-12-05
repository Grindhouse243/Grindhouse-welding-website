function b64url(s){return atob(s.replace(/-/g,"+").replace(/_/g,"/"));}
export async function requireOwner(request,env){
  const token=request.headers.get("Cf-Access-Jwt-Assertion");
  if(!token||!env.ACCESS_TEAM_DOMAIN||!env.ACCESS_AUD) return false;
  try{
    const [h,p,s]=token.split("."); const header=JSON.parse(b64url(h)), claims=JSON.parse(b64url(p));
    if(header.alg!=="RS256"||!(Array.isArray(claims.aud)?claims.aud.includes(env.ACCESS_AUD):claims.aud===env.ACCESS_AUD)||claims.iss!==`https://${env.ACCESS_TEAM_DOMAIN}`||claims.exp<Date.now()/1000) return false;
    const certs=await fetch(`https://${env.ACCESS_TEAM_DOMAIN}/cdn-cgi/access/certs`).then(r=>r.json());
    const jwk=certs.keys.find(k=>k.kid===header.kid); if(!jwk)return false;
    const key=await crypto.subtle.importKey("jwk",jwk,{name:"RSASSA-PKCS1-v1_5",hash:"SHA-256"},false,["verify"]);
    const data=new TextEncoder().encode(`${h}.${p}`),sig=Uint8Array.from(atob(s.replace(/-/g,"+").replace(/_/g,"/")),c=>c.charCodeAt(0));
    return await crypto.subtle.verify("RSASSA-PKCS1-v1_5",key,sig,data);
  }catch(e){return false;}
}
