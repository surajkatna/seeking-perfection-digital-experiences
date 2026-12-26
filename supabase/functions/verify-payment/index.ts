import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { serve } from 'https://deno.land/std@0.224.0/http/server.ts';
const cors={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'authorization, x-client-info, apikey, content-type','Access-Control-Allow-Methods':'POST, OPTIONS'};
serve(async req=>{if(req.method==='OPTIONS')return new Response('ok',{headers:cors});try{
 const {order_id}=await req.json();if(!order_id)return new Response(JSON.stringify({error:'Missing order ID'}),{status:400,headers:{...cors,'Content-Type':'application/json'}});
 const env=(k:string)=>{const v=Deno.env.get(k);if(!v)throw new Error(`Missing secret ${k}`);return v;};const base=Deno.env.get('CASHFREE_ENV')==='production'?'https://api.cashfree.com/pg':'https://sandbox.cashfree.com/pg';
 const res=await fetch(`${base}/orders/${encodeURIComponent(order_id)}`,{headers:{'x-client-id':env('CASHFREE_CLIENT_ID'),'x-client-secret':env('CASHFREE_CLIENT_SECRET'),'x-api-version':'2023-08-01'}});const payment=await res.json();if(!res.ok)throw new Error(payment.message||'Could not verify payment');
 if(payment.order_status==='PAID'){
  const db=createClient(env('SUPABASE_URL'),env('SUPABASE_SERVICE_ROLE_KEY'));const {data:order,error}=await db.from('gift_orders').select('id,payment_status,gift_slug').eq('order_code',order_id).single();if(error||!order)throw new Error('Order not found');
  if(order.payment_status!=='paid'){const slug=order.gift_slug||crypto.randomUUID().replaceAll('-','').slice(0,12);const {error:updateError}=await db.from('gift_orders').update({payment_status:'paid',gift_status:'pending',gift_slug:slug,paid_at:new Date().toISOString(),provider_payment_id:String(payment.cf_order_id||order_id)}).eq('id',order.id);if(updateError)throw updateError;const token=Deno.env.get('INTERNAL_SYNC_TOKEN');if(token)await fetch(`${env('SUPABASE_URL')}/functions/v1/sync-payment-sheet`,{method:'POST',headers:{'Content-Type':'application/json','x-internal-sync-token':token},body:JSON.stringify({order_code:order_id})}).catch(()=>undefined);}
  const {data:finalOrder}=await db.from('gift_orders').select('gift_slug').eq('order_code',order_id).single();return new Response(JSON.stringify({status:'paid',giftSlug:finalOrder?.gift_slug||order.gift_slug}),{headers:{...cors,'Content-Type':'application/json'}});
 }
 return new Response(JSON.stringify({status:String(payment.order_status||'pending').toLowerCase()}),{headers:{...cors,'Content-Type':'application/json'}});
 }catch(e){return new Response(JSON.stringify({error:e instanceof Error?e.message:'Verification failed'}),{status:400,headers:{...cors,'Content-Type':'application/json'}});}});
