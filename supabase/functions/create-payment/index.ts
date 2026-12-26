import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { serve } from 'https://deno.land/std@0.224.0/http/server.ts';
const cors={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'authorization, x-client-info, apikey, content-type','Access-Control-Allow-Methods':'POST, OPTIONS'};
const prices:Record<string,number>={wishes:49900,proposal:99900,wedding:149900};
const reply=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers:{...cors,'Content-Type':'application/json'}});
const sha=async(s:string)=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))).map(x=>x.toString(16).padStart(2,'0')).join('');
serve(async req=>{if(req.method==='OPTIONS')return new Response('ok',{headers:cors});if(req.method!=='POST')return reply({error:'Method not allowed'},405);try{
 const env=(k:string)=>{const v=Deno.env.get(k);if(!v)throw new Error(`Missing secret ${k}`);return v;};
 const db=createClient(env('SUPABASE_URL'),env('SUPABASE_SERVICE_ROLE_KEY'));
 const p=await req.json(),category=String(p.occasion||'').toLowerCase(),amount=prices[category];
 if(!amount||Math.round(Number(p.amount)*100)!==amount)throw new Error('Invalid category or price');
 if(!p.template||!p.senderName||!p.recipientName||!p.customerEmail||!/^\d{10}$/.test(String(p.customerPhone||'')))throw new Error('Enter your name, recipient name, email and 10-digit mobile number');
 if(category!=='wedding'&&!/^\d{4}-\d{2}-\d{2}$/.test(String(p.recipientDob||'')))throw new Error('Recipient date of birth is required');
 const orderCode=`SP${crypto.randomUUID().replaceAll('-','').slice(0,16).toUpperCase()}`;
 const dobHash=category==='wedding'?null:await sha(`${String(p.recipientDob).replaceAll('-','').split('').reverse().join('')}:${env('DOB_HASH_PEPPER')}`);
 const safePayload={...p};delete safePayload.recipientDob;
 const {data:order,error}=await db.from('gift_orders').insert({order_code:orderCode,category,template_slug:String(p.template),customer_name:String(p.senderName).slice(0,120),customer_email:String(p.customerEmail).slice(0,254),amount:amount/100,currency:'INR',sender_name:String(p.senderName).slice(0,120),recipient_name:String(p.recipientName).slice(0,120),occasion_date:p.occasionDate||null,message:p.message||null,secret_message:p.secretMessage||null,access_mode:category==='wedding'?'public':'dob',recipient_dob_hash:dobHash,amount_paise:amount,payment_status:'pending',payment_provider:'cashfree',gift_status:'pending',gift_payload:safePayload}).select('id,order_code').single();
 if(error)throw error;
 const base=Deno.env.get('CASHFREE_ENV')==='production'?'https://api.cashfree.com/pg':'https://sandbox.cashfree.com/pg';
 const site=env('PUBLIC_SITE_URL').replace(/\/$/,'');
 const cf=await fetch(`${base}/orders`,{method:'POST',headers:{'Content-Type':'application/json','x-client-id':env('CASHFREE_CLIENT_ID'),'x-client-secret':env('CASHFREE_CLIENT_SECRET'),'x-api-version':'2023-08-01','x-request-id':crypto.randomUUID()},body:JSON.stringify({order_id:orderCode,order_amount:amount/100,order_currency:'INR',customer_details:{customer_id:orderCode,customer_name:String(p.senderName).slice(0,100),customer_email:p.customerEmail,customer_phone:String(p.customerPhone)},order_meta:{return_url:`${site}/pages/payment-return.html?order_id=${encodeURIComponent(orderCode)}`,notify_url:`${env('SUPABASE_URL')}/functions/v1/cashfree-webhook`},order_note:`Seeking Perfection ${category} ${p.template}`})});
 const result=await cf.json();if(!cf.ok){await db.from('gift_orders').update({payment_status:'failed'}).eq('id',order.id);throw new Error(result.message||result.type||'Cashfree order creation failed');}
 await db.from('gift_orders').update({provider_order_id:result.cf_order_id||orderCode}).eq('id',order.id);
 return reply({paymentSessionId:result.payment_session_id,orderId:orderCode,mode:Deno.env.get('CASHFREE_ENV')==='production'?'production':'sandbox'});
 }catch(e){return reply({error:e instanceof Error?e.message:'Payment setup failed'},400);}});
