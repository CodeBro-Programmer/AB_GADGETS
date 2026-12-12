import { ShoppingBag, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
export default function ProductCard({ product }) {
  const { add } = useCart()
  return <article className="product-card"><Link className="product-image" to={`/product/${product.id}`}><img src={product.image} alt={product.name} loading="lazy"/><span>{product.tag}</span></Link><div className="product-meta"><small>{product.category}</small><Link to={`/product/${product.id}`}><h3>{product.name}</h3></Link><div className="product-bottom"><strong>{product.price}</strong><div className="product-actions"><button onClick={() => add(product)} aria-label={`Add ${product.name} to cart`}><ShoppingBag size={16}/></button><Link to={`/product/${product.id}`} aria-label={`View ${product.name}`}><ArrowUpRight size={18}/></Link></div></div></div></article>
}
