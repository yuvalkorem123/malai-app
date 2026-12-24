/* קריאת ברקודים ברקע, כדי שהמצלמה לא תיתקע. מנסה כל תמונה בכמה דרכים, מהמהירה לאיטית */
importScripts('zxing.js');
ZXingWASM.setZXingModuleOverrides({locateFile:p=>p.endsWith('.wasm')?new URL('zxing_reader.wasm',self.location.href).href:p});
const LINES=['EAN13','EAN8','UPCA','UPCE','Code128','Code39','Code93','ITF','Codabar'],ALL=[...LINES,'QRCode','DataMatrix'];
const read=async(g,w,h,o)=>{const d=new Uint8ClampedArray(w*h*4);for(let i=0,j=0;i<g.length;i++,j+=4){d[j]=d[j+1]=d[j+2]=g[i];d[j+3]=255}
 const r=(await ZXingWASM.readBarcodes(new ImageData(d,w,h),{formats:LINES,tryHarder:true,tryRotate:false,tryInvert:false,maxNumberOfSymbols:1,...o})).find(r=>r.isValid&&r.text);return r?{text:r.text,format:r.format}:null};
/** ממוצע לאורך הפסים (vr) ואז השוואת ניגודיות מקומית ברוחב r: מחזיר ברקודים דהויים, שרוטים ומבריקים */
const even=(g,w,h,r,vr,sharp)=>{const a=new Float32Array(w*h),s=new Float32Array(w);let n=0;
 for(let y=-vr;y<h;y++){const p=y+vr,q=y-vr-1;if(p<h){const o=p*w;for(let x=0;x<w;x++)s[x]+=g[o+x];n++}if(q>=0){const o=q*w;for(let x=0;x<w;x++)s[x]-=g[o+x];n--}if(y>=0){const o=y*w;for(let x=0;x<w;x++)a[o+x]=s[x]/n}}
 let b=a;if(sharp){b=new Float32Array(w*h);for(let y=0;y<h;y++){const o=y*w;for(let x=0;x<w;x++)b[o+x]=a[o+x]*3-a[o+Math.max(0,x-sharp)]-a[o+Math.min(w-1,x+sharp)]}}
 const out=new Uint8ClampedArray(w*h);for(let y=0;y<h;y++){const o=y*w;let t=0,q=0,m=0;for(let x=-r;x<w;x++){const p=x+r,z=x-r-1;if(p<w){const v=b[o+p];t+=v;q+=v*v;m++}if(z>=0){const v=b[o+z];t-=v;q-=v*v;m--}if(x>=0){const e=t/m;out[o+x]=128+(b[o+x]-e)/(Math.sqrt(Math.max(0,q/m-e*e))+3)*70}}}return out};
const half=(g,w,h)=>{const W=w>>1,H=h>>1,o=new Uint8ClampedArray(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=2*y*w+2*x;o[y*W+x]=(g[i]+g[i+1]+g[i+w]+g[i+w+1])>>2}return[o,W,H]};
const sideways=(g,w,h)=>{const o=new Uint8ClampedArray(w*h);for(let y=0;y<h;y++)for(let x=0,k=h-1-y;x<w;x++,k+=h)o[k]=g[y*w+x];return[o,h,w]};
/** מיישר ברקוד נטוי: מזיז כל עמודה למעלה או למטה לפי השיפוע t */
const slant=(g,w,h,t)=>{if(!t)return g;const o=new Uint8ClampedArray(w*h);for(let x=0;x<w;x++){const d=Math.round((x-w/2)*t);for(let y=0;y<h;y++)o[y*w+x]=g[Math.min(h-1,Math.max(0,y+d))*w+x]}return o};
/* התוויות של המשתלה: פסים נמוכים מאוד, המחיר מודפס עליהם, העציץ מעוגל ולפעמים התווית מודבקת לאורך.
   קו ישר אחד לא תמיד חוצה את כל הפסים, ולכן מנסים גם שיפועים קטנים וגם את התמונה על הצד. */
const HOW={flat:(g,w,h)=>read(g,w,h,{binarizer:'GlobalHistogram'}),even:(g,w,h)=>read(even(g,w,h,40,6,0),w,h),wide:(g,w,h)=>read(even(g,w,h,110,4,0),w,h),fine:(g,w,h)=>read(even(g,w,h,40,1,0),w,h),
 half:(g,w,h)=>{const[a,W,H]=half(g,w,h);return read(even(a,W,H,25,2,2),W,H)}};
