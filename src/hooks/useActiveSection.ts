import { useEffect, useState } from 'react'
import { sectionIds } from '../data/portfolio'

/**
 * Tracks which portfolio section is currently near the top of the viewport
 * so the sticky navigation bar can highlight the active section link.
 */
export function useActiveSection(): string {
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const sections = sectionIds
      .map(id => document.getElementById(id.slice(1)))
      .filter((el): el is HTMLElement => el !== null)

    if (!sections.length) return

    const updateActive = () => {
      if (window.scrollY < 160) {
        setActiveSection('')
        return
      }

      const marker = window.scrollY + window.innerHeight * 0.32
      let current = ''
      for (const section of sections) {
        if (section.offsetTop <= marker) current = `#${section.id}`
      }
      setActiveSection(current)
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [])

  return activeSection
}

