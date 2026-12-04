import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { Check, Heart, PartyPopper, RotateCcw, Share2, Sparkles } from 'lucide-react'
import { siteConfig } from '../data/siteConfig'
import { fireworks } from '../utils/confetti'
import Reveal from '../components/ui/Reveal'

async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    try {
      const area = document.createElement('textarea')
      area.value = text
      area.setAttribute('readonly', '')
      area.style.position = 'fixed'
      area.style.opacity = '0'
      document.body.appendChild(area)
      area.select()
      const ok = document.execCommand('copy')
      document.body.removeChild(area)
      return ok
    } catch {
      return false
    }
  }
}

export default function FinalCelebration({ onReplay }) {
  const { final, signature, tagline, recipient } = siteConfig
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })
  const reduce = useReducedMotion()
  const fired = useRef(false)
  const [toast, setToast] = useState('')

  useEffect(() => {
    if (!inView || fired.current) return
    fired.current = true
    fireworks()
  }, [inView])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(''), 2400)
    return () => window.clearTimeout(timer)
  }, [toast])

  const share = async () => {
    const url = window.location.href
    const payload = {
      title: 'Happy 16th Birthday, Gress!',
      text: final.shareText,
      url
    }

    try {
      if (navigator.share) {
        await navigator.share(payload)
        return
      }
    } catch (error) {
      if (error?.name === 'AbortError') return
    }

    const copied = await copyToClipboard(url)
    setToast(copied ? final.sharedLabel : 'Copy this page URL to share it ♡')
  }

  return (
    <section
      id="final"
      ref={ref}
      aria-labelledby="final-title"
      className="section relative overflow-hidden bg-gradient-to-b from-cream via-[#eaf2df] to-[#cfe2c2]"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="dot-grid absolute inset-0 opacity-25" />
        <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-berry/25 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-matcha/40 blur-3xl" />
        <div className="absolute left-1/2 top-10 h-64 w-64 -translate-x-1/2 rounded-full bg-cream/60 blur-3xl" />
      </div>

      <div className="shell relative text-center">
        <Reveal>
          <span className="chip mx-auto">
            <PartyPopper size={14} />
            {final.kicker}
          </span>
        </Reveal>

        <Reveal delay={0.06}>
          <h2 id="final-title" className="title-xl mx-auto mt-5 max-w-3xl text-forest text-balance">
            {final.title}
          </h2>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="lead mx-auto mt-5 max-w-2xl text-pretty">{final.message}</p>
        </Reveal>

        <Reveal delay={0.18}>
          <div className="mx-auto mt-8 flex max-w-md flex-col items-center gap-3 rounded-[2rem] border border-forest/10 bg-cream/80 p-6 shadow-soft">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-berry/50 text-forest">
              <Heart size={24} fill="currentColor" strokeWidth={0} />
            </span>
            <p className="font-display text-lg text-forest">{signature}</p>
            <p className="font-label text-xs uppercase tracking-[0.16em] text-forest/50">
              {recipient.fullName}
            </p>
            <p className="font-label text-[0.65rem] uppercase tracking-[0.2em] text-forest/45">
              04 · 12 · 2026 · {recipient.age} years of you
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button type="button" className="btn btn-primary" onClick={onReplay}>
              <RotateCcw size={18} />
              {final.replayLabel}
            </button>
            <button type="button" className="btn btn-cream" onClick={share}>
              <Share2 size={18} />
              {final.shareLabel}
            </button>
          </div>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-10 flex flex-col items-center gap-2">
            <span className="flex items-center gap-2 font-label text-[0.65rem] uppercase tracking-[0.22em] text-forest/45">
              <Sparkles size={13} />
              {tagline}
            </span>
            <p className="font-label text-[0.6rem] uppercase tracking-[0.18em] text-forest/35">
              A little world made just for you · 2026
            </p>
          </div>
        </Reveal>
      </div>

      {/* CSS fireworks decoration */}
      {!reduce && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {[
            { left: '12%', top: '18%', delay: '0s', color: '#F5BFC1' },
            { left: '82%', top: '14%', delay: '1.2s', color: '#A8C69F' },
            { left: '70%', top: '58%', delay: '2.1s', color: '#FFF4DC' },
            { left: '22%', top: '64%', delay: '0.7s', color: '#E79A9D' }
          ].map((burst, index) => (
            <motion.span
              key={index}
              className="absolute h-2 w-2 rounded-full"
              style={{ left: burst.left, top: burst.top, background: burst.color }}
              animate={{ scale: [0, 1, 0], opacity: [0, 0.7, 0] }}
              transition={{
                duration: 2.4,
                delay: Number.parseFloat(burst.delay),
                repeat: Infinity,
                repeatDelay: 2.4,
                ease: 'easeOut'
              }}
            />
          ))}
        </div>
      )}

      <AnimatePresence>
        {toast && (
          <motion.div
            className="fixed bottom-24 left-1/2 z-[90] -translate-x-1/2 rounded-full bg-forest px-5 py-3 font-label text-sm text-cream shadow-lift"
            role="status"
            aria-live="polite"
            initial={reduce ? false : { opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
          >
            <span className="inline-flex items-center gap-2">
              <Check size={16} />
              {toast}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
