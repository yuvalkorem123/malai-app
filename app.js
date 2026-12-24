'use strict';
// עזרים: שמות, גדלים, חיפוש בכתיב דומה, ציורים
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const HEX={אדום:'#d8283a',אדומה:'#d8283a',ורוד:'#ec6fa0',ורודה:'#ec6fa0',לבן:'#e4dde8',לבנה:'#e4dde8',צהוב:'#eebd1f',צהובה:'#eebd1f',כתום:'#ee7a22',כתומה:'#ee7a22',סגול:'#8a5cc4',סגולה:'#8a5cc4',כחול:'#4f7fd0',כחולה:'#4f7fd0'};
const v=t=>t.split('|'),HUES=['#d8283a','#ec6fa0','#eebd1f','#8a5cc4','#ee7a22','#4f7fd0'];
const BAD=50000; // מעל זה הכמות בטבלה נחשבת טעות הקלדה ולא נכנסת לסיכומים
const ART=[[/זרעי|פקעות/,'bag'],[/קקטוס|סוקולנט|אלוי|אלוורה|סנסיב|אגבה|אצ|קרסולה/,'cactus'],[/דקל|תמר|קנטיה|דרקנה|יוקה|ציקס/,'palm'],[/רוזמרין|לוונדר|לבנדר|מרווה|נענע|מנטה|בזיל|זעתר|לענה|אורגנו|טימין/,'herb'],[/סחלב|ורד|פטוניה|גרברה|כלנית|נרקיס|חרצית|ציקלמן|רקפת|בגוניה|אמנון|פרח/,'flower'],[/זית|לימון|תפוז|רימון|אלון|אלה|אורן|ברוש|תפוח|אפרסק|שזיף|אגס|מנגו|אבוקדו|עץ |כליל/,'tree']];
const SZ=/(עציץ|קערה|קע\.|ע\.|ק\.)\s*(\d+(?:\.\d+)?)|(\d+)\s*(?:ליטר|ל')/;
const clean=t=>t.replace(/["'׳״]/g,'').replace(/[^\u05d0-\u05eaa-zA-Z0-9]+/g,' ').trim();
// כתיב דומה: בלי אמות קריאה באמצע מילה (קלתאה = קלתיאה, לוונדר = לבנדר)
const fold=t=>t.split(' ').map(w=>w[0]+w.slice(1).replace(/[אהויב]/g,'')).join(' ');
const MIN=6e4;
const isWork=d=>d.getDay()!==6,days=(from,n)=>{const o=[],d=new Date(from);d.setHours(0,0,0,0);while(o.length<n){if(isWork(d))o.unshift(+d);d.setDate(d.getDate()-1)}return o};
/** משלים לפריט גודל, שם בסיס ומפתחות חיפוש */
const prep=x=>{const m=x.name.match(SZ);x.size=m?(m[3]?m[3]+' ליטר':(m[1]==='ע.'?'עציץ':m[1]==='קע.'?'קערה':m[1])+(m[1]==='ק.'?'':' ')+m[2]):'';
 x.base=m?x.name.replace(m[0],' ').replace(/\s+/g,' ').replace(/\s*,\s*(,|$)/g,'').replace(/^[ ,-]+|[ ,-]+$/g,'')||x.name:x.name;x.key=' '+clean(x.name)+' '+clean(x.size)+' ';x.fold=' '+fold(clean(x.name))+' ';return x};
const it=id=>BY.get(id),nf=n=>n<0?`<bdi dir="ltr">−${Math.round(-n).toLocaleString('en-US')}</bdi>`:Math.round(n).toLocaleString('en-US'),sg=n=>`<bdi dir="ltr">${n<0?'−':n>0?'+':''}${nf(Math.abs(n))}</bdi>`;
const ago=t=>{const m=Math.round((Date.now()-t)/MIN);return m<1?'עכשיו':m<2?'לפני דקה':m<60?`לפני ${m} דקות`:m<120?'לפני שעה':m<180?'לפני שעתיים':m<1440?`לפני ${Math.floor(m/60)} שעות`:m<2880?'לפני יום':`לפני ${Math.floor(m/1440)} ימים`};
const art=(k,c)=>{const pot='<path d="M20 44h24l-3 16H23z" fill="#b9603c"/><path d="M34 44h10l-3 16h-7z" fill="#98492b"/><path d="M18 41h28v5H18z" fill="#cc7450"/>';
 const leaf='<path d="M32 42C18 42 14 32 16 24c9 1 15 8 16 18zM32 42c14 0 18-10 16-18-9 1-15 8-16 18z" fill="#3f8d4c"/>',dot=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
 const g={
 flower:()=>leaf+'<path d="M32 42V20" stroke="#2f7440" stroke-width="2"/>'+[0,72,144,216,288].map(a=>`<ellipse cx="32" cy="9.500" rx="5" ry="7" fill="${c}" transform="rotate(${a} 32 17)"/>`).join('')+'<circle cx="32" cy="17" r="4" fill="#ffe08a"/>',
 herb:()=>[-26,-13,0,13,26].map(a=>`<g transform="rotate(${a} 32 44)"><path d="M32 44V14" stroke="#4b8f52" stroke-width="2.500"/><path d="M32 6c4 5 4 13 0 19-4-6-4-14 0-19z" fill="${c}"/></g>`).join(''),
 bush:()=>'<circle cx="22" cy="30" r="12" fill="#3d8649"/><circle cx="42" cy="30" r="12" fill="#2f7240"/><circle cx="32" cy="21" r="14" fill="#4b9855"/>'+dot(23,24,4)+dot(33,14,4)+dot(42,25,4)+dot(31,30,4)+dot(18,33,3),
 tree:()=>'<path d="M30 44V24h4v20z" fill="#7b5534"/><circle cx="32" cy="18" r="16" fill="#3f8a4a"/><path d="M32 2a16 16 0 0 1 0 32c7-8 7-24 0-32z" fill="#2f7340"/>'+dot(24,15,3.5)+dot(35,10,3.5)+dot(39,22,3.5)+dot(28,25,3.5),
 palm:()=>[-70,-42,-14,14,42,70].map((a,i)=>`<path transform="rotate(${a} 32 42)" d="M32 42C25 28 27 14 32 4c5 10 7 24 0 38z" fill="${i%2?'#2f7a42':c}"/>`).join(''),
 cactus:()=>[-34,-17,0,17,34].map((a,i)=>`<path transform="rotate(${a} 32 44)" d="M27 44C26 28 29 16 32 9c3 7 6 19 5 35z" fill="${i%2?'#2f7a4c':c}"/>`).join('')};
 if(k==='pot')return`<path d="M14 18h36l-6 42H20z" fill="${c}"/><path d="M36 18h14l-6 42h-8z" fill="#0002"/><path d="M11 11h42v9H11z" fill="${c}"/><path d="M11 17h42v3H11z" fill="#0003"/>`;
 if(k==='bag')return`<path d="M14 6h36v54H14z" fill="#f3ead2"/><path d="M14 6h36v9H14z" fill="${c}"/><path d="M42 15h8v45h-8z" fill="#0001"/><path d="M32 50V32M32 40c-9 0-11-6-10-11 6 0 10 4 10 11zM32 36c8 0 11-5 10-10-6 0-10 4-10 10z" stroke="#3f8d4c" stroke-width="2" fill="#3f8d4c"/>`;
 if(k==='box')return`<path d="M10 20 32 10l22 10v28L32 58 10 48z" fill="#d9b27c"/><path d="M10 20l22 10v28L10 48z" fill="#c79a5e"/><path d="M10 20 32 10l22 10-22 10z" fill="#ecd0a4"/><path d="M21 15l22 10v9l-5-2v-5L16 17z" fill="${c}"/>`;
 if(k==='tool')return`<circle cx="32" cy="32" r="20" fill="none" stroke="${c}" stroke-width="8"/><circle cx="32" cy="32" r="11" fill="none" stroke="${c}" stroke-width="5" opacity=".6"/><path d="M46 46l12 12" stroke="#c9a02c" stroke-width="8"/>`;
 return g[k]()+pot};
const pic=x=>x.photo?`<img class="pic" src="${x.photo}" alt="">`:`<svg class="pic" viewBox="-4 -2 72 68" aria-hidden="true">${art(x.art,x.col)}</svg>`;
const find=(q,ok)=>{const s=clean(q);if(!s)return[];const T=s.split(' '),a=[],b=[],c=[],d=[],one=T.length===1&&/^\d+$/.test(s);
 const FT=T.map(t=>/^\d+$/.test(t)?t:fold(t)),fz=T.some((t,i)=>!/^\d+$/.test(t)&&FT[i].length>2)&&FT.every((t,i)=>/^\d+$/.test(t)||t.length>2);
 const num=(x,t,last)=>x.key.includes(' '+t+(last?'':' '))||(t.length>3||one)&&x.code.startsWith(t);
 for(const x of ITEMS){if(ok&&!ok(x))continue;if(one&&x.code===s){a.unshift(x);continue}
  if(T.every((t,i)=>/^\d+$/.test(t)?num(x,t,i===T.length-1):x.key.includes(' '+t)))(x.key.startsWith(' '+T[0])?a:b).push(x);
  else if(fz&&T.every((t,i)=>/^\d+$/.test(t)?num(x,t,i===T.length-1):x.fold.includes(' '+FT[i])))(x.fold.startsWith(' '+FT[0])?c:d).push(x)}
 return a.concat(b,c,d)};
const money=p=>p?`${p%1?p.toFixed(2):nf(p)} ₪`:'',tag=x=>[x.code?'קוד '+esc(x.code):'',money(x.price),x.twin?esc(x.sup):''].filter(Boolean).join(' · ');
let sizeF='';
const sizes=l=>{const m=new Map();l.forEach(x=>x.size&&m.set(x.size,(m.get(x.size)||0)+1));return[...m].sort((a,b)=>b[1]-a[1]).slice(0,12).map(a=>a[0]).sort((a,b)=>a.localeCompare(b,'he',{numeric:true}))};
const listHTML=(q,attr,ok)=>{const all=find(q,ok);if(!q.trim())return'<p class="soft" style="padding:12px 0">אפשר לכתוב שם, גודל או קוד, בכל סדר. למשל: רוזמרין 12</p>';
 const z=all.length>6?sizes(all):[];if(!z.includes(sizeF))sizeF='';const l=sizeF?all.filter(x=>x.size===sizeF):all;
 return(z.length>1?`<div class="chips scroll">${z.map(k=>`<button data-z="${esc(k)}" aria-pressed="${k===sizeF}">${esc(k)}</button>`).join('')}</div>`:'')+`<p class="soft" style="font-size:14px;padding-top:6px">${l.length===1?'תוצאה אחת':l.length?`${nf(l.length)} תוצאות`:'אין תוצאות. אפשר לנסות מילה אחרת.'}</p>`
 +l.slice(0,25).map(x=>{const a=counted(x.id);return`<button class="row" ${attr}="${esc(x.id)}">${pic(x)}<span><strong>${esc(x.base)}</strong><small>${tag(x)}${a?`<br>כבר נספרו ${nf(total(x.id))}`:''}</small></span>${x.size?`<b class="size">${esc(x.size)}</b>`:''}</button>`}).join('')+(l.length>25?`<p class="soft" style="padding:12px 0">ועוד ${nf(l.length-25)}. כדאי להוסיף מילה או לבחור גודל למעלה.</p>`:'')};
/** הכמות יכולה להיות חשבון קצר: מגשים מלאים ועוד מה שנשאר, למשל 4×12+4. סימן בסוף עוד לא נספר */
const calc=()=>val.replace(/[×+]$/,'').split('+').reduce((n,t)=>n+t.split('×').reduce((a,b)=>a*b,1),0);
const okVal=()=>/\d$/.test(val);
let tt;const toast=m=>{$('toast').textContent=m;$('toast').classList.add('on');clearTimeout(tt);tt=setTimeout(()=>$('toast').classList.remove('on'),1300)};
let ac;const beep=(f=880,d=.09)=>{try{navigator.vibrate&&navigator.vibrate(60);ac=ac||new(window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.value=.12;o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}};

const APP_VER='79844dad',DEPLOY=location.hostname==='127.0.0.1'?'D'.repeat(30):'AKfycbyGwbSh7yVhfac4BctRQcnSPDR5bM2D-L6IjHsKhsdea2JCmWphMEWCbATC64anMC8G'; // כתובת הפרסום של הגיליון
/* ---------- אחסון בטלפון ---------- */
let DB;
const openDB=()=>new Promise((ok,no)=>{const r=indexedDB.open('malai-'+CFG.key.slice(0,12),1);r.onupgradeneeded=()=>{r.result.createObjectStore('ev',{keyPath:'id'});r.result.createObjectStore('kv')};r.onsuccess=()=>{DB=r.result;DB.onversionchange=()=>DB.close();ok()};r.onerror=()=>no(r.error);r.onblocked=()=>no(new Error('blocked'))});
/** נפתר רק אחרי שהכתיבה הסתיימה בדיסק */
const write1=(store,fn)=>new Promise((ok,no)=>{let t;try{t=DB.transaction(store,'readwrite',{durability:'strict'})}catch(e){try{t=DB.transaction(store,'readwrite')}catch(x){return no(x)}}t.oncomplete=()=>ok();t.onerror=()=>no(t.error);t.onabort=()=>no(t.error||new Error('abort'));fn(t.objectStore(store))});
/** באייפון החיבור לאחסון נסגר לפעמים ברקע, אז פותחים אותו שוב ומנסים פעם נוספת */
const write=async(store,fn)=>{try{await write1(store,fn)}catch(e){if(e&&e.name==='QuotaExceededError')throw e;await openDB();await write1(store,fn)}};
const read=(store,fn)=>new Promise((ok,no)=>{const r=fn(DB.transaction(store).objectStore(store));r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const setKV=(k,v)=>write('kv',s=>s.put(v,k)),getKV=k=>read('kv',s=>s.get(k));

/* ---------- מצב ---------- */
let CFG=null,DEV='',WHO='',WORKERS=[],SEQ=0,LASTROW='',IV='',PIN='',TOK='',HEAD=null,BOSSINFO={};
let EV=new Map(); // כל האירועים לפי מזהה. seq=null פירושו שעוד לא נשלח
let BASE=[],ITEMS=[],BY=new Map(),CODES=new Map(),ALL=[],IDX=new Map(),AGG=new Map(),REDO={},GROUPS=[],ZEROS=[],KEEP=new Map(),ALIAS={};
let net={ok:null,err:'',at:0},lastId=null;
const uid=()=>Date.now().toString(36)+Array.from(crypto.getRandomValues(new Uint8Array(6)),b=>b.toString(36).padStart(2,'0')).join('');
const normCode=c=>String(c).trim().replace(/^0+(?=.)/,''),setCode=(c,id,strong)=>{const n='~'+normCode(c);CODES.set(String(c).trim(),id);if(strong||!CODES.has(n))CODES.set(n,id)},byCode=c=>CODES.get(String(c).trim())??CODES.get('~'+normCode(c));
const tidy=n=>String(n).replace(/\|/g,' , ').replace(/\s+/g,' ').replace(/\s+,/g,',').replace(/,\s*(?=,)/g,'').replace(/^[ ,]+|[ ,]+$/g,'');
/* מה שלא צמח מקבל ציור של אדנית, שק או ארגז, כדי שלא ייראה כמו צמח */
const looks=(name,i,dept)=>{const a=dept&&!/צמחים|דשא/.test(dept)?[0,/עציצ/.test(dept)?'pot':/מצעים|זרעים|דשנ/.test(dept)?'bag':'box']:ART.find(a=>a[0].test(name)),c=name.split(/[ ,]+/).find(w=>HEX[w]);return{art:a?a[1]:'bush',col:c?HEX[c]:a&&/cactus|palm|herb/.test(a[1])?'#58a05a':HUES[i%6]}};
const setItems=list=>{const cnt=new Map(),nm=new Map();BASE=[];
 list.forEach(r=>{cnt.set(r[3],(cnt.get(r[3])||0)+1);const n=tidy(r[1]);nm.set(n,(nm.get(n)||0)+1)});
 GROUPS=[...cnt].sort((a,b)=>b[1]-a[1]).map(x=>x[0]);const gi=new Map(GROUPS.map((g,i)=>[g,i]));
 list.forEach((r,i)=>{const name=tidy(r[1])||r[0];BASE.push(prep({id:r[0],i,name,raw:r[1],...looks(name,i,r[5]),price:r[2],cost:r[7]||0,sup:r[3],g:gi.get(r[3]),code:r[0],exp:r[4]||0,dept:r[5]||'',twin:nm.get(name)>1,bad:(r[4]||0)>BAD,due:r[6]!==undefined?!!r[6]:!!r[4]}))})};
const addE=e=>{const id=e.item;ALL.push(e);const l=IDX.get(id);l?l.push(e):IDX.set(id,[e]);AGG.delete(id)};
const real=id=>{let g=0;while(ALIAS[id]&&g++<9)id=ALIAS[id];return id};
const ordered=()=>[...EV.values()].sort((a,b)=>(a.seq??1e12)-(b.seq??1e12)||a.t-b.t);
const entry=v=>({id:v.id,item:real(v.item),qty:v.qty,who:v.who,dev:v.dev,t:v.t,kind:v.type,sent:v.seq!=null,seq:v.seq,knew:v.knew,off:false,offSent:false});
const needRebuild={void:1,new:1,link:1,join:1,ok:1,zero:1,req:1,keep:1,fix:1,redo:1};
const rebuild=()=>{ITEMS=BASE.slice();BY=new Map();CODES=new Map();for(const x of BASE){BY.set(x.id,x);setCode(x.code,x.id)}
 ALL=[];IDX=new Map();AGG=new Map();REDO={};ZEROS=[];KEEP=new Map();ALIAS={};const evs=ordered(),off=new Map(),ok=new Set();
 for(const v of evs){if(v.type==='void')off.set(v.ref,v);if(v.type==='join')ALIAS[v.item]=v.to;if(v.type==='ok')ok.add(v.item)}
 for(const v of evs){const dead=off.get(v.id);
  if(v.type==='new'&&!ALIAS[v.item]&&!BY.has(v.item)){const x=prep({id:v.item,i:1e6+ITEMS.length,name:v.name,raw:v.name,...looks(v.name,ITEMS.length),price:0,sup:'',g:-1,code:v.code||'',exp:0,extra:true,pending:!ok.has(v.item),photo:v.photo});ITEMS.push(x);BY.set(x.id,x)}
  if(v.type==='new'&&v.code)setCode(v.code,v.item,1);
  if(v.type==='link'&&!dead)setCode(v.code,v.item,1);
  if(v.type==='keep')KEEP.set(real(v.item),v.t);
  if(v.type==='req'&&!dead)REDO[real(v.item)]=v.t;
  if(v.type==='add'||v.type==='redo'||v.type==='fix'){const e=entry(v);if(dead){e.off=true;e.offSent=dead.seq!=null}addE(e);if(v.type!=='add'&&!dead&&REDO[e.item])delete REDO[e.item]}
  if(v.type==='zero'){if(!dead)ZEROS.push(v);for(const c of v.items||[]){const id=real(c);addE({id:v.id+':'+c,item:id,qty:0,who:v.who,dev:v.dev,t:v.t,kind:'zero',sent:v.seq!=null,off:!!dead,offSent:!!dead&&dead.seq!=null})}}}
 for(const[id,l]of IDX)if(!BY.has(id)&&l.some(e=>e.kind!=='zero')){const v=evs.find(v=>v.item===id&&v.name),n=v?String(v.name):id,x=prep({id,i:1e6+ITEMS.length,name:n,raw:n,...looks(n,3),price:0,sup:'',g:-1,code:id,exp:0,extra:true,pending:false});ITEMS.push(x);BY.set(id,x)}
 for(const id in REDO)if((IDX.get(id)||[]).some(e=>!e.off&&e.kind==='add'&&e.t>REDO[id]&&!e.knew))delete REDO[id]};
/** "לא נמצא" תקף רק כל עוד אין אף ספירה. ספירה שמגיעה באיחור מטלפון בלי קליטה תמיד גוברת עליו */
const rows=(id,b)=>{const l=(IDX.get(id)||[]).filter(e=>(!b||e.sent)&&!(b?e.off&&e.offSent:e.off)),r=l.filter(e=>e.kind!=='zero');return(r.length?r:l).sort((a,b)=>a.t-b.t)};
const sum=r=>r.reduce((s,e)=>e.kind==='add'?s+e.qty:e.qty,0),total=(id,b)=>sum(rows(id,b)),counted=id=>rows(id).some(e=>e.kind!=='zero');
const agg=id=>{let a=AGG.get(id);if(!a){const r=rows(id,1);AGG.set(id,a={c:r.length,n:sum(r)})}return a};
/** רושם אירועים בטלפון. רק אחרי שהכתיבה הצליחה מעדכן את המסך */
const emit=async list=>{list=list.map(v=>({id:uid(),who:WHO,dev:DEV,t:Date.now(),seq:null,...v}));await write('ev',s=>list.forEach(v=>s.put(v)));
 list.forEach(v=>EV.set(v.id,v));if(list.some(v=>needRebuild[v.type]))rebuild();else list.forEach(v=>addE(entry(v)));soon();return list};
const pend=()=>{let n=0;for(const v of EV.values())if(v.seq==null&&!v.rej)n++;return n};
const failBox=e=>{const D=$('dlg');D.innerHTML=`<h2>הספירה לא נשמרה</h2><p style="margin:12px 0">הטלפון לא הצליח לשמור. לרוב זה קורה כשאין בו מקום פנוי. צריך לפנות מקום, לפתוח שוב את האפליקציה ולנסות שוב. המספר שהוקלד עדיין על המסך.</p><p class="soft" style="font-size:14px">${esc(e&&e.message||e)}</p><button class="main" id="dx" style="margin-top:14px">הבנתי</button>`;$('dx').onclick=()=>D.close();if(!D.open)D.showModal()};

/* ---------- סנכרון ---------- */
const url=()=>location.hostname==='127.0.0.1'?'/exec':`https://script.google.com/macros/s/${CFG?CFG.dep:DEPLOY}/exec`;
const call=async(o,ms=45000)=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);try{const r=await fetch(url(),{method:'POST',body:JSON.stringify({key:CFG?.key,tok:TOK,dev:DEV,who:WHO,pin:PIN||undefined,...o}),headers:{'Content-Type':'text/plain;charset=utf-8'},redirect:'follow',signal:c.signal});if(!r.ok)throw new Error('HTTP '+r.status);const j=await r.json();if(j.err){const e=new Error(j.msg||j.err);e.code=j.err;throw e}return j}finally{clearTimeout(t)}};
let syncing=null,timer;
const BOSSY={fix:1,zero:1,ok:1,join:1,req:1,keep:1}; // נשלח רק עם קוד מנהל
const soon=(ms=400)=>{clearTimeout(timer);timer=setTimeout(sync,ms)};
const fetchItems=async()=>{const j=await call({a:'items'},90000);await setKV('items',{ver:j.ver,items:j.items,head:j.head,full:!!j.head});IV=j.ver;HEAD=j.head;FULL=!!j.head;setItems(j.items);rebuild()};
let FULL=false;
const sync=()=>syncing||(syncing=(async()=>{clearTimeout(timer);if(!CFG||!TOK)return;let changed=false,wait=25000;
 try{
  for(let g=0;g<60;g++){
   const mine=ordered().filter(v=>v.seq==null&&!v.rej&&(PIN||!BOSSY[v.type])),batch=[];let size=0;for(const v of mine){size+=JSON.stringify(v).length;if(batch.length&&(batch.length>=150||size>4e5))break;batch.push(v)}
   const j=await call({a:'sync',since:SEQ,last:LASTROW,left:mine.length-batch.length,ev:batch.map(({seq,rej,dev,...v})=>v)});
   if(j.reset){ // הגיליון קצר ממה שהטלפון מכיר: קוראים הכול מחדש, ומה שנספר כאן וחסר שם נשלח שוב
    const own=[...EV.values()].filter(v=>v.dev===DEV);EV=new Map(own.map(v=>[v.id,{...v,seq:null}]));await write('ev',s=>{s.clear();EV.forEach(v=>s.put(v))});SEQ=0;LASTROW='';changed=true}
   const put=[];let re=false;
   j.rows.forEach((r,i)=>{const seq=j.since+i+1,old=EV.get(r[0]);let x={};try{x=JSON.parse(r[7]||'{}')}catch(e){}
    const v={...x,id:r[0],type:r[1],item:r[2],name:r[3],qty:r[4]===''?undefined:+r[4],who:r[5],dev:r[6],seq};EV.set(v.id,v);put.push(v);const e=old&&!old.rej&&(IDX.get(real(v.item))||[]).find(e=>e.id===v.id);if(v.type==='add'&&e&&!j.reset){e.sent=true;e.seq=seq;AGG.delete(e.item)}else if(old||needRebuild[v.type]||j.reset||!BY.has(real(v.item)))re=true;else addE(entry(v))});
   const rej=(j.rej||[]).map(id=>EV.get(id)).filter(Boolean);rej.forEach(v=>{v.rej=true;put.push(v);re=true});
   if(put.length){await write('ev',s=>put.forEach(v=>s.put(v)));changed=true}
   SEQ=j.seq;if(j.rows.length)LASTROW=j.rows[j.rows.length-1][0];else if(!SEQ)LASTROW='';await setKV('seq',{n:SEQ,last:LASTROW});if(re)rebuild();
   if(j.workers&&j.workers.join()!==WORKERS.join()){WORKERS=j.workers;await setKV('workers',WORKERS);if(scr==='login'&&document.activeElement?.id!=='own')draw()}
   if(j.devs)BOSSINFO=j;
   net={ok:true,err:'',at:Date.now()};
   if(j.iv!==IV||PIN&&!FULL){await fetchItems();changed=true}
   if(!j.more&&!ordered().some(v=>v.seq==null&&!v.rej&&(PIN||!BOSSY[v.type])))break}
 }catch(e){if(e.code==='code'||e.code==='key'){await askCode();return}net={...net,ok:false,err:e.code==='key'?'הקישור כבר לא תקף. צריך לבקש קישור חדש.':e.code==='pin'?'קוד המנהל לא נכון.':e.code?'המערכת החזירה שגיאה: '+e.message:e.name==='TypeError'||e.name==='AbortError'?'אין קליטה':'המערכת לא ענתה, מנסה שוב לבד'};if(e.code==='pin'){lock();toast('קוד המנהל הוחלף, צריך להזין אותו שוב')}wait=pend()?12000:25000;console.warn('sync',e.message)}
 topBar();if(changed){if(scr==='login'&&document.activeElement?.id==='own'){if($('team'))$('team').outerHTML=together()}else if(scr==='login'||scr==='wait')draw();else if(scr==='cam'&&!typing)refreshCam();else if(scr==='list')listPaint()}boss();
 if(document.visibilityState==='visible')soon(wait)})().finally(()=>{syncing=null}));
addEventListener('online',()=>soon(100));addEventListener('offline',()=>{net.ok=false;net.err='אין קליטה';topBar();boss()});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){soon(100);camWake()}else{camRest();if(pend())sync()}});

/** אין אישור כניסה, או שהמנהל החליף את הקוד: רשימת הפריטים נמחקת מהטלפון, הספירות נשארות */
/** המכשיר מפסיק להיות מכשיר מנהל עד שמזינים שוב את הקוד */
const lock=()=>{PIN='';setKV('pin','').catch(()=>{});if(document.body.dataset.view==='m')view('w')};
const askCode=async()=>{TOK='';PIN='';IV='';BASE=[];ITEMS=[];await write('kv',s=>{s.delete('tok');s.delete('pin');s.delete('items')});camStop();typing=false;cur=strange=null;if($('dlg').open)$('dlg').close();document.body.dataset.view='w';scr='code';draw()};
const enter=async()=>{const m=$('cm'),b=$('cok'),c=$('code').value.trim();if(!c)return;if(!CFG&&!DEPLOY){m.textContent='המערכת עוד לא הופעלה. אפשר לנסות שוב מאוחר יותר.';return}b.disabled=true;m.textContent='בודק';
 try{const j=await call({a:'enter',code:c});if(!CFG||CFG.key!==j.key){CFG={dep:CFG?.dep||DEPLOY,key:j.key};localStorage.setItem('cfg',JSON.stringify(CFG));await loadDB()}TOK=j.tok;await setKV('tok',TOK);net={ok:null,err:'',at:0};scr='wait';draw();await sync();if(scr==='wait'&&BASE.length){scr='login';draw()}}
 catch(e){if($('cm')){m.textContent=e.code==='code'?'הקוד לא נכון.':e.code==='wait'?'יותר מדי ניסיונות. אפשר לנסות שוב בעוד 10 דקות.':e.code?'שגיאה: '+e.message:'צריך קליטה כדי להיכנס בפעם הראשונה.';b.disabled=false}}};

/* ---------- מצלמה ---------- */
const vid=document.createElement('video');vid.muted=true;vid.playsInline=true;vid.setAttribute('playsinline','');vid.setAttribute('muted','');
let stream=null,camErr='',starting=false,torch=false,lastCode='',empty=0,idle,decodeMs=0;
const cv=document.createElement('canvas'),cx=cv.getContext('2d',{willReadFrequently:true});
const camOn=()=>scr==='cam'&&!typing&&!sheet&&document.visibilityState==='visible'&&document.body.dataset.view==='w';
const camWake=async()=>{clearTimeout(idle);if(stream&&camOn())stream.getTracks().forEach(t=>{t.enabled=true});if(stream||starting||!camOn())return;starting=true;camErr='';
 try{const s=await camOpen();
  stream=s;const tr=s.getVideoTracks()[0];tr.onended=()=>{stream=null;setTimeout(camWake,300)};vid.srcObject=s;await vid.play().catch(()=>{});
  const cap=tr.getCapabilities?tr.getCapabilities():{};torchable=!!cap.torch;focusable=!!(cap.focusMode&&cap.focusMode.includes('continuous'));zoomOne=cap.zoom&&cap.zoom.min>=50?100:1;zoomMax=cap.zoom&&cap.zoom.max>=1.8*zoomOne?Math.min(2.2*zoomOne,cap.zoom.max):0;zoomed=zoomWish;tune();
  if(!camOn())camStop()}
 catch(e){camErr=e.name==='NotAllowedError'?'אין הרשאה למצלמה. צריך לאשר מצלמה לאפליקציה בהגדרות הטלפון, או לחפש לפי שם.':e.name==='NotFoundError'?'לא נמצאה מצלמה. אפשר לחפש לפי שם.':'המצלמה לא נפתחה. נגיעה כאן מנסה שוב.'}
 starting=false;camPaint()};
/* באנדרואיד המצלמה הראשית לא מתמקדת מקרוב. לכן מתחילים בהגדלה: הברקוד ממלא את המסגרת כבר ממרחק שבו התמונה חדה. מי שמכבה את ההגדלה, הבחירה נשמרת */
const android=/Android/.test(navigator.userAgent),zoomKept=localStorage.getItem('zoom');
let torchable=false,focusable=false,zoomMax=0,zoomOne=1,zoomWish=zoomKept?zoomKept==='1':android,zoomed=zoomWish,flipped=false,lit=false;
/** פנס, הגדלה ומיקוד נשלחים יחד, כי כל קריאה מבטלת את הקודמת */
const tune=async()=>{const tr=stream&&stream.getVideoTracks()[0];if(!tr)return;const o={};if(zoomMax)o.zoom=zoomed?zoomMax:zoomOne;if(torchable&&lit)o.torch=torch;if(focusable)o.focusMode='continuous';if(!Object.keys(o).length)return;
 try{await tr.applyConstraints({advanced:[o]})}catch(e){for(const k in o)await tr.applyConstraints({advanced:[{[k]:o[k]}]}).catch(()=>{})}};
const zoomTo=on=>{zoomed=on;tune();camPaint()};
/** בטלפון עם כמה עדשות הדפדפן בוחר לפעמים עדשה רחבה בלי מיקוד. מצלמה 0 היא הראשית */
const camOpen=async()=>{const size={width:{ideal:1920},height:{ideal:1080}},ask=v=>navigator.mediaDevices.getUserMedia({audio:false,video:{...v,...size}}),any=()=>ask({facingMode:{ideal:'environment'}}),num=l=>{const m=/^camera2? (\d+), facing back/.exec(l||'');return m?+m[1]:-1};
 if(!android)return any();const kept=localStorage.getItem('cam');
 if(kept)try{return await ask({deviceId:{exact:kept}})}catch(e){if(e.name==='NotAllowedError')throw e;localStorage.removeItem('cam')}
 const s=await any();try{if(num(s.getVideoTracks()[0].label)>0){const main=(await navigator.mediaDevices.enumerateDevices()).find(d=>d.kind==='videoinput'&&d.deviceId&&num(d.label)===0);
  if(main){s.getTracks().forEach(t=>t.stop());const m=await ask({deviceId:{exact:main.deviceId}});localStorage.setItem('cam',main.deviceId);return m}}}catch(e){console.warn('cam',e)}
 return s.getVideoTracks()[0].readyState==='live'?s:any()};
/** ביציאה קצרה המצלמה רק מושהית. סגירה ופתיחה מחדש גורמת לאייפון לבקש שוב אישור */
const camRest=()=>{clearTimeout(idle);if(stream)stream.getTracks().forEach(t=>{t.enabled=false});idle=setTimeout(()=>{if(!camOn())camStop()},180000)};
const camStop=()=>{clearTimeout(idle);if(stream){stream.getTracks().forEach(t=>{t.onended=null;t.stop()});stream=null;torch=false}};
/* הכוונה לפי מה שנראה בתמונה. scan.js מוצא היכן יש פסים, גם כשאי אפשר עדיין לקרוא אותם */
const HINT={near:'להתקרב קצת לברקוד',far:'להתרחק קצת מהברקוד',centre:'למקם את הברקוד במרכז המסגרת',dark:'חשוך כאן, כדאי להדליק פנס',steady:'להחזיק את הטלפון יציב',back:'להרחיק קצת ולהחזיק יציב',bad:'הברקוד לא קריא? נגיעה כאן להקלדה ידנית'};
let hint='',hintNext='',hintAt=0,sawAt=0,lostAt=0,slow=false;
const hintPaint=()=>{const m=$('camMsg');if(!m)return;m.textContent=camErr||(!stream?'פותח מצלמה':HINT[hint]||'מכוונים את הברקוד למסגרת');$('ask')?.classList.toggle('on',slow);m.className=hint&&stream&&!camErr?'tip':'';m.dataset.a=hint==='bad'?'type':'recam'};
const guide=(see,ms=Date.now())=>{let h='';if(see&&see.w){lostAt=0;if(!sawAt)sawAt=ms;const wait=ms-sawAt;if(android&&zoomMax&&!flipped&&wait>((zoomed?see.edge:see.w<.42)?900:2500)){flipped=true;zoomTo(!zoomed)}if(wait>6000)h='bad';else if(wait>900)h=see.edge?'far':Math.abs(see.x)>.22||Math.abs(see.y)>.22?'centre':see.w<.42?'near':see.dark?'dark':android&&wait>3500?'back':'steady'}
 else{if(!lostAt)lostAt=ms;if(!slow&&ms-lostAt>9000){slow=true;hintPaint()}if(ms-lostAt>1200){sawAt=0;if(flipped){flipped=false;zoomTo(zoomWish)}}else h=hint;if(see&&see.dark&&!sawAt)h='dark'}
 if(h===hint){hintNext=h;return}if(h!==hintNext){hintNext=h;hintAt=ms;return}if(ms-hintAt>350||h==='bad'){hint=h;hintPaint()}};
const guideReset=()=>{slow=false;if(flipped){flipped=false;zoomTo(zoomWish)}hint=hintNext='';sawAt=lostAt=0};
const camPaint=()=>{const c=$('cam');if(!c)return;if(vid.parentNode!==c)c.prepend(vid);if(stream&&vid.paused)vid.play().catch(()=>{});hintPaint();$('torch').hidden=!torchable||!stream;$('zoom').hidden=!zoomMax||!stream;$('zoom').setAttribute('aria-pressed',zoomed)};
/* שני קוראים במקביל: הסורק של האפליקציה, ובאנדרואיד גם הסורק המובנה של הטלפון. הראשון שמזהה קובע */
let reader=null,job=null,jobId=0,native=null,nativeBusy=false,first='',firstAt=0,reads=0;
const zx=async()=>{if(reader)return;reader=new Worker('scan.js');reader.onmessage=e=>{const m=e.data;if(m.id&&job&&m.id===job.id){decodeMs=m.ms;const ok=job.ok;job=null;ok(m)}else if(m.err)console.warn('scan',m.err)};reader.onerror=e=>{console.warn('scan',e.message);if(job){const ok=job.ok;job=null;ok(null)}reader=null};
 if('BarcodeDetector'in window)try{const want=['ean_13','ean_8','upc_a','upc_e','code_128','code_39','code_93','itf','codabar','qr_code','data_matrix'],have=await BarcodeDetector.getSupportedFormats(),f=want.filter(x=>have.includes(x));if(f.length)native=new BarcodeDetector({formats:f})}catch(e){}};
const decode=(im,w,h)=>new Promise(ok=>{job={id:++jobId,ok};reader.postMessage({id:jobId,data:im.data.buffer,w,h},[im.data.buffer])});
/** sure: שתי שיטות קריאה הסכימו. ברקוד שלא ברשימה נפתח רק כך. לסוגים האלה יש ספרת ביקורת. אם הקוד גם נמצא ברשימה, קריאה אחת מספיקה. ברקוד מסוג אחר נקרא פעמיים, וברקוד שלא ברשימה שלוש פעמים, כי אולי הוא נקרא לא נכון */
const SURE=/^(ean|upc|code128|qr|datamatrix)/;
const got=(r,strip)=>{if(!r){return}empty=0;const code=r.text,f=String(r.format).toLowerCase().replace(/[^a-z0-9]/g,'');if(code===lastCode||!camOn()||locked||!code)return;
 const now=Date.now(),known=byCode(code)!==undefined,sure=r.sure!==false;if(!known&&!sure)return;reads=first===code&&now-firstAt<1500?reads+1:1;first=code;firstAt=now;if(reads>=(known?(SURE.test(f)?1:2)+(sure?0:1):3)){first='';lastCode=code;onScan(code)}};
const canRead=()=>!party&&camOn()&&stream&&vid.readyState>=2&&vid.videoWidth&&!locked;
const tick=async()=>{let next=20;try{if(canRead()){await zx();
  const W=vid.videoWidth,H=vid.videoHeight,bw=vid.clientWidth||W,bh=vid.clientHeight||H,k=Math.max(bw/W,bh/H),sw=Math.min(W,bw/k*.94),sh=Math.min(H,bh/k*.8,sw),s=Math.min(1,1000/sw);
  cv.width=Math.round(sw*s);cv.height=Math.round(sh*s);cx.drawImage(vid,(W-sw)/2,(H-sh)/2,sw,sh,0,0,cv.width,cv.height);
  const r=await decode(cx.getImageData(0,0,cv.width,cv.height),cv.width,cv.height);if(r&&r.r){guideReset();got(r.r)}else{if(++empty>5)lastCode='';if(r&&canRead())guide(r.see)}}
 else next=120}catch(e){console.warn('scan',e);next=800}setTimeout(tick,next)};
const nativeTick=async()=>{let next=40;try{if(native&&canRead()){const l=await native.detect(vid),W=vid.videoWidth,H=vid.videoHeight,bw=vid.clientWidth||W,bh=vid.clientHeight||H,k=Math.max(bw/W,bh/H);
  /* רק ברקוד שמרכזו בתוך המסגרת, כדי לא לקרוא תווית של הצמח השכן */
  const c=l.filter(b=>{const x=b.boundingBox.x+b.boundingBox.width/2-W/2,y=b.boundingBox.y+b.boundingBox.height/2-H/2;return Math.abs(x)<bw/k*.46&&Math.abs(y)<bh/k*.37})[0];if(c)got({text:c.rawValue,format:c.format})}else next=200}catch(e){next=1000}setTimeout(nativeTick,next)};
const onScan=raw=>{guideReset();const id=byCode(raw);locked=true;$('cam')?.classList.add('hit');beep(1200,.06);
 setTimeout(()=>{locked=false;fromQ='';if(id!==undefined&&BY.has(real(id))){open(real(id))}else{typing=false;strange={name:'',code:raw,...looks('',3)};cur=null;val='';skipped=null;scr='unknown';draw()}},60)};

/* ---------- מסך העובד ---------- */
let scr='wait',cur=null,val='',kind='add',typing=false,strange=null,locked=false,skipped=null,wasSeen=false,linkCode='',busy=false,ct;
const GOAL=50;
/** כמה פריטים שונים נספרו מתחילת הספירה, של עובד אחד או של כולם */
const done=(who,from=0)=>{const s=new Set();for(const e of ALL)if(!e.off&&(e.kind==='add'||e.kind==='redo')&&e.t>=from&&(!who||e.who===who))s.add(e.item);return s.size},items=n=>n===1?'פריט אחד':nf(n)+' פריטים';
/** כמה ספירות נמצאות רק בטלפון הזה. תיקון (ספירה חדשה וביטול הישנה) נחשב אחת */
const waits=()=>{const p=[...EV.values()].filter(v=>v.seq==null&&!v.rej),c=p.filter(v=>v.type==='add'||v.type==='redo'),gone=new Set(p.map(v=>v.ref)),skip=new Set(c.flatMap(v=>[v.id,v.was]));return c.filter(v=>!gone.has(v.id)).length+p.filter(v=>v.type==='void'&&!skip.has(v.ref)).length||(p.length?1:0)};
const WARN='<svg class="warn" viewBox="0 0 24 22" role="img" aria-label="עוד לא נשלח"><path d="M12 1.500 23 20.500H1Z" fill="#f5b81c" stroke="#8a5a00" stroke-width="1.300" stroke-linejoin="round"/><path d="M12 8v6" stroke="#231700" stroke-width="2.300" stroke-linecap="round"/><circle cx="12" cy="17.300" r="1.300" fill="#231700"/></svg>';
/* כשיש קליטה ספירה נשלחת תוך שניות, ואז אין מה להציג. האזהרה מופיעה רק כשאין חיבור או כשהשליחה מתעכבת */
let waitFrom=0,waitTimer;
const waitText=()=>{const n=waits(),bad=net.ok===false;if(!n){waitFrom=0;return[...EV.values()].some(v=>v.rej&&v.dev===DEV)?'יש ספירה שלא התקבלה':''}const now=Date.now();if(!waitFrom)waitFrom=now;if(!bad&&now-waitFrom<8000){clearTimeout(waitTimer);waitTimer=setTimeout(topBar,8100-(now-waitFrom));return''}
 return(n===1?'ספירה אחת ':`${nf(n)} ספירות `)+(bad&&net.err==='אין קליטה'?(n===1?'מחכה לקליטה':'מחכות לקליטה'):n===1?'עוד לא נשלחה':'עוד לא נשלחו')};
const topBar=()=>{if(scr==='code'){$('top').innerHTML='';return}const wt=waitText(),lw=$('lwait');if(lw)lw.innerHTML=wt?WARN+`<span>${wt}</span>`:'';$('top').innerHTML=WHO&&scr!=='login'&&scr!=='wait'?`<span id="who"><button id="home" aria-label="למסך הבית"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.500 11.500 12 4l8.500 7.500M6 10v9.500h4.500V14h3v5.500H18V10" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg></button><b>${esc(WHO)}</b></span><img id="mark" src="mark.png" alt="" width="187" height="86">${wt?`<button id="sync">${WARN}<span>${wt}</span></button>`:'<span id="sync"></span>'}`:'';if(scr==='mine')mine()};
/** מסך קופץ כל 50 פריטים. נעלם לבד אחרי 4 שניות, ונגיעה סוגרת אותו מיד */
let party=false;
const cheer=n=>{party=true;$('cheer').innerHTML=`<strong>כל הכבוד, ${esc(WHO)}!</strong><span>ספרת כבר</span><b>${nf(n)}</b><span>פריטים</span>`;$('cheer').classList.add('on');clearTimeout(ct);ct=setTimeout(calm,4000);setTimeout(()=>beep(1320,.16),130)};
const calm=()=>{party=false;clearTimeout(ct);$('cheer').classList.remove('on')};
const myCount=()=>{const n=done(WHO),v=lastId&&EV.get(lastId),x=v&&v.who===WHO&&it(real(v.item));return`<div id="count"><span><b>${n?`ספרת עד כה ${items(n)}`:'מתחילים לספור'}</b>${x?`<small>אחרון: ${esc(x.name)}, ${nf(v.qty)}</small>`:''}</span></div>${n?'<button class="alt" id="recent" data-a="recent">הספירות האחרונות שלי</button>':''}`};
/* ---------- הספירות שלי: רשימה לפי יום, עם עריכה ומחיקה. שום רישום לא נמחק באמת, רק נוסף רישום שמבטל אותו ---------- */
let sheet=false,listMax=60,editing=null,editFrom='',syncFrom='cam';
const myRows=()=>ALL.filter(e=>!e.off&&e.who===WHO&&(e.kind==='add'||e.kind==='redo')).sort((a,b)=>b.t-a.t);
const dayName=t=>{const d=new Date(t),n=new Date();d.setHours(0,0,0,0);n.setHours(0,0,0,0);const k=Math.round((n-d)/864e5);return k<1?'היום':k===1?'אתמול':d.toLocaleDateString('he-IL',{weekday:'long',day:'numeric',month:'numeric'})};
const hour=t=>new Date(t).toLocaleTimeString('he-IL',{hour:'2-digit',minute:'2-digit'});
const myList=()=>{const l=myRows();let day='';if(!l.length)return`<p class="none">עוד לא ספרת.${scr==='list'?'<br>לוחצים על הכפתור למטה ומתחילים.':''}</p>`;
 return l.slice(0,listMax).map(e=>{const d=dayName(e.t),x=it(e.item),h=d===day?'':`<h3>${day=d}</h3>`;return`${h}<button class="mine" data-en="${esc(e.id)}">${pic(x||{art:'bush',col:'#4f7fd0'})}<span><strong>${esc(x?x.name:e.item)}</strong><small>${hour(e.t)}${e.sent?'':' · עוד לא נשלח'}</small></span>${e.sent?'':WARN}<b>${nf(e.qty)}</b><i aria-hidden="true">‹</i></button>`}).join('')+(l.length>listMax?`<button class="alt" data-a="older" style="width:100%;margin-top:10px">להציג עוד</button>`:'')};
const listPaint=()=>{const b=$('mylist');if(b)b.innerHTML=myList();const n=$('mycount');if(n){const c=done(WHO);n.textContent=c?`ספרת עד כה ${items(c)}`:'מתחילים לספור'}};
const sheetOpen=()=>{sheet=true;listMax=60;$('sheet').style.transform='';$('sheet').innerHTML=`<div id="grab"><i></i><h2>הספירות האחרונות שלי</h2><button class="alt" data-a="shut">סגירה</button></div><div id="mylist"></div>`;$('shade').hidden=false;listPaint();camRest()};
const sheetShut=()=>{if(!sheet)return;sheet=false;$('shade').hidden=true;$('sheet').innerHTML='';if(scr==='cam'){refreshCam();camWake()}};
/** ספירה אחת, אחרי לחיצה ברשימה. מכאן עורכים או מוחקים */
let entryId=null,entryFrom='list';
const mayEdit=v=>v.dev===DEV||/^[3-9]-/.test(IV); // גיליון עם קוד ישן מקבל ביטול רק מהטלפון שבו נספר
const entryOpen=id=>{if(!EV.has(id))return;entryFrom=sheet?'sheet':'list';entryId=id;cur=strange=null;scr='entry';draw()};
const entryBack=()=>{const f=entryFrom;entryId=editing=null;cur=null;val='';if(f==='sheet'){home();sheetOpen()}else{scr='list';draw()}};
const entryHTML=()=>{const v=EV.get(entryId),x=it(real(v.item))||{name:v.name||'',art:'bush',col:'#4f7fd0'};return`<div class="pad"><div class="head">${pic(x)}<h2>${esc(x.name)}<small class="soft" style="display:block;font-size:14px;font-weight:400">${tag(x)}</small></h2><button class="alt" data-a="entryback" style="flex:none">חזרה</button></div><div class="say" style="padding:18px 14px"><p>ספרת</p><p class="big" style="margin:8px 0">${nf(v.qty)}</p><p>${dayName(v.t)} ב־${hour(v.t)}</p></div>${mayEdit(v)?'<button class="main" style="min-height:76px" data-a="ed">עריכת הכמות</button><button class="alt del" style="min-height:64px;font-size:20px;font-weight:700" data-a="rm">מחיקת הספירה</button>':'<div class="say">הספירה הזאת נעשתה במכשיר אחר, למשל בטלפון אחר או בדפדפן אחר. אפשר לתקן אותה שם, או לבקש מהמנהל.</div>'}</div>`};
const editOpen=id=>{const v=EV.get(id);if(!v)return;editing=id;cur=real(v.item);strange=null;val='';skipped=null;scr='qty';draw()};
const editDone=entryBack;
/** תיקון: רישום חדש באותה שעה ובאותם תנאים, ורישום שמבטל את הישן. נכתבים יחד, אז אין מצב שרק אחד מהם נשמר */
const editSave=async()=>{const v=EV.get(editing),e=v&&ALL.find(e=>e.id===v.id);if(!v||!e||e.off){editDone();toast('הספירה הזאת כבר השתנתה');return}
 const q=calc();if(q!==v.qty){const s=await emit([{type:v.type,item:v.item,name:v.name,qty:q,knew:v.knew,t:v.t,who:v.who,was:v.id},{type:'void',ref:v.id,item:v.item}]);if(lastId===v.id)lastId=s[0].id}
 beep();editDone();toast(q===v.qty?'לא השתנה כלום':`עודכן: ${nf(q)}`)};
const askDel=id=>{const v=EV.get(id),D=$('dlg');if(!v)return;const x=it(real(v.item));D.innerHTML=`<h2>למחוק את הספירה?</h2><p style="margin:12px 0 18px;font-size:19px"><b>${esc(x?x.name:'')}</b><br>כמות ${nf(v.qty)}, ${dayName(v.t)} ב־${hour(v.t)}</p><div style="display:grid;gap:10px"><button class="main" id="dno">לא, להשאיר</button><button class="alt del" id="dyes" style="min-height:56px;font-size:19px">כן, למחוק</button></div>`;
 $('dno').onclick=()=>D.close();$('dyes').onclick=async()=>{if(busy)return;busy=true;try{const e=ALL.find(e=>e.id===id);if(e&&!e.off)await emit([{type:'void',ref:id,item:v.item}]);if(lastId===id)lastId=null;D.close();entryBack();toast('הספירה נמחקה')}catch(e){D.close();failBox(e)}busy=false};D.showModal()};
/* סגירה בהחלקה כלפי מטה: מהכותרת תמיד, ומהרשימה רק כשהיא בתחילתה */
{let y0=null,dy=0,at=0,x0=0;const S=()=>$('sheet');
 $('shade').addEventListener('touchstart',e=>{const l=$('mylist');y0=null;dy=0;if(e.touches.length===1&&S().contains(e.target)&&(e.target.closest('#grab')||l&&l.scrollTop<=0)){y0=e.touches[0].clientY;x0=e.touches[0].clientX;at=Date.now()}},{passive:true});
 $('shade').addEventListener('touchmove',e=>{if(y0===null)return;const d=e.touches[0].clientY-y0;if(!dy&&(d<6||Math.abs(e.touches[0].clientX-x0)>d)){if(d<-6)y0=null;return}dy=Math.max(1,d);if(e.cancelable)e.preventDefault();S().style.transform=`translateY(${dy}px)`},{passive:false});
 const end=()=>{if(y0===null||!dy)return;const fast=dy/(Date.now()-at)>.5&&dy>40;y0=null;if(dy>110||fast)sheetShut();else S().style.transform='';dy=0};
 $('shade').addEventListener('touchend',end);$('shade').addEventListener('touchcancel',()=>{y0=null;dy=0;S().style.transform=''})}
/** אחוז בלי עיגול כלפי מעלה, כדי ש-100 יופיע רק כשהכול נבדק */
const pct=(n,t)=>{const p=t?n/t*100:0;return p<10?Math.floor(p*10)/10:Math.floor(p)};
/** כמה מהפריטים שרשום להם מלאי כבר נבדקו. אותו חישוב כמו במסך המנהל. כולל מה שעוד לא נשלח מהטלפון הזה. גיליון ישן לא שולח את המידע, ואז אין גרף */
const together=()=>{let n=0;for(const x of ITEMS){const r=rows(x.id);if(r.length&&r[r.length-1].kind!=='zero')n++}
 return BASE.length?`<div id="team"><b>${nf(n)}</b><span>${n===1?'פריט נספר':'פריטים נספרו'} עד עכשיו<br>על ידי כולם יחד</span></div>`:''};
const mine=()=>{const n=pend(),l=ALL.filter(e=>e.dev===DEV&&e.kind!=='zero').sort((a,b)=>b.t-a.t).slice(0,40),rej=[...EV.values()].filter(v=>v.rej&&v.dev===DEV).length,p=document.querySelector('#app .pad'),y=p?p.scrollTop:0;
 $('app').className='';$('app').innerHTML=`<div class="pad"><div class="head"><h2>${n?`${nf(n)} רישומים שמורים בטלפון`:'כל הספירות שלך נשלחו'}</h2><button class="alt" data-a="mineback" style="flex:none">חזרה</button></div><div class="say">${n?'הן נשמרות גם אם סוגרים את האפליקציה, ונשלחות לבד כשיש קליטה. לא למחוק את האפליקציה עד שהכול נשלח.':'כל ספירה נשמרת בטלפון ונשלחת מיד כשיש קליטה.'}${net.ok===false&&net.err?`<br>${esc(net.err)}`:''}${net.at?`<br><small>חיבור אחרון: ${ago(net.at)}</small>`:''}${rej?`<br>${rej} רישומים לא התקבלו במערכת. צריך לעדכן את המנהל.`:''}</div>${n?'<button class="alt" data-a="push">לנסות לשלוח עכשיו</button>':''}<div>${l.map(e=>`<div class="log ${e.off?'off':''}"><span>${esc(BY.get(e.item)?.name||e.item)}<br><small class="soft">${ago(e.t)}, ${e.sent&&(!e.off||e.offSent)?'נשלח':'שמור בטלפון'}</small></span><b>${nf(e.qty)}</b></div>`).join('')}</div><p class="soft" style="font-size:13px">גרסה ${APP_VER}</p></div>`;document.querySelector('#app .pad').scrollTop=y};
const lastBox=()=>{if(skipped!==null)return`<div id="last"><span>לא נוסף: <b>${esc(it(skipped).name)}</b></span><button data-a="unskip">טעיתי, חזרה</button></div>`;return''};
const linkBox=()=>linkCode?`<div class="say">הברקוד <bdi>${esc(linkCode)}</bdi> יחובר לפריט שתבחרו <button data-a="unlink" style="color:var(--pink);font-weight:700">ביטול</button></div>`:'';
const resHTML=()=>{const s=$('q').value.trim();return listHTML(s,'data-pick')+(s?`<button class="row" data-a="addnew"><span><strong>לא ברשימה? הוספת "${esc(s)}"</strong></span></button>`:'')};
const below=()=>{const r=Object.keys(REDO).filter(k=>BY.has(k));return`${r.length&&!linkCode?`<button id="redo" data-pick="${esc(r[0])}">לספור שוב: ${esc(it(r[0]).name)}${r.length>1?` ועוד ${r.length-1}`:''}</button>`:''}${lastBox()}${myCount()}`};
const refreshCam=()=>{const b=$('below');if(b)b.innerHTML=below();if(sheet)listPaint()};
const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1,standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
let install=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();install=e;if(scr==='login'||scr==='code')draw()});
/* באייפון האייקון והדפדפן שומרים נתונים בנפרד, וספארי עלול למחוק נתונים אחרי שבוע בלי שימוש. לכן סופרים רק מהאייקון */
const tip=()=>standalone?'':ios?`<div class="say" style="font-size:15px">${pend()?'יש כאן ספירות שעוד לא נשלחו. קודם נכנסים עם קליטה ומחכים שהאזהרה תיעלם, ורק אז עוברים לאייקון.':'באייפון: לוחצים על כפתור השיתוף, ואז "הוספה למסך הבית". אחר כך פותחים תמיד מהאייקון.'}</div>`:install?'<button class="alt" data-a="install">התקנה כאייקון במסך הבית</button>':'';
const draw=()=>{const A=$('app');if(sheet&&scr!=='cam')sheetShut();topBar();if(scr==='mine')return;
 if(scr==='list'){A.className='';listMax=60;const c=done(WHO);A.innerHTML=`<div class="pad" id="mypage"><div><h2>שלום ${esc(WHO)}</h2><p class="soft" id="mycount">${c?`ספרת עד כה ${items(c)}`:'מתחילים לספור'}</p></div><div id="mylist">${myList()}</div><button class="main" data-a="start">${c?'להמשיך לספור':'להתחיל לספור'}</button></div>`;return}
 if(scr==='wait'){A.className='';A.innerHTML=`<div class="pad fit"><img class="logo" src="logo.png" alt="משתלת גליל צמחים" width="364" height="152"><p id="hi">מעקב מלאי</p><p style="text-align:center">${net.ok===false?esc(net.err==='אין קליטה'?'צריך קליטה בפתיחה הראשונה, כדי להוריד את רשימת הפריטים.':net.err):'מוריד את רשימת הפריטים'}</p>${net.ok===false?'<button class="main" data-a="retry">לנסות שוב</button>':''}</div>`;return}
 if(scr==='code'){const n=pend();A.className='';A.innerHTML=`<div class="pad fit"><img class="logo" src="logo.png" alt="משתלת גליל צמחים" width="364" height="152"><p id="hi">מעקב מלאי</p><h2 style="font-size:21px;text-align:center">להתחברות נא הזן קוד זיהוי</h2>${n?`<div class="say">${nf(n)} ספירות שמורות בטלפון ויישלחו אחרי הכניסה.</div>`:''}<form id="cf" style="display:grid;gap:12px"><input id="code" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" maxlength="20" aria-label="קוד זיהוי" style="text-align:center;font-size:26px;direction:ltr"><p id="cm" class="soft" style="text-align:center"></p><button class="main" id="cok">כניסה</button></form>${tip()}</div>`;return}
 if(scr==='login'){A.className='';const W=[...new Set([...WORKERS,...(WHO&&!WORKERS.includes(WHO)?[WHO]:[])])];A.innerHTML=`<div class="pad fit"><img class="logo" src="logo.png" alt="משתלת גליל צמחים" width="364" height="152"><p id="wel">ברוכים הבאים לאפליקציית ספירת המלאי של גליל צמחים</p>${together()}<h2 style="font-size:20px;text-align:center;line-height:1.3">לפני שנתחיל לספור, נא בחר מי הסופר</h2><div id="lwait"></div>${ios?'':tip()}<div class="names">${W.map(w=>`<button data-w="${esc(w)}">${esc(w)}</button>`).join('')}</div><form id="other" style="display:flex;gap:8px"><input id="own" autocomplete="off" maxlength="30" placeholder="שם אחר" aria-label="שם אחר"><button class="alt" style="flex:none">כניסה</button></form><button class="alt" data-a="boss">כניסת מנהל</button></div>`;topBar();return}
 if(scr==='cam'){A.className=typing?'typing':'';
  A.innerHTML=`<div id="cam" data-a="recam"><i id="frame"></i><b id="camMsg"></b><button id="torch" data-a="torch" hidden>פנס</button><button id="zoom" data-a="zoom" hidden>הגדלה</button></div><div id="find"><button class="alt" id="back" data-a="cam">חזרה למצלמה</button>${linkBox()}<label id="ask" for="q"><b>הברקוד לא נקרא / פריט שאינו קיים?</b> הזן שם או קוד למטה</label><input id="q" type="search" enterkeyhint="search" autocomplete="off" autocorrect="off" placeholder="הקלד שם / קוד פריט" aria-label="חיפוש לפי שם"><div id="below">${below()}</div><div id="res"></div></div>`;
  camPaint();guideReset();if(typing){$('q').value=fromQ;$('res').innerHTML=resHTML();$('q').focus()}else camWake();return}
 clearTimeout(idle);idle=setTimeout(()=>{if(!camOn())camStop()},180000);
 A.className='';if(scr==='entry'){A.innerHTML=entryHTML();return}const x=cur!==null?it(cur):strange;
 const head=`<div class="head">${pic(x)}<h2>${esc(x.name||'פריט חדש')}${cur!==null?`<small class="soft" style="display:block;font-size:14px;font-weight:400">${tag(x)}</small>`:''}</h2><button class="alt" data-a="back" style="flex:none">חזרה</button></div>`;
 if(scr==='unknown'){A.innerHTML=`<div class="pad"><div class="head"><h2>הברקוד לא מוכר</h2><button class="alt" data-a="back" style="flex:none">חזרה</button></div><div class="say" style="text-align:center"><bdi style="font-size:24px;font-weight:700;overflow-wrap:anywhere">${esc(strange.code)}</bdi></div><button class="main" style="min-height:84px" data-a="tolink">חיפוש ברשימה לפי שם</button><p class="soft" style="text-align:center">הברקוד יחובר לפריט שתבחרו, ובפעם הבאה הסריקה תזהה אותו.</p><button class="alt" style="min-height:72px;font-size:20px" data-a="tonew">זה פריט חדש שלא ברשימה</button></div>`;return}
 if(scr==='seen'){const l=rows(cur).filter(e=>e.kind!=='zero'),e=l[l.length-1];
  A.innerHTML=`<div class="pad">${head}<div class="say" style="padding:18px 14px"><p>הפריט הזה כבר נספר</p><p class="big" style="margin:8px 0">${nf(total(cur))}</p><p>${l.length>1?`${l.length} ספירות, האחרונה: `:''}${esc(e.who)}, ${ago(e.t)}</p></div><button class="main" style="min-height:84px" data-a="more">מקום נוסף, להוסיף</button><button class="alt" style="min-height:84px;font-size:20px" data-a="same">אותם פריטים, לא לספור שוב</button></div>`;return}
 if(scr==='new'){A.innerHTML=`<div class="pad">${head}<div class="say">${strange.code?`הברקוד <bdi>${esc(strange.code)}</bdi> יישמר עם הפריט.`:'הפריט ייכנס לספירה והמנהל יאשר אותו.'}</div><label for="nn">שם הפריט</label><input id="nn" autocomplete="off" maxlength="120" value="${esc(strange.name)}" placeholder="למשל: גזניה, עציץ 12"><label class="alt" for="ph" style="display:grid;place-items:center;cursor:pointer">${strange.photo?'התמונה נוספה. להחלפה':'צילום תמונה (לא חובה)'}</label><input id="ph" type="file" accept="image/*" capture="environment" style="position:absolute;opacity:0;width:1px;height:1px;min-height:0;padding:0"><button class="main" id="nnok" data-a="newqty" ${strange.name.trim()?'':'disabled'}>המשך לכמות</button></div>`;return}
 const had=cur!==null&&counted(cur)?total(cur):0;
 A.innerHTML=`<div class="pad" style="gap:10px">${head}${editing?`<div class="say">תיקון הספירה מ${dayName(EV.get(editing).t)} ב־${hour(EV.get(editing).t)}. עכשיו רשום: <b>${nf(EV.get(editing).qty)}</b></div>`:kind==='redo'?'<div class="say">ספירה חוזרת: סופרים את כל היחידות מהסוג הזה</div>':had?`<div class="say">יתווסף ל־${nf(had)} שכבר נספרו</div>`:''}<div id="num"></div><div id="keys">${[1,2,3,'d',4,5,6,'×',7,8,9,'+',0].map(n=>n==='d'?'<button class="op" data-k="d">מחיקה</button>':n==='×'?'<button class="op sign" data-k="×" aria-label="כפול, למגשים">×<small>מגשים</small></button>':n==='+'?'<button class="op sign" data-k="+" aria-label="ועוד">+<small>ועוד</small></button>':`<button data-k="${n}">${n}</button>`).join('')}</div><button class="main" id="ok" data-a="save">${editing?'שמירת התיקון':'שמור'}</button></div>`;num()};