const FIRST=[['even',0,0],['flat',0,0]],MORE=[['flat',1,0],['even',1,0],['half',0,0]];
for(const t of[.08,-.08,.16,-.16,.25,-.25])for(const side of[0,1])MORE.push(['flat',side,t],['even',side,t]);MORE.push(['all',0,0],['wide',0,0],['fine',0,0],['half',1,0],['wide',1,0]);
const BUDGET=70;let next=0,turn=0;const lucky=[null,null];
/* התמונה ריבועית כמו המסגרת שעל המסך. פעם סורקים ממנה רצועה רחבה ופעם רצועה גבוהה, שמסובבים אותה, בשביל תוויות שמודבקות לאורך */
const strip=(rgba,w,h,tall)=>{const W=tall?Math.min(w,Math.round(h*.62)):w,H=tall?h:Math.min(h,Math.round(w*.62)),X=(w-W)>>1,Y=(h-H)>>1,g=new Uint8ClampedArray(W*H);for(let y=0,i=0;y<H;y++)for(let x=0,j=((y+Y)*w+X)*4;x<W;x++,i++,j+=4)g[i]=(rgba[j]*77+rgba[j+1]*151+rgba[j+2]*28)>>8;return tall?sideways(g,W,H):[g,W,H]};
const scan=async(rgba,fw,fh)=>{const t0=performance.now(),band=fh>fw*.7&&turn++%2,[g,w,h]=strip(rgba,fw,fh,band);
 let turned=null;const run=async([m,side,t])=>{if(m==='all'){const q=await read(g,w,h,{formats:ALL,tryRotate:true});return q&&{...q,square:/QR|Matrix/i.test(q.format)}}const[a,W,H]=side?turned||(turned=sideways(g,w,h)):[g,w,h];return HOW[m](slant(a,W,H,t),W,H)};
 /* שיטה אחת יכולה לטעות באותה תמונה שוב ושוב, גם עם ספרת ביקורת. לכן שתי שיטות שונות צריכות להסכים (sure), ואם יש סתירה בלי הסכמה לא מקבלים כלום */
 const check=async(r,[m,side,t])=>{if(r.square)return{...r,sure:true};const got=[r];for(const k of['even','flat','wide','fine','half']){if(k===m)continue;const q=await run([k,side,t]);if(!q)continue;if(got.some(x=>x.text===q.text)){lucky[+band]=[m,side,t];return{...q,sure:true}}got.push(q)}if(got.length>1)return null;lucky[+band]=[m,side,t];return{...r,sure:false}};
 const list=[...(lucky[+band]?[lucky[+band]]:[]),...FIRST];let weak=null;for(const job of list){const r=await run(job);if(r){const c=await check(r,job);if(c&&c.sure)return c;weak=weak||c}}
 for(let n=0;n<MORE.length&&performance.now()-t0<BUDGET;n++){const job=MORE[next++%MORE.length],r=await run(job);if(r){const c=await check(r,job);if(c&&c.sure)return c;weak=weak||c}}
 return weak};
/** מחפש אזור עם הרבה קווים צפופים בכיוון אחד, כמו ברקוד, עומד או שוכב. מחזיר אורך ומיקום יחסיים לתמונה */
const lookAt=(rgba,w,h,parts)=>{const B=Math.max(6,Math.round(w/parts)),C=Math.floor(w/2/B),R=Math.floor(h/2/B),W=C*B,H=R*B,g=new Float32Array(W*H);let light=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const v=rgba[(2*y*w+2*x)*4+1];g[y*W+x]=v;light+=v}
 const dark=light/(W*H)<45,A=new Uint8Array(C*R),D=new Uint8Array(C*R);for(let r=0;r<R;r++)for(let c=0;c<C;c++){let gx=0,gy=0;for(let y=Math.max(1,r*B);y<Math.min(H-1,r*B+B);y++)for(let x=Math.max(1,c*B);x<Math.min(W-1,c*B+B);x++){const i=y*W+x;gx+=Math.abs(g[i+1]-g[i-1]);gy+=Math.abs(g[i+W]-g[i-W])}const m=B*B*9;if(gx>m&&gx>gy*2.2)A[r*C+c]=1;if(gy>m&&gy>gx*2.2)D[r*C+c]=1}
 let best=null;for(const on of[A,D]){const side=on===D;for(let i=0;i<on.length;i++)if(on[i]===1){const q=[i];on[i]=2;let n=0,a=C,b=0,t=R,d=0;while(q.length){const k=q.pop(),c=k%C,r=(k-c)/C;n++;a=Math.min(a,c);b=Math.max(b,c);t=Math.min(t,r);d=Math.max(d,r);for(let y=-1;y<2;y++)for(let x=-1;x<2;x++){const u=c+x,v=r+y;if(u>=0&&u<C&&v>=0&&v<R&&on[v*C+u]===1){on[v*C+u]=2;q.push(v*C+u)}}}
  const bw=b-a+1,bh=d-t+1,L=side?bh:bw,S=side?bw:bh;if(n>=12&&L>=7&&S>=2&&L>=S*1.2&&n>=bw*bh*.45&&(!best||n>best.n))best={n,w:L/C,x:(a+b+1)/2/C-.5,y:(t+d+1)/2/R-.5,edge:L/(side?R:C)>.88}}}
 return best?{...best,dark}:{dark}};
/** משבצות קטנות מוצאות ברקוד רחוק ונמוך, גדולות מוצאות ברקוד קרוב עם פסים עבים. לוקחים את הארוך */
const look=(rgba,w,h)=>{const a=lookAt(rgba,w,h,80),b=lookAt(rgba,w,h,45);return(b.w||0)>(a.w||0)?b:a};
self.onmessage=async e=>{const{id,data,w,h}=e.data,t=performance.now();let r=null,err='',see=null;try{const px=new Uint8ClampedArray(data);r=await scan(px,w,h);if(!r)see=look(px,w,h)}catch(x){err=String(x&&x.message||x)}self.postMessage({id,r,see,err,ms:performance.now()-t})};
ZXingWASM.getZXingModule().then(()=>self.postMessage({ready:1}),x=>self.postMessage({err:String(x)}));
