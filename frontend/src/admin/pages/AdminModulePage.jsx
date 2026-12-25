import { useEffect, useMemo, useState } from "react"
import { useParams } from "react-router-dom"
import { Search, Plus, Pencil, Trash2, X, Save, UploadCloud, Star, Check, ImagePlus } from "lucide-react"
import { moduleConfig } from "../data/modules"
import AdminCustomers from "./AdminCustomers"
import Inventory from "./Inventory"
import { useStoreData } from "../../context/StoreDataContext"
import { apiRequest } from "../../lib/api"
import Discounts from "./Discounts"
import AdminContent from "./AdminContent"
import AdminSupportTickets from "./AdminSupportTickets"

const emptyProduct = { name:"", description:"", category:"Suits", price:"", oldPrice:"", sku:"", stock:"0", rating:"0", reviewCount:"0", images:[], image:"", collections:[], sizes:["S","M","L","XL","XXL"], colors:[], status:"Active", featured:false }
const categories = ["Suits","Chikankari","Anarkali","Sarees","Festive","Accessories"]
const collectionOptions = [{value:"new-arrivals",label:"New Arrivals"},{value:"best-sellers",label:"Best Sellers"},{value:"last-pieces",label:"Last Pieces"}]
const money = value => "â‚¹" + Number(value || 0).toLocaleString("en-IN")

