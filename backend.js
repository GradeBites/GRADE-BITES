/* Grade Bites – Shinas. Only browser-safe publishable key. */
window.GradeBackend=(()=>{
 const url="https://qnbptessakyfoplfunbb.supabase.co",key="sb_publishable_60pav3LB2gtlfErsstPRug_bWEHktDh",owner="rihab55rih@gmail.com",storageKey="grade-bites-owner-session-v1";
 const imagePrefix=url+"/storage/v1/object/public/grade-menu-photos/";
 function safeImage(v){if(typeof v!=="string")return ""; if(/^pictures\/[\w ./()-]+\.(jpe?g|png|webp|gif)$/i.test(v)&&!v.includes(".."))return v; if(v.startsWith(imagePrefix)&&/^[\w./%-]+$/.test(v.slice(imagePrefix.length))&&!v.includes(".."))return v;return "";}
 const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 let session=null;try{session=JSON.parse(localStorage.getItem(storageKey)||"null")}catch{}
 function saveSession(s){if(s?.expires_in&&!s.expires_at)s.expires_at=Math.floor(Date.now()/1000)+s.expires_in;session=s;try{if(s)localStorage.setItem(storageKey,JSON.stringify(s));else localStorage.removeItem(storageKey)}catch{}}
 async function request(path,{method="GET",body,token,headers={}}={}){
   const opts={method,headers:{apikey:key,...(token?{Authorization:"Bearer "+token}:{}),...headers}};
   if(body!==undefined){opts.body=body instanceof Blob?body:JSON.stringify(body);if(!(body instanceof Blob))opts.headers["Content-Type"]="application/json";}
   const controller=new AbortController();opts.signal=controller.signal;const timeout=setTimeout(()=>controller.abort(),10000);
   try{const res=await fetch(url+path,opts); const raw=await res.text(); let out;try{out=JSON.parse(raw)}catch{out=raw}if(!res.ok)throw new Error(out?.msg||out?.message||out?.error_description||out?.error||"Request failed ("+res.status+")"); return out;}finally{clearTimeout(timeout)}
 }
 async function getToken(){if(!session?.access_token)throw new Error("Sign in first.");if(session.expires_at&&session.expires_at<Date.now()/1000+60){try{const s=await request("/auth/v1/token?grant_type=refresh_token",{method:"POST",body:{refresh_token:session.refresh_token}}); saveSession(s);}catch(e){saveSession(null);throw new Error("Session expired. Sign in again.");}}return session.access_token}
 const rpc=(name,body={},token)=>request("/rest/v1/rpc/"+name,{method:"POST",body,token});
 async function signIn(email,password){if(email.trim().toLowerCase()!==owner)throw new Error("Only the designated Grade Bites owner can sign in.");const s=await request("/auth/v1/token?grant_type=password",{method:"POST",body:{email:owner,password}});saveSession(s); if(!await isAdmin()){saveSession(null);throw new Error("Owner email must be confirmed.")}return true;}
 async function signUp(email,password){if(email.trim().toLowerCase()!==owner)throw new Error("Use the Grade Bites owner email.");return request("/auth/v1/signup",{method:"POST",body:{email:owner,password}})}
 async function isAdmin(){try{return await rpc("grade_is_admin",{},await getToken())===true}catch{return false}}
 async function logout(){try{if(session?.access_token)await request("/auth/v1/logout",{method:"POST",token:session.access_token})}catch{}saveSession(null)}
 async function publicMenu(){return request("/rest/v1/grade_menu?select=id,data,position,active&active=eq.true&order=position.asc,id.asc")}
 async function adminMenu(){return request("/rest/v1/grade_menu?select=id,data,position,active&order=position.asc,id.asc",{token:await getToken()})}
 async function writeMenu(row){const {id,...body}=row;return request("/rest/v1/grade_menu"+(id?"?id=eq."+encodeURIComponent(id):""),{method:id?"PATCH":"POST",body,token:await getToken(),headers:{Prefer:"return=representation"}})}
 async function uploadPhoto(file){if(!["image/jpeg","image/png","image/webp"].includes(file.type)||file.size>5242880)throw new Error("Choose a JPG, PNG or WebP under 5 MB.");const ext={"image/jpeg":"jpg","image/png":"png","image/webp":"webp"}[file.type],name=crypto.randomUUID()+"."+ext;await request("/storage/v1/object/grade-menu-photos/"+name,{method:"POST",body:file,token:await getToken(),headers:{"Content-Type":file.type,"x-upsert":"false"}});return imagePrefix+name;}
 function normalize(r){const d=r.data||{};return {id:Number(r.id),name:String(d.name||""),ar:String(d.ar||d.name||""),desc:String(d.desc||""),descAr:String(d.descAr||""),category:String(d.category||"Other"),price:Number(d.price),image:safeImage(d.image),icon:"🍔",ing:Array.isArray(d.ing)?d.ing.map(String):[],ingAr:Array.isArray(d.ingAr)?d.ingAr.map(String):[]}}
 return {url,owner,esc,safeImage,normalize,publicMenu,adminMenu,writeMenu,uploadPhoto,signIn,signUp,isAdmin,logout,hasSession:()=>!!session,call:(table,kind)=>rpc("grade_submit_call",{p_table:table,p_kind:kind}),listCalls:k=>rpc("grade_list_calls",{p_key:k}),changeCall:(k,id,status)=>rpc("grade_change_call",{p_key:k,p_id:id,p_status:status}),rotateKey:async()=>rpc("grade_rotate_key",{},await getToken())};
})();
