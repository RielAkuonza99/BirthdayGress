import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Heart, Mail, Sparkles } from 'lucide-react'
import { siteConfig } from '../data/siteConfig'
import { burst } from '../utils/confetti'

function playLetterSfx() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext
  if (!AudioContextClass) return
  try {
    const context = new AudioContextClass()
    const oscillator = context.createOscillator()
    const gain = context.createGain()
    oscillator.type = 'triangle'
    oscillator.frequency.setValueAtTime(740, context.currentTime)
    oscillator.frequency.exponentialRampToValueAtTime(420, context.currentTime + 0.18)
    gain.gain.setValueAtTime(0.08, context.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.2)
    oscillator.connect(gain)
    gain.connect(context.destination)
    oscillator.start()
    oscillator.stop(context.currentTime + 0.21)
    oscillator.onended = () => context.close()
  } catch { /* sound is optional */ }
}
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'

function LetterEnvelope() {
  return (
    <svg
      viewBox="0 0 460 320"
      className="h-full w-full"
      role="img"
      aria-label="A sealed letter for Gress"
    >
      <ellipse cx="230" cy="300" rx="170" ry="14" fill="#344B3B" opacity=".14" />
      <rect
        x="20"
        y="34"
        width="420"
        height="252"
        rx="26"
        fill="#FFF4DC"
        stroke="#344B3B"
        strokeOpacity=".08"
      />

      {/* letter peek */}
      <rect x="78" y="20" width="304" height="184" rx="16" fill="#fffdf7" />
      <rect x="108" y="52" width="170" height="8" rx="4" fill="#344B3B" opacity=".14" />
      <rect x="108" y="72" width="236" height="7" rx="3.5" fill="#344B3B" opacity=".09" />
      <rect x="108" y="90" width="200" height="7" rx="3.5" fill="#344B3B" opacity=".09" />
      <rect x="108" y="108" width="220" height="7" rx="3.5" fill="#344B3B" opacity=".09" />
      <circle cx="330" cy="70" r="14" fill="#F5BFC1" opacity=".85" />

      {/* back flap */}
      <path d="M20 72 L230 202 L440 72 L440 60 Q440 34 414 34 L46 34 Q20 34 20 60 Z" fill="#C9DDBB" />

      {/* front pocket */}
      <path
        d="M20 126 L230 256 L440 126 L440 260 Q440 286 414 286 L46 286 Q20 286 20 260 Z"
        fill="#A8C69F"
      />
      <path d="M20 126 L230 256 L20 286 Z" fill="#B9D3AE" opacity=".75" />
      <path d="M440 126 L230 256 L440 286 Z" fill="#B9D3AE" opacity=".75" />

      {/* top flap */}
      <path
        d="M20 60 L230 196 L440 60 Q440 34 414 34 L46 34 Q20 34 20 60 Z"
        fill="#A8C69F"
        stroke="#344B3B"
        strokeOpacity=".08"
      />
      <path
        d="M20 60 L230 196 L440 60"
        fill="none"
        stroke="#344B3B"
        strokeOpacity=".12"
        strokeWidth="2"
      />

      {/* stamp */}
      <g transform="translate(354 54)">
        <rect width="58" height="70" rx="8" fill="#FFF4DC" stroke="#344B3B" strokeOpacity=".25" strokeDasharray="4 4" />
        <text
          x="29"
          y="26"
          textAnchor="middle"
          fill="#344B3B"
          fillOpacity=".7"
          fontFamily="Fredoka, sans-serif"
          fontSize="11"
        >
          GRESS
        </text>
        <text
          x="29"
          y="45"
          textAnchor="middle"
          fill="#E79A9D"
          fontFamily="Fredoka, sans-serif"
          fontSize="18"
        >
          16
        </text>
        <path d="M29 58l3 6 6 .8-4.5 4.2 1.2 6-5.7-3-5.7 3 1.2-6L20 64.8l6-.8Z" fill="#A8C69F" />
      </g>

      <text
        x="230"
        y="270"
        textAnchor="middle"
        fill="#344B3B"
        fillOpacity=".62"
        fontFamily="Fredoka, sans-serif"
        fontSize="21"
      >
        Buat Gress ♡
      </text>
    </svg>
  )
}

