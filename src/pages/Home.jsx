import { Link } from 'react-router-dom'
import b from '../data/business'
import products from '../data/products'
import Card from '../components/Card'
import Art from '../components/Art'
const Row = ({ title, list }) => list.length > 0 && <section className="sec"><h2>{title}</h2><div className="grid3">{list.map(p => <Card key={p.id} p={p} />)}</div></section>
export default function Home() {
  return <>
    <section className="bg-blush"><div className="wrap py-16 grid md:grid-cols-2 gap-10 items-center"><div>
      <h1 className="text-5xl md:text-7xl font-bold leading-tight">Baked with love, made to celebrate.</h1><p className="text-lg my-6">{b.intro}</p>
      <div className="flex flex-wrap gap-3"><Link className="btn" to="/cakes">Explore our cakes</Link><Link className="btn alt" to="/contact">Contact us</Link></div></div>
      <Art src={b.heroImage} alt="Cake Bake celebration cake" className="h-80 md:h-[28rem] rounded-t-full border-8 border-cream" /></div></section>
    <Row title="Featured cake collections" list={products.slice(0, 3)} />
    <Row title="Best sellers" list={products.filter(p => p.bestSeller)} />
    <section className="bg-beige"><div className="sec"><h2>Why choose Cake Bake</h2><div className="grid3">
      {[['Made for your occasion', 'Tell us what you are celebrating.'], ['Your design', 'Share colours, a theme or a reference photo.'], ['Simple ordering', 'Send the details in one short form.']].map(([t, d]) => <div key={t}><h3 className="text-xl">{t}</h3><p>{d}</p></div>)}</div></div></section>
    {b.testimonials.length > 0 && <section className="sec"><h2>From our customers</h2><div className="grid3">{b.testimonials.map(t => <blockquote key={t.name} className="bg-white p-6 rounded-3xl">{t.quote}<footer className="font-bold">{t.name}</footer></blockquote>)}</div></section>}
    <section className="sec"><div className="reveal bg-berry text-white rounded-[2.5rem] p-10 text-center"><h2>Have a date coming up?</h2><Link className="btn !bg-cream !text-cocoa" to="/order">Start your order</Link></div></section>
  </>
}