const num=()=>{const n=$('num');n.className=!val?'no':/[×+]/.test(val)?'sum':'';n.innerHTML=!val?(editing?'מה הכמות הנכונה?':'כמה יש כאן?'):/[×+]/.test(val)?`<small>${val.replace(/[×+]/g,' $& ')}</small><span>= ${nf(calc())}</span>`:nf(+val);$('ok').disabled=!okVal()};
/** סימן שנלחץ אחרי סימן מחליף אותו */
const key=k=>{const t=val.split('+').pop();if(k==='d')val=val.slice(0,-1);else if(k==='×'||k==='+'){const base=val.replace(/[×+]$/,'');if(base&&val.length<28)val=base+k}
 else{const p=val.split(/[×+]/).pop();if(val.length<30&&p.length<(t.includes('×')?3:5))val=(p==='0'?val.slice(0,-1):val)+k}num()};
let fromQ=''; // החיפוש שממנו נבחר הפריט, כדי ש"חזרה" תחזיר לתוצאות
const home=(q='')=>{typing=!!q;fromQ=q;scr='cam';cur=null;strange=null;val='';draw()};
const open=id=>{fromQ=typing&&$('q')?$('q').value.trim():fromQ;skipped=null;cur=id;val='';kind=REDO[id]?'redo':'add';wasSeen=kind==='add'&&counted(id);scr=wasSeen?'seen':'qty';draw()};
const commit=async()=>{if(!okVal()||busy)return;busy=true;sizeF='';const evs=[];let id=cur;
 try{
  if(editing){await editSave();busy=false;return}
  if(strange){id='N'+uid();evs.push({type:'new',item:id,name:strange.name.trim(),code:strange.code||undefined,photo:strange.photo})}
  else if(linkCode)evs.push({type:'link',item:id,code:linkCode,name:it(id).name});
  const n0=done(WHO),v={type:kind,item:id,name:strange?strange.name.trim():it(id).name,qty:calc(),knew:cur!==null?rows(cur).filter(e=>e.kind!=='zero').length:0};evs.push(v);
  const saved=await emit(evs);lastId=saved[saved.length-1].id;linkCode='';const n1=done(WHO);beep();home();toast(`נשמר: ${nf(v.qty)}`);if(n1>n0&&n1%GOAL===0)cheer(n1)
 }catch(e){failBox(e)}busy=false};
