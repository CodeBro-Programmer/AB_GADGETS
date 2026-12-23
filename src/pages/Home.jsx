import { useEffect, useState } from 'react'
import {
  ArrowRight,
  Play,
  ShieldCheck,
  Headphones,
  CreditCard,
  Zap,
  X
} from 'lucide-react'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import categories from '../data/categories'
import products from '../data/products'
import site from '../data/site'

import PhoneScene from '../components/PhoneScene'
import CategoryCard from '../components/CategoryCard'
import GalleryPreview from '../components/GalleryPreview'
import ProductCard from '../components/ProductCard'
import LocationMap from '../components/LocationMap'

import { initScrollAnimations } from '../animations/scrollAnimations'
import SEO from '../components/SEO'

gsap.registerPlugin(ScrollTrigger)

const featuredVideos = [
  {
    id: 1,
    title: 'Discover the latest smartphones',
    category: 'SMARTPHONES',
    video: '/videos/video1.mp4',
    poster: '/images/smartphones.jpg'
  },
  {
    id: 2,
    title: 'Technology in every detail',
    category: 'GADGET SHOWCASE',
    video: '/videos/video2.mp4',
    poster: '/images/gadgets.jpg'
  },
  {
    id: 3,
    title: 'Explore our premium collection',
    category: 'FEATURED COLLECTION',
    video: '/videos/video3.mp4',
    poster: '/images/premium-collections.jpg'
  }
]

