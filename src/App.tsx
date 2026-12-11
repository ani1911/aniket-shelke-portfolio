import { useEffect } from 'react'
import { ArrowRight } from 'lucide-react'
import About from './components/About'
import Contact from './components/Contact'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Technologies from './components/Technologies'
import { useActiveSection } from './hooks/useActiveSection'
import { useScrollReveal } from './hooks/useScrollReveal'

export default function App() {
  const activeSection = useActiveSection()
  useScrollReveal()

  useEffect(() => {
    const fragment = window.location.hash
    if (!fragment || window.scrollY !== 0) return

    // The browser can process the URL fragment before React renders its target.
    void document.fonts.ready.then(() => {
      if (window.location.hash !== fragment || window.scrollY !== 0) return
      document.getElementById(fragment.slice(1))?.scrollIntoView({ behavior: 'instant' })
    })
  }, [])

  return (
    <div id="top">
      <a className="skip-link" href="#main">Skip to content <ArrowRight size={16} aria-hidden="true" /></a>
      <Header activeSection={activeSection} />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Projects />
        <Experience />
        <Technologies />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
