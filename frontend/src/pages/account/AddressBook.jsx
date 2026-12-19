import {useState} from "react"
import {useAccount} from "../../context/AccountContext"
const blank={name:"",phone:"",address:"",city:"",state:"",pin:"",type:"Home"}
export default function AddressBook(){
 const {addresses,saveAddress,deleteAddress,defaultAddress}=useAccount(),[f,F]=useState(blank),[show,S]=useState(false)
 const fields=[["name","Full name"],["phone","Phone"],["address","Full address"],["city","City"],["state","State"],["pin","PIN code"]]
 return <div><div className="flex justify-between mb-5"><h2 className="font-serif text-2xl">Saved Addresses</h2><button onClick={()=>{F(blank);S(!show)}} className="bg-[#071A32] text-white rounded-full px-5 py-3 text-xs">+ Add Address</button></div>
 {show&&<form onSubmit={e=>{e.preventDefault();saveAddress(f);F(blank);S(false)}} className="bg-white border rounded-xl p-5 grid sm:grid-cols-2 gap-3 mb-5">{fields.map(([k,l])=><label key={k} className="text-xs">{l}<input required value={f[k]} onChange={e=>F({...f,[k]:e.target.value})} className="w-full border rounded-lg p-3 mt-1"/></label>)}<select value={f.type} onChange={e=>F({...f,type:e.target.value})} className="border rounded-lg p-3"><option>Home</option><option>Work</option><option>Other</option></select><button className="bg-[#071A32] text-white rounded-full p-3 text-xs">Save Address</button></form>}
 {!addresses.length&&!show&&<p className="bg-white border rounded-xl p-8 text-center text-sm text-gray-500">No saved addresses yet. Add your first address.</p>}
 <div className="grid sm:grid-cols-2 gap-3">{addresses.map(a=><article key={a.id} className="bg-white border rounded-xl p-5"><div className="flex justify-between"><b>{a.name}</b><span className="text-xs text-[#A17D4F]">{a.isDefault?"DEFAULT":a.type}</span></div><p className="text-sm text-gray-500 mt-3">{a.phone}<br/>{a.address}<br/>{a.city}, {a.state} – {a.pin}</p><div className="flex gap-4 mt-4 text-xs"><button onClick={()=>defaultAddress(a.id)}>Set default</button><button onClick={()=>{F(a);S(true)}}>Edit</button><button className="text-red-600" onClick={()=>deleteAddress(a.id)}>Delete</button></div></article>)}</div></div>
}
