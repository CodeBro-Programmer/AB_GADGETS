import { useState } from 'react'
import {
  X,
  Play,
  Image as ImageIcon,
  Video
} from 'lucide-react'

import gallery from '../data/gallery'
import productVideos from '../data/productVideos'
import SEO from '../components/SEO'

export default function Gallery() {
  const [selected, setSelected] = useState(null)
  const [active, setActive] = useState('All')

  // Combine photos and videos into one collection.
  const media = [
    ...gallery.map(item => ({
      ...item,
      type: 'image'
    })),

    ...productVideos.map(item => ({
      ...item,
      type: 'video'
    }))
  ]

  // Build filters from available categories.
  const filters = [
    'All',
    ...new Set(media.map(item => item.category))
  ]

  const visible = media.filter(item =>
    active === 'All' || item.category === active
  )

  return (
    <main className="page-shell">

      <SEO
        title="Gadget & Smartphone Gallery"
        path="/gallery"
        description="Explore the AB_Gadgets visual gallery featuring smartphones, accessories, audio devices, videos and modern technology."
      />

      <section className="page-hero compact-hero">
        <span className="section-kicker">
          /// THE VISUAL COLLECTION
        </span>

        <h1>
          Moments <em>in tech.</em>
        </h1>

        <p>
          A closer look at the devices, details and experiences that inspire us.
        </p>
      </section>

      <section className="page-content">

        {/* CATEGORY FILTERS */}
        <div className="category-filters gallery-filters">

          {filters.map(filter => (
            <button
              key={filter}
              className={
                active === filter
                  ? 'filter-chip active'
                  : 'filter-chip'
              }
              onClick={() => setActive(filter)}
            >
              {filter}
            </button>
          ))}

        </div>

        {/* MEDIA GALLERY */}
        <div className="full-gallery">

          {visible.map(item => (

            <button
              className={`gallery-full-tile ${item.type === 'video' ? 'video-tile' : ''}`}
              key={`${item.type}-${item.id}`}
              onClick={() => setSelected(item)}
            >

              <img
                src={item.type === 'video' ? item.thumbnail : item.image}
                alt={item.title}
                loading="lazy"
              />

              {item.type === 'video' && (
                <span className="gallery-video-play">
                  <Play size={22} fill="currentColor" />
                </span>
              )}

              <span className="gallery-media-type">
                {item.type === 'video' ? (
                  <>
                    <Video size={13} /> Video
                  </>
                ) : (
                  <>
                    <ImageIcon size={13} /> Photo
                  </>
                )}
              </span>

              <span>{item.category}</span>

              <strong>{item.title}</strong>

            </button>

          ))}

        </div>

        {visible.length === 0 && (
          <div className="empty-state">
            <h2>No media found.</h2>
            <p>Try selecting another category.</p>
          </div>
        )}

      </section>

      {/* IMAGE / VIDEO LIGHTBOX */}
      {selected && (

        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
        >

          <button
            className="lightbox-close"
            aria-label="Close gallery"
            onClick={() => setSelected(null)}
          >
            <X />
          </button>

          {selected.type === 'video' ? (

            <video
              src={selected.video}
              controls
              autoPlay
              playsInline
              onClick={event => event.stopPropagation()}
            />

          ) : (

            <img
              src={selected.image}
              alt={selected.title}
              onClick={event => event.stopPropagation()}
            />

          )}

          <strong>{selected.title}</strong>

        </div>

      )}

    </main>
  )
}