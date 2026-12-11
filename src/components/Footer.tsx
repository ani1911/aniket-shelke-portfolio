import { ArrowUp, Github, Linkedin } from 'lucide-react'
import { profile } from '../data/portfolio'
import { ExternalLink } from './ui'

export default function Footer() {
  return (
    <footer className="site-footer shell">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <div className="footer-links">
        <ExternalLink href={profile.github} label="GitHub profile"><Github size={18} aria-hidden="true" /></ExternalLink>
        <ExternalLink href={profile.linkedin} label="LinkedIn profile"><Linkedin size={18} aria-hidden="true" /></ExternalLink>
        <a className="text-link" href="#top">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
      </div>
    </footer>
  )
}

