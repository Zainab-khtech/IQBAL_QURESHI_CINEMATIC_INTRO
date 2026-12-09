import gsap from 'gsap'
import { p } from './state'
import { T } from './animationConfig'

/** Builds ONE paused master timeline. Replay = restart() on this same instance. */
export function buildIntroTimeline(): gsap.core.Timeline {
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.inOut' } })
  tl.set(p, { idle: false }, 0)
  tl.fromTo('.bg-dots', { opacity: 0 }, { opacity: 1, duration: 1.5 }, 0)
  tl.fromTo('.light-sweep', { xPercent: -130, opacity: 0 }, { xPercent: 130, opacity: 1, duration: 2.2, ease: 'power1.inOut' }, 1.5)
  tl.to(p, { env: 1, duration: T.env[1], ease: 'power2.out' }, 0)
  tl.to(p, { a: 1, duration: 1.0, ease: 'back.out(1.5)' }, T.podium)
  tl.to(p, { b: 1, duration: 1.0, ease: 'back.out(1.5)' }, T.podium + 0.4)
  tl.to(p, { c: 1, duration: 1.0, ease: 'back.out(1.5)' }, T.podium + 0.8)
  tl.to(p, { part: 1, duration: T.particles[1], ease: 'power2.inOut' }, T.particles[0])
  tl.to(p, { logo: 1, duration: T.logo[1], ease: 'power3.out' }, T.logo[0])
  tl.to(p, { rings: 1, duration: T.rings[1], ease: 'power2.out' }, T.rings[0])
  tl.to(p, { icons: 1, duration: T.icons[1], ease: 'power2.out' }, T.icons[0])
  tl.to(p, { cam: 1, duration: T.camera[1], ease: 'power1.inOut' }, 0)
  tl.fromTo('.nl', { opacity: 0, y: 26 }, { opacity: 1, y: 0, stagger: 0.07, duration: 0.9, ease: 'power3.out' }, T.name)
  tl.fromTo('.name-sweep', { xPercent: -120 }, { xPercent: 120, duration: 1.3, ease: 'power1.inOut' }, T.name + 1.6)
  tl.fromTo('.replay-btn', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.8 }, 11)
  tl.set(p, { idle: true }, 13)
  return tl
}
