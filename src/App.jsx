import { useEffect } from 'react'
import { MotionConfig, motion, useScroll, useSpring } from 'motion/react'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import ThreadRace from './components/ThreadRace.jsx'
import Projects from './components/Projects.jsx'
import Experience from './components/Experience.jsx'
import Skills from './components/Skills.jsx'
import Contact from './components/Contact.jsx'

// One listener moves the light on whichever glass surface is under the pointer.
function usePointerGlare() {
  useEffect(() => {
    const move = (e) => {
      const el = e.target.closest?.('.glass')
      if (!el) return
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${e.clientX - r.left}px`)
      el.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])
}

export default function App() {
  usePointerGlare()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28 })

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main">Skip to content</a>
      <motion.div className="progress" style={{ scaleX }} aria-hidden="true" />
      <div className="backdrop" aria-hidden="true"><i /><i /><i /></div>
      <Nav />
      <main id="main">
        <Hero />
        <ThreadRace />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
    </MotionConfig>
  )
}