export default function SecretLetter() {
  const { letter } = siteConfig
  const [open, setOpen] = useState(false)
  const reduce = useReducedMotion()
  const duration = reduce ? 0 : 0.6
  const paragraphs = letter.text.split('\n\n')

  const openLetter = () => {
    setOpen(true)
    playLetterSfx()
    burst({ y: 0.55 })
  }

  return (
    <section
      id="letter"
      aria-labelledby="letter-title"
      className="section overflow-hidden bg-pistachio/45"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-milk/70 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-berry/25 blur-3xl" />
        <div className="dot-grid absolute inset-0 opacity-25" />
      </div>

      <div className="shell relative">
        <SectionHeading
          id="letter-title"
          kicker={letter.kicker}
          title={letter.title}
          intro={letter.intro}
        />

        <div className="relative mx-auto mt-10 max-w-2xl">
          <div className="pointer-events-none absolute -inset-8 -z-10 rounded-[3rem] bg-gradient-to-br from-cream/60 via-transparent to-berry/30 blur-2xl" />

          <AnimatePresence mode="wait" initial={false}>
            {!open ? (
              <motion.div
                key="sealed"
                initial={reduce ? false : { opacity: 0, y: 20, rotateX: -5 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: -20, rotateX: -14, scale: 0.97 }}
                transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
                className="text-center"
              >
                <div className="relative overflow-hidden rounded-[2rem] shadow-lift ring-1 ring-forest/10">
                  <div className="aspect-[23/16]">
                    <LetterEnvelope />
                  </div>
                  <button
                    type="button"
                    onClick={openLetter}
                    aria-expanded={open}
                    aria-controls="secret-letter"
                    aria-label="Break the seal and open the letter"
                    className="absolute left-1/2 top-[61%] grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-berry text-forest shadow-gummy ring-4 ring-cream/70 transition hover:scale-105 active:scale-95"
                  >
                    <Heart size={28} fill="currentColor" strokeWidth={0} />
                  </button>
                </div>

                <div className="mt-5 flex flex-col items-center gap-2">
                  <span className="chip">
                    <Mail size={13} />
                    {letter.sealedLabel}
                  </span>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={openLetter}
                    aria-expanded={open}
                    aria-controls="secret-letter"
                  >
                    {letter.openLabel}
                    <Sparkles size={18} />
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.article
                key="letter"
                id="secret-letter"
                initial={reduce ? false : { opacity: 0, y: 40, rotateX: -8 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: 20, scale: 0.98 }}
                transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden rounded-[2rem] border border-forest/10 bg-[#fffdf6] shadow-lift"
              >
                <div className="paper-lines pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
                <div className="relative p-6 sm:p-10">
                  <div className="flex items-start justify-between gap-4">
                    <p className="eyebrow">For Gress</p>
                    <span className="inline-flex rotate-2 flex-col items-center rounded-lg border border-dashed border-forest/25 px-3 py-1.5 font-label text-[0.6rem] uppercase tracking-[0.16em] text-forest/55">
                      <span>{letter.stamp}</span>
                      <Heart size={12} className="mt-1 text-berry-deep" fill="currentColor" strokeWidth={0} />
                    </span>
                  </div>

                  <div className="mt-6 space-y-4 text-[1.02rem] leading-[1.85] text-forest/85">
                    {paragraphs.map((paragraph, index) => (
                      <p
                        key={index}
                        className={
                          index === 0
                            ? 'font-display text-2xl text-forest'
                            : index === paragraphs.length - 1
                              ? 'whitespace-pre-line font-display text-lg text-forest'
                              : ''
                        }
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => setOpen(false)}>
                      {letter.closeLabel}
                    </button>
                    <span className="inline-flex items-center gap-2 font-label text-xs tracking-[0.14em] text-forest/50">
                      <Heart size={14} className="text-berry-deep" fill="currentColor" strokeWidth={0} />
                      Disegel dengan sayang
                    </span>
                  </div>
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>

        <Reveal delay={0.15}>
          <p className="mx-auto mt-6 max-w-md text-center font-label text-xs leading-relaxed text-forest/50">
            Surat ini cuma ada di perangkat kamu. Nggak dikirim ke mana-mana.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
