import {supabase,supabaseReady} from './supabase.js';
let catalog={
 wishes:{label:'Wishes & Celebrations',price:499,templates:[
 {name:'Aurora Midnight',slug:'aurora-midnight',tag:'A deep midnight sky with electric teal auroras and silver starlight.'},
 {name:'Champagne Noir',slug:'champagne-noir',tag:'A black-tie celebration in champagne gold and warm lights.'},
 {name:'Rose Gold Dream',slug:'rose-gold-dream',tag:'Blush rose-gold gradients with soft pearl highlights.'},
 {name:'Emerald Eve',slug:'emerald-eve',tag:'A lush emerald celebration with jade glow and antique gold.'},
 {name:'Lavender Sky',slug:'lavender-sky',tag:'A dreamy lilac night with soft silver sparkle.'},
 {name:'Ocean Glow',slug:'ocean-glow',tag:'A cool ocean-blue celebration with aqua light trails.'},
 {name:'Sunset Blush',slug:'sunset-blush',tag:'Warm coral, apricot and sunset-pink celebration tones.'},
 {name:'Ruby Celebration',slug:'ruby-celebration',tag:'A ruby-red night with rose velvet and candle gold.'},
 {name:'Icy Crystal',slug:'icy-crystal',tag:'Frosted glacier blue, clean white glass and crystal accents.'},
 {name:'Citrus Pop',slug:'citrus-pop',tag:'Fresh lime, tangerine and sunshine yellow for a lively new year.'},
  {name:'Moonlit Rose 2027',slug:'moonlit-rose-2027',tag:'A moonlit New Year love story with memories, a sealed letter, music and shared promises.'},
 {name:'Sakura Love Café 2027',slug:'sakura-love-cafe-2027',tag:'A kawaii strawberry bakery date with sweet notes, gachapon surprises and shared promises.'},
 {name:'US Wrapped 2027',slug:'us-wrapped-2027',tag:'A playful couple year-in-review with quizzes, photo memories, lucky charms and a New Year finale.'}
 ]},
 proposal:{label:'Proposal',price:999,templates:[
 {name:'The Big Question',slug:'the-big-question',tag:'One question. A lifetime.'},
 {name:'Meet Me at Midnight',slug:'meet-me-at-midnight',tag:'A moment beneath the stars'},
 {name:'A Thousand Reasons',slug:'a-thousand-reasons',tag:'A thousand reasons. One you.'},
 {name:'Our Love Story',slug:'our-love-story',tag:'The next chapter starts here'},
 {name:'Rose & Velvet',slug:'rose-velvet',tag:'A little romance, forever'},
 {name:'A Promise in Bloom',slug:'a-promise-in-bloom',tag:'A promise, wrapped in flowers'}
 ]},
 wedding:{label:'Wedding Invitation',price:1499,templates:[
 {name:'The Heirloom Invite',slug:'the-heirloom-invite',tag:'A day to keep forever'},
 {name:'Modern Minimal',slug:'modern-minimal',tag:'A beautiful beginning'},
 {name:'Royal Celebration',slug:'royal-celebration',tag:'A celebration of two families'},
 {name:'Garden Ceremony',slug:'garden-ceremony',tag:'A love in full bloom'},
 {name:'The Sunset Vow',slug:'the-sunset-vow',tag:'Meet us where forever begins'},
 {name:'The Garden Vow',slug:'the-garden-vow',tag:'A day written in flowers'},
 {name:'The Royal Card',slug:'the-royal-card',tag:'A royal wedding invitation with family blessings, ceremonies and RSVP'},
 {name:'Royal Heritage Invitation',slug:'royal-radhika-invitation',tag:'A cinematic royal invitation with couple story, photo memories, itinerary and guest pass'}
 ]}
};
// If Supabase is connected, use the live catalogue managed from Admin Studio.
// Keep the bundled catalogue as a safe fallback while Supabase is being configured.
if(supabaseReady && supabase){
 try{
  const [{data:templateRows,error:templateError},{data:priceRow,error:priceError}]=await Promise.all([
   supabase.from('studio_templates').select('id,category,name,slug,description,is_active,sort_order').eq('is_active',true).order('sort_order'),
   supabase.from('studio_settings').select('value').eq('key','catalog').maybeSingle()
  ]);
  if(!templateError && templateRows?.length){
   const prices=priceRow?.value?.prices||{};
   const next={};
   for(const key of ['wishes','proposal','wedding']){
    const items=templateRows.filter(t=>t.category===key).map(t=>({name:t.name,slug:t.slug,tag:t.description||'A little world made around your story.'}));
    if(items.length) next[key]={label:({wishes:'Wishes & Celebrations',proposal:'Proposal',wedding:'Wedding Invitation'})[key],price:Number(prices[key]??({wishes:499,proposal:999,wedding:1499})[key]),templates:items};
   }
   if(Object.keys(next).length) catalog=next;
  }
  if(priceError) console.warn('Could not load live prices; using bundled defaults.',priceError.message);
 }catch(err){console.warn('Live catalogue unavailable; using bundled defaults.',err);}
}
const query=new URLSearchParams(location.search);
const state={step:1,occasion:query.get('type')||'',templateIndex:null,slideIndex:0,photos:[],musicFile:null};
const requestedTemplate=query.get('template');
let directTemplateSelected=false;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const normalizedType=t=>({birthday:'wishes',anniversary:'wishes',forgiveness:'wishes','new-year':'wishes','love-letter':'wishes','thank-you':'wishes',apology:'wishes',other:'wishes'}[t]||t);
state.occasion=normalizedType(state.occasion);
if(requestedTemplate){
 for(const [key,group] of Object.entries(catalog)){
  const found=group.templates.findIndex(item=>item.slug===requestedTemplate);
  if(found>=0){state.occasion=key;state.templateIndex=found;state.slideIndex=found;state.step=3;directTemplateSelected=true;break;}
 }
}