const setWho=async w=>{WHO=w;lastId=null;skipped=null;linkCode='';await setKV('who',w);typing=false;editing=null;cur=strange=null;val='';scr='list';draw();soon(100)};
$('phone').addEventListener('click',ev=>{if(ev.target.id==='shade'){sheetShut();return}const b=ev.target.closest('button,[data-a]');if(!b)return;if(party){calm();return}const d=b.dataset;
 if(b.id==='sync'){if(scr!=='mine')syncFrom=scr==='list'?'list':'cam';editing=null;typing=false;cur=strange=null;val='';skipped=null;linkCode='';scr='mine';mine();return}
 if(b.id==='home'){editing=null;scr='login';typing=false;linkCode='';camRest();draw();return}
 if(d.w){beep(660,.03);setWho(d.w);return}
 if(d.k){key(d.k);return}
 if(d.en){entryOpen(d.en);return}
 if(d.z){sizeF=sizeF===d.z?'':d.z;$('res').innerHTML=resHTML();return}
 if(d.pick){open(d.pick);return}
 switch(d.a){
 case'recam':if(camErr||!stream){camErr='';camWake()}break;
 case'torch':torch=!torch;lit=true;tune();b.setAttribute('aria-pressed',torch);break;
 case'type':guideReset();typing=true;fromQ='';draw();break;
 case'zoom':flipped=false;zoomWish=!zoomed;localStorage.setItem('zoom',zoomWish?'1':'0');zoomTo(zoomWish);break;
 case'cam':typing=false;linkCode='';home();break;case'same':skipped=cur;home();toast('לא נוסף כלום');break;case'unskip':fromQ='';open(skipped);break;
 case'back':if(editing){editing=null;cur=null;val='';scr='entry';draw();break}if(scr==='new'&&strange.code&&!strange.typed)scr='unknown';else if(scr==='qty'&&strange)scr='new';else if(scr==='qty'&&wasSeen)scr='seen';else{home(fromQ);break}draw();break;
 case'more':scr='qty';draw();break;case'save':commit();break;case'newqty':scr='qty';kind='add';wasSeen=false;draw();break;
 case'tolink':linkCode=strange.code;strange=null;fromQ='';typing=true;scr='cam';draw();break;case'unlink':linkCode='';typing=false;home();break;
 case'tonew':scr='new';draw();break;
 case'addnew':{const name=fromQ=$('q').value.trim();skipped=null;val='';strange={name:/^\d+$/.test(name)?'':name,code:linkCode||(/^\d{6,}$/.test(name)?name:''),typed:true,...looks(name,3)};linkCode='';cur=null;scr='new';draw();break}
 case'entryback':entryBack();break;case'ed':editOpen(entryId);break;case'rm':askDel(entryId);break;case'start':fromQ='';home();break;case'recent':sheetOpen();break;case'shut':sheetShut();break;case'older':listMax+=100;listPaint();break;case'mineback':if(syncFrom==='list'){scr='list';draw()}else home();break;case'push':soon(0);toast('מנסה לשלוח');break;
 case'retry':net={ok:null,err:'',at:0};draw();sync();break;
 case'install':install.prompt();install=null;break;
 case'boss':PIN?view('m'):askPin();break}});
