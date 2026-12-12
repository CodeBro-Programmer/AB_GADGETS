# AB_Gadgets — Premium Multi-page React Website

A dark, premium storefront concept for AB_Gadgets, styled around the supplied black, electric-blue and silver logo.

## Stack
- React 18 + Vite
- React Router for separate pages
- Three.js + React Three Fiber for the procedural 3D phone
- GSAP + ScrollTrigger for scroll animation
- Lenis for smooth scrolling
- Lucide React icons

## Run locally
1. Install Node.js LTS.
2. Open this folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev`.

## Pages
- `/` — cinematic homepage with 3D phone showcase
- `/shop` — searchable and filterable product catalogue
- `/shop/:category` — category-filtered catalogue route
- `/product/:id` — product detail page
- `/gallery` — filterable image gallery with lightbox
- `/about` — brand story and values
- `/contact` — store contact details and embedded map
- `/cart` — browser-persisted cart

## Edit the content
- `src/data/site.js` — address, official phone, WhatsApp, email and social links
- `src/data/products.js` — products, image URLs, categories and prices
- `src/data/categories.js` — homepage categories
- `src/data/gallery.js` — gallery images and captions

## Before publishing
1. Replace sample products, prices and stock with real inventory.
2. Add the store's official phone/WhatsApp number, email, opening hours and social profiles.
3. Replace `YOUR-DOMAIN-HERE` in `src/components/SEO.jsx`, `public/robots.txt` and `public/sitemap.xml` with the final domain.
4. Use server-side rendering or prerendering for production SEO. The current Vite SPA updates page metadata client-side; prerendering ensures each route is delivered with its own metadata to crawlers that do not execute JavaScript.
5. Configure SPA route rewrites on the hosting provider so direct visits to `/shop`, `/about`, etc. return `index.html`.
6. Connect real checkout/order processing before accepting online payments. The cart currently stores selections locally and the enquiry flow is not a payment checkout.

The phone model is procedural Three.js and does not require an external 3D model file.
