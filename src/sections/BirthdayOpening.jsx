import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, Heart, Sparkles } from 'lucide-react'
import { siteConfig } from '../data/siteConfig'
import { burst } from '../utils/confetti'

const balloons = [
  { color: '#F5BFC1', left: '6%', top: '16%', size: 74, delay: 0, drift: 10 },
  { color: '#A8C69F', left: '82%', top: '12%', size: 58, delay: 1.1, drift: -12 },
  { color: '#C9DDBB', left: '12%', top: '66%', size: 46, delay: 0.6, drift: 14 },
  { color: '#FFF4DC', left: '88%', top: '58%', size: 64, delay: 1.7, drift: -8 },
  { color: '#E79A9D', left: '74%', top: '76%', size: 38, delay: 2.2, drift: 9 }
]

function Balloon({ color, left, top, size, delay, drift }) {
  return (
    <div
      className="pointer-events-none absolute hidden animate-floaty sm:block"
      style={{ left, top, animationDelay: `${delay}s` }}
      aria-hidden="true"
    >
      <div style={{ transform: `translateX(${drift}px)` }}>
        <div
          className="relative rounded-[50%_50%_48%_52%/55%_55%_45%_45%] shadow-soft"
          style={{
            width: size,
            height: size * 1.18,
            background: `radial-gradient(circle at 32% 26%, rgba(255,255,255,.8), transparent 42%), ${color}`
          }}
        >
          <span
            className="absolute left-1/2 top-full h-2 w-2 -translate-x-1/2 rotate-45 rounded-sm"
            style={{ background: color }}
          />
          <span className="absolute left-1/2 top-[calc(100%+0.45rem)] h-16 w-px -translate-x-1/2 bg-forest/20" />
        </div>
      </div>
    </div>
  )
}

export default function BirthdayOpening({ onEnter }) {
  const { opening, signature, recipient } = siteConfig
  const reduce = useReducedMotion()
  const words = opening.title.split(' ')

  const enter = () => {
    burst({ y: 0.55 })
    onEnter()
  }

  return (
    <motion.section
      className="fixed inset-0 z-50 overflow-hidden bg-milk"
      initial={false}
      exit={{ opacity: 0, scale: 1.015 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Birthday opening"
    >
      {/* Layered matcha wonderland background */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-24 -top-24 h-[26rem] w-[26rem] rounded-full bg-pistachio/70 blur-3xl" />
        <div className="absolute -right-20 top-10 h-[22rem] w-[22rem] rounded-full bg-berry/40 blur-3xl" />
        <div className="absolute bottom-[-8rem] left-1/3 h-[26rem] w-[26rem] rounded-full bg-matcha/50 blur-3xl" />
        <div className="dot-grid absolute inset-0 opacity-40" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-cream/70 to-transparent" />
      </div>

      {balloons.map((balloon, index) => (
        <Balloon key={index} {...balloon} />
      ))}

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-5 py-10 text-center sm:px-8">
        <motion.div
          className="w-full max-w-3xl"
          initial={reduce ? false : 'hidden'}
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } }
          }}
        >
          <motion.p
            className="chip mx-auto"
            variants={{
              hidden: { opacity: 0, y: 14 },
              show: { opacity: 1, y: 0, transition: { duration: 0.55 } }
            }}
          >
            <Sparkles size={14} />
            {opening.kicker}
          </motion.p>

          <h1 className="title-xl mt-5 text-forest">
            {words.map((word, index) => (
              <motion.span
                key={`${word}-${index}`}
                className="inline-block"
                variants={{
                  hidden: { opacity: 0, y: 30, rotate: -1.5 },
                  show: {
                    opacity: 1,
                    y: 0,
                    rotate: 0,
                    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
                  }
                }}
              >
                {word}
                {index < words.length - 1 ? '\u00A0' : ''}
              </motion.span>
            ))}
          </h1>

          <motion.div
            className="mt-5 flex flex-wrap items-center justify-center gap-2"
            variants={{
              hidden: { opacity: 0, y: 14 },
              show: { opacity: 1, y: 0, transition: { duration: 0.55 } }
            }}
          >
            <span className="chip">
              <Heart size={13} fill="currentColor" strokeWidth={0} />
              Untuk {recipient.nickname}
            </span>
            <span className="chip">{opening.dateLabel}</span>
          </motion.div>

          <motion.p
            className="lead mx-auto mt-5 max-w-md text-pretty"
            variants={{
              hidden: { opacity: 0, y: 14 },
              show: { opacity: 1, y: 0, transition: { duration: 0.55 } }
            }}
          >
            {opening.subtitle}
          </motion.p>

          <motion.div
            className="mt-8 flex flex-col items-center gap-3"
            variants={{
              hidden: { opacity: 0, y: 16 },
              show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
            }}
          >
            <button type="button" className="btn btn-primary px-7 text-base" onClick={enter}>
              {opening.enterLabel}
              <ArrowRight size={19} />
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => onEnter()}
            >
              {opening.skipLabel}
            </button>
          </motion.div>
        </motion.div>

        <motion.p
          className="absolute bottom-6 left-0 right-0 px-4 font-label text-xs tracking-[0.16em] text-forest/50"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.8 }}
        >
          {signature}
        </motion.p>
      </div>
    </motion.section>
  )
}
