import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X, ShoppingBag, Search } from 'lucide-react'
import { useCart } from '../context/CartContext'
export default function Navbar() {
  const [open, setOpen] = useState(false); const { count } = useCart()
  const links = [['Home','/'],['Shop','/shop'],['Gallery','/gallery'],['About','/about'],['Contact','/contact']]
  return <header className="site-header"><div className="nav-wrap">
    <Link to="/" className="brand" aria-label="AB Gadgets home"><img className="brand-logo" src="/images/ab-gadgets-logo.jpg" alt="AB_Gadgets"/></Link>
    <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">{links.map(([label, href]) => <NavLink key={label} to={href} end={href === '/'} onClick={() => setOpen(false)}>{label}</NavLink>)}</nav>
    <div className="nav-actions"><Link className="icon-button" to="/shop" aria-label="Search products"><Search size={19}/></Link><Link className="cart-button" to="/cart" aria-label={`Cart, ${count} items`}><ShoppingBag size={18}/><span>{count}</span></Link><Link className="button button-small" to="/shop">Shop Now <span>↗</span></Link></div>
    <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
  </div></header>
}
