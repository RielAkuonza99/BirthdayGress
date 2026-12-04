import { motion, useReducedMotion } from 'motion/react'

const tags = { div: motion.div, section: motion.section, li: motion.li, p: motion.p, span: motion.span }

/**
 * Small scroll-reveal wrapper. Respects prefers-reduced-motion and only
 * animates the first time an element enters the viewport.
 */
export default function Reveal({
  children,
  className = '',
  delay = 0,
  y = 26,
  as = 'div',
  once = true,
  amount = 0.2
}) {
  const reduce = useReducedMotion()
  const Tag = tags[as] || motion.div
  if (reduce) return <Tag className={className}>{children}</Tag>
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  )
}
