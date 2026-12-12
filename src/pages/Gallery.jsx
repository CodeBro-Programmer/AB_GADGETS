import { useState } from 'react'
import { X } from 'lucide-react'
import gallery from '../data/gallery'
import SEO from '../components/SEO'
export default function Gallery() {
  const [selected, setSelected] = useState(null); const filters = ['All', ...new Set(gallery.map(x => x.category))]; const [active, setActive] = useState('All')
  const visible = gallery.filter(x => active === 'All' || x.category === active)
  return <main className="page-shell"><SEO title="Gadget & Smartphone Gallery" path="/gallery" description="Explore the AB_Gadgets visual gallery featuring smartphones, accessories, audio devices and modern technology."/><section className="page-hero compact-hero"><span className="section-kicker">/// THE VISUAL COLLECTION</span><h1>Moments <em>in tech.</em></h1><p>A closer look at the devices, details and experiences that inspire us.</p></section><section className="page-content"><div className="category-filters gallery-filters">{filters.map(f => <button key={f} className={active === f ? 'filter-chip active' : 'filter-chip'} onClick={() => setActive(f)}>{f}</button>)}</div><div className="full-gallery">{visible.map(item => <button className="gallery-full-tile" key={item.id} onClick={() => setSelected(item)}><img src={item.image} alt={item.title} loading="lazy"/><span>{item.category}</span><strong>{item.title}</strong></button>)}</div></section>{selected && <div className="lightbox" role="dialog" aria-modal="true" aria-label={selected.title} onClick={() => setSelected(null)}><button className="lightbox-close" aria-label="Close gallery image"><X/></button><img src={selected.image} alt={selected.title}/><strong>{selected.title}</strong></div>}</main>
}