// Each selected design declares the information it needs. Shared fields remain
// consistent, while wedding and New Year designs reveal their own extra fields.
const templateSchemas={
 wedding:{
  names:['Groom name','Bride name'],date:'Wedding date',dob:false,secret:false,maxPhotos:0,allowSong:false,
  extra:[
   {id:'groom-parents',label:'Groom’s parents',type:'text',placeholder:'Son of…',required:false},
   {id:'bride-parents',label:'Bride’s parents',type:'text',placeholder:'Daughter of…',required:false},
   {id:'venue-name',label:'Wedding venue',type:'text',placeholder:'Venue / palace / banquet name',required:true},
   {id:'venue-address',label:'Venue address',type:'textarea',placeholder:'Full address and city for guests',required:true},
   {id:'map-link',label:'Google Maps link',type:'url',placeholder:'https://maps.google.com/…',required:false},
   {id:'ceremony-time',label:'Main ceremony / muhurat time',type:'text',placeholder:'e.g. 6:00 PM IST',required:true},
   {id:'invitation-copy',label:'Invitation wording',type:'textarea',placeholder:'Together with our families, we request the honour of your presence…',required:false},
   {id:'rsvp-contact',label:'RSVP contact name and phone',type:'tel',placeholder:'Name · phone number',required:false},
   {id:'rsvp-deadline',label:'RSVP deadline',type:'date',required:false},
   {id:'family-signoff',label:'Family sign-off',type:'text',placeholder:'With love, The Families',required:false},
   {id:'event-mehendi-date',label:'Mehendi / Sangeet date',type:'date',required:false},
   {id:'event-mehendi-time',label:'Mehendi / Sangeet time & venue',type:'text',placeholder:'4:00 PM · Courtyard Lawn',required:false},
   {id:'event-haldi-date',label:'Haldi date',type:'date',required:false},
   {id:'event-haldi-time',label:'Haldi time & venue',type:'text',placeholder:'10:30 AM · Poolside Veranda',required:false},
   {id:'event-wedding-date',label:'Wedding ceremony date',type:'date',required:false},
   {id:'event-wedding-time',label:'Baraat / Pheras timing',type:'text',placeholder:'Baraat 7:00 PM · Pheras 10:30 PM',required:false},
   {id:'event-reception-date',label:'Reception date',type:'date',required:false},
   {id:'event-reception-time',label:'Reception time & venue',type:'text',placeholder:'7:30 PM · Grand Banquet Hall',required:false}
  ]
 },
 'sakura-love-cafe-2027':{
  names:['Your name','Their name'],date:'New Year celebration date',dob:true,secret:true,maxPhotos:6,allowSong:true,
  extra:[
   {id:'coupleTitle',label:'Café headline',type:'text',placeholder:'Sweeter Than Strawberry Cream',required:true},
   {id:'coupleSub',label:'Short message under the headline',type:'textarea',placeholder:'Here is to 2027 — more cozy café dates…',required:true},
   {id:'relationshipStart',label:'When did your relationship begin?',type:'date',required:false},
   {id:'newYearTarget',label:'Countdown target date and time',type:'datetime-local',required:false},
   {id:'sweetNotes15',label:'15 sweet notes (one per line)',type:'textarea',placeholder:'Write up to 15 short notes, one per line.',required:true},
   {id:'gachaPrizes',label:'Gachapon surprise prizes (one per line; title | description)',type:'textarea',placeholder:'Strawberry waffle date | Let’s go for waffles together!\nBoba treat | Your favourite drink is on me!',required:false},
   ...Array.from({length:6},(_,i)=>[
    {id:`memory-${i+1}-date`,label:`Photo booth memory ${i+1} — date`,type:'text',placeholder:'e.g. February 2026',required:i===0},
    {id:`memory-${i+1}-mood`,label:`Photo booth memory ${i+1} — mood`,type:'text',placeholder:'e.g. Sweet 🍓',required:false},
    {id:`memory-${i+1}-title`,label:`Photo booth memory ${i+1} — title`,type:'text',placeholder:'A favourite moment',required:i===0},
    {id:`memory-${i+1}-note`,label:`Photo booth memory ${i+1} — story`,type:'textarea',placeholder:'Tell the little story behind this memory…',required:i===0}
   ]).flat(),
   {id:'letterParagraphs',label:'Cake-box love letter (one paragraph per line)',type:'textarea',placeholder:'Write your personal New Year letter. Use a new line for each paragraph.',required:true},
   {id:'defaultOrders',label:'Our 2027 promises (one per line)',type:'textarea',placeholder:'Try a new café together…\nWatch the first sunrise of 2027…',required:true},
   {id:'twinsLines',label:'Mochi twins messages (one per line)',type:'textarea',placeholder:'Add cute hints and messages for the visitor.',required:false}
  ]
 },
 'us-wrapped-2027':{
  names:['Your name','Their name'],date:'New Year celebration date',dob:true,secret:true,maxPhotos:5,allowSong:true,
  extra:[
   {id:'wrapped-tagline',label:'Couple headline',type:'text',placeholder:'Our 2026 Wrapped — starring us',required:true},
   {id:'wrapped-intro',label:'Opening message',type:'textarea',placeholder:'A little recap of our favourite year together…',required:true},
   {id:'wrapped-quiz-1',label:'Quiz 1 — question and correct answer',type:'textarea',placeholder:'Question | Option 1 | Option 2 | Option 3 | Correct option number (1-3)',required:true},
   {id:'wrapped-quiz-2',label:'Quiz 2 — question and correct answer',type:'textarea',placeholder:'Question | Option 1 | Option 2 | Option 3 | Correct option number (1-3)',required:true},
   {id:'wrapped-quiz-3',label:'Quiz 3 — question and correct answer',type:'textarea',placeholder:'Question | Option 1 | Option 2 | Option 3 | Correct option number (1-3)',required:true},
   ...Array.from({length:5},(_,i)=>[
    {id:`wrapped-memory-${i+1}-date`,label:`Memory ${i+1} — date`,type:'text',placeholder:'e.g. February 2026',required:i===0},
    {id:`wrapped-memory-${i+1}-title`,label:`Memory ${i+1} — title`,type:'text',placeholder:'Our favourite day',required:i===0},
    {id:`wrapped-memory-${i+1}-note`,label:`Memory ${i+1} — story`,type:'textarea',placeholder:'What made this moment special?',required:i===0}
   ]).flat(),
   {id:'wrapped-charm-1',label:'Lucky charm 1 — title and message',type:'textarea',placeholder:'Charm title | Description | Lucky date',required:false},
   {id:'wrapped-charm-2',label:'Lucky charm 2 — title and message',type:'textarea',placeholder:'Charm title | Description | Lucky date',required:false},
   {id:'wrapped-charm-3',label:'Lucky charm 3 — title and message',type:'textarea',placeholder:'Charm title | Description | Lucky date',required:false},
   {id:'wrapped-final-message',label:'Final New Year message',type:'textarea',placeholder:'Your heartfelt message to close the experience…',required:true}
  ]
 },
 'moonlit-rose-2027':{
  names:['Your name','Their name'],date:'New Year celebration date',dob:true,secret:true,maxPhotos:8,allowSong:true,
  extra:[
   {id:'couple-subtitle',label:'Your little couple tagline',type:'text',placeholder:'Walking into 2027 hand-in-hand…',required:false},
   {id:'relationship-start',label:'When did your story begin?',type:'date',required:false},
   {id:'since-label',label:'Memory caption under your together timer',type:'text',placeholder:'Since our sweetest day in 2024 🌹',required:false},
   {id:'love-letter',label:'Your midnight love letter',type:'textarea',placeholder:'Write the letter you want them to open…',required:true},
   {id:'memory-1-title',label:'Memory 1 — title',type:'text',placeholder:'Our first date',required:false},
   {id:'memory-1-note',label:'Memory 1 — little story',type:'textarea',placeholder:'What made this memory special?',required:false},
   {id:'memory-2-title',label:'Memory 2 — title',type:'text',placeholder:'A favourite evening',required:false},
   {id:'memory-2-note',label:'Memory 2 — little story',type:'textarea',placeholder:'A few words about this moment…',required:false},
   {id:'memory-3-title',label:'Memory 3 — title',type:'text',placeholder:'A day to remember',required:false},
   {id:'memory-3-note',label:'Memory 3 — little story',type:'textarea',placeholder:'What happened that day?',required:false},
   {id:'memory-4-title',label:'Memory 4 — title',type:'text',placeholder:'Our small adventure',required:false},
   {id:'memory-4-note',label:'Memory 4 — little story',type:'textarea',placeholder:'Why do you treasure it?',required:false},
   {id:'memory-5-title',label:'Memory 5 — title',type:'text',placeholder:'A moment that made you smile',required:false},
   {id:'memory-5-note',label:'Memory 5 — little story',type:'textarea',placeholder:'Write a short memory…',required:false},
   {id:'memory-6-title',label:'Memory 6 — title',type:'text',placeholder:'Our latest favourite memory',required:false},
   {id:'memory-6-note',label:'Memory 6 — little story',type:'textarea',placeholder:'Finish your memory collection…',required:false},
   {id:'rose-notes',label:'15 little rose notes (one per line)',type:'textarea',placeholder:'You are my moon…\\nHappy New Year…',required:false},
   {id:'fortune-messages',label:'Rose-petal fortune messages (one per line)',type:'textarea',placeholder:'A sweet prediction for the year ahead…',required:false},
   {id:'new-year-promises',label:'Our promises for 2027 (one per line)',type:'textarea',placeholder:'Take a trip together…\\nWatch a sunrise…',required:false}
  ]
 },
 proposal:{names:['Your name','Their name'],date:'Proposal date (optional)',dob:true,secret:true,maxPhotos:8,allowSong:true,extra:[
  {id:'proposal-location',label:'Where will you ask? (optional)',type:'text',placeholder:'A place that means something to you',required:false},
  {id:'proposal-answer',label:'Your question (optional)',type:'text',placeholder:'Will you marry me?',required:false}
 ]},
 wishes:{names:['Your name','Their name'],date:'Occasion date (optional)',dob:true,secret:true,maxPhotos:8,allowSong:true,extra:[]},
 newyear:{names:['Your name','Their name'],date:'New Year date (optional)',dob:true,secret:true,maxPhotos:8,allowSong:true,extra:[
  {id:'newyear-wish',label:'Your New Year wish',type:'textarea',placeholder:'A wish for the year ahead…',required:false},
  {id:'shared-goal',label:'A goal to complete together (optional)',type:'text',placeholder:'e.g. Watch the sunrise together',required:false}
 ]},
 'the-royal-card':{
  names:['Groom name','Bride name'],date:'Wedding date',dob:false,secret:false,maxPhotos:0,allowSong:false,
  extra:[
   {id:'groom-parents',label:'Groom’s parents',type:'text',placeholder:'Son of Mr. … & Mrs. …',required:false},
   {id:'bride-parents',label:'Bride’s parents',type:'text',placeholder:'Daughter of Mr. … & Mrs. …',required:false},
   {id:'venue-name',label:'Venue / heritage palace',type:'text',placeholder:'Royal Heritage Palace',required:true},
   {id:'venue-address',label:'City and full address',type:'textarea',placeholder:'Jaipur, Rajasthan…',required:true},
   {id:'map-link',label:'Google Maps location link',type:'url',placeholder:'Paste map link',required:false},
   {id:'invitation-copy',label:'Family invitation message',type:'textarea',placeholder:'With the blessings of our elders…',required:false},
   {id:'event-mehendi-date',label:'Mehendi & Sangeet date',type:'date',required:false},
   {id:'event-mehendi-time',label:'Mehendi & Sangeet time / venue',type:'text',placeholder:'18 Feb · 4:00 PM · Courtyard Lawn',required:false},
   {id:'event-haldi-date',label:'Haldi date',type:'date',required:false},
   {id:'event-haldi-time',label:'Haldi time / venue',type:'text',placeholder:'19 Feb · 10:30 AM · Poolside Veranda',required:false},
   {id:'event-wedding-date',label:'Shubh Vivah date',type:'date',required:false},
   {id:'event-wedding-time',label:'Baraat and Pheras timing',type:'text',placeholder:'Baraat 7 PM · Pheras 10:30 PM',required:false},
   {id:'event-reception-date',label:'Reception date',type:'date',required:false},
   {id:'event-reception-time',label:'Reception time / venue',type:'text',placeholder:'21 Feb · 7:30 PM · Grand Banquet Hall',required:false},
   {id:'rsvp-contact',label:'RSVP contact',type:'tel',placeholder:'Contact name and phone',required:false},
   {id:'family-signoff',label:'Family sign-off',type:'text',placeholder:'With love, The Families',required:false}
  ]
 },
 'royal-radhika-invitation':{
  names:['Groom name','Bride name'],date:'Wedding date',dob:false,secret:false,maxPhotos:6,allowSong:false,
  extra:[
   {id:'groom-parents',label:'Groom’s parents',type:'text',placeholder:'Son of Mr. … & Mrs. …',required:false},
   {id:'bride-parents',label:'Bride’s parents',type:'text',placeholder:'Daughter of Mr. … & Mrs. …',required:false},
   {id:'venue-name',label:'Wedding venue',type:'text',placeholder:'Rambagh Heritage Courtyard',required:true},
   {id:'venue-address',label:'Venue address',type:'textarea',placeholder:'Jaipur, Rajasthan…',required:true},
   {id:'ceremony-time',label:'Muhurat / ceremony time',type:'text',placeholder:'6:00 PM IST',required:true},
   {id:'invitation-copy',label:'Invitation message',type:'textarea',placeholder:'Together with their families, request the honour of your presence…',required:false},
   {id:'event-haldi-date',label:'Haldi & Mehendi date',type:'date',required:false},
   {id:'event-haldi-time',label:'Haldi & Mehendi time / venue',type:'text',placeholder:'11:00 AM · Surya Bagh Lawns',required:false},
   {id:'event-sangeet-date',label:'Sangeet date',type:'date',required:false},
   {id:'event-sangeet-time',label:'Sangeet time / venue',type:'text',placeholder:'7:30 PM · Sheesh Mahal Ballroom',required:false},
   {id:'event-wedding-date',label:'Shubh Vivah date',type:'date',required:false},
   {id:'event-wedding-time',label:'Baraat / Varmala / Pheras timeline',type:'textarea',placeholder:'6:00 PM Baraat · 7:30 PM Varmala · 8:45 PM Pheras',required:false},
   {id:'event-reception-date',label:'Reception date',type:'date',required:false},
   {id:'event-reception-time',label:'Reception time / venue',type:'text',placeholder:'7:00 PM · Darbar Pavilion',required:false},
   {id:'dress-code',label:'Dress code / attire note',type:'text',placeholder:'Royal festive attire…',required:false},
   {id:'rsvp-contact',label:'RSVP contact',type:'tel',placeholder:'Contact name and phone',required:false},
   {id:'rsvp-deadline',label:'RSVP deadline',type:'date',required:false},
   {id:'family-signoff',label:'Family sign-off',type:'text',placeholder:'With love & royal blessings',required:false}
  ]
 }
};
const newYearSlugs=new Set(['aurora-midnight','champagne-noir','rose-gold-dream','emerald-eve','lavender-sky','ocean-glow','sunset-blush','ruby-celebration','icy-crystal','citrus-pop','moonlit-rose-2027','starlight-2027','sweet-2027-scrapbook']);
function selectedSchema(){
 const item=catalog[state.occasion]?.templates[state.templateIndex];
 if(item&&templateSchemas[item.slug])return templateSchemas[item.slug];
 if(state.occasion==='wedding')return templateSchemas.wedding;
 if(state.occasion==='proposal')return templateSchemas.proposal;
 if(item&&newYearSlugs.has(item.slug))return templateSchemas.newyear;
 return templateSchemas.wishes;
}
function renderTemplateFields(){
 const item=catalog[state.occasion]?.templates[state.templateIndex];
 const schema=selectedSchema(),isWedding=state.occasion==='wedding';
 $('#your-name-label').firstChild.textContent=schema.names[0];
 $('#partner-name-label').firstChild.textContent=schema.names[1];
 $('#your-name').placeholder=isWedding?'Enter groom / first name':'The one sending this';
 $('#partner-name').placeholder=isWedding?'Enter bride / second name':'The lucky person';
 $('#occasion-date-field').firstChild.textContent=schema.date;
 $('#recipient-dob-field').hidden=!schema.dob;
 $('#wedding-public-note').hidden=!isWedding;
 $('#secret-message-field').hidden=!schema.secret;
 $('#special-message-field').firstChild.textContent=isWedding?'Invitation message':'Your special message';
 $('#special-message').placeholder=isWedding?'A warm invitation message for your guests…':'Write something only you could say…';
 const extra=$('#template-extra-fields');
 extra.innerHTML=`<div class="schema-intro"><span>DESIGN-SPECIFIC DETAILS</span><p>These fields match the sections used in <strong>${safe(item?.name||'your selected design')}</strong>. Optional details can be left blank.</p></div>`+
 schema.extra.map(f=>`<label class="schema-field">${safe(f.label)}${f.type==='textarea'?`<textarea id="${f.id}" rows="3" placeholder="${safe(f.placeholder||'')}" ${f.required?'required':''}></textarea>`:`<input id="${f.id}" type="${f.type||'text'}" placeholder="${safe(f.placeholder||'')}" ${f.required?'required':''}>`}${f.required?'<small class="field-help">Required for this invitation</small>':''}</label>`).join('');
 const photoBox=$('.memory-upload'),songBox=$('.song-upload');
 photoBox.hidden=!schema.maxPhotos;songBox.hidden=!schema.allowSong;
 $('#photo-upload').multiple=true;
 $('#photo-upload').dataset.maxPhotos=String(schema.maxPhotos||8);
 $('#photo-upload').accept='image/jpeg,image/png,image/webp';
 $('#photo-count').textContent=state.photos.length?`${state.photos.length} selected`:'No photos added yet';
 if(!schema.maxPhotos){state.photos=[];syncPhotoInput();renderPhotoPreviews();}
 if(!schema.allowSong && state.musicFile){state.musicFile=null;$('#music-upload').value='';$('#music-preview-player').pause();$('#music-preview-player').removeAttribute('src');$('#music-preview-player').hidden=true;$('#music-name').textContent='No song selected';$('#remove-music').hidden=true;}
}
function collectExtraFields(){const out={};$('#template-extra-fields').querySelectorAll('input,textarea,select').forEach(el=>out[el.id]=el.value.trim());return out;}
function validateTemplateFields(){
 const schema=selectedSchema();
 for(const field of schema.extra){if(field.required&&!$(`#${field.id}`)?.value.trim())return field.label;}
 return '';
}

