import { motion } from 'motion/react'

export const spring = { duration: 1.1, ease: [0.16, 1, 0.3, 1] }

export default function Reveal({ as = 'div', delay = 0, y = 32, children, ...rest }) {
  const Tag = motion[as]
  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ ...spring, delay }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
