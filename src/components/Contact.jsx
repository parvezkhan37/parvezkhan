import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { profile } from '../data.js'
import Reveal from './Reveal.jsx'

export default function Contact() {
  const [status, setStatus] = useState('Copy email')
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('Email copied')
    } catch {
      setStatus('Copy failed')
    }
    setTimeout(() => setStatus('Copy email'), 2200)
  }

  return (
    <section id="contact" className="contact">
      <Reveal className="wrap contact-in" y={80}>
        <h2>Hiring for banking or payments? Let’s talk.</h2>
        <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
        <div className="actions">
          <a className="btn solid" href={`mailto:${profile.email}`}>Send an email</a>
          <button className="btn glass clear" onClick={copy} aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={status} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} transition={{ duration: 0.16 }}>
                {status}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
        <footer>
          <span>{profile.location}, India</span>
          <a href={profile.phoneHref}>{profile.phone}</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={profile.resume} download>Resume (PDF)</a>
        </footer>
      </Reveal>
    </section>
  )
}
