import ReactDOM from 'react-dom/client'
import { HashRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import { Menu, Product, Order } from './pages/Shop'
import { About, Gallery, Contact } from './pages/Info'
import './index.css'
ReactDOM.createRoot(document.getElementById('root')).render(<HashRouter><Routes><Route element={<Layout />}>
  <Route index element={<Home />} /><Route path="about" element={<About />} /><Route path="cakes" element={<Menu />} /><Route path="cakes/:id" element={<Product />} />
  <Route path="gallery" element={<Gallery />} /><Route path="contact" element={<Contact />} /><Route path="order" element={<Order />} /><Route path="*" element={<Home />} />
</Route></Routes></HashRouter>)
