import {useEffect,useState} from 'react'
import {NavLink,Link,Outlet,useLocation} from 'react-router-dom'
import {Menu,X,ArrowUp,MessageCircle,Facebook} from 'lucide-react'
import b from '../data/business'
const links=[['/','Home'],['/about','About us'],['/cakes','Our cakes'],['/gallery','Gallery'],['/contact','Contact']]
const Logo=()=> <Link to="/" className="font-display text-2xl font-bold flex items-center gap-2">{b.logo&&<img src={b.logo} alt="" className="h-14"/>}{b.name}</Link>
export const Details=()=> <ul className="space-y-1">
  {b.phone&&<li><a href={`tel:${b.phone}`}>Call {b.phone}</a></li>}
  {b.whatsapp&&<li><a href={`https://wa.me/${b.whatsapp}`}>WhatsApp us</a></li>}
  {b.email&&<li><a href={`mailto:${b.email}`}>{b.email}</a></li>}
  {b.address&&<li>{b.address}</li>}{b.hours&&<li>Hours: {b.hours}</li>}
  <li><a className="underline" href={b.facebook}>Cake Bake on Facebook</a></li>
  {b.socials.map(s=><li key={s.url}><a href={s.url}>{s.label}</a></li>)}</ul>
export default function Layout(){
  const [open,setOpen]=useState(false); const {pathname}=useLocation()
  useEffect(()=>{setOpen(false);window.scrollTo(0,0)
    const t=links.find(l=>l[0]===pathname)?.[1] || (pathname==='/order'?'Order':'Cakes')
    document.title=`${t} | ${b.name} bakery`
    document.querySelector('meta[name=description]').content=`${t} at ${b.name}${b.address?', '+b.address:''}. Birthday, wedding and custom cakes.`},[pathname])
  return <>
    <header className="sticky top-0 z-20 bg-cream/95 border-b border-beige"><div className="wrap flex items-center justify-between py-3"><Logo/>
      <button className="md:hidden" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      <nav className={`${open?'flex':'hidden'} md:flex absolute md:static top-full inset-x-0 bg-cream p-5 md:p-0 flex-col md:flex-row md:items-center gap-5`}>
        {links.map(([to,l])=><NavLink key={to} to={to} className={({isActive})=>isActive?'text-berry font-bold':''}>{l}</NavLink>)}<Link to="/order" className="btn">Order now</Link></nav></div></header>
    <main><Outlet/></main>
    <div className="scallop"/>
    <footer className="bg-cocoa text-cream"><div className="sec grid gap-8 md:grid-cols-3"><div><Logo/><p>{b.intro}</p></div>
      <nav className="flex flex-col">{links.map(([to,l])=><Link key={to} to={to}>{l}</Link>)}</nav><Details/></div><p className="wrap pb-24 text-sm">© {new Date().getFullYear()} {b.name}</p></footer>
    <div className="fixed right-4 bottom-4 flex flex-col gap-3">
      <button aria-label="Back to top" className="btn !p-3 alt !bg-cream hover:!text-cocoa" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}><ArrowUp/></button>
      <a className="btn !p-3" href={b.whatsapp?`https://wa.me/${b.whatsapp}`:b.facebook} aria-label={b.whatsapp?'Chat on WhatsApp':'Visit Facebook page'}>{b.whatsapp?<MessageCircle/>:<Facebook/>}</a></div>
  </>
}
