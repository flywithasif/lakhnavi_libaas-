import {Link} from "react-router-dom"
import {useAccount} from "../../context/AccountContext"
export default function Dashboard(){
 const {profile,addresses,tickets}=useAccount()
 const items=[["Edit profile","Update your personal information","/account/profile"],["Saved addresses","Manage delivery locations","/account/addresses"],["Order history","View your purchases","/account/orders"],["Track order","Check delivery progress","/account/track-order"],["Raise a ticket","Get help from customer support","/account/raise-ticket"],["Privacy & security","Manage account privacy","/account/privacy"]]
 return <div><section className="bg-[#071A32] text-white rounded-2xl p-7 md:p-10"><p className="text-[#D9BD91] text-xs tracking-widest">YOUR PERSONAL SPACE</p><h2 className="font-serif text-3xl mt-3">An elevated shopping experience.</h2><p className="text-white/60 text-sm mt-3">Manage your Lakhnavi Libaas account in one place.</p></section>
 <div className="grid sm:grid-cols-3 gap-3 my-6">{[["Profile",profile.name?"Completed":"Incomplete"],["Addresses",addresses.length],["Support tickets",tickets.length]].map(x=><div className="bg-white rounded-xl border p-5" key={x[0]}><p className="text-xs text-gray-500">{x[0]}</p><p className="font-serif text-2xl mt-2">{x[1]}</p></div>)}</div>
 <div className="grid sm:grid-cols-2 gap-3">{items.map(x=><Link to={x[2]} key={x[0]} className="bg-white border rounded-xl p-5 hover:border-[#A17D4F]"><h3 className="font-serif text-xl">{x[0]} ↗</h3><p className="text-xs text-gray-500 mt-2">{x[1]}</p></Link>)}</div></div>
}
