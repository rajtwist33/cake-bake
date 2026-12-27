import { useRef, useState } from 'react'
import b from '../data/business'
import products from '../data/products'
import Art from '../components/Art'
import OrderForm from '../components/OrderForm'
import { Details } from '../components/Layout'
export function About() {
  return <section className="sec max-w-3xl space-y-8"><h1 className="text-4xl">About Cake Bake</h1>
    {[['Our story', b.story], ['Our mission', b.mission], ['Our vision', b.vision], ['Quality and freshness', 'Ask us how and when your cake will be prepared. We are happy to talk through ingredients and allergies.'], ['What makes us special', 'Cakes planned around your occasion, design and message.']].map(([t, d]) => <div key={t}><h2 className="!mb-2">{t}</h2><p>{d}</p></div>)}</section>
}
export function Gallery() {
  const ref = useRef(); const [i, setI] = useState(0)
  const items = products.map(p => ({ src: p.image, alt: p.name })) // add more {src,alt} entries here
  const go = n => setI((n + items.length) % items.length)
  return <section className="sec"><h1 className="text-4xl mb-6">Gallery</h1><div className="grid3">{items.map((g, n) => <button key={n} aria-label={`Enlarge ${g.alt}`} onClick={() => { setI(n); ref.current.showModal() }}><Art {...g} className="aspect-square rounded-3xl" /></button>)}</div>
    <dialog ref={ref} onKeyDown={e => { if (e.key === 'ArrowRight') go(i + 1); if (e.key === 'ArrowLeft') go(i - 1) }} className="w-[92vw] max-w-2xl rounded-3xl p-4 backdrop:bg-cocoa/90">
      <Art key={i} {...items[i]} className="aspect-square max-h-[65vh] !object-contain" /><p className="text-center my-2">{items[i].alt}</p><div className="flex justify-between"><button className="btn alt" onClick={() => go(i - 1)}>Previous</button><button className="btn" onClick={() => ref.current.close()}>Close</button><button className="btn alt" onClick={() => go(i + 1)}>Next</button></div></dialog></section>
}
export function Contact() {
  return <section className="sec grid md:grid-cols-2 gap-10"><div><h1 className="text-4xl mb-6">Contact us</h1><Details />
    {b.address && <iframe title="Map" loading="lazy" className="w-full h-72 mt-6 rounded-3xl" src={`https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d602.3407645801789!2d87.28956604814798!3d26.498633030930097!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2snp!4v1798363373672!5m2!1sen!2snp`} />}</div><OrderForm contact /></section>
}
