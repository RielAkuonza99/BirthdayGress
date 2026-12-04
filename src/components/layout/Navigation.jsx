import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { Heart, Menu, X } from 'lucide-react'
import { sections } from '../../data/sections'

export default function Navigation() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('opening')
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001
  })

  // Track the section closest to the reading position.
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      if (window.scrollY < 240) {
        setActive('opening')
        return
      }
      const marker = window.scrollY + window.innerHeight * 0.32
      let current = 'opening'
      for (const section of sections) {
        const element = document.getElementById(section.id)
        if (!element) continue
        const top = element.getBoundingClientRect().top + window.scrollY
        if (top <= marker) current = section.id
      }
      setActive(current)
    }
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  // Close the mobile menu with Escape and lock the page while it is open.
  useEffect(() => {
    if (!open) return
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const go = (id) => {
    setOpen(false)
    const behavior = reduce ? 'auto' : 'smooth'
    if (id === 'opening') {
      window.scrollTo({ top: 0, behavior })
      return
    }
    const element = document.getElementById(id)
    if (!element) return
    const top = element.getBoundingClientRect().top + window.scrollY - 76
    window.scrollTo({ top, behavior })
  }

  return (
    <>
      <motion.div
        className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-matcha via-berry to-forest"
        style={{ scaleX: progress }}
        aria-hidden="true"
      />

      {/* Desktop navigation */}
      <nav
        aria-label="Section navigation"
        className="fixed left-1/2 top-3 z-40 hidden -translate-x-1/2 items-center gap-1 rounded-full border border-forest/10 bg-cream/95 p-1.5 shadow-soft backdrop-blur-sm md:flex"
      >
        <button
          type="button"
          onClick={() => go('opening')}
          className="grid h-9 w-9 place-items-center rounded-full bg-berry text-forest transition hover:bg-berry-deep"
          aria-label="Back to the beginning"
        >
          <Heart size={16} fill="currentColor" strokeWidth={0} />
        </button>

        {sections.map((section) => {
          const isActive = active === section.id
          return (
            <button
              key={section.id}
              type="button"
              onClick={() => go(section.id)}
              aria-current={isActive ? 'true' : undefined}
              className={`min-h-[38px] rounded-full px-3 font-label text-[0.72rem] font-semibold tracking-wide transition ${
                isActive
                  ? 'bg-forest text-cream shadow-soft'
                  : 'text-forest/65 hover:bg-pistachio/60 hover:text-forest'
              }`}
            >
              <span className="xl:hidden">{section.short}</span>
              <span className="hidden xl:inline">{section.label}</span>
            </button>
          )
        })}
      </nav>

      {/* Mobile menu trigger */}
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        className="btn btn-cream btn-icon fixed right-3 top-3 z-[70] shadow-lift md:hidden"
      >
        {open ? <X size={21} /> : <Menu size={21} />}
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              className="fixed inset-0 z-40 bg-forest/45 backdrop-blur-sm md:hidden"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />

            <motion.nav
              id="mobile-nav"
              aria-label="Section navigation"
              className="fixed right-3 top-3 z-50 w-[min(20rem,calc(100vw-1.5rem))] rounded-[2rem] border border-forest/10 bg-cream p-3 pt-16 shadow-lift md:hidden"
              initial={reduce ? false : { opacity: 0, y: -14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: reduce ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="px-3 pb-2 font-label text-[0.6rem] uppercase tracking-[0.2em] text-forest/45">
                Jump to
              </p>
              <ul className="space-y-1">
                {sections.map((section, index) => {
                  const isActive = active === section.id
                  return (
                    <li key={section.id}>
                      <button
                        type="button"
                        onClick={() => go(section.id)}
                        aria-current={isActive ? 'true' : undefined}
                        className={`flex w-full items-center justify-between gap-3 rounded-full px-4 py-3 text-left font-label text-sm font-semibold transition ${
                          isActive
                            ? 'bg-forest text-cream'
                            : 'text-forest/75 hover:bg-pistachio/60'
                        }`}
                      >
                        <span>{section.label}</span>
                        <span
                          className={`font-display text-xs ${
                            isActive ? 'text-cream/70' : 'text-forest/35'
                          }`}
                        >
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
              <p className="mt-3 border-t border-forest/10 px-3 pt-3 font-label text-[0.6rem] uppercase tracking-[0.16em] text-forest/40">
                A Little World Made Just for You
              </p>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
