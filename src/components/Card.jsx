import {Link} from 'react-router-dom'
import Art from './Art'
export default function Card({p}) {
  return <article className="reveal bg-white rounded-3xl overflow-hidden flex flex-col">
    <Link to={`/cakes/${p.id}`}><Art src={p.image} alt={p.name} className="aspect-square"/></Link>
    <div className="p-5 flex flex-col gap-2 grow"><h3 className="text-xl">{p.name}</h3><p>{p.description}</p>
    <p className="font-bold">{p.price || 'Price on request'}</p><p className="text-sm">Custom orders: ask us</p>
    <Link className="btn mt-auto" to={`/order?cake=${p.id}`}>Order now</Link></div></article>
}
