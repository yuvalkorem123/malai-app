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
let turn=0;
const scan=async(rgba,w,h)=>{const g=new Uint8ClampedArray(w*h);for(let i=0,j=0;i<g.length;i++,j+=4)g[i]=(rgba[j]*77+rgba[j+1]*151+rgba[j+2]*28)>>8;turn++;
 /* שיטה אחת יכולה לטעות באותה תמונה שוב ושוב, גם עם ספרת ביקורת. לכן שתי שיטות שונות צריכות להסכים (sure), ואם יש סתירה בלי הסכמה לא מקבלים כלום */
 const got=[],ways=[()=>read(even(g,w,h,40,6,0),w,h),()=>read(g,w,h,{binarizer:'GlobalHistogram'}),()=>read(even(g,w,h,40,1,0),w,h),()=>{const[a,W,H]=half(g,w,h);return read(even(a,W,H,25,2,2),W,H)}];
 for(const way of ways){const r=await way();if(!r)continue;if(got.some(x=>x.text===r.text))return{...r,sure:true};got.push(r)}
 if(got.length>1)return null;
 if(got.length)return{...got[0],sure:false};
 const q=turn%3?null:await read(g,w,h,{formats:ALL,tryRotate:true});return q&&{...q,sure:/QR|Matrix/i.test(q.format)}};
/** מחפש אזור עם הרבה קווים עומדים ומעט שוכבים, כמו ברקוד. מחזיר רוחב ומיקום יחסיים לתמונה */
const look=(rgba,w,h)=>{const B=Math.max(8,Math.round(w/50)),C=Math.floor(w/2/B),R=Math.floor(h/2/B),W=C*B,H=R*B,g=new Float32Array(W*H);let light=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const v=rgba[(2*y*w+2*x)*4+1];g[y*W+x]=v;light+=v}
 const dark=light/(W*H)<45,on=new Uint8Array(C*R);for(let r=0;r<R;r++)for(let c=0;c<C;c++){let gx=0,gy=0;for(let y=Math.max(1,r*B);y<Math.min(H-1,r*B+B);y++)for(let x=Math.max(1,c*B);x<Math.min(W-1,c*B+B);x++){const i=y*W+x;gx+=Math.abs(g[i+1]-g[i-1]);gy+=Math.abs(g[i+W]-g[i-W])}if(gx/(B*B)>9&&gx>gy*2.4)on[r*C+c]=1}
 let best=null;for(let i=0;i<on.length;i++)if(on[i]===1){const q=[i];on[i]=2;let n=0,a=C,b=0,t=R,d=0;while(q.length){const k=q.pop(),c=k%C,r=(k-c)/C;n++;a=Math.min(a,c);b=Math.max(b,c);t=Math.min(t,r);d=Math.max(d,r);for(let y=-1;y<2;y++)for(let x=-1;x<2;x++){const u=c+x,v=r+y;if(u>=0&&u<C&&v>=0&&v<R&&on[v*C+u]===1){on[v*C+u]=2;q.push(v*C+u)}}}
  const bw=b-a+1,bh=d-t+1;if(n>=8&&bw>=4&&bh>=2&&bw>=bh*.9&&n>=bw*bh*.55&&(!best||n>best.n))best={n,w:bw/C,x:(a+b+1)/2/C-.5,y:(t+d+1)/2/R-.5,edge:bw/C>.9||a===0&&b===C-1}}
 return best?{...best,dark}:{dark}};
self.onmessage=async e=>{const{id,data,w,h}=e.data,t=performance.now();let r=null,err='',see=null;try{const px=new Uint8ClampedArray(data);r=await scan(px,w,h);if(!r)see=look(px,w,h)}catch(x){err=String(x&&x.message||x)}self.postMessage({id,r,see,err,ms:performance.now()-t})};
ZXingWASM.getZXingModule().then(()=>self.postMessage({ready:1}),x=>self.postMessage({err:String(x)}));
