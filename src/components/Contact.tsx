import { useEffect, useRef, useState } from 'react'
import { Check, Copy, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/portfolio'
import { ExternalLink } from './ui'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const copyTimer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(copyTimer.current), [])

  async function handleCopyEmail() {
    let didCopy = false
    try {
      await navigator.clipboard.writeText(profile.email)
      didCopy = true
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = profile.email
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      didCopy = document.execCommand('copy')
      document.body.removeChild(textarea)
    }

    if (!didCopy) return
    setCopied(true)
    window.clearTimeout(copyTimer.current)
    copyTimer.current = window.setTimeout(() => setCopied(false), 2200)
  }

  return (
    <section id="contact" className="section shell contact-section" aria-labelledby="contact-title">
      <div className="contact-card reveal">
        <div className="contact-copy">
          <h2 id="contact-title">Get in touch.</h2>
          <p>I’m interested in software development roles and project collaborations.</p>
          <div className="contact-actions">
            <a className="button button-primary" href={`mailto:${profile.email}`}><Mail size={17} aria-hidden="true" /> Email me</a>
            <ExternalLink className="button button-secondary" href={profile.linkedin}><Linkedin size={17} aria-hidden="true" /> LinkedIn</ExternalLink>
          </div>
        </div>
        <div className="contact-email-box">
          <span className="contact-email-label">Direct email</span>
          <button
            type="button"
            className={copied ? 'contact-email-pill is-copied' : 'contact-email-pill'}
            onClick={handleCopyEmail}
            aria-label={copied ? 'Email address copied' : `Copy email address ${profile.email}`}
          >
            <span className="contact-email-text">{profile.email}</span>
            <span className="contact-copy-badge" aria-live="polite">
              {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
              {copied ? 'Copied' : 'Copy'}
            </span>
          </button>
        </div>
      </div>
    </section>
  )
}

