import {NavLink,Outlet,useNavigate} from "react-router-dom"
import {useAccount} from "../../context/AccountContext"
const links=[["Overview","/account"],["Edit Profile","/account/profile"],["Saved Addresses","/account/addresses"],["Order History","/account/orders"],["Track Order","/account/track-order"],["Raise Ticket","/account/raise-ticket"],["My Tickets","/account/tickets"],["Privacy & Security","/account/privacy"]]
export default function AccountLayout(){
 const {profile}=useAccount(),navigate=useNavigate()
 return <div className="bg-[#F8F5EF] min-h-[75vh] text-[#071A32]">
 <div className="max-w-[1400px] mx-auto p-4 md:p-8">
 <div className="mb-7 flex justify-between items-center"><div><p className="text-[10px] tracking-[.3em] text-[#A17D4F]">LAKHNAVI LIBAAS / CUSTOMER ACCOUNT</p><h1 className="font-serif text-3xl mt-2">Welcome{profile.name?" "+profile.name.split(" ")[0]:" back"}</h1></div><button onClick={()=>navigate("/shop")} className="text-xs underline">Continue shopping</button></div>
 <div className="grid md:grid-cols-[250px_1fr] gap-6">
 <aside className="bg-[#071A32] text-white rounded-2xl p-5 h-fit"><p className="font-serif text-xl mb-5">My Account</p>{links.map(([name,url])=><NavLink end={url==="/account"} key={url} to={url} className={({isActive})=>"block rounded-lg px-3 py-3 text-sm mb-1 "+(isActive?"bg-[#D9BD91] text-[#071A32]":"text-white/75 hover:bg-white/10")}>{name}</NavLink>)}<button onClick={()=>{localStorage.removeItem("ll_customer_session");navigate("/login")}} className="mt-5 text-sm text-white/70">Sign out</button></aside>
 <main className="min-w-0"><Outlet/></main>
 </div></div></div>
}