export default function Home() {
  const [activeVideo, setActiveVideo] = useState(null)

  useEffect(() => {
    const cleanup = initScrollAnimations()
    return cleanup
  }, [])

  useEffect(() => {
    if (!activeVideo) return

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setActiveVideo(null)
      }
    }

    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [activeVideo])

  return (
    <main>
      <SEO
        title="Smartphones, Accessories & Quality Gadgets in Port Harcourt"
        path="/"
        description="Shop smartphones, phone accessories, audio devices and quality gadgets at AB_Gadgets, No. 10 Farm Road, Eliozu, Port Harcourt, Rivers State, Nigeria."
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'ElectronicsStore',
          name: 'AB_Gadgets',
          description: 'Smartphones, phone accessories and quality electronic gadgets in Eliozu, Port Harcourt.',
          slogan: 'Nothing but quality over here',
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'No. 10 Farm Road, Eliozu',
            addressLocality: 'Port Harcourt',
            addressRegion: 'Rivers State',
            addressCountry: 'NG'
          },
          areaServed: {
            '@type': 'City',
            name: 'Port Harcourt'
          }
        }}
      />

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-noise" />

        <div className="hero-copy">
          <span className="eyebrow">
            <i /> Premium tech. Better living. <b>///</b>
          </span>

          <h1>
            BEYOND THE
            <br />
            <em>ORDINARY.</em>
          </h1>

          <p>
            Discover next-generation smartphones, smart gadgets and more
            — all in one place.
          </p>

          <div className="hero-actions">
            <a className="button" href="/shop">
              Shop Now <ArrowRight size={17} />
            </a>

            <a className="button button-outline" href="#showcase">
              <Play size={16} /> Explore More
            </a>
          </div>

          <div className="hero-count">
            <b>01</b>
            <span />
            <span>02</span>
            <span>03</span>
          </div>
        </div>

        <div className="hero-visual">
          <PhoneScene />

          <div className="hero-product-caption">
            <span>01 / FEATURED DEVICE</span>
            <strong>Technology, reimagined.</strong>
          </div>
        </div>

        <a className="scroll-cue" href="#showcase">
          <span /> Scroll to explore
        </a>

        <div className="hero-bottom-line" />
      </section>

      {/* TRUST STRIP */}
      <section className="trust-strip" data-reveal>
        <div>
          <ShieldCheck />
          <span>
            <b>Trusted quality</b>
            <small>Products you can count on</small>
          </span>
        </div>

        <div>
          <Zap />
          <span>
            <b>Fast delivery</b>
            <small>Across Nigeria</small>
          </span>
        </div>

        <div>
          <Headphones />
          <span>
            <b>Dedicated support</b>
            <small>Here when you need us</small>
          </span>
        </div>

        <div>
          <CreditCard />
          <span>
            <b>Flexible payment</b>
            <small>Convenient checkout options</small>
          </span>
        </div>
      </section>

      {/* SHOWCASE */}
      <section className="showcase section-pad" id="showcase">
        <div className="showcase-copy" data-reveal>
          <span className="section-kicker">/// THE NEXT GENERATION</span>

          <h2>
            Innovation
            <br />
            <em>in motion.</em>
          </h2>

          <p>
            Thoughtful technology. Standout design. Gadgets that keep
            you one step ahead.
          </p>

          <a className="text-link" href="/shop">
            Discover our products <ArrowRight size={16} />
          </a>
        </div>

        <div className="showcase-visual" data-parallax>
          <div className="showcase-ring" />

          <div className="showcase-phone">
            <PhoneScene />
          </div>

          <span className="rotation-label">
            360° <small>SCROLL TO ROTATE</small>
          </span>
        </div>

        <div className="showcase-note">
          <span>01</span>
          <p>
            Explore a world of
            <br />
            connected possibilities.
          </p>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="categories-section section-pad" id="categories">
        <div className="section-heading" data-reveal>
          <div>
            <span className="section-kicker">/// EXPLORE OUR RANGE</span>

            <h2>
              Shop by <em>category.</em>
            </h2>
          </div>

          <a className="text-link" href="/shop">
            View all categories <ArrowRight size={16} />
          </a>
        </div>

        <div className="category-grid">
          {categories.slice(0, 5).map(item => (
            <CategoryCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="gallery-section section-pad" id="gallery">
        <div className="section-heading" data-reveal>
          <div>
            <span className="section-kicker">/// A CLOSER LOOK</span>

            <h2>
              Moments <em>in tech.</em>
            </h2>

            <p>
              A glimpse into the gadgets, details and experiences we love.
            </p>
          </div>

          <a className="text-link" href="/gallery">
            View full gallery <ArrowRight size={16} />
          </a>
        </div>

        <GalleryPreview limit={4} />
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="products-section section-pad" id="products">
        <div className="section-heading" data-reveal>
          <div>
            <span className="section-kicker">/// HANDPICKED FOR YOU</span>

            <h2>
              Featured <em>gadgets.</em>
            </h2>

            <p>
              Explore a few favourites from our collection.
            </p>
          </div>

          <a className="text-link" href="/shop">
            View all products <ArrowRight size={16} />
          </a>
        </div>

        <div className="products-grid">
          {products.slice(0, 4).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* VIDEO SHOWCASE */}
      <section className="video-showcase-section section-pad" id="videos">
        <div className="section-heading" data-reveal>
          <div>
            <span className="section-kicker">/// EXPERIENCE THE DIFFERENCE</span>

            <h2>
              The gadget <em>experience.</em>
            </h2>

            <p>
              Take a closer look at our products, their details
              and the technology behind them.
            </p>
          </div>

          <a className="text-link" href="/gallery">
            Explore all videos <ArrowRight size={16} />
          </a>
        </div>

        <div className="video-showcase-grid">
          {featuredVideos.map(video => (
            <button
              className="video-showcase-card"
              key={video.id}
              onClick={() => setActiveVideo(video)}
              aria-label={`Play ${video.title}`}
            >
              <div className="video-showcase-thumbnail">
                <img
                  src={video.poster}
                  alt={video.title}
                  loading="lazy"
                />

                <span className="video-play-button">
                  <Play size={23} fill="currentColor" />
                </span>

                <span className="video-category">
                  {video.category}
                </span>
              </div>

              <div className="video-showcase-info">
                <h3>{video.title}</h3>

                <span>
                  WATCH VIDEO <ArrowRight size={14} />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* VIDEO PLAYER MODAL */}
      {activeVideo && (
        <div
          className="video-modal"
          onClick={() => setActiveVideo(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
        >
          <div
            className="video-modal-content"
            onClick={e => e.stopPropagation()}
          >
            <button
              className="video-modal-close"
              onClick={() => setActiveVideo(null)}
              aria-label="Close video"
            >
              <X size={23} />
            </button>

            <video
              key={activeVideo.video}
              src={activeVideo.video}
              controls
              autoPlay
              playsInline
            >
              Your browser does not support video playback.
            </video>

            <div className="video-modal-caption">
              {activeVideo.title}
            </div>
          </div>
        </div>
      )}

      {/* ABOUT */}
      <section className="about-section section-pad" id="about">
        <div className="about-visual" data-reveal>
          <div className="about-image" />

          <div className="about-stamp">
            <span>AB</span>

            <small>
              GADGETS
              <br />
              QUALITY FIRST
            </small>
          </div>
        </div>

        <div className="about-copy" data-reveal>
          <span className="section-kicker">/// ABOUT AB_GADGETS</span>

          <h2>
            More than
            <br />
            <em>a store.</em>
          </h2>

          <p>
            We're here for people who appreciate useful technology,
            thoughtful design and quality gadgets. Discover your next
            favourite device with AB_Gadgets.
          </p>

          <a className="button button-outline" href="/contact">
            Get in touch <ArrowRight size={16} />
          </a>
        </div>
      </section>

      {/* LOCATION */}
      <section className="location-section section-pad">
        <div className="section-heading" data-reveal>
          <div>
            <span className="section-kicker">/// COME SAY HELLO</span>

            <h2>
              Find our <em>store.</em>
            </h2>

            <p>
              Visit us at our Eliozu location in Port Harcourt.
            </p>
          </div>
        </div>

        <div className="location-grid">
          <div className="location-details">
            <span className="location-icon">
              <MapPinIcon />
            </span>

            <h3>AB_Gadgets</h3>

            <p>{site.address}</p>

            <a
              className="button"
              target="_blank"
              rel="noreferrer"
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`}
            >
              Get directions <ArrowRight size={16} />
            </a>
          </div>

          <LocationMap />
        </div>
      </section>
    </main>
  )
}

function MapPinIcon() {
  return <span>⌖</span>
}
