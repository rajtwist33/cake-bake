import {useState} from 'react'
import products from '../data/products'
import send from './send'
export default function OrderForm({cake='', contact=false}) {
  const [note, setNote] = useState('')
  const today = new Date().toLocaleDateString('en-CA')
  const submit = e => { e.preventDefault()
    const lines = [...new FormData(e.target)].filter(([,v])=>v).map(([k,v])=>`${k}: ${v}`)
    setNote(send(`Hello Cake Bake, ${contact?'I have a question':'I would like to order'}.\n${lines.join('\n')}`)) }
  const F = (label, props={}) => <label className="block font-bold">{label}<input name={label} className="field font-normal" {...props}/></label>
  return <form onSubmit={submit} className="space-y-4 max-w-xl">
    {F('Name',{required:true})}{F('Phone',{required:true,type:'tel'})}
    {contact ? F('Email',{type:'email'}) : <>
      <label className="block font-bold">Cake<select name="Cake" defaultValue={cake} required className="field font-normal"><option value="">Choose a cake</option>{products.map(p=><option key={p.id} value={p.name}>{p.name}</option>)}</select></label>
      {F('Size',{placeholder:'e.g. 1 pound, or number of guests'})}{F('Delivery date',{type:'date',min:today,required:true})}</>}
    <label className="block font-bold">{contact?'Message':'Design or message on the cake'}<textarea name="Message" rows="4" required={contact} className="field font-normal"/></label>
    <button className="btn">{contact?'Send message':'Send order inquiry'}</button><p role="status">{note}</p></form>
}