$('phone').addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='cf')enter();if(e.target.id==='other'){const n=$('own').value.replace(/\s+/g,' ').trim();if(n&&n!=='מנהל')setWho(n)}});
$('phone').addEventListener('focusin',e=>{if(e.target.id==='q'&&!typing){typing=true;$('app').className='typing';$('res').innerHTML=resHTML()}});
$('phone').addEventListener('input',e=>{if(e.target.id==='q')$('res').innerHTML=resHTML();if(e.target.id==='nn'){strange.name=e.target.value;$('nnok').disabled=!strange.name.trim()}});
$('phone').addEventListener('change',e=>{const f=e.target.id==='ph'&&e.target.files[0];if(!f)return;const im=new Image(),u=URL.createObjectURL(f);im.onload=()=>{const c=document.createElement('canvas'),s=Math.min(im.width,im.height);c.width=c.height=200;c.getContext('2d').drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,200,200);URL.revokeObjectURL(u);if(strange){strange.photo=c.toDataURL('image/jpeg',.7);draw()}};im.onerror=()=>toast('התמונה לא נטענה');im.src=u});
addEventListener('keydown',e=>{if(scr!=='qty'||$('dlg').open||/INPUT|SELECT/.test(e.target.tagName))return;if(/^\d$/.test(e.key))key(e.key);else if(e.key==='*'||e.key==='x')key('×');else if(e.key==='+')key('+');else if(e.key==='Backspace')key('d');else if(e.key==='Enter'&&e.target.tagName!=='BUTTON')commit()});

