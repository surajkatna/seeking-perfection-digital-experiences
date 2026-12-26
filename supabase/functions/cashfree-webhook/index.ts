import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { serve } from 'https://deno.land/std@0.224.0/http/server.ts';
serve(async req=>{if(req.method!=='POST')return new Response('Method not allowed',{status:405});try{
 const raw=await req.text(),timestamp=req.headers.get('x-webhook-timestamp')||'',signature=req.headers.get('x-webhook-signature')||'',secret=Deno.env.get('CASHFREE_CLIENT_SECRET');
 if(!secret||!timestamp||!signature)return new Response('Missing signature', {status:400});
 const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);
 const digest=new Uint8Array(await crypto.subtle.sign('HMAC',key,new TextEncoder().encode(timestamp+raw)));
 const expected=btoa(String.fromCharCode(...digest));if(signature!==expected)return new Response('Invalid signature',{status:401});
 const event=JSON.parse(raw),data=event.data||{},orderId=data.order?.order_id||data.order_id,status=data.payment?.payment_status||data.payment_status;
 if(!orderId)return new Response('Missing order id',{status:400});
 const db=createClient(Deno.env.get('SUPABASE_URL')!,Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
 if(status==='SUCCESS'){
  const {data:order,error}=await db.from('gift_orders').select('id,payment_status,gift_slug,amount,amount_paise').eq('order_code',orderId).single();if(error||!order)return new Response('Order not found',{status:404});
  const paidAmount=Number(data.payment?.payment_amount??data.payment_amount??0);if(Math.round(paidAmount*100)!==(order.amount_paise ?? Math.round(Number(order.amount)*100)))return new Response('Payment amount mismatch',{status:400});
  if(order.payment_status!=='paid'){
   const slug=order.gift_slug||crypto.randomUUID().replaceAll('-','').slice(0,12);
   const {error:updateError}=await db.from('gift_orders').update({payment_status:'paid',gift_status:'pending',gift_slug:slug,paid_at:new Date().toISOString(),provider_payment_id:String(data.payment?.cf_payment_id||data.cf_payment_id||'')}).eq('id',order.id);if(updateError)throw updateError;
   const token=Deno.env.get('INTERNAL_SYNC_TOKEN');if(token)await fetch(`${Deno.env.get('SUPABASE_URL')}/functions/v1/sync-payment-sheet`,{method:'POST',headers:{'Content-Type':'application/json','x-internal-sync-token':token},body:JSON.stringify({order_code:orderId})}).catch(()=>undefined);
  }
 }else if(status==='FAILED'||status==='USER_DROPPED'){await db.from('gift_orders').update({payment_status:'failed'}).eq('order_code',orderId).eq('payment_status','pending');}
 return new Response('OK',{status:200});
 }catch(e){console.error(e);return new Response('Webhook processing failed',{status:500});}});
