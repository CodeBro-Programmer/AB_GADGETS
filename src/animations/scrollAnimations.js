import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

export function initScrollAnimations() {
  const ctx = gsap.context(() => {
    gsap.utils.toArray('[data-reveal]').forEach((element) => {
      gsap.fromTo(element, { y: 38, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.85, ease: 'power3.out',
        scrollTrigger: { trigger: element, start: 'top 88%', once: true }
      })
    })
    gsap.utils.toArray('[data-parallax]').forEach((element) => {
      gsap.to(element, { yPercent: -12, ease: 'none',
        scrollTrigger: { trigger: element, start: 'top bottom', end: 'bottom top', scrub: true }
      })
    })
  })
  return () => ctx.revert()
}
