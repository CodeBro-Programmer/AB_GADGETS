import { useEffect } from 'react'
import site from '../data/site'
const BASE = 'https://YOUR-DOMAIN-HERE'
export default function SEO({ title, description, path = '/', image = '/images/reference/homepage-concept.png', type = 'website', jsonLd, noindex = false }) {
  useEffect(() => {
    const fullTitle = title ? `${title} | AB_Gadgets` : 'AB_Gadgets | Phones, Accessories & Gadgets in Port Harcourt'
    const desc = description || 'Discover smartphones, phone accessories and quality gadgets at AB_Gadgets in Eliozu, Port Harcourt, Nigeria.'
    document.title = fullTitle
    const set = (key, value, attr = 'name') => {
      let node = document.head.querySelector(`meta[${attr}="${key}"]`)
      if (!node) { node = document.createElement('meta'); node.setAttribute(attr, key); document.head.appendChild(node) }
      node.setAttribute('content', value)
    }
    set('description', desc); set('robots', noindex ? 'noindex,nofollow' : 'index,follow,max-image-preview:large')
    set('og:type', type, 'property'); set('og:site_name', site.name, 'property'); set('og:title', fullTitle, 'property'); set('og:description', desc, 'property'); set('og:url', `${BASE}${path}`, 'property'); set('og:image', image.startsWith('http') ? image : `${BASE}${image}`, 'property')
    set('twitter:card', 'summary_large_image'); set('twitter:title', fullTitle); set('twitter:description', desc); set('twitter:image', image.startsWith('http') ? image : `${BASE}${image}`)
    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical) }
    canonical.href = `${BASE}${path}`
    let schema = document.head.querySelector('#page-jsonld')
    if (!schema) { schema = document.createElement('script'); schema.id = 'page-jsonld'; schema.type = 'application/ld+json'; document.head.appendChild(schema) }
    schema.textContent = JSON.stringify(jsonLd || { '@context': 'https://schema.org', '@type': 'WebPage', name: fullTitle, description: desc, url: `${BASE}${path}` })
  }, [title, description, path, image, type, jsonLd, noindex])
  return null
}
