'use client'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export { gsap, ScrollTrigger }

export const ease = {
  smooth: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
  spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  expo: 'cubic-bezier(0.19, 1, 0.22, 1)',
  power3: 'power3.out',
}

export function fadeUp(target: gsap.TweenTarget, options?: gsap.TweenVars) {
  return gsap.from(target, {
    opacity: 0,
    y: 50,
    duration: 0.9,
    ease: 'power3.out',
    ...options,
  })
}

export function staggerReveal(target: gsap.TweenTarget, options?: gsap.TweenVars) {
  return gsap.from(target, {
    opacity: 0,
    y: 40,
    duration: 0.8,
    stagger: 0.12,
    ease: 'power3.out',
    ...options,
  })
}

export function scrollReveal(
  trigger: Element | string,
  animation: gsap.TweenVars,
  scrollTriggerOptions?: ScrollTrigger.Vars,
) {
  return gsap.from(trigger, {
    ...animation,
    scrollTrigger: {
      trigger,
      start: 'top 80%',
      once: true,
      ...scrollTriggerOptions,
    },
  })
}

export const scrollDefaults: ScrollTrigger.Vars = {
  start: 'top 80%',
  end: 'bottom 20%',
  toggleActions: 'play none none reverse',
}
