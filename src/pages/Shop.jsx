import {useState} from 'react'
import {useParams,useSearchParams,Link} from 'react-router-dom'
import products from '../data/products'
import Card from '../components/Card'
import Art from '../components/Art'
import OrderForm from '../components/OrderForm'
import send from '../components/send'
export function Menu(){const [c,setC]=useState('All')
  return <section className="sec"><h1 className="text-4xl mb-6">Our cakes</h1>
    <div className="flex flex-wrap gap-2 mb-8">{['All',...new Set(products.map(p=>p.category))].map(x=><button key={x} aria-pressed={x===c} onClick={()=>setC(x)} className={x===c?'btn':'btn alt'}>{x}</button>)}</div>
    <div className="grid3">{products.filter(p=>c==='All'||p.category===c).map(p=><Card key={p.id} p={p}/>)}</div></section>}
export function Product(){const p=products.find(x=>x.id===useParams().id); const [note,setNote]=useState('')
  if(!p) return <section className="sec"><h1>We could not find that cake.</h1><Link to="/cakes">See all cakes</Link></section>
  return <section className="sec grid md:grid-cols-2 gap-10"><Art src={p.image} alt={p.name} className="aspect-square self-start rounded-3xl"/><div className="space-y-4">
    <h1 className="text-4xl">{p.name}</h1><p>{p.description}</p><p className="font-bold">{p.price||'Price on request'}</p>
    <p>{p.sizes.length?`Sizes: ${p.sizes.join(', ')}`:'Ask us about sizes.'}</p><p>Tell us your flavour, design and message, and we will confirm what is possible.</p>
    <div className="flex flex-wrap gap-3"><button className="btn" onClick={()=>setNote(send(`Hello Cake Bake, I am interested in the ${p.name}. Please share sizes and price.`))}>Ask on WhatsApp or Facebook</button><Link className="btn alt" to={`/order?cake=${p.id}`}>Fill in order form</Link></div><p role="status">{note}</p></div></section>}
export function Order(){const [q]=useSearchParams(); const p=products.find(x=>x.id===q.get('cake'))
  return <section className="sec"><h1 className="text-4xl mb-6">Order a cake</h1><OrderForm key={p?.id} cake={p?.name}/></section>}