/* ---------- כניסת מנהל ---------- */
const askPin=()=>{const D=$('dlg');D.innerHTML=`<div class="head"><h2>קוד מנהל</h2><button class="x" id="dx" aria-label="סגירה">×</button></div><form id="pf" style="margin-top:14px;display:grid;gap:12px"><input id="pin" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" style="direction:ltr;text-align:center;font-size:22px" aria-label="קוד מנהל"><p id="pe" class="soft"></p><button class="main">כניסה</button></form>`;if(!D.open)D.showModal();$('dx').onclick=()=>D.close();
 $('pf').onsubmit=async e=>{e.preventDefault();const c=$('pin').value.trim();if(!c)return;$('pe').textContent='בודק';if(syncing)await syncing;try{const j=await call({a:'boss',code:c});PIN=j.tok;await fetchItems();await setKV('pin',PIN);D.close();view('m');soon(50)}catch(x){PIN='';if($('pe'))$('pe').textContent=x.code==='code'?'הקוד לא נכון.':x.code==='wait'?'יותר מדי ניסיונות. אפשר לנסות שוב בעוד 10 דקות.':x.code?'שגיאה: '+x.message:'כניסת מנהל דורשת קליטה.'}}};
const view=v=>{document.body.dataset.view=v;if(v==='m'){camStop();boss()}else{scr='login';draw()}};
const asBoss=list=>emit(list.map(v=>({...v,who:'מנהל'}))).then(()=>{boss();return sync()}).then(()=>boss()).catch(failBox);
const dups=()=>{const o=[];for(const[id,l]of IDX){if(l.length<2)continue;const r=rows(id,1);if(r.length<2)continue;const reset=r.findLastIndex(e=>e.kind!=='add');for(let i=Math.max(1,reset+1);i<r.length;i++){const e=r[i];if(e.kind==='add'&&!e.knew&&!(KEEP.get(id)>=e.t)&&r.slice(Math.max(0,reset),i).some(p=>p.kind==='add'&&p.dev!==e.dev&&p.who!==e.who)){o.push(id);break}}}return o};
/* ---------- קובץ אקסל ---------- */
const CRC=(()=>{const t=new Uint32Array(256);for(let i=0;i<256;i++){let c=i;for(let k=0;k<8;k++)c=c&1?0xEDB88320^c>>>1:c>>>1;t[i]=c>>>0}return b=>{let c=~0;for(const x of b)c=t[(c^x)&255]^c>>>8;return~c>>>0}})();
const zip=files=>{const te=new TextEncoder(),parts=[],cd=[];let off=0;for(const[n,s]of files){const N=te.encode(n),B=te.encode(s),h=new DataView(new ArrayBuffer(30));h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x800,true);h.setUint16(12,33,true);h.setUint32(14,CRC(B),true);h.setUint32(18,B.length,true);h.setUint32(22,B.length,true);h.setUint16(26,N.length,true);
  const c=new DataView(new ArrayBuffer(46));c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);new Uint8Array(c.buffer).set(new Uint8Array(h.buffer,4,26),6);c.setUint32(42,off,true);parts.push(h.buffer,N,B);cd.push(c.buffer,N);off+=30+N.length+B.length}
 const cs=cd.reduce((s,x)=>s+x.byteLength,0),e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,cs,true);e.setUint32(16,off,true);return new Blob([...parts,...cd,e.buffer],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})};
