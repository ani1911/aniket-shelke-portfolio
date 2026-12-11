import { useEffect } from 'react'

/**
 * Progressively reveals `.reveal` elements as they enter the viewport.
 * Honors `prefers-reduced-motion` and reveals above-the-fold items immediately.
 */
export function useScrollReveal(): void {
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>('.reveal'))
    if (!targets.length) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      targets.forEach(el => el.classList.add('is-visible'))
      return
    }

    document.documentElement.classList.add('reveal-ready')

    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' },
    )

    for (const el of targets) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.96) {
        el.classList.add('is-visible')
      } else {
        observer.observe(el)
      }
    }

    return () => {
      observer.disconnect()
      document.documentElement.classList.remove('reveal-ready')
    }
  }, [])
}

