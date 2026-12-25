import {useEffect,useState} from "react";
import {apiRequest} from "../../lib/api";
import {Save,UploadCloud,Trash2,ChevronUp,ChevronDown} from "lucide-react";
const EMPTY={heroBanners:[],navigationPageBanners:{shopAll:[],suits:[],sarees:[],chikankari:[],anarkali:[],bestSellers:[],newArrivals:[]},sectionBanners:{suits:[],sarees:[],bestSellers:[],anarkali:[],newArrivals:[]}};
const GROUPS=[
 ["heroBanners","Homepage Main Hero",10,"1920 × 800 px"],
 ["nav:shopAll","Navigation — Shop All",4,"1920 × 800 px"],["nav:suits","Navigation — Suits",4,"1920 × 800 px"],["nav:sarees","Navigation — Sarees",4,"1920 × 800 px"],["nav:chikankari","Navigation — Chikankari",4,"1920 × 800 px"],["nav:anarkali","Navigation — Anarkali",4,"1920 × 800 px"],["nav:bestSellers","Navigation — Best Sellers",4,"1920 × 800 px"],["nav:newArrivals","Navigation — New Arrivals",4,"1920 × 800 px"],
 ["suits","Homepage — Suits",4,"1200 × 1600 px"],["sarees","Homepage — Sarees",4,"1200 × 1600 px"],
 ["bestSellers","Homepage — Best Sellers",4,"1200 × 1600 px"],["anarkali","Homepage — Anarkali",4,"1200 × 1600 px"],
 ["newArrivals","Homepage — New Arrivals",4,"1200 × 1600 px"]
];
export default function AdminContent(){
 const [data,setData]=useState(EMPTY),[busy,setBusy]=useState(false),[note,setNote]=useState("Loading...");
 useEffect(()=>{apiRequest("/content").then(r=>{const c=r.content||{};setData({heroBanners:c.heroBanners||[],navigationPageBanners:{...EMPTY.navigationPageBanners,...(c.navigationPageBanners||{})},sectionBanners:{...EMPTY.sectionBanners,...(c.sectionBanners||{})}});setNote("")}).catch(e=>setNote(e.message))},[]);
 const list=k=>k.startsWith("nav:")?(data.navigationPageBanners[k.slice(4)]||[]):k==="heroBanners"?data.heroBanners:data.sectionBanners[k];
 const update=(k,v)=>setData(d=>k.startsWith("nav:")?{...d,navigationPageBanners:{...d.navigationPageBanners,[k.slice(4)]:v}}:k==="heroBanners"?{...d,heroBanners:v}:{...d,sectionBanners:{...d.sectionBanners,[k]:v}});
 const edit=(k,i,f,v)=>update(k,list(k).map((b,n)=>n===i?{...b,[f]:v}:b));
 async function upload(k,file){
  if(!file)return;if(!["image/jpeg","image/png","image/webp","image/avif"].includes(file.type))return setNote("JPG, PNG, WEBP ya AVIF select karein.");
  if(file.size>2*1024*1024)return setNote("Banner image 2 MB se badi nahi ho sakti.");
  setBusy(true);setNote("Cloudflare R2 upload...");
  try{const s=await apiRequest("/uploads/presign",{method:"POST",body:JSON.stringify({contentType:file.type,size:file.size,folder:"banners"})});
   const r=await fetch(s.uploadUrl,{method:"PUT",headers:{"Content-Type":file.type},body:file});if(!r.ok)throw Error("R2 upload failed; CORS check karein.");
   if(!s.publicUrl)throw Error("R2_PUBLIC_URL missing.");
   update(k,[...list(k),{imageUrl:s.publicUrl,alt:file.name,title:"",subtitle:"",buttonText:"",link:"",active:true}]);setNote("Uploaded. Save Changes click karein.");
  }catch(e){setNote(e.message)}finally{setBusy(false)}
 }
 async function save(){setBusy(true);try{const r=await apiRequest("/content",{method:"PUT",body:JSON.stringify(data)});setData(r.content);setNote("All banners saved.")}catch(e){setNote(e.message)}finally{setBusy(false)}}
 function move(k,i,d){const a=[...list(k)],j=i+d;if(j<0||j>=a.length)return;[a[i],a[j]]=[a[j],a[i]];update(k,a)}
 return <div className="space-y-6">
  <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-[10px] tracking-[.24em] text-[#A17D50]">STORE CONTENT</p><h1 className="mt-2 font-serif text-3xl text-[#071A32]">Banners & Media</h1><p className="mt-2 text-sm text-[#8A877F]">Cloudflare R2 · JPG / PNG / WEBP / AVIF · Maximum 2 MB each</p></div><button onClick={save} disabled={busy} className="flex items-center gap-2 rounded-lg bg-[#071A32] px-5 py-3 text-xs text-white"><Save size={15}/>Save Changes</button></div>
  {note&&<p className="rounded border bg-white p-3 text-sm">{note}</p>}
  {GROUPS.map(([k,label,max,size])=><section key={k} className="rounded-xl border border-[#ECE7DE] bg-white p-5">
   <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><div><h2 className="font-serif text-xl text-[#071A32]">{label}</h2><p className="text-xs text-[#8A877F]">{size} · {list(k).length}/{max}</p></div><label className="flex cursor-pointer items-center gap-2 rounded bg-[#071A32] px-4 py-3 text-xs text-white"><UploadCloud size={15}/>Add Banner<input type="file" accept="image/jpeg,image/png,image/webp,image/avif" className="hidden" disabled={busy||list(k).length>=max} onChange={e=>{upload(k,e.target.files?.[0]);e.target.value=""}}/></label></div>
   {!list(k).length?<div className="rounded border border-dashed p-7 text-center text-xs text-gray-500">No banner added — existing website design remains unchanged.</div>:
   <div className="grid gap-4 md:grid-cols-2">{list(k).map((b,i)=><article key={b._id||b.imageUrl} className="overflow-hidden rounded-lg border"><img src={b.imageUrl} alt={b.alt||""} className={`w-full object-cover ${k==="heroBanners"||k==="navigationBanners"?"aspect-[12/5]":"aspect-[3/4]"}`}/><div className="space-y-2 p-3">
    {["alt","title","subtitle","buttonText","link"].map(f=><input key={f} value={b[f]||""} onChange={e=>edit(k,i,f,e.target.value)} placeholder={f==="link"?"Optional link":f==="title"?"Optional title":f==="subtitle"?"Optional subtitle":f==="buttonText"?"Optional button text":"Image alt text"} className="w-full rounded border p-2 text-xs"/>)}
    <label className="flex items-center gap-2 text-xs"><input type="checkbox" checked={b.active!==false} onChange={e=>edit(k,i,"active",e.target.checked)}/>Active</label>
    <div className="flex justify-end gap-2"><button onClick={()=>move(k,i,-1)} className="border p-2"><ChevronUp size={14}/></button><button onClick={()=>move(k,i,1)} className="border p-2"><ChevronDown size={14}/></button><button onClick={()=>update(k,list(k).filter((_,n)=>n!==i))} className="border p-2 text-red-600"><Trash2 size={14}/></button></div>
   </div></article>)}</div>}
  </section>)}
 </div>
}

