import { createContext, useContext, useState, useEffect } from "react"

const C = createContext(null)
const read = (k,d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } }

export function AccountProvider({children}) {
 const [profile,setProfile] = useState(()=>read("ll_profile",{name:"",email:"",phone:""}))
 const [addresses,setAddresses] = useState(()=>read("ll_addresses",[]))
 const [tickets,setTickets] = useState(()=>read("ll_tickets",[]))
 useEffect(()=>localStorage.setItem("ll_profile",JSON.stringify(profile)),[profile])
 useEffect(()=>localStorage.setItem("ll_addresses",JSON.stringify(addresses)),[addresses])
 useEffect(()=>localStorage.setItem("ll_tickets",JSON.stringify(tickets)),[tickets])
 const saveAddress = a => setAddresses(old=>a.id?old.map(x=>x.id===a.id?a:x):[...old,{...a,id:crypto.randomUUID()}])
 const value={profile,setProfile,addresses,setAddresses,tickets,setTickets,
 saveAddress,
 deleteAddress:id=>setAddresses(old=>old.filter(x=>x.id!==id)),
 defaultAddress:id=>setAddresses(old=>old.map(x=>({...x,isDefault:x.id===id}))),
 createTicket:t=>setTickets(old=>[{...t,id:"LL-"+Date.now(),status:"Open",date:new Date().toISOString()},...old])}
 return <C.Provider value={value}>{children}</C.Provider>
}
export const useAccount=()=>useContext(C)
