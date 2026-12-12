import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import gsap from 'gsap'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Gallery from './pages/Gallery'
import About from './pages/About'
import Contact from './pages/Contact'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import { CartProvider } from './context/CartContext'
import SEO from './components/SEO'
import './styles/pages.css'
import './animations/scrollAnimations'
function ScrollToTop() { const { pathname } = useLocation(); useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); const page = document.querySelector('.page-shell, main'); if (page) gsap.fromTo(page, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .55, ease: 'power2.out', clearProps: 'all' }) }, [pathname]); return null }
function NotFound() { return <main className="page-shell"><SEO title="Page Not Found" path="/404"/><div className="empty-state"><span className="section-kicker">404 / PAGE NOT FOUND</span><h1>That page is <em>off the grid.</em></h1><a className="button" href="/">Back to home</a></div></main> }
export default function App() {
  useEffect(() => { const lenis = new Lenis({ duration: 1.15, smoothWheel: true }); let raf; const tick = time => { lenis.raf(time); raf = requestAnimationFrame(tick) }; raf = requestAnimationFrame(tick); return () => { cancelAnimationFrame(raf); lenis.destroy() } }, [])
  return <CartProvider><ScrollToTop/><Navbar/><Routes><Route path="/" element={<Home/>}/><Route path="/shop" element={<Shop/>}/><Route path="/shop/:category" element={<Shop/>}/><Route path="/product/:id" element={<ProductDetails/>}/><Route path="/gallery" element={<Gallery/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/><Route path="/cart" element={<Cart/>}/><Route path="*" element={<NotFound/>}/></Routes><Footer/></CartProvider>
}
