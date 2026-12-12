import { ArrowUpRight, Smartphone, Headphones, Watch, Plug, Laptop } from 'lucide-react'
import { Link } from 'react-router-dom'
const icons = { smartphone: Smartphone, headphones: Headphones, watch: Watch, plug: Plug, laptop: Laptop }
export default function CategoryCard({ item }) {
  const Icon = icons[item.icon] || Smartphone
  return <Link className="category-card" to={`/shop/${encodeURIComponent(item.title)}`}>
    <img src={item.image} alt={item.title} loading="lazy"/>
    <div className="category-shade"/>
    <div className="category-info"><Icon size={19}/><div><h3>{item.title}</h3><p>{item.subtitle}</p></div><ArrowUpRight className="category-arrow"/></div>
  </Link>
}
