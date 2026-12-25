import {useState} from "react"
import {useAccount} from "../../context/AccountContext"
export default function EditProfile(){
 const {profile,setProfile}=useAccount(),[f,F]=useState(profile),[done,D]=useState(false)
 return <section className="bg-white rounded-2xl border p-6"><h2 className="font-serif text-2xl mb-6">Edit Profile</h2><form className="grid sm:grid-cols-2 gap-4" onSubmit={e=>{e.preventDefault();setProfile(f);D(true)}}>
 {[["name","Full name","text"],["email","Email address","email"],["phone","Mobile number","tel"]].map(([k,l,t])=><label className="text-xs" key={k}>{l}<input required={k!=="phone"} type={t} value={f[k]||""} onChange={e=>F({...f,[k]:e.target.value})} className="block w-full mt-2 border rounded-lg p-3 text-sm"/></label>)}
 <button className="sm:col-span-2 bg-[#071A32] text-white rounded-full p-3 text-sm">Save Changes</button></form>{done&&<p className="text-green-700 text-xs mt-3">Saved in this browser.</p>}</section>
}
