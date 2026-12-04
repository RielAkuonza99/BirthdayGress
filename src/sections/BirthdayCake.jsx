import { Component, lazy, Suspense, useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { Flame, Mic, Sparkles, Wind } from 'lucide-react'
import { useMicrophoneBlow } from '../hooks/useMicrophoneBlow'
import { siteConfig } from '../data/siteConfig'
import { burst } from '../utils/confetti'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'

const BirthdayCake3D = lazy(() => import('../components/3d/BirthdayCake3D'))

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return !!(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

const isLowPower = () =>
  /Android/i.test(navigator.userAgent) || (navigator.hardwareConcurrency || 8) <= 4

class CakeBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

function Cake2D({ lit }) {
  return (
    <svg
      viewBox="0 0 240 240"
      role="img"
      aria-label={lit ? 'Birthday cake with lit candles' : 'Birthday cake with blown-out candles'}
      className="mx-auto h-full max-h-80 w-full"
    >
      <defs>
        <linearGradient id="cake-bottom" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#B6D0AD" />
          <stop offset="100%" stopColor="#A8C69F" />
        </linearGradient>
        <linearGradient id="cake-top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#DCE9D2" />
          <stop offset="100%" stopColor="#C9DDBB" />
        </linearGradient>
      </defs>

      <ellipse cx="120" cy="212" rx="92" ry="12" fill="#344B3B" opacity=".14" />
      <rect x="24" y="196" width="192" height="14" rx="7" fill="#FFF4DC" />

      <rect x="42" y="140" width="156" height="60" rx="20" fill="url(#cake-bottom)" />
      <path
        d="M42 158q16 18 32 0t32 0 32 0 32 0 28 0"
        fill="none"
        stroke="#FFF4DC"
        strokeWidth="11"
        strokeLinecap="round"
      />

      <rect x="66" y="92" width="108" height="54" rx="17" fill="url(#cake-top)" />
      <path
        d="M66 108q13 15 27 0t27 0 27 0 27 0"
        fill="none"
        stroke="#F5BFC1"
        strokeWidth="10"
        strokeLinecap="round"
      />

      {/* sprinkles */}
      {[
        [58, 176, -18],
        [82, 186, 24],
        [108, 178, -8],
        [136, 188, 18],
        [162, 176, -22],
        [186, 186, 10]
      ].map(([x, y, r]) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width="9"
          height="4"
          rx="2"
          fill={x % 2 ? '#F5BFC1' : '#FFF4DC'}
          transform={`rotate(${r} ${x} ${y})`}
        />
      ))}

      {/* candles */}
      {[86, 108, 130, 152].map((x, index) => (
        <g key={x}>
          <rect x={x - 4} y="58" width="8" height="36" rx="4" fill={index % 2 ? '#F5BFC1' : '#FFF4DC'} />
          <rect x={x - 4} y="58" width="3" height="36" rx="1.5" fill="#fff" opacity=".35" />
          {lit ? (
            <g>
              <ellipse cx={x} cy="48" rx="6" ry="10" fill="#FFC76B" />
              <ellipse cx={x} cy="49" rx="3" ry="6" fill="#FFF4DC" />
            </g>
          ) : (
            <path d={`M${x} 52q4 -6 0 -10`} fill="none" stroke="#344B3B" strokeOpacity=".35" strokeWidth="2" strokeLinecap="round" />
          )}
        </g>
      ))}

      {/* cherry */}
      <circle cx="120" cy="88" r="7" fill="#E79A9D" />
      <path d="M120 81q6 -10 12 -8" fill="none" stroke="#344B3B" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

const statusText = {
  idle: 'Microphone is off. The tap button always works.',
  requesting: 'Waiting for your permission…',
  listening: 'Listening. Blow toward your device.',
  denied: 'Microphone permission was denied. Use the tap button instead.',
  unsupported: 'This browser cannot use the microphone here. Use the tap button instead.',
  error: 'No microphone could be used. Use the tap button instead.'
}

export default function BirthdayCake() {
  const { cake } = siteConfig
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })
  const reduce = useReducedMotion()
  const [lit, setLit] = useState(true)
  const [done, setDone] = useState(false)
  const [webgl, setWebgl] = useState(true)
  const [webglFailed, setWebglFailed] = useState(false)
  const [cakeReady, setCakeReady] = useState(false)
  const [lowPower, setLowPower] = useState(false)
  const litRef = useRef(false)
  litRef.current = lit

  useEffect(() => {
    setWebgl(hasWebGL())
    setLowPower(isLowPower())
  }, [])

  useEffect(() => {
    if (inView) setLit(true)
  }, [inView])

  // If the 3D scene never produces a frame (very slow device, broken GPU
  // driver, lost context), show the designed SVG cake instead of a blank box.
  useEffect(() => {
    if (!inView || !webgl || webglFailed || cakeReady) return
    const timer = window.setTimeout(() => setWebglFailed(true), 12000)
    return () => window.clearTimeout(timer)
  }, [inView, webgl, webglFailed, cakeReady])

  const mic = useMicrophoneBlow(() => {
    if (litRef.current) blowOut()
  })

  function blowOut() {
    setLit(false)
    setDone(true)
    burst({ y: 0.5 })
    mic.stop()
  }

  function relight() {
    setLit(true)
    setDone(false)
  }

  const fallback = <Cake2D lit={lit} />

  return (
    <section
      id="cake"
      ref={ref}
      aria-labelledby="cake-title"
      className="section overflow-hidden bg-cream"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="dot-grid absolute inset-0 opacity-30" />
        <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-matcha/30 blur-3xl" />
        <div className="absolute -right-24 bottom-16 h-80 w-80 rounded-full bg-berry/25 blur-3xl" />
      </div>

      <div className="shell relative">
        <SectionHeading
          id="cake-title"
          kicker={cake.kicker}
          title={cake.title}
          intro={cake.intro}
        />

        <div className="relative mx-auto mt-10 max-w-2xl">
          <Reveal delay={0.1}>
            <div className="relative overflow-hidden rounded-[2.5rem] border border-forest/10 bg-gradient-to-b from-milk via-[#f6f9ee] to-cream shadow-lift">
              <div className="pointer-events-none absolute inset-0 dot-grid opacity-25" aria-hidden="true" />
              <div className="pointer-events-none absolute left-5 top-5 flex items-center gap-2 rounded-full bg-white/60 px-3 py-1 font-label text-[0.65rem] uppercase tracking-[0.16em] text-forest/60">
                <Sparkles size={13} />
                16 candles
              </div>

              <div className="relative mx-auto aspect-square w-full max-w-lg">
                {webgl && !webglFailed && inView ? (
                  <CakeBoundary fallback={fallback}>
                    <Suspense fallback={fallback}>
                      <BirthdayCake3D
                        lit={lit}
                        lowPower={lowPower}
                        onFailure={() => setWebglFailed(true)}
                        onReady={() => setCakeReady(true)}
                      />
                    </Suspense>
                  </CakeBoundary>
                ) : (
                  fallback
                )}

                {done && (
                  <motion.div
                    initial={reduce ? false : { opacity: 0, y: 14, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className="pointer-events-none absolute inset-x-4 bottom-5 rounded-2xl bg-forest/90 px-4 py-3 text-center shadow-lift"
                  >
                    <p className="font-display text-xl text-cream sm:text-2xl">{cake.wish}</p>
                  </motion.div>
                )}
              </div>
            </div>
          </Reveal>

          <div className="mt-6 min-h-[3.5rem] text-center" aria-live="polite">
            {done && (
              <motion.p
                initial={reduce ? false : { scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="font-display text-2xl text-forest sm:text-3xl"
              >
                {cake.wish}
              </motion.p>
            )}
          </div>

          <div className="mt-1 flex flex-wrap justify-center gap-3">
            {lit ? (
              <>
                <button type="button" className="btn btn-primary" onClick={blowOut}>
                  <Wind size={19} />
                  Blow out with a tap
                </button>
                {mic.status === 'listening' ? (
                  <button type="button" className="btn btn-matcha" onClick={mic.stop}>
                    <Mic size={19} />
                    Stop listening
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-matcha"
                    onClick={mic.start}
                    disabled={mic.status === 'requesting'}
                  >
                    <Mic size={19} />
                    Blow with microphone
                  </button>
                )}
              </>
            ) : (
              <button type="button" className="btn btn-primary" onClick={relight}>
                <Flame size={19} />
                Light the candles again
              </button>
            )}
          </div>

          <div className="mx-auto mt-5 max-w-md text-center font-label text-sm" role="status">
            <p className="text-forest/70">{statusText[mic.status]}</p>
            {mic.status === 'listening' && (
              <div className="mx-auto mt-2 h-2 w-48 overflow-hidden rounded-full bg-white/70">
                <div
                  className="h-full rounded-full bg-berry-deep transition-[width] duration-100"
                  style={{ width: `${Math.round(mic.level * 100)}%` }}
                />
              </div>
            )}
            {mic.status === 'idle' && (
              <p className="mt-2 text-xs leading-relaxed text-forest/50">{cake.privacy}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
