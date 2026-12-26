// Deploy with: supabase functions deploy create-client
// Configure SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY as Edge Function secrets.
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { serve } from 'https://deno.land/std@0.224.0/http/server.ts';
const cors={ 'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'authorization, x-client-info, apikey, content-type','Access-Control-Allow-Methods':'POST, OPTIONS' };
serve(async req=>{
  if(req.method==='OPTIONS')return new Response('ok',{headers:cors});
  try{
    const url=Deno.env.get('SUPABASE_URL')!, serviceKey=Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const authHeader=req.headers.get('Authorization');if(!authHeader)throw new Error('Missing authorization');
    const adminClient=createClient(url,serviceKey);
    const token=authHeader.replace('Bearer ','');
    const {data:{user},error:authError}=await adminClient.auth.getUser(token);if(authError||!user)throw new Error('Unauthorised');
    const {data:adminProfile}=await adminClient.from('profiles').select('role').eq('id',user.id).single();if(adminProfile?.role!=='admin')throw new Error('Admin access required');
    const {email,password,full_name}=await req.json();if(!email||!password||password.length<10)throw new Error('Email and a password of at least 10 characters are required');
    const {data,error}=await adminClient.auth.admin.createUser({email,password,email_confirm:true,user_metadata:{full_name:full_name||''}});if(error)throw error;
    return new Response(JSON.stringify({id:data.user.id,email:data.user.email}),{headers:{...cors,'Content-Type':'application/json'},status:201});
  }catch(e){return new Response(JSON.stringify({error:e.message||'Request failed'}),{headers:{...cors,'Content-Type':'application/json'},status:400});}
});
