import gallery from '../data/gallery'
import { Link } from 'react-router-dom'
export default function GalleryPreview() {
  return <div className="gallery-grid">
    {gallery.slice(0,5).map(item => <Link className="gallery-tile" to="/gallery" key={item.id}>
      <img src={item.image} alt={item.title} loading="lazy"/>
      <span>{item.category}</span><h3>{item.title}</h3>
    </Link>)}
  </div>
}
