import { useState } from 'react'
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { profile } from '../data.js'

const soft = { stiffness: 70, damping: 18 }

export default function BankCard() {
  const [flipped, setFlipped] = useState(false)
  const still = useReducedMotion()
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const rotateY = useSpring(useTransform(px, [0, 1], [-14, 14]), soft)
  const rotateX = useSpring(useTransform(py, [0, 1], [10, -10]), soft)
  const gx = useTransform(px, (v) => v * 100)
  const gy = useTransform(py, (v) => v * 100)
  const glare = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, rgba(234,211,160,.34), rgba(234,211,160,.07) 38%, transparent 64%)`

  const move = (e) => {
    if (still || e.pointerType === 'touch') return
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width)
    py.set((e.clientY - r.top) / r.height)
  }
  const leave = () => { px.set(0.5); py.set(0.5) }

  return (
    <div className="card-stage" onPointerMove={move} onPointerLeave={leave}>
      <motion.div
        className="card-enter"
        initial={{ opacity: 0, y: 120, rotate: 14, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, rotate: -8, scale: 1 }}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
      >
        <motion.div className="card-tilt" style={{ rotateX, rotateY }}>
          <div className="card-ghost" aria-hidden="true" />
          <motion.button
            type="button"
            className="card"
            aria-label={flipped ? 'Show the front of the card' : 'Flip the card to see contact details'}
            onClick={() => setFlipped(!flipped)}
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ type: 'spring', stiffness: 50, damping: 14 }}
          >
            <span className="face front">
              <span className="card-row"><b>Java Full Stack</b><Contactless /></span>
              <Chip />
              <span className="card-stack">Spring Boot&ensp;Angular&ensp;React</span>
              <span className="card-row bottom">
                <span className="card-name">{profile.name.join(' ')}</span>
                <span className="card-since"><small>Since</small>09/24</span>
              </span>
              <motion.span className="glare" style={{ background: glare }} />
              <span className="sweep" />
            </span>
            <span className="face back">
              <span className="stripe" />
              <span className="card-details">
                <span>{profile.email}</span>
                <span>{profile.phone}</span>
                <span>github.com/parvezkhan37</span>
                <span>{profile.location}</span>
              </span>
              <span className="sweep" />
            </span>
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  )
}

const Chip = () => (
  <svg className="chip" viewBox="0 0 56 42" aria-hidden="true">
    <defs>
      <linearGradient id="chip" x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#ffffff" /><stop offset=".5" stopColor="#dedbd3" /><stop offset="1" stopColor="#a19c90" />
      </linearGradient>
    </defs>
    <rect width="56" height="42" rx="8" fill="url(#chip)" />
    <path d="M0 14h18v14H0M56 14H38v14h18M18 0v42M38 0v42" fill="none" stroke="#3a352b" strokeOpacity=".55" strokeWidth="1.5" />
  </svg>
)

const Contactless = () => (
  <svg className="contactless" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
    <path d="M6 9a6 6 0 0 1 0 6M10 6.5a10 10 0 0 1 0 11M14 4a14 14 0 0 1 0 16" />
  </svg>
)