export default function AdminModulePage() {
  const { section } = useParams()
  const config = moduleConfig[section]
  const { products, addProduct, updateProduct, deleteProduct, refreshProducts } = useStoreData()
  const [search,setSearch] = useState("")
  const [modal,setModal] = useState(false)
  const [editingId,setEditingId] = useState(null)
  const [form,setForm] = useState(emptyProduct)
  const [busy,setBusy] = useState(false)
  const [notice,setNotice] = useState("")
  const [categoryOptions,setCategoryOptions] = useState(categories)
  const [filter,setFilter] = useState("all")
  const [orders, setOrders] = useState([])
  const [ordersLoading, setOrdersLoading] = useState(false)
  const [ordersError, setOrdersError] = useState("")

  async function refreshOrders() {
    setOrdersLoading(true)
    setOrdersError("")
    try {
      const data = await apiRequest("/orders")
      setOrders(Array.isArray(data.orders) ? data.orders : [])
    } catch (error) {
      setOrdersError(error.message || "Orders load nahi ho sake.")
    } finally {
      setOrdersLoading(false)
    }
  }

  useEffect(() => {
    if (section === "orders") refreshOrders()
  }, [section])

  async function handleOrderStatus(orderId, orderStatus) {
    try {
      const data = await apiRequest(`/orders/${encodeURIComponent(orderId)}/status`, {
        method: "PATCH",
        body: JSON.stringify({ orderStatus })
      })
      setOrders(current => current.map(order =>
        order._id === orderId ? data.order : order
      ))
    } catch (error) {
      setOrdersError(error.message || "Order status update nahi hua.")
    }
  }

  useEffect(() => { if(section === "products") refreshProducts(true).catch(()=>{}) }, [section])
  useEffect(() => { apiRequest("/categories").then(data => { const names = (data.categories || []).map(item => item.name); if (names.length) setCategoryOptions(names) }).catch(() => setCategoryOptions(categories)) }, [])
  const filteredProducts = useMemo(() => products.filter(p => (filter === "all" || (filter === "active" ? p.status !== "Archived" : p.status === "Archived")) && [p.name,p.category,p.sku,...(p.collections||[])].join(" ").toLowerCase().includes(search.toLowerCase())), [products,search,filter])
  if (section === "discounts") return <Discounts />
  if (section === "content") return <AdminContent />
  if (section === "support") return <AdminSupportTickets />
  if (!config) return <div className="rounded-xl border bg-white p-10 text-center">Page not found</div>

  const set = (key,value) => setForm(current => ({...current,[key]:value}))
  function openAdd(){ setEditingId(null); setForm({...emptyProduct}); setNotice(""); setModal(true) }
  function openEdit(p){ setEditingId(p.id); setForm({...emptyProduct,...p,images:(p.images?.length?p.images:[p.image]).filter(Boolean),collections:p.collections||[],price:String(p.price??""),oldPrice:String(p.oldPrice??""),stock:String(p.stock??0),rating:String(p.rating??0),reviewCount:String(p.reviewCount??0)}); setNotice(""); setModal(true) }
  async function uploadFiles(files){
    const selected = Array.from(files || []); if(!selected.length) return
    if((form.images||[]).length + selected.length > 10){ setNotice("Ek product mein maximum 10 images allowed hain."); return }
    setBusy(true); setNotice("Images upload ho rahi hain...")
    try {
      const urls = []
      for(const file of selected){
        if(!["image/jpeg","image/png","image/webp","image/avif"].includes(file.type)) throw new Error(`${file.name}: JPG, PNG, WEBP ya AVIF use karein.`)
        if(file.size > 8*1024*1024) throw new Error(`${file.name}: image 8 MB se chhoti honi chahiye.`)
        const signed = await apiRequest("/uploads/presign",{method:"POST",body:JSON.stringify({contentType:file.type})})
        const put = await fetch(signed.uploadUrl,{method:"PUT",headers:{"Content-Type":file.type},body:file})
        if(!put.ok) throw new Error("R2 upload failed. Bucket CORS settings check karein.")
        if(!signed.publicUrl) throw new Error("R2_PUBLIC_URL backend configuration missing hai.")
        urls.push(signed.publicUrl)
      }
      setForm(current=>{const next=[...(current.images||[]),...urls].slice(0,10);return {...current,images:next,image:current.image||next[0]||""}})
      setNotice(`${urls.length} image(s) successfully uploaded.`)
    } catch(e){setNotice(e.message)} finally{setBusy(false)}
  }
  async function submitProduct(event){
    event.preventDefault()
    if(!form.name.trim() || !form.price || Number(form.price)<=0){setNotice("Product name aur valid price required hai.");return}
    setBusy(true);setNotice("")
    const images=(form.images||[]).slice(0,10)
    const payload={...form,name:form.name.trim(),price:Number(form.price),oldPrice:Number(form.oldPrice||0),stock:Math.max(0,Number(form.stock)||0),rating:Math.min(5,Math.max(0,Number(form.rating)||0)),reviewCount:Math.max(0,Math.floor(Number(form.reviewCount)||0)),images,image:form.image||images[0]||"",collections:form.collections||[],isActive:form.status==="Active"}
    try{if(editingId) await updateProduct(editingId,payload);else await addProduct(payload);await refreshProducts(true);setModal(false);setNotice("Product saved successfully.")}catch(e){setNotice(e.message||"Product save nahi hua.")}finally{setBusy(false)}
  }
  async function moderateReview(product,review,status){try{const data=await apiRequest(`/products/${product.id}/reviews/${review._id}`,{method:"PATCH",body:JSON.stringify({status})});await refreshProducts(true);setNotice(`Review ${status.toLowerCase()}.`)}catch(e){setNotice(e.message)}}

  if (section === "customers") return <AdminCustomers />
  if (section === "inventory") return <Inventory />
  if(section === "products") return <div className="space-y-7">
    <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="mb-2 text-[10px] font-semibold tracking-[0.24em] text-[#A17D50]">STORE MANAGEMENT</p><h1 className="font-serif text-3xl text-[#071A32]">Products</h1><p className="mt-2 text-sm text-[#8A877F]">MongoDB catalogue Â· Cloudflare R2 images Â· Customer reviews</p></div><button onClick={openAdd} className="flex items-center gap-2 rounded-lg bg-[#071A32] px-4 py-3 text-xs font-semibold text-white"><Plus size={15}/> Add Product</button></div>
    {notice && <p className="rounded-lg border border-[#e8e0d6] bg-white p-3 text-sm">{notice}</p>}
    <div className="rounded-xl border border-[#ECE7DE] bg-white p-4"><div className="mb-5 flex flex-wrap items-center gap-3"><Search size={17} className="text-[#8A877F]"/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search products..." className="min-w-[180px] flex-1 bg-transparent py-2 text-sm outline-none"/><select value={filter} onChange={e=>setFilter(e.target.value)} className="rounded border p-2 text-xs"><option value="all">All</option><option value="active">Active</option><option value="archived">Archived</option></select><span className="text-xs text-[#8A877F]">{filteredProducts.length} products</span></div>
      <div className="overflow-x-auto"><table className="w-full min-w-[780px] text-left text-xs"><thead className="bg-[#FAF9F6] text-[10px] tracking-wider text-[#89847B]"><tr>{["PRODUCT","CATEGORY / COLLECTION","PRICE","STOCK","RATING","ACTIONS"].map(x=><th key={x} className="px-4 py-3">{x}</th>)}</tr></thead><tbody>{filteredProducts.map(p=><tr key={p.id} className="border-t border-[#F1EEE8]"><td className="px-4 py-3"><div className="flex items-center gap-3">{(p.image||p.images?.[0])&&<img src={p.image||p.images[0]} alt="" className="h-12 w-10 rounded object-cover"/>}<div><p className="font-medium text-[#071A32]">{p.name}</p><p className="text-[10px] text-gray-500">{p.sku||p.id}</p></div></div></td><td className="px-4 py-3">{p.category}<p className="mt-1 text-[10px] text-gray-500">{(p.collections||[]).join(", ")||"â€”"}</p></td><td className="px-4 py-3 font-semibold">{money(p.price)}</td><td className="px-4 py-3">{p.stock??0}</td><td className="px-4 py-3"><span className="inline-flex items-center gap-1"><Star size={12} className="text-[#A17D50]"/> {p.rating||"â€”"} ({p.reviewCount||0})</span></td><td className="px-4 py-3"><div className="flex gap-3"><button title="Edit" onClick={()=>openEdit(p)}><Pencil size={15}/></button><button title="Archive" onClick={async()=>{if(confirm(`Archive ${p.name}?`)){try{await deleteProduct(p.id);await refreshProducts(true)}catch(e){setNotice(e.message)}}}} className="text-red-600"><Trash2 size={15}/></button></div></td></tr>)}{!filteredProducts.length&&<tr><td colSpan="6" className="p-8 text-center text-gray-500">No products found.</td></tr>}</tbody></table></div>
    </div>
    {modal&&<div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-3"><form onSubmit={submitProduct} className="max-h-[94vh] w-full max-w-3xl space-y-5 overflow-y-auto rounded-xl bg-white p-5 shadow-2xl md:p-7"><div className="flex items-center justify-between"><div><h2 className="font-serif text-2xl text-[#071A32]">{editingId?"Edit Product":"Add Product"}</h2><p className="mt-1 text-xs text-gray-500">Maximum 10 images Â· JPG, PNG, WEBP, AVIF Â· 8 MB each</p></div><button type="button" onClick={()=>setModal(false)}><X/></button></div>
      <div className="grid gap-4 sm:grid-cols-2"><label className="text-xs sm:col-span-2">Product name<input required value={form.name} onChange={e=>set("name",e.target.value)} className="mt-1 w-full rounded border p-3"/></label><label className="text-xs sm:col-span-2">Description<textarea value={form.description||""} onChange={e=>set("description",e.target.value)} rows="3" className="mt-1 w-full rounded border p-3"/></label><label className="text-xs">Category<select value={form.category} onChange={e=>set("category",e.target.value)} className="mt-1 w-full rounded border bg-white p-3">{categoryOptions.map(x=><option key={x}>{x}</option>)}</select></label><label className="text-xs">SKU<input value={form.sku||""} onChange={e=>set("sku",e.target.value)} className="mt-1 w-full rounded border p-3"/></label><label className="text-xs">Price (â‚¹)<input required type="number" min="1" value={form.price} onChange={e=>set("price",e.target.value)} className="mt-1 w-full rounded border p-3"/></label><label className="text-xs">Old price (â‚¹)<input type="number" min="0" value={form.oldPrice} onChange={e=>set("oldPrice",e.target.value)} className="mt-1 w-full rounded border p-3"/></label><label className="text-xs">Stock<input type="number" min="0" value={form.stock} onChange={e=>set("stock",e.target.value)} className="mt-1 w-full rounded border p-3"/></label><label className="text-xs">Star Rating (0â€“5)<input type="number" min="0" max="5" step="0.1" value={form.rating??"0"} onChange={e=>set("rating",e.target.value)} className="mt-1 w-full rounded border p-3"/><span className="mt-1 block text-[10px] text-gray-500">Example: 4.8</span></label><label className="text-xs">Review Count<input type="number" min="0" step="1" value={form.reviewCount??"0"} onChange={e=>set("reviewCount",e.target.value)} className="mt-1 w-full rounded border p-3"/><span className="mt-1 block text-[10px] text-gray-500">Number of customer reviews to display</span></label><label className="text-xs">Status<select value={form.status||"Active"} onChange={e=>set("status",e.target.value)} className="mt-1 w-full rounded border bg-white p-3"><option>Active</option><option>Draft</option><option>Archived</option></select></label></div>
      <div><p className="mb-2 text-xs font-semibold">Where should this product appear?</p><div className="grid gap-2 sm:grid-cols-3">{collectionOptions.map(o=><label key={o.value} className="flex items-center gap-2 rounded border p-3 text-xs"><input type="checkbox" checked={(form.collections||[]).includes(o.value)} onChange={e=>set("collections",e.target.checked?[...(form.collections||[]),o.value]:(form.collections||[]).filter(x=>x!==o.value))}/>{o.label}</label>)}</div><p className="mt-2 text-[10px] text-gray-500">SHOP ALL mein har Active product automatically dikhega. Multiple collections select kar sakte hain.</p></div>
      <div><div className="mb-2 flex items-center justify-between"><p className="text-xs font-semibold">Product images ({(form.images||[]).length}/10)</p><label className="flex cursor-pointer items-center gap-2 rounded bg-[#071A32] px-3 py-2 text-[10px] text-white"><UploadCloud size={14}/> Upload images<input type="file" accept="image/jpeg,image/png,image/webp,image/avif" multiple className="hidden" disabled={busy||(form.images||[]).length>=10} onChange={e=>{uploadFiles(e.target.files);e.target.value=""}}/></label></div><div className="grid grid-cols-3 gap-3 sm:grid-cols-5">{(form.images||[]).map((url,i)=><div key={`${url}-${i}`} className={`relative overflow-hidden rounded border ${form.image===url?"border-[#A17D50] ring-2 ring-[#A17D50]":""}`}><img src={url} alt={`Product ${i+1}`} className="aspect-[3/4] w-full object-cover"/><button type="button" title="Set primary image" onClick={()=>set("image",url)} className="absolute bottom-1 left-1 rounded bg-white/90 p-1 text-[9px]">{form.image===url?<Check size={13}/>:"Primary"}</button><button type="button" title="Remove image" onClick={()=>{const next=form.images.filter((_,n)=>n!==i);setForm(c=>({...c,images:next,image:c.image===url?(next[0]||""):c.image}))}} className="absolute right-1 top-1 rounded-full bg-white p-1"><X size={12}/></button></div>)}{!(form.images||[]).length&&<div className="col-span-full flex items-center justify-center gap-2 rounded border border-dashed p-7 text-xs text-gray-400"><ImagePlus size={18}/> Upload up to 10 product photos</div>}</div></div>
      <div className="flex flex-wrap justify-end gap-3 border-t pt-4"><button type="button" onClick={()=>setModal(false)} className="border px-5 py-3 text-xs">Cancel</button><button disabled={busy} type="submit" className="flex items-center gap-2 bg-[#071A32] px-5 py-3 text-xs text-white disabled:opacity-50"><Save size={15}/>{busy?"Please wait...":"Save Product"}</button></div>{notice&&<p className="text-xs text-[#8A5A32]">{notice}</p>}</form></div>}
  </div>

  if (section === "orders") {
    const visibleOrders = orders.filter(order => {
      const query = search.toLowerCase()
      return [
        order.orderNumber,
        order.customer?.name,
        order.customer?.email,
        order.customer?.phone
      ].join(" ").toLowerCase().includes(query)
    })

    return <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-[10px] font-semibold tracking-[0.24em] text-[#A17D50]">STORE MANAGEMENT</p>
          <h1 className="font-serif text-3xl text-[#071A32]">Orders</h1>
          <p className="mt-2 text-sm text-[#8A877F]">Live customer orders · MongoDB</p>
        </div>
        <button onClick={refreshOrders} disabled={ordersLoading}
          className="rounded-lg bg-[#071A32] px-4 py-3 text-xs font-semibold text-white disabled:opacity-50">
          {ordersLoading ? "Refreshing..." : "Refresh Orders"}
        </button>
      </div>

      {ordersError && <p className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{ordersError}</p>}

      <div className="rounded-xl border border-[#ECE7DE] bg-white p-4">
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <Search size={17} className="text-[#8A877F}"/>
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search order, customer, email or phone..."
            className="min-w-[180px] flex-1 bg-transparent py-2 text-sm outline-none"/>
          <span className="text-xs text-[#8A877F]">{visibleOrders.length} orders</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left text-xs">
            <thead className="bg-[#FAF9F6] text-[10px] tracking-wider text-[#89847B]">
              <tr>
                {["ORDER","CUSTOMER","DATE","ITEMS","TOTAL","PAYMENT","ORDER STATUS"].map(x =>
                  <th key={x} className="px-4 py-3">{x}</th>
                )}
              </tr>
            </thead>
            <tbody>
              {visibleOrders.map(order => (
                <tr key={order._id} className="border-t border-[#F1EEE8]">
                  <td className="px-4 py-4 font-semibold text-[#071A32]">{order.orderNumber}</td>
                  <td className="px-4 py-4">
                    <p className="font-medium">{order.customer?.name || "Customer"}</p>
                    <p className="mt-1 text-[10px] text-gray-500">{order.customer?.email}</p>
                    <p className="text-[10px] text-gray-500">{order.customer?.phone}</p>
                  </td>
                  <td className="px-4 py-4">{order.createdAt ? new Date(order.createdAt).toLocaleDateString("en-IN") : "—"}</td>
                  <td className="px-4 py-4">{(order.items || []).reduce((sum, item) => sum + Number(item.quantity || 0), 0)}</td>
                  <td className="px-4 py-4 font-semibold">{money(order.total)}</td>
                  <td className="px-4 py-4">
                    <p className="capitalize">{order.paymentMethod || "—"}</p>
                    <p className="mt-1 text-[10px] text-gray-500 capitalize">{order.paymentStatus || "pending"}</p>
                  </td>
                  <td className="px-4 py-4">
                    <select value={order.orderStatus || "placed"}
                      onChange={e => handleOrderStatus(order._id, e.target.value)}
                      className="rounded border border-[#EAE5DC] bg-white p-2 text-xs">
                      {["placed","confirmed","processing","shipped","delivered","cancelled","returned"].map(status =>
                        <option key={status} value={status}>{status.charAt(0).toUpperCase() + status.slice(1)}</option>
                      )}
                    </select>
                  </td>
                </tr>
              ))}
              {!ordersLoading && !visibleOrders.length && (
                <tr><td colSpan="7" className="p-8 text-center text-gray-500">
                  {search ? "No matching orders found." : "No orders found in MongoDB."}
                </td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  }
  if(section === "orders") return <div className="space-y-6"><div><h1 className="font-serif text-3xl text-[#071A32]">Orders</h1><p className="mt-2 text-sm text-[#8A877F]">Customer orders saved in this browser.</p></div><div className="overflow-x-auto rounded-xl border bg-white p-4"><table className="w-full min-w-[700px] text-left text-xs"><thead><tr>{["ORDER","CUSTOMER","DATE","TOTAL","STATUS","UPDATE"].map(x=><th key={x} className="p-3">{x}</th>)}</tr></thead><tbody>{orders.map(order=><tr key={order.id} className="border-t"><td className="p-3">{order.id}</td><td className="p-3">{order.customer?.name||"Customer"}</td><td className="p-3">{new Date(order.createdAt).toLocaleDateString("en-IN")}</td><td className="p-3">{money(order.total)}</td><td className="p-3">{order.status}</td><td className="p-3"><select value={order.status||"Pending"} onChange={e=>updateOrderStatus(order.id,e.target.value)} className="rounded border bg-white p-2"><option>Pending</option><option>Processing</option><option>Shipped</option><option>Delivered</option><option>Cancelled</option></select></td></tr>)}</tbody></table></div></div>
  return <div className="rounded-xl border border-[#ECE7DE] bg-white p-6 text-sm text-[#77736B]">This section will be connected in a future implementation phase.</div>
}









