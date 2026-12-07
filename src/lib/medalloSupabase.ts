// Publishable key: safe for the browser. All order access is enforced by Supabase RLS.
const URL = 'https://zfjjddbnvjnzoanakrdn.supabase.co';
const KEY = 'sb_publishable_Q3qAs6NZu6PkHavtzZeI-Q_Wst911-C';
const SESSION_KEY = 'medalloclub_admin_session';

type Session = { access_token: string; refresh_token: string; expires_at: number };
function storeSession(data: {access_token:string;refresh_token:string;expires_in:number}) {
 const session: Session = {access_token:data.access_token,refresh_token:data.refresh_token,expires_at:Date.now()+data.expires_in*1000};
 sessionStorage.setItem(SESSION_KEY,JSON.stringify(session));
 return session.access_token;
}
export async function signInAdmin(email:string,password:string):Promise<string> {
 const response = await fetch(URL+'/auth/v1/token?grant_type=password',{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify({email,password})});
 const data=await response.json();
 if (!response.ok) throw new Error(data.msg||data.error_description||data.message||'Acceso denegado');
 return storeSession(data);
}
export async function restoreSession():Promise<string|null> {
 try {
  const s=JSON.parse(sessionStorage.getItem(SESSION_KEY)||'null') as Session|null;
  if(!s) return null;
  if(s.expires_at>Date.now()+60000)return s.access_token;
  const response=await fetch(URL+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify({refresh_token:s.refresh_token})});
  if (!response.ok) {signOutAdmin();return null;}
  return storeSession(await response.json());
 } catch {signOutAdmin();return null;}
}
export function signOutAdmin(){sessionStorage.removeItem(SESSION_KEY);}
export async function supabaseRequest<T=unknown>(route:string,token:string,init:RequestInit={}):Promise<T> {
 const response=await fetch(URL+'/rest/v1/'+route,{
  ...init,
  headers:{apikey:KEY,Authorization:'Bearer '+token,'Content-Type':'application/json',...(init.headers||{})}
 });
 if(!response.ok){
  const body=await response.json().catch(()=>({}));
  throw new Error(body.message||body.error||'No se pudo consultar Supabase ('+response.status+')');
 }
 if(response.status===204)return undefined as T;
 const body=await response.text();
 return (body?JSON.parse(body):undefined) as T;
}
