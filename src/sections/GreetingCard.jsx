import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Heart, Sparkles } from 'lucide-react'
import { siteConfig } from '../data/siteConfig'
import { burst } from '../utils/confetti'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'
import FloatingHearts from '../components/ui/FloatingHearts'
import { playOpen } from '../utils/sfx'

function EnvelopeArt({ to }) {
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label="Amplop tersegel buat Gress">
      <ellipse cx="200" cy="282" rx="148" ry="13" fill="#344B3B" opacity=".13" />
      <rect
        x="18"
        y="34"
        width="364"
        height="232"
        rx="24"
        fill="#FFF4DC"
        stroke="#344B3B"
        strokeOpacity=".08"
      />

      {/* folded letter peeking out */}
      <rect x="66" y="22" width="268" height="168" rx="14" fill="#fffdf7" />
      <rect x="92" y="52" width="150" height="7" rx="3.5" fill="#344B3B" opacity=".14" />
      <rect x="92" y="70" width="206" height="6" rx="3" fill="#344B3B" opacity=".09" />
      <rect x="92" y="86" width="176" height="6" rx="3" fill="#344B3B" opacity=".09" />
      <circle cx="286" cy="62" r="13" fill="#F5BFC1" opacity=".8" />

      {/* back flap */}
      <path d="M18 70 L200 188 L382 70 L382 58 Q382 34 358 34 L42 34 Q18 34 18 58 Z" fill="#C9DDBB" />

      {/* front pocket */}
      <path
        d="M18 122 L200 240 L382 122 L382 242 Q382 266 358 266 L42 266 Q18 266 18 242 Z"
        fill="#A8C69F"
      />
      <path d="M18 122 L200 240 L18 266 Z" fill="#B9D3AE" opacity=".75" />
      <path d="M382 122 L200 240 L382 266 Z" fill="#B9D3AE" opacity=".75" />

      {/* top flap */}
      <path
        d="M18 58 L200 184 L382 58 Q382 34 358 34 L42 34 Q18 34 18 58 Z"
        fill="#A8C69F"
        stroke="#344B3B"
        strokeOpacity=".08"
      />
      <path d="M18 58 L200 184 L382 58" fill="none" stroke="#344B3B" strokeOpacity=".12" strokeWidth="2" />

      <text
        x="200"
        y="250"
        textAnchor="middle"
        fill="#344B3B"
        fillOpacity=".62"
        fontFamily="Fredoka, sans-serif"
        fontSize="20"
      >
        {to}
      </text>
    </svg>
  )
}

export default function GreetingCard() {
  const { greeting } = siteConfig
  const [open, setOpen] = useState(false)
  const reduce = useReducedMotion()
  const duration = reduce ? 0 : 0.55

  const openCard = () => {
    playOpen()
    setOpen(true)
    burst({ y: 0.55 })
  }

  return (
    <section
      id="greeting"
      aria-labelledby="greeting-title"
      className="section overflow-hidden bg-milk"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -right-24 top-10 h-80 w-80 rounded-full bg-pistachio/50 blur-3xl" />
        <div className="absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-berry/25 blur-3xl" />
      </div>

      <div className="shell relative grid items-center gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
        <div>
          <SectionHeading
            id="greeting-title"
            kicker={greeting.kicker}
            title={greeting.title}
            intro={greeting.intro}
            align="left"
          />

          <Reveal delay={0.16}>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="chip">
                <Heart size={13} fill="currentColor" strokeWidth={0} />
                Enam belas tahun
              </span>
              <span className="chip">4 Desember 2026</span>
            </div>
          </Reveal>

          <Reveal delay={0.22}>
            <div className="mt-7 rounded-2xl border border-forest/10 bg-white/45 p-4 sm:max-w-md">
              <p className="flex items-start gap-2 text-sm leading-relaxed text-forest/70">
                <Sparkles size={16} className="mt-0.5 shrink-0 text-berry-deep" />
                {greeting.openHint}
              </p>
            </div>
          </Reveal>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <FloatingHearts count={12} className={open ? 'opacity-100' : 'opacity-0'} />
          <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-to-br from-pistachio/40 via-transparent to-berry/30 blur-2xl" />

          <AnimatePresence mode="wait" initial={false}>
            {!open ? (
              <motion.div
                key="envelope"
                initial={reduce ? false : { opacity: 0, y: 18, rotateX: -6 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: -16, scale: 0.97 }}
                transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="relative overflow-hidden rounded-[2rem] shadow-lift ring-1 ring-forest/10">
                  <div className="aspect-[4/3]">
                    <EnvelopeArt to={greeting.toLabel} />
                  </div>
                  <button
                    type="button"
                    onClick={openCard}
                    aria-label="Buka kartu ucapan"
                    aria-expanded={open}
                    aria-controls="greeting-card"
                    className="absolute left-1/2 top-[61%] grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-berry text-forest shadow-gummy ring-4 ring-cream/70 transition hover:scale-105 active:scale-95"
                  >
                    <Heart size={24} fill="currentColor" strokeWidth={0} />
                  </button>
                </div>

                <div className="mt-5 text-center">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={openCard}
                    aria-expanded={open}
                    aria-controls="greeting-card"
                  >
                    {greeting.buttonLabel}
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="card"
                id="greeting-card"
                initial={reduce ? false : { opacity: 0, y: 34, rotateX: -8 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: -14, scale: 0.98 }}
                transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
                className="card relative overflow-hidden p-6 sm:p-8"
              >
                <div className="paper-lines pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
                <div className="relative">
                  <div className="flex items-start justify-between gap-4">
                    <p className="eyebrow">{greeting.noteLabel}</p>
                    <Heart size={22} className="text-berry-deep" fill="currentColor" strokeWidth={0} />
                  </div>

                  <h3 className="title-md mt-4 text-forest">{greeting.title}</h3>
                  <p className="mt-4 leading-relaxed text-forest/80">{greeting.message}</p>

                  <div className="mt-5 rounded-2xl border border-berry/50 bg-berry/30 p-4">
                    <p className="font-display text-lg leading-snug text-forest">{greeting.hidden}</p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => setOpen(false)}>
                      {greeting.closeLabel}
                    </button>
                    <span className="font-label text-xs tracking-[0.14em] text-forest/55">
                      {greeting.signature}
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