function safe(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function templateUrl(item){
 return `../templates/${item.slug}/index.html`;
}
function renderTemplates(){
 const d=catalog[state.occasion]; if(!d)return;
 const i=Math.max(0,Math.min(d.templates.length-1,state.slideIndex));
 state.slideIndex=i;
 const item=d.templates[i];
 $('#template-count').textContent=`${d.templates.length} ${d.label.toLowerCase()} designs — only this collection is shown`;
 $('#template-counter').textContent=`${String(i+1).padStart(2,'0')} / ${String(d.templates.length).padStart(2,'0')}`;
 $('#template-grid').innerHTML=`<button type="button" class="carousel-arrow carousel-prev" aria-label="Previous design" ${i===0?'disabled':''}>‹</button>
 <div class="template-slide has-real-template">
   <div class="template-visual"><iframe title="${safe(item.name)} live website preview" src="${templateUrl(item)}" loading="eager" scrolling="yes" tabindex="0"></iframe><span class="preview-live-badge">LIVE DESIGN PREVIEW</span></div>
   <div class="template-slide-info"><span class="slide-kicker">DESIGN ${String(i+1).padStart(2,'0')} · ${safe(d.label.toUpperCase())}</span><h3>${safe(item.name)}</h3><p>${safe(item.tag||'A little world made around your story.')}</p><button type="button" class="select-template ${state.templateIndex===i?'is-selected':''}" data-select-template="${i}">${state.templateIndex===i?'Selected ✓':'Choose this design ↗'}</button></div>
 </div>
 <button type="button" class="carousel-arrow carousel-next" aria-label="Next design" ${i===d.templates.length-1?'disabled':''}>›</button>
 <div class="carousel-dots">${d.templates.map((_,n)=>`<button type="button" aria-label="Go to design ${n+1}" class="${n===i?'active':''}" data-slide="${n}"></button>`).join('')}</div>`;
 const previewFrame=$('#template-grid iframe');
 const previewWindow=$('#template-grid .template-visual');
 const fitStepTwoPreview=()=>{
   if(!previewFrame || !previewWindow) return;
   // Let each template use its own responsive CSS at the actual preview width.
   // The iframe itself is the scroll container; the parent page keeps normal scrolling.
   previewFrame.style.position='absolute';
   previewFrame.style.inset='0';
   previewFrame.style.width='100%';
   previewFrame.style.height='100%';
   previewFrame.style.maxWidth='100%';
   previewFrame.style.transform='none';
   previewFrame.style.transformOrigin='top left';
   previewFrame.style.display='block';
   previewFrame.style.border='0';
   previewFrame.style.pointerEvents='auto';
   previewFrame.setAttribute('scrolling','yes');
   previewWindow.style.overflow='hidden';
   previewWindow.style.touchAction='pan-y';
 };
 const hidePreviewScrollbars = () => {
   try {
     const doc = previewFrame.contentDocument;
     if (!doc) return;
     const styleId = 'sp-hidden-preview-scrollbars';
     if (!doc.getElementById(styleId)) {
       const style = doc.createElement('style');
       style.id = styleId;
       style.textContent = `
         html { height:auto !important; min-height:100% !important; overflow-y:scroll !important; overflow-x:hidden !important; scrollbar-width:none !important; -ms-overflow-style:none !important; }
         body { height:auto !important; min-height:100vh !important; overflow:visible !important; scrollbar-width:none !important; -ms-overflow-style:none !important; }
         *::-webkit-scrollbar { width:0 !important; height:0 !important; display:none !important; }
       `;
       (doc.head || doc.documentElement).appendChild(style);
     }
     // Keep the complete template page scrollable inside its preview.
     doc.documentElement.style.setProperty('height', 'auto', 'important');
     doc.documentElement.style.setProperty('overflow-y', 'scroll', 'important');
     if (doc.body) { doc.body.style.setProperty('height', 'auto', 'important'); doc.body.style.setProperty('min-height', '100vh', 'important'); doc.body.style.setProperty('overflow', 'visible', 'important'); }

     // Preview mode: reveal the complete experience instead of stopping at a
     // template's opening/gift-cover screen. Keep the original page sections
     // in their normal order so the customer can scroll through every section.
     const previewStyleId = 'sp-full-template-preview-mode';
     if (!doc.getElementById(previewStyleId)) {
       const previewStyle = doc.createElement('style');
       previewStyle.id = previewStyleId;
       previewStyle.textContent = `
         #openingScreen, .opening-screen, .intro-overlay, .welcome-overlay, .preloader-screen { display:none !important; }
         #appShell, .app-shell { filter:none !important; opacity:1 !important; visibility:visible !important; transform:none !important; }
         #appShell.blurred-behind, .app-shell.blurred-behind { filter:none !important; opacity:1 !important; }
         .page-flow, main { visibility:visible !important; }
         .page-section, main > section { visibility:visible !important; }
       `;
       (doc.head || doc.documentElement).appendChild(previewStyle);
     }
     const appShell = doc.querySelector('#appShell, .app-shell');
     if (appShell) appShell.classList.remove('blurred-behind');
     const opening = doc.querySelector('#openingScreen, .opening-screen');
     if (opening) opening.style.setProperty('display', 'none', 'important');
     // Some templates reveal their complete page only after the intro action.
     const revealButton = doc.querySelector('#openGiftBtn, #enterExperience, [data-preview-reveal]');
     if (revealButton && !revealButton.dataset.spPreviewTriggered) {
       revealButton.dataset.spPreviewTriggered = '1';
       revealButton.click();
     }
   } catch (_) {
     // Same-origin local template previews support this; cross-origin previews retain native scrolling.
   }
 };
 previewFrame.addEventListener('load',()=>{fitStepTwoPreview();hidePreviewScrollbars();});
 fitStepTwoPreview();
 hidePreviewScrollbars();
 if('ResizeObserver' in window) new ResizeObserver(fitStepTwoPreview).observe(previewWindow);
 $('#template-grid').querySelector('.carousel-prev').addEventListener('click',()=>goSlide(i-1));
 $('#template-grid').querySelector('.carousel-next').addEventListener('click',()=>goSlide(i+1));
 $$('#template-grid [data-slide]').forEach(b=>b.addEventListener('click',()=>goSlide(Number(b.dataset.slide))));
 $('#template-grid [data-select-template]').addEventListener('click',()=>{state.templateIndex=i;$('#builder-status').textContent='Design selected. You can continue to personalise it.';$('#builder-next').disabled=false;renderTemplates();});
}
function goSlide(i){const d=catalog[state.occasion];if(!d)return;state.slideIndex=Math.max(0,Math.min(d.templates.length-1,i));renderTemplates();}
function setStep(n){
 state.step=n;$$('.builder-step').forEach(s=>s.classList.toggle('active',Number(s.dataset.step)===n));
 $$('[data-step-dot]').forEach(b=>{const k=Number(b.dataset.stepDot);b.classList.toggle('active',k===n);b.classList.toggle('done',k<n)});
 $('#progress-fill').style.width=`${(n-1)/3*100}%`;$('#builder-prev').hidden=n===1||(directTemplateSelected&&n===3);$('#builder-next').hidden=n===4;
 $('#builder-next').disabled=n===1?!state.occasion:n===2?state.templateIndex===null:n===3?(!$('#your-name').value.trim()||!$('#partner-name').value.trim()):false;
 if(n===2)renderTemplates();
 if(n===3)renderTemplateFields();
 $('#step-hint').textContent=['Choose the kind of surprise you want to make.','Swipe through the designs and choose your favourite.','Add names, words, photos and a song.','Take one last look at your creation.'][n-1];
 if(n===4)updateSummary();window.scrollTo({top:0,behavior:'smooth'});
}
function updateSummary(){
 const d=catalog[state.occasion],item=d.templates[state.templateIndex];const your=$('#your-name').value.trim()||'Your name',partner=$('#partner-name').value.trim()||'Their name';
 const msg=$('#special-message').value.trim()||'A little moment, made just for you.';
 $('#summary-category').textContent=d.label;$('#summary-template').textContent=item.name;$('#summary-names').textContent=`${your} & ${partner}`;
 $('#summary-photos').textContent=`${state.photos.length} added`;$('#summary-music').textContent=state.musicFile?.name||'No song added';
 const detailValues=Object.entries(collectExtraFields()).filter(([,v])=>v).map(([k,v])=>`${k.replace(/-/g,' ')}: ${v}`);const detailsRow=$('#summary-details-row');if(detailsRow){detailsRow.hidden=!detailValues.length;$('#summary-details').textContent=detailValues.join(' · ');}
 $('#summary-price').textContent=`₹${d.price.toLocaleString('en-IN')}`;$('#final-title').textContent=item.name;$('#final-message').textContent=msg;$('#final-names').textContent=`${your} · ${partner}`;
 const access=$('#summary-access'); if(access) access.textContent=state.occasion==='wedding'?'Public invitation · No password required':'Private gift · Recipient DOB password';
 $('#final-preview').className=`final-preview ${state.occasion}-final`;
 const dobField=$('#recipient-dob-field'); const publicNote=$('#wedding-public-note'); if(dobField)dobField.hidden=state.occasion==='wedding'; if(publicNote)publicNote.hidden=state.occasion!=='wedding';
}
function syncLive(){const a=$('#your-name').value.trim()||'Your name',b=$('#partner-name').value.trim()||'Their name';$('#live-names').innerHTML=`${safe(a)} <em>&</em> ${safe(b)}`;$('#live-message').textContent=$('#special-message').value.trim()||'Your little message will appear here…';if(state.templateIndex!==null)$('#live-template').textContent=catalog[state.occasion].templates[state.templateIndex].name.toUpperCase();}
$$('.occasion-card').forEach(card=>card.addEventListener('click',()=>{state.occasion=card.dataset.occasion;state.templateIndex=null;state.slideIndex=0;$$('.occasion-card').forEach(c=>c.classList.toggle('selected',c===card));$('#builder-next').disabled=false;$('#builder-status').textContent=`${catalog[state.occasion].label} selected. Continue to see only its designs.`; const dob=$('#recipient-dob-field'),note=$('#wedding-public-note');if(dob)dob.hidden=state.occasion==='wedding';if(note)note.hidden=state.occasion!=='wedding';}));
$('#builder-next').addEventListener('click',()=>{if(state.step===1&&!state.occasion)return;if(state.step===2&&state.templateIndex===null)return;if(state.step===3&&(!$('#your-name').value.trim()||!$('#partner-name').value.trim())){$('#builder-status').textContent='Add both names so we can personalise your surprise.';return;}
 if(state.step===3){if(state.occasion==='wedding'&&!$('#special-date').value){$('#builder-status').textContent='Please add the wedding date.';$('#special-date').focus();return;}const missing=validateTemplateFields();if(missing){$('#builder-status').textContent=`Please add: ${missing}.`;return;}}$('#builder-status').textContent='';setStep(Math.min(4,state.step+1));});
$('#builder-prev').addEventListener('click',()=>setStep(Math.max(1,state.step-1)));
$$('[data-step-dot]').forEach(b=>b.addEventListener('click',()=>{const n=Number(b.dataset.stepDot);if(n<state.step)setStep(n)}));
['#your-name','#partner-name','#special-message'].forEach(s=>$(s).addEventListener('input',()=>{syncLive();if(state.step===3)$('#builder-next').disabled=!$('#your-name').value.trim()||!$('#partner-name').value.trim();}));
function renderPhotoPreviews(){
 const wrap=$('#photo-preview-list'); wrap.innerHTML='';
 state.photos.forEach((file,index)=>{
  const item=document.createElement('div'); item.className='photo-preview-item';
  const img=document.createElement('img'); img.alt=`Selected memory ${index+1}`; img.src=URL.createObjectURL(file);
  img.onload=()=>URL.revokeObjectURL(img.src);
  const remove=document.createElement('button'); remove.type='button'; remove.className='photo-remove'; remove.textContent='×'; remove.setAttribute('aria-label',`Remove ${file.name}`);
  remove.addEventListener('click',()=>{state.photos.splice(index,1);syncPhotoInput();renderPhotoPreviews();});
  const caption=document.createElement('span'); caption.textContent=file.name;
  item.append(img,remove,caption);wrap.append(item);
 });
 $('#photo-count').textContent=state.photos.length?`${state.photos.length} of 8 photos selected`:'No photos added yet';
}
function syncPhotoInput(){
 const transfer=new DataTransfer();state.photos.forEach(file=>transfer.items.add(file));$('#photo-upload').files=transfer.files;
}
$('#photo-upload').addEventListener('change',e=>{
 const incoming=[...e.target.files],existing=new Set(state.photos.map(f=>`${f.name}|${f.size}|${f.lastModified}`));
 const additions=incoming.filter(f=>!existing.has(`${f.name}|${f.size}|${f.lastModified}`));
 const limit=selectedSchema().maxPhotos||8;
 state.photos=[...state.photos,...additions].slice(0,limit);syncPhotoInput();renderPhotoPreviews();
 if(incoming.length+existing.size>limit)$('#photo-count').textContent=`Maximum ${limit} photos allowed for this design`;
});
$('#music-upload').addEventListener('change',e=>{
 state.musicFile=e.target.files[0]||null;
 const player=$('#music-preview-player'),remove=$('#remove-music');
 if(state.musicFile){$('#music-name').textContent=state.musicFile.name;player.src=URL.createObjectURL(state.musicFile);player.hidden=false;remove.hidden=false;}
 else {$('#music-name').textContent='No song selected';player.hidden=true;player.removeAttribute('src');remove.hidden=true;}
});
$('#remove-music').addEventListener('click',()=>{
 state.musicFile=null;$('#music-upload').value='';const player=$('#music-preview-player');player.pause();player.removeAttribute('src');player.hidden=true;$('#music-name').textContent='No song selected';$('#remove-music').hidden=true;
});
$('#experience-builder').addEventListener('submit',async e=>{
 e.preventDefault();
 updateSummary();
 const d=catalog[state.occasion],item=d.templates[state.templateIndex];
 const recipientDob=$('#recipient-dob')?.value||'';
 if(state.occasion!=='wedding'&&!recipientDob){$('#builder-status').textContent='Add the recipient’s date of birth. It will be used as the private gift password.';$('#recipient-dob')?.focus();return;}
 const payload={
  occasion:state.occasion,occasionLabel:d.label,template:item.slug,templateName:item.name,amount:d.price,currency:'INR',
  senderName:$('#your-name').value.trim(),recipientName:$('#partner-name').value.trim(),customerEmail:$('#customer-email').value.trim(),customerPhone:$('#customer-phone').value.replace(/\D/g,''),occasionDate:$('#special-date').value,
  message:$('#special-message').value,secretMessage:$('#secret-message').value,templateDetails:collectExtraFields(),templateSchema:item.slug,
  recipientDob:recipientDob,accessMode:state.occasion==='wedding'?'public':'dob',
  musicFileName:state.musicFile?.name||'',photoCount:state.photos.length,createdAt:new Date().toISOString()
 };
 const status=$('#builder-status'),button=$('.submit-order');
 if(!payload.customerEmail||!/^\d{10}$/.test(payload.customerPhone)){status.textContent='Enter a valid email address and 10-digit mobile number to continue.';return;}
 if(!supabaseReady||!supabase){status.textContent='Payment is not configured yet. Please try again later.';return;}
 button.disabled=true;button.textContent='Preparing secure checkout…';status.textContent='Creating your secure payment session. Please wait.';
 try{
  const {data,error}=await supabase.functions.invoke('create-payment',{body:payload});
  if(error)throw error;if(!data?.paymentSessionId)throw new Error(data?.error||'Could not start payment.');
  sessionStorage.setItem('sp_pending_order',JSON.stringify({orderId:data.orderId,template:item.name,amount:d.price}));
  if(typeof window.Cashfree!=='function')throw new Error('Cashfree Checkout SDK did not load. Refresh and try again.');
  const cashfree=window.Cashfree({mode:data.mode||'sandbox'});
  await cashfree.checkout({paymentSessionId:data.paymentSessionId,redirectTarget:'_self'});
 }catch(error){console.error('Payment checkout error:',error);status.textContent=error?.message||'Unable to start checkout. Please try again.';button.disabled=false;button.textContent='Continue to secure payment ↗';}
});
if(catalog[state.occasion]){$$('.occasion-card').forEach(c=>c.classList.toggle('selected',normalizedType(c.dataset.occasion)===state.occasion));$('#builder-next').disabled=false;const dob=$('#recipient-dob-field'),note=$('#wedding-public-note');if(dob)dob.hidden=state.occasion==='wedding';if(note)note.hidden=state.occasion!=='wedding';}
if(directTemplateSelected){$$('[data-step-dot="1"], [data-step-dot="2"]').forEach(el=>el.hidden=true);setStep(3);syncLive();}else if(!catalog[state.occasion]) $('#builder-next').disabled=true;