const xml=s=>String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const book=(name,data,widths)=>zip([['[Content_Types].xml','<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>'],
 ['_rels/.rels','<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
 ['xl/workbook.xml',`<?xml version="1.0" encoding="UTF-8"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="${xml(name)}" sheetId="1" r:id="rId1"/></sheets></workbook>`],
 ['xl/_rels/workbook.xml.rels','<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/></Relationships>'],
 ['xl/worksheets/sheet1.xml',`<?xml version="1.0" encoding="UTF-8"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView rightToLeft="1" workbookViewId="0"/></sheetViews><cols>${widths.map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join('')}</cols><sheetData>${data.map((r,i)=>`<row r="${i+1}">${r.map((v,j)=>{const a='ABCDEFGHIJ'[j]+(i+1);return v===''||v==null?'':typeof v==='number'?`<c r="${a}"><v>${v}</v></c>`:`<c r="${a}" t="inlineStr"><is><t xml:space="preserve">${xml(v)}</t></is></c>`}).join('')}</row>`).join('')}</sheetData></worksheet>`]]);
const deliver=async(blob,name)=>{const f=new File([blob],name,{type:blob.type});if(ios&&navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e.name==='AbortError')return}}const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)};
const codeCell=c=>/^[1-9]\d{0,14}$/.test(c)?+c:c,stamp=()=>new Date().toLocaleDateString('en-GB').replace(/\//g,'-');
/** אותן עמודות ואותו סדר כמו בקובץ המקורי. פריט שלא נספר נשאר ריק, או 0 אם כבר היה 0 */
const COLS=[[/^קוד/,x=>codeCell(x.code)],[/^ת[יא]?א?ור|^שם פריט/,x=>x.raw],[/^מחלקה/,x=>x.dept||''],[/^מחיר קני/,x=>x.extra?'':x.cost],[/^מחיר מכירה/,x=>x.extra?'':x.price],[/ספק/,x=>x.sup],[/^מלאי/,x=>{const a=agg(x.id);return a.c?a.n:x.exp===0&&!x.extra?0:''}]];
const finalRows=()=>{const head=HEAD&&HEAD.length?HEAD:['קוד פריט','תאור פריט','מחלקה','מחיר מכירה','שם ספק ראשי','מלאי'],get=head.map(h=>(COLS.find(([re])=>re.test(h))||[0,()=>''])[1]);return[head,...ITEMS.filter(x=>!x.extra||agg(x.id).c).map(x=>get.map(f=>f(x)))]};
const widths=head=>head.map(h=>/^קוד/.test(h)?16:/^ת[יא]?א?ור/.test(h)?44:/ספק/.test(h)?30:/^מחלקה/.test(h)?20:12);
const gapRows=()=>[['קוד','תיאור','בטבלה','נספר','הפרש','שווי ההפרש','מי ספר','ספירה אחרונה','הערה'],...ITEMS.map(x=>{const r=rows(x.id,1);if(!r.length)return x.exp?[codeCell(x.code),x.name,x.exp,'','','','','','לא נספר']:null;const n=sum(r);return[codeCell(x.code),x.name,x.exp,n,n-x.exp,Math.round((n-x.exp)*x.price*100)/100,[...new Set(r.map(e=>e.who))].join(', '),new Date(r[r.length-1].t).toLocaleString('he-IL'),x.extra?'לא היה בטבלה':r[r.length-1].kind==='zero'?'סומן כלא נמצא':x.bad?'כמות לא סבירה בטבלה':'']}).filter(Boolean)];
const gapFile=()=>deliver(book('הפרשים',gapRows(),[14,44,10,10,10,14,20,20,22]),`הפרשים ${stamp()}.xlsx`);
const exportDlg=()=>{const left=ITEMS.filter(x=>!x.extra&&x.exp&&!agg(x.id).c).length,pen=ITEMS.filter(x=>x.pending&&agg(x.id).c).length,un=pend(),D=$('dlg');
 D.innerHTML=`<div class="head"><h2>ייצוא לאקסל</h2><button class="x" id="dx" aria-label="סגירה">×</button></div><div class="say" style="margin:14px 0">כל פריט שנספר מופיע בשורה אחת, עם הסכום מכל המקומות.${left?` פריט שעוד לא נספר יופיע ריק, או 0 אם כבר היה 0.`:''}${pen?`<br>${nf(pen)} פריטים חדשים מחכים לאישור, והם נכללים בקובץ.`:''}${un?`<br>${nf(un)} רישומים בטלפון הזה עוד לא נשלחו.`:''}</div><button class="main" id="x1">קובץ מלאי, בפורמט המקורי</button>`;
 $('dx').onclick=()=>D.close();$('x1').onclick=()=>{const f=finalRows();deliver(book('מלאי',f,widths(f[0])),`מלאי גליל צמחים ${stamp()}.xlsx`)};if(!D.open)D.showModal()};
/* ---------- מסך המנהל ---------- */
let ask=false,LEFT=[],BYM='u',CS='t',mailMsg='',zeroG=null;
const F={g:0,l:0,t:0,s:0,c:0},PG=8,pager=(el,key,n,size)=>{const m=Math.max(0,Math.ceil(n/size)-1);F[key]=Math.min(F[key],m);const a=F[key]*size;$(el).innerHTML=n>size?`<button data-p="${key}" data-d="-1" ${F[key]?'':'disabled'}>הקודם</button><span>${nf(a+1)} עד ${nf(Math.min(n,a+size))} מתוך ${nf(n)}</span><button data-p="${key}" data-d="1" ${F[key]<m?'':'disabled'}>הבא</button>`:'';return[a,a+size]};
let optsFor='';
const options=()=>{const k=GROUPS.join('|');if(k===optsFor)return;optsFor=k;for(const i of['gg','lg']){const old=$(i).value;$(i).innerHTML='<option value="">כל הספקים</option>'+GROUPS.map((g,k)=>`<option value="${k}">${esc(g||'ללא ספק')}</option>`).join('');$(i).value=old}};
const clock=t=>new Date(t).toLocaleString('he-IL',{day:'numeric',month:'numeric',hour:'2-digit',minute:'2-digit'});
/** תיקון של המנהל שאחריו הגיעה ספירה ישנה יותר מטלפון שהיה בלי קליטה */
const lates=()=>{const o=[];for(const[id,l]of IDX){if(l.length<2)continue;const r=rows(id,1),f=r.findLast(e=>e.kind==='fix');if(!f)continue;const late=r.filter(e=>e.kind==='add'&&e.t<f.t&&e.seq>f.seq&&!(KEEP.get(id)>=f.t));if(late.length)o.push({id,late:late.reduce((s,e)=>s+e.qty,0),who:late.map(e=>e.who)})}return o};
/** כמה ספר כל טלפון מאז הקביעה האחרונה */
const byPhone=id=>{const r=rows(id,1),k=r.findLastIndex(e=>e.kind!=='add'),m=new Map();r.slice(Math.max(0,k)).forEach(e=>{const p=m.get(e.dev)||{who:e.who,n:0};p.n+=e.qty;m.set(e.dev,p)});return[...m.values()]};
const boss=()=>{if(document.body.dataset.view!=='m')return;options();
 const done=[],left=[],P=GROUPS.map(()=>[0,0]);let far=0,u=0,m=0,val=0,tv=0,zero=0,zf=0,wild=[],left0=[];const G0=[];
 for(const x of ITEMS){const a=agg(x.id);if(a.c&&!x.pending){val+=a.n*x.price}if(x.exp>0&&!x.bad)tv+=x.exp*x.price;if(x.extra){if(!x.pending&&a.c)G0.push({x,n:a.n,g:a.n});continue}
  if(!x.exp){zero++;if(!a.c)left0.push(x);else{if(a.n)zf++;u+=a.n;m+=a.n*x.price;if(a.n)G0.push({x,n:a.n,g:a.n})}continue}
  P[x.g][1]++;if(x.bad){if(!a.c){wild.push(x);left.push(x)}else{P[x.g][0]++;done.push({x,n:a.n,g:0});far++}continue}if(!a.c){left.push(x);continue}P[x.g][0]++;const g=a.n-x.exp,d={x,n:a.n,g};done.push(d);if(x.exp>0){u+=g;m+=g*x.price}if(x.exp<0||Math.abs(g)>x.exp*.1)far++;if(g)G0.push(d)}
 const T=done.length+left.length,pc=pct(done.length,T),okN=done.length-far,seg=(n,c)=>n?`<i style="flex:${n};background:${c}"></i>`:'';
 const all=BASE.filter(x=>x.due).length,part=(n,t)=>{const p=t?n/t*100:0;return n&&p<.1?'0.1':p<10?String(Math.floor(p*10)/10):String(Math.floor(p))};
 const day0=new Date().setHours(0,0,0,0),CN=[];let units=0,today=0,fresh=0,inList=0;
 for(const x of ITEMS){const r=rows(x.id,1);if(!r.length||r[r.length-1].kind==='zero')continue;const n=sum(r),e=r[r.length-1];if(x.due)inList++;if(e.t>=day0)today++;if(n>0){units+=n;if(x.extra)fresh++}CN.push({x,n,t:e.t,w:[...new Set(r.map(e=>e.who))].join(', '),k:r.length})}
 $('sum').innerHTML=`<div class="plate"><img class="logo" src="logo.png" alt="משתלת גליל צמחים" width="364" height="152"></div><h1><b>${nf(CN.length)}</b> ${CN.length===1?'פריט נספר':'פריטים נספרו'} עד עכשיו</h1>
 <div id="prog"><svg viewBox="0 0 100 100" role="img" aria-label="${part(inList,all)} אחוז מהפריטים שרשום להם מלאי נספרו"><circle cx="50" cy="50" r="42"/>${inList?`<circle class="on" cx="50" cy="50" r="42" pathLength="100" stroke-dasharray="${Math.max(inList/all*100,1)} 100" transform="rotate(-90 50 50)"/>`:''}<text x="50" y="58" text-anchor="middle" direction="ltr">${part(inList,all)}%</text></svg><span><b>התקדמות כללית</b>${nf(inList)} מתוך ${nf(all)} פריטים שרשום להם מלאי.${CN.length>inList?`<br>נמצאו עוד ${nf(CN.length-inList)} שלא היה רשום להם מלאי.`:''}</span></div>
 <div id="facts"><div><b>${nf(units)}</b><span>יחידות שנספרו<br>בכל הפריטים יחד</span></div><div><b>${nf(val)} ₪</b><span>שווי מה שנספר<br>לפי מחיר המכירה</span></div><div><b>${nf(today)}</b><span>פריטים שנספרו היום</span></div><div><b>${nf(fresh)}</b><span>פריטים חדשים<br>שלא היו ברשימה</span></div></div>`;
 $('asum').innerHTML=`<h2>${pc}% מהפריטים עם מלאי ישן כבר נספרו</h2><p>${nf(done.length)} מתוך ${nf(T)}. המלאי הישן לא מדויק, ולכן זה כיוון כללי בלבד.<span id="pace2"></span></p><div id="meter" role="img" aria-label="${okN} תואמים, ${far} עם פער, ${left.length} טרם נספרו">${seg(okN,'#2f9e62')}${seg(far,'#e07a55')}${seg(left.length,'#0f4a2f26')}</div>
 <div class="key"><span><i style="background:#2f9e62"></i>תואמים, פער עד 10%: ${nf(okN)}</span><span><i style="background:#e07a55"></i>פער מעל 10%: ${nf(far)}</span><span><i style="background:#0f4a2f40"></i>טרם נספרו: ${nf(left.length)}</span></div>
 <ul class="old"><li>שווי המלאי הישן: <b>${nf(tv)} ₪</b></li><li>הפרש בפריטים שנספרו: <b>${sg(m)} ₪</b>, <b>${sg(u)}</b> יחידות</li>${wild.map(x=>`<li>כמות לא סבירה במלאי הישן: <button class="lnk" data-m="see" data-id="${esc(x.id)}">${esc(x.name)}, ${nf(x.exp)}</button></li>`).join('')}</ul>`;
 const now=Date.now(),B=BOSSINFO,PH=Object.entries(B.devs||{}).filter(([d,p])=>p.who!=='מנהל'&&(now-p.t<3*864e5||p.left)).map(([d,p])=>({w:p.who,ok:now-p.t<20*MIN&&!p.left,far:now-p.t>=20*MIN,t:`התחבר לאחרונה ${ago(p.t)}${p.left?`, ודיווח על ${nf(p.left)} ספירות שעוד לא נשלחו`:''}${now-p.t>=20*MIN?'. ייתכן שיש בו ספירות שעוד לא נשלחו':''}`})),bad=PH.filter(p=>!p.ok),mailOld=B.mail&&now-B.mail>30*36e5,off=net.ok===false,bkBad=off||B.mailErr||B.copyErr||mailOld;
 $('bkh').textContent=off?'אין חיבור כרגע, הנתונים מהעדכון האחרון':B.mailErr?'גיבוי: שליחת המייל נכשלה':B.copyErr?'גיבוי: העותק הלילי נכשל':bad.length?(bad.length>1?`גיבוי: ${bad.length} טלפונים לא התחברו לאחרונה`:`גיבוי: הטלפון של ${bad[0].w} לא התחבר לאחרונה`):bkBad?'גיבוי: לא נשלח מייל ביממה האחרונה':'גיבוי: הכול תקין';
 const line=(ok,h,t)=>`<div class="bk ${ok?'':'wait'}"><i></i><b>${esc(h)}</b><span>${t}</span></div>`;
 $('bk').innerHTML=PH.sort((a,b)=>a.ok-b.ok).map(p=>line(p.ok,p.w,p.t)).join('')+(PH.length?'':'<p class="soft">עוד לא התחבר אף טלפון.</p>')+line(!B.copyErr,'עותק לילי',B.copyErr?'נכשל: '+esc(B.copyErr):B.copy?`נוצר ${clock(B.copy)}. נשמרים 30 העותקים האחרונים`:'ייווצר הלילה, בסביבות 02:00')+line(!B.mailErr&&!mailOld,'עותק במייל',B.mailErr?'נכשל: '+esc(B.mailErr):B.mail?`נשלח ${clock(B.mail)}. נשלח לבד כל כמה שעות כשיש ספירות חדשות`:'עוד לא נשלח. יישלח לבד אחרי שיגיעו ספירות')+`<button class="alt more" data-m="mail">${mailMsg||'שליחת עותק במייל עכשיו'}</button>`;
 $('zh').textContent=`${nf(zf)} פריטים נמצאו למרות שרשום להם 0`;$('zp').textContent=`בטבלה יש ${nf(zero)} פריטים עם 0. הטבלה לא מדויקת, ולכן העובדים סופרים כל מה שנמצא בשטח.`;
 const L8=lates(),l8=new Set(L8.map(l=>l.id)),todo=[...L8.map(l=>({...l,l:1})),...dups().filter(id=>!l8.has(id)).map(id=>({id,d:1})),...ITEMS.filter(x=>x.pending&&agg(x.id).c).map(x=>({id:x.id}))].filter(t=>BY.has(t.id)),[ta,tb]=pager('tp','t',todo.length,3);
 $('todoh').textContent=todo.length===1?'פריט אחד מחכה להחלטה שלך':todo.length?`${nf(todo.length)} פריטים מחכים להחלטה שלך`:'אין פריטים שמחכים להחלטה';
 $('todo').innerHTML=todo.slice(ta,tb).map(({id,d,l,late,who})=>{const x=it(id),n=agg(id).n,q=esc(id),card=(t,a)=>`<div><div class="row">${pic(x)}<span><strong>${esc(x.name)}</strong><small>${t}</small></span></div><div class="acts">${a}</div></div>`;
  if(l)return card(`אחרי שתיקנת ל־${nf(n)} הגיעה ספירה קודמת של ${nf(late)} (${esc(who.join(', '))}), מטלפון שהיה בלי קליטה.`,`<button class="alt" data-m="both" data-id="${q}">להשאיר ${nf(n)}</button><button class="alt" data-m="set" data-n="${n+late}" data-id="${q}">לסכם ל־${nf(n+late)}</button>`);
  if(d){const p=byPhone(id);return card(`נספר ביותר מטלפון אחד, בלי לדעת זה על זה: ${p.map(e=>`${esc(e.who)} ${nf(e.n)}`).join(', ')}.`,[...new Map(p.map(e=>[e.n,e])).values()].slice(0,3).map(e=>`<button class="alt" data-m="set" data-n="${e.n}" data-id="${q}">אותם פריטים, להשאיר ${nf(e.n)}</button>`).join('')+`<button class="alt" data-m="both" data-id="${q}">מקומות שונים, לסכם ל־${nf(n)}</button>`)}
  return card(`פריט חדש, נספרו ${nf(n)} (${esc(rows(id,1)[0].who)})`,`<button class="alt yes" data-m="ok" data-id="${q}">אישור כפריט חדש</button><button class="alt" data-m="join" data-id="${q}">חיבור לפריט קיים</button>`)}).join('');
 const PS=P.map(([a,b],k)=>({a,b,k,p:b?a/b:1})).filter(q=>q.b).sort((x,y)=>(y.b-y.a)-(x.b-x.a)),[sa,sb]=pager('sp','s',PS.length,PG);
 $('grp').innerHTML=PS.slice(sa,sb).map(q=>`<button class="g" data-g="${q.k}"><span>${esc(GROUPS[q.k]||'ללא ספק')}<small>נשארו ${nf(q.b-q.a)}</small></span><em><i style="width:${q.p*100}%"></i></em><b>${Math.floor(q.p*100)}%</b></button>`).join('');
 const hit=(q,g)=>{const s=q.trim()?new Set(find(q)):0;return x=>(!s||s.has(x))&&(g===''||x.g===+g)};
 document.querySelectorAll('#by button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.by===BYM));
 const typo=d=>d.x.exp>0&&!d.x.bad&&d.n>0&&Math.abs(d.g)>=10&&(d.n>=d.x.exp*5||d.x.exp>=d.n*5);
 const h1=hit($('gq').value,$('gg').value),th=+$('gt').value,kd=$('gk').value,G=G0.filter(d=>h1(d.x)&&(kd||d.x.exp>=0)&&(!kd||(kd==='z'?d.x.exp&&!d.n:kd==='f'?!d.x.exp:kd==='n'?d.x.exp<0:kd==='t'?typo(d):d.x.exp>=0&&(kd==='m')===d.g<0))&&(!th||d.x.exp<=0||Math.abs(d.g)>d.x.exp*th/100));
 for(const d of G)d.k=BYM==='u'?d.g:BYM==='s'?d.g*d.x.price:d.x.exp>0?d.g/d.x.exp*100:100*Math.sign(d.g);
 G.sort((a,b)=>Math.abs(b.k)-Math.abs(a.k)||a.x.i-b.x.i);const mx=Math.max(1,G.length?Math.abs(G[0].k):1),[ga,gb]=pager('gp','g',G.length,PG);
 $('gaps').innerHTML=G.slice(ga,gb).map(d=>`<button class="gap" data-id="${esc(d.x.id)}"><span><strong>${esc(d.x.name)}</strong><small>${d.x.extra?'לא היה ברשימה':`במלאי הישן ${nf(d.x.exp)}`}, נספרו ${nf(d.n)}</small></span><span class="track"><i class="${d.k<0?'m':'o'}" style="width:${Math.max(1.5,Math.abs(d.k)/mx*50)}%"></i></span><span class="v">${sg(d.k)}${BYM==='p'?'%':BYM==='s'?' ₪':''}</span></button>`).join('')||'<p class="soft" style="padding:12px 0">אין הפרשים שמתאימים לסינון.</p>';
 const D=days(now,6),H=D.map(()=>new Set()),WK=new Map();
 for(const e of ALL){if(e.kind!=='add'&&e.kind!=='redo'||!e.sent||e.off&&e.offSent)continue;let w=WK.get(e.who);if(!w)WK.set(e.who,w={s:new Set(),t:0});w.s.add(e.item);if(e.t>w.t)w.t=e.t;for(let i=5;i>=0;i--)if(e.t>=D[i]){H[i].add(e.item);break}}
 const Q=[...WK].map(([w,o])=>({w,n:o.s.size,t:o.t})).sort((a,b)=>b.n-a.n),pm=Math.max(1,Q.length?Q[0].n:1);
 $('whos').innerHTML=Q.map(p=>`<div class="who"><b>${esc(p.w)}</b><i style="width:${p.n/pm*100}%"></i><span><b>${nf(p.n)}</b> <small>${ago(p.t)}</small></span></div>`).join('')||'<p class="soft">עוד אין ספירות.</p>';
 const N=H.map(h=>h.size),hm=Math.max(1,...N);
 $('hours').innerHTML=N.map((n,i)=>`<div>${nf(n)}<i style="height:${n/hm*95}px"></i><span>${D[i]===day0?'היום':'יום '+'אבגדהוש'[new Date(D[i]).getDay()]+'׳'}</span></div>`).join('');
 const full=N.filter((n,i)=>D[i]!==day0&&n),rate=full.length?full.reduce((a,b)=>a+b,0)/full.length:0,dl=rate?left.length/rate:0;
 $('pace').textContent='פריטים שנספרו בכל יום עבודה.';$('pace2').textContent=T&&left.length&&rate?` בקצב הנוכחי נשארו ${dl<1.25?'כיום אחד':dl<2.5?'כיומיים':`כ־${Math.round(dl)} ימים`}.`:'';
 const hc=hit($('cq').value,''),C=CN.filter(c=>hc(c.x)).sort((a,b)=>CS==='n'?b.n-a.n||b.t-a.t:CS==='a'?a.x.name.localeCompare(b.x.name,'he'):b.t-a.t),[ca,cb]=pager('cp','c',C.length,PG);
 document.querySelectorAll('#cs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.cs===CS));$('cnth').textContent=`מה נספר: ${nf(CN.length)} פריטים`;
 const DP=new Map(),dk=x=>x.dept||(x.extra?'פריטים חדשים':'ללא מחלקה'),dg=x=>{const k=dk(x);let d=DP.get(k);if(!d)DP.set(k,d={k,n:0,q:0,v:0,t:0,m:0});return d};
 for(const x of BASE)if(x.due)dg(x).t++;for(const c of CN){const d=dg(c.x);if(c.x.due)d.n++;else d.m++;d.q+=Math.max(0,c.n);d.v+=c.n*c.x.price}
 $('dept').innerHTML=[...DP.values()].sort((a,b)=>b.t-a.t||b.m-a.m).map(d=>`<div class="dep"><div><strong>${esc(d.k)}</strong>${d.t?`<b>${part(d.n,d.t)}%</b>`:''}</div>${d.t?`<em><i style="width:${d.n?Math.max(d.n/d.t*100,1):0}%"></i></em>`:''}<small>${d.t?`${nf(d.n)} מתוך ${nf(d.t)} פריטים${d.m?`, ועוד ${nf(d.m)} שלא היה להם מלאי`:''}`:`${nf(d.m)} פריטים`}${d.n+d.m?` · ${nf(d.q)} יחידות · ${nf(d.v)} ₪`:''}</small></div>`).join('');
 $('cnt').innerHTML=C.slice(ca,cb).map(c=>`<button class="row" data-id="${esc(c.x.id)}">${pic(c.x)}<span><strong>${esc(c.x.name)}</strong><small>${tag(c.x)?tag(c.x)+' · ':''}${esc(c.w)}, ${ago(c.t)}${c.k>1?` · ${c.k} ספירות`:''}</small></span><b class="qn">${nf(c.n)}</b></button>`).join('')||`<p class="soft" style="padding:12px 0">${CN.length?'אין פריטים שמתאימים לחיפוש.':'עוד אין ספירות.'}</p>`;
 const h2=hit($('lq').value,$('lg').value),z0=$('lz').value==='0',L=(z0?left0:left).filter(h2).sort((a,b)=>(a.bad-b.bad)||b.exp-a.exp||a.i-b.i),[la,lb]=pager('lp','l',L.length,PG);
 $('lefth').textContent=z0?`עם 0 בטבלה ועוד לא נמצאו: ${nf(left0.length)}`:`עוד לא נספרו: ${nf(left.length)} פריטים`;
 $('left').innerHTML=L.slice(la,lb).map(x=>`<button class="row" data-id="${esc(x.id)}">${pic(x)}<span><strong>${esc(x.name)}</strong><small>במלאי הישן ${nf(x.exp)}</small></span></button>`).join('')||'<p class="soft" style="padding:12px 0">אין פריטים שמתאימים לסינון.</p>';LEFT=L;
 const zl=ZEROS[ZEROS.length-1],zn=zl?ZEROS.filter(z=>z.grp===zl.grp):[],zc=zn.reduce((s,z)=>s+z.items.length,0);zeroG=zn;
 $('zero').innerHTML=z0?'':ask&&L.length?`<p><b>לסמן ${nf(L.length)} פריטים כ"לא נמצאו", בכמות 0?</b><br>כדאי רק אחרי שסיימו לספור וכל הטלפונים נשלחו. שום שורה לא נמחקת, אפשר לבטל, ואם תגיע ספירה באיחור היא תגבר על הסימון.</p><div class="acts"><button class="alt yes" data-m="zyes">סימון כלא נמצאו</button><button class="alt" data-m="zno">חזרה</button></div>`
 :(zc?`<p><b>בפעם האחרונה סומנו ${nf(zc)} פריטים כ"לא נמצאו".</b> הם מופיעים בהפרשים, בסינון "לא נמצאו".</p><div class="acts"><button class="alt" data-m="zundo">ביטול הסימון</button></div>`:'')+(L.length?`<p${zc?' style="margin-top:12px"':''}>שורות שכבר לא קיימות במשתלה? מסננים, ואז מסמנים את כל הרשימה יחד. שום פריט לא מתאפס לבד.</p><div class="acts"><button class="alt" data-m="zask">סימון ${nf(L.length)} הפריטים ברשימה</button></div>`:'')};
const joinDlg=a=>{const x=it(a),D=$('dlg');sizeF='';D.innerHTML=`<div class="head">${pic(x)}<h2>לאיזה פריט לחבר את "${esc(x.name)}"?</h2><button class="x" id="dx" aria-label="סגירה">×</button></div><input id="jq" type="search" style="margin-top:14px" aria-label="חיפוש פריט קיים" value="${esc(x.name.split(' ')[0])}"><div id="jr"></div>`;
 const go=()=>$('jr').innerHTML=listHTML($('jq').value,'data-to',i=>!i.pending);go();$('jq').oninput=go;$('dx').onclick=()=>D.close();if(!D.open)D.showModal();
 $('jr').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.z){sizeF=sizeF===b.dataset.z?'':b.dataset.z;go();return}
  if(b.dataset.to===a)return;D.close();asBoss([{type:'join',item:a,to:b.dataset.to,name:x.name}])}};
const KN={fix:', תיקון',redo:', ספירה חוזרת',zero:', סומן כלא נמצא',add:''};
const detail=id=>{const x=it(id),r=rows(id,1),n=sum(r),l=(IDX.get(id)||[]).filter(e=>e.sent).sort((a,b)=>b.t-a.t),D=$('dlg');
 D.innerHTML=`<div class="head">${pic(x)}<h2>${esc(x.name)}<br><small class="soft" style="font-size:14px;font-weight:400">${tag(x)||'ללא קוד'}${x.sup&&!x.twin?' · '+esc(x.sup):''}</small></h2><button class="x" id="dx" aria-label="סגירה">×</button></div>
 <div class="trio two"><div>סך הכול נספרו<b>${r.length?nf(n):'טרם'}</b></div><div>מספר ספירות<b>${nf(r.filter(e=>e.kind!=='zero').length)}</b></div></div>
 ${l.map(e=>`<div class="log ${e.off&&e.offSent?'off':''}"><span>${esc(e.who)}${KN[e.kind]}<br><small class="soft">${clock(e.t)}</small></span><b>${nf(e.qty)}</b></div>`).join('')}
 <form class="fix" id="ff"><input id="fv" inputmode="numeric" placeholder="כמות נכונה" aria-label="כמות נכונה"><button class="alt">תיקון</button></form><p class="soft" style="font-size:14px;margin-bottom:12px">תיקון נרשם כשורה חדשה, הספירות הקודמות נשמרות.</p>
 ${x.extra?'':`<p class="soft" style="font-size:14px;margin-bottom:12px">במלאי הישן רשום: ${nf(x.exp)}</p>`}<button class="main" id="dr" ${REDO[id]?'disabled':''}>${REDO[id]?'נשלחה בקשה לספירה חוזרת':r.length?'לבקש ספירה חוזרת':'לבקש מהעובדים לספור'}</button>`;
 if(!D.open)D.showModal();
 $('dx').onclick=()=>D.close();
 $('ff').onsubmit=e=>{e.preventDefault();const v=$('fv').value.trim();if(!/^\d{1,6}$/.test(v)){$('fv').focus();return}asBoss([{type:'fix',item:id,qty:+v,name:x.name}]).then(()=>{if(D.open&&$('fv'))detail(id)})};
 $('dr').onclick=()=>asBoss([{type:'req',item:id,name:x.name}]).then(()=>{if(D.open&&$('fv'))detail(id)})};
$('dlg').addEventListener('click',e=>{if(e.target===$('dlg'))$('dlg').close()});
$('boss').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,id=d.id,x=id&&it(id);
 if(b.id==='exit'){document.body.dataset.view='w';scr='login';draw();scrollTo(0,0);return}
 if(b.id==='xl'){exportDlg();return}
 if(b.id==='xg'){gapFile();return}
 if(d.cs){CS=d.cs;F.c=0;boss();return}
 if(d.by){BYM=d.by;F.g=0;boss();return}
 if(d.p){F[d.p]+=+d.d;boss();return}
 if(d.g){$('lg').value=d.g;$('lz').value='';$('lq').value='';F.l=0;ask=false;boss();$('lefth').scrollIntoView({block:'start'});return}
 switch(d.m){
 case'zask':case'zno':ask=d.m==='zask';boss();return;
 case'zyes':{ask=false;const ids=LEFT.map(x=>x.id),grp=uid(),o=[];while(ids.length)o.push({type:'zero',item:'',grp,items:ids.splice(0,1000)});F.l=0;asBoss(o);return}
 case'zundo':asBoss(zeroG.map(z=>({type:'void',ref:z.id,item:''})));return;
 case'mail':if(mailMsg)return;mailMsg='שולח, זה לוקח עד דקה';boss();try{const r=await call({a:'mail'},180000);if(r.at)BOSSINFO={...BOSSINFO,mail:r.at,mailErr:''};mailMsg='המייל נשלח'}catch(e){mailMsg='לא נשלח: '+esc(e.code?e.message:'אין קליטה')}boss();setTimeout(()=>{mailMsg='';boss()},6000);return;
 case'z1':$('gk').value='f';$('gt').value='0';$('gq').value='';$('gg').value='';F.g=0;boss();$('gq').closest('.sec').scrollIntoView();return;
 case'z0':$('lz').value='0';$('lg').value='';$('lq').value='';F.l=0;ask=false;boss();$('lefth').scrollIntoView();return;
 case'see':detail(id);return;case'join':joinDlg(id);return;
 case'ok':asBoss([{type:'ok',item:id,name:x.name}]);return;
 case'both':asBoss([{type:'keep',item:id,name:x.name}]);return;
 case'set':asBoss([{type:'fix',item:id,qty:+d.n,name:x.name}]);return}
 if(b.classList.contains('gap')||b.classList.contains('row'))detail(id)});
