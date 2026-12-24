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
 return await read(g,w,h,{binarizer:'GlobalHistogram'})||await read(even(g,w,h,40,6,0),w,h)||await(async()=>{const[a,W,H]=half(g,w,h);return read(even(a,W,H,25,2,2),W,H)})()||(turn%3?null:await read(g,w,h,{formats:ALL,tryRotate:true}))};
self.onmessage=async e=>{const{id,data,w,h}=e.data,t=performance.now();let r=null,err='';try{r=await scan(new Uint8ClampedArray(data),w,h)}catch(x){err=String(x&&x.message||x)}self.postMessage({id,r,err,ms:performance.now()-t})};
ZXingWASM.getZXingModule().then(()=>self.postMessage({ready:1}),x=>self.postMessage({err:String(x)}));
