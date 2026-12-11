import { useEffect, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { ArrowDown, ArrowUpRight, FileText, Github, Linkedin } from 'lucide-react'
import { profile } from '../data/portfolio'
import { asset, resumeUrl } from '../utils/assets'
import { ExternalLink } from './ui'

export default function Hero() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [spins, setSpins] = useState(0)
  const [pulsing, setPulsing] = useState(false)
  const pulseTimer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(pulseTimer.current), [])

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'touch') return
    const rect = event.currentTarget.getBoundingClientRect()
    const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2
    const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2
    setTilt({ x: -ny * 10, y: nx * 10 })
  }

  function handleArtClick() {
    setSpins(count => count + 1)
    setPulsing(true)
    window.clearTimeout(pulseTimer.current)
    pulseTimer.current = window.setTimeout(() => setPulsing(false), 750)
  }

  return (
    <section className="hero shell" aria-labelledby="hero-title">
      <div className="hero-copy">
        <div className="hero-eyebrow-row">
          <p className="eyebrow"><span aria-hidden="true" /> Software Developer</p>
          <p className="availability-pill">
            <span className="status-dot" aria-hidden="true" />
            Open to SDE &amp; Full-Stack roles
          </p>
        </div>
        <h1 id="hero-title">Aniket<br />Shelke<span>.</span></h1>
        <p className="hero-description">
          I turn requirements into working software. I build features end to end, from data models and APIs to the interfaces people use.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">Explore projects <ArrowDown size={17} aria-hidden="true" /></a>
          <a className="button button-secondary" href={resumeUrl} target="_blank" rel="noreferrer">
            <FileText size={17} aria-hidden="true" /> Résumé <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
        <div className="hero-socials">
          <ExternalLink href={profile.github}><Github size={17} aria-hidden="true" /> GitHub</ExternalLink>
          <ExternalLink href={profile.linkedin}><Linkedin size={17} aria-hidden="true" /> LinkedIn</ExternalLink>
        </div>
      </div>
      <div
        className={pulsing ? 'hero-visual is-pulsing' : 'hero-visual'}
        aria-hidden="true"
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setTilt({ x: 0, y: 0 })}
        onClick={handleArtClick}
      >
        <div className="hero-grid" />
        <div
          className="hero-art-tilt"
          style={{ transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
        >
          <div className="hero-art-float">
            <img
              src={asset('media/ribbon.webp')}
              width="1120"
              height="1024"
              alt=""
              fetchPriority="high"
              style={{ transform: `rotate(${spins * 360}deg) scale(${pulsing ? 1.04 : 1})` }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