for(const[i,k]of[['cq','c'],['gq','g'],['gg','g'],['gt','g'],['gk','g'],['lq','l'],['lg','l'],['lz','l']])$(i).addEventListener('input',()=>{F[k]=0;ask=false;boss()});

/* ---------- פתיחה ---------- */
const parseLink=s=>{const m=String(s).match(/([\w-]{20,})\.([0-9a-f]{32})\s*$/);return m?{dep:m[1],key:m[2]}:null};
const loadDB=async()=>{await openDB();navigator.storage?.persist?.().catch(()=>{});
 DEV=await getKV('dev')||'';if(!DEV){DEV=uid();await setKV('dev',DEV)}
 WHO=await getKV('who')||'';TOK=await getKV('tok')||'';PIN=await getKV('pin')||'';WORKERS=await getKV('workers')||[];({n:SEQ,last:LASTROW}=await getKV('seq')||{n:0,last:''});
 EV=new Map();for(const v of await read('ev',s=>s.getAll()))EV.set(v.id,v);
 const i=await getKV('items');if(i){IV=i.ver;HEAD=i.head;FULL=i.full;setItems(i.items)}rebuild()};
const boot=async()=>{
 const h=parseLink(location.hash);let c=null;try{c=JSON.parse(localStorage.getItem('cfg'))}catch(e){}
 CFG=h||c;if(CFG&&DEPLOY)CFG.dep=DEPLOY;
 if(CFG){localStorage.setItem('cfg',JSON.stringify(CFG));try{await loadDB()}catch(e){failBox(e);return}}
 if(!TOK){scr='code';draw();zx().catch(()=>{});tick();nativeTick();return}
 if(BASE.length)scr='login';draw();
 zx().catch(()=>{});tick();nativeTick();await sync();
 if(scr==='wait'&&BASE.length){scr='login';draw()}};
if(!ios){const l=document.createElement('link');l.rel='manifest';l.href='manifest.webmanifest';document.head.append(l)}
let waiting=null;
const offerUpdate=w=>{waiting=w;$('upd').hidden=false};
$('upd').onclick=()=>{waiting?.postMessage('go')};
if('serviceWorker'in navigator){navigator.serviceWorker.register('sw.js').then(r=>{if(r.waiting&&navigator.serviceWorker.controller)offerUpdate(r.waiting);r.addEventListener('updatefound',()=>{const w=r.installing;w&&w.addEventListener('statechange',()=>{if(w.state==='installed'&&navigator.serviceWorker.controller)offerUpdate(w)})});setInterval(()=>r.update().catch(()=>{}),36e5)}).catch(e=>console.warn('sw',e));
 let had=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had)location.reload();had=true})}
setInterval(()=>{if(!$('dlg').open)boss()},3e4);
boot();
