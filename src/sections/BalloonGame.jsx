import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Play, RotateCcw, Sparkles, Timer, Trophy } from 'lucide-react'
import { siteConfig } from '../data/siteConfig'
import { celebrate, popBurst } from '../utils/confetti'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'

function playPopSfx() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext
  if (!AudioContextClass) return
  try {
    const context = new AudioContextClass()
    const oscillator = context.createOscillator()
    const gain = context.createGain()
    oscillator.type = 'sine'
    oscillator.frequency.setValueAtTime(520, context.currentTime)
    oscillator.frequency.exponentialRampToValueAtTime(115, context.currentTime + 0.11)
    gain.gain.setValueAtTime(0.18, context.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.12)
    oscillator.connect(gain)
    gain.connect(context.destination)
    oscillator.start()
    oscillator.stop(context.currentTime + 0.13)
    oscillator.onended = () => context.close()
  } catch { /* audio may be unavailable */ }
}

const COLORS = ['#F5BFC1', '#A8C69F', '#C9DDBB', '#FFF4DC', '#E79A9D', '#B6D0AD']
const MAX_BALLOONS = 9

function readBest(key) {
  try {
    const value = Number(window.localStorage.getItem(key))
    return Number.isFinite(value) && value > 0 ? value : 0
  } catch {
    return 0
  }
}

function BalloonBody({ color, popped }) {
  if (popped) {
    return (
      <span className="pointer-events-none absolute inset-0" aria-hidden="true">
        {Array.from({ length: 7 }, (_, index) => {
          const angle = (index / 7) * Math.PI * 2
          return (
            <span
              key={index}
              className="absolute left-1/2 top-1/2 h-2 w-2 animate-pop-particle rounded-full"
              style={{
                background: color,
                '--px': `${Math.cos(angle) * 34}px`,
                '--py': `${Math.sin(angle) * 34}px`
              }}
            />
          )
        })}
      </span>
    )
  }

  return (
    <span className="relative block h-full w-full" aria-hidden="true">
      <span
        className="absolute inset-0 rounded-[50%_50%_48%_52%/55%_55%_45%_45%]"
        style={{
          background: `radial-gradient(circle at 32% 26%, rgba(255,255,255,.85), transparent 44%), ${color}`,
          boxShadow: 'inset -8px -10px 18px rgba(52,75,59,.13), 0 12px 20px -12px rgba(52,75,59,.5)'
        }}
      />
      <span
        className="absolute left-1/2 top-full h-2.5 w-2.5 -translate-x-1/2 rotate-45 rounded-sm"
        style={{ background: color }}
      />
      <span className="absolute left-1/2 top-[calc(100%+0.45rem)] h-12 w-px -translate-x-1/2 bg-forest/25" />
      <span className="absolute left-[28%] top-[22%] h-3 w-2 rounded-full bg-white/70 blur-[1px]" />
    </span>
  )
}

export default function BalloonGame() {
  const { game } = siteConfig
  const DURATION = game.durationSeconds
  const TARGET = game.targetScore
  const reduce = useReducedMotion()

  const [phase, setPhase] = useState('idle')
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(DURATION)
  const [balloons, setBalloons] = useState([])
  const [best, setBest] = useState(0)
  const [result, setResult] = useState(null)

  const scoreRef = useRef(0)
  const idRef = useRef(0)
  const balloonsRef = useRef([])
  const timeouts = useRef(new Set())

  const later = useCallback((fn, delay) => {
    const id = window.setTimeout(() => {
      timeouts.current.delete(id)
      fn()
    }, delay)
    timeouts.current.add(id)
    return id
  }, [])

  useEffect(() => {
    setBest(readBest(game.storageKey))
  }, [game.storageKey])

  useEffect(() => {
    balloonsRef.current = balloons
  }, [balloons])

  useEffect(
    () => () => {
      timeouts.current.forEach((id) => window.clearTimeout(id))
      timeouts.current.clear()
    },
    []
  )

  const start = useCallback(() => {
    scoreRef.current = 0
    balloonsRef.current = []
    setScore(0)
    setTimeLeft(DURATION)
    setBalloons([])
    setResult(null)
    setPhase('playing')
  }, [DURATION])

  // Countdown
  useEffect(() => {
    if (phase !== 'playing') return
    const startedAt = Date.now()
    const interval = window.setInterval(() => {
      const left = Math.max(0, DURATION - Math.floor((Date.now() - startedAt) / 1000))
      setTimeLeft(left)
      if (left <= 0) {
        window.clearInterval(interval)
        setResult(scoreRef.current >= TARGET ? 'win' : 'lose')
        setPhase('over')
      }
    }, 250)
    return () => window.clearInterval(interval)
  }, [phase, DURATION])

  // Spawn balloons
  useEffect(() => {
    if (phase !== 'playing') return

    const spawn = () => {
      if (balloonsRef.current.length >= MAX_BALLOONS) return
      idRef.current += 1
      const id = idRef.current
      const size = 54 + Math.floor(Math.random() * 38)
      const duration = 4.8 + Math.random() * 2.4
      const balloon = {
        id,
        left: 5 + Math.random() * 84,
        size,
        duration,
        drift: (Math.random() - 0.5) * 70,
        top: 8 + Math.random() * 68,
        color: COLORS[id % COLORS.length],
        popped: false
      }
      balloonsRef.current = [...balloonsRef.current, balloon]
      setBalloons(balloonsRef.current)
      later(() => {
        setBalloons((items) => items.filter((item) => item.id !== id))
      }, duration * 1000 + 250)
    }

    spawn()
    spawn()
    const interval = window.setInterval(spawn, 620)
    return () => window.clearInterval(interval)
  }, [phase, later])

  // Resolve the round once the timer ends.
  useEffect(() => {
    if (phase !== 'over') return
    const won = scoreRef.current >= TARGET
    setResult(won ? 'win' : 'lose')
    setBest((current) => {
      if (scoreRef.current <= current) return current
      try {
        window.localStorage.setItem(game.storageKey, String(scoreRef.current))
      } catch {
        /* storage may be unavailable */
      }
      return scoreRef.current
    })
    if (won) celebrate()
  }, [phase, TARGET, game.storageKey])

  const pop = (balloon, event) => {
    if (phase !== 'playing' || balloon.popped) return
    const rect = event.currentTarget.getBoundingClientRect()
    playPopSfx()
    popBurst({
      x: (rect.left + rect.width / 2) / window.innerWidth,
      y: (rect.top + rect.height / 2) / window.innerHeight
    })
    setBalloons((items) =>
      items.map((item) => (item.id === balloon.id ? { ...item, popped: true } : item))
    )
    setScore((current) => {
      const next = current + 1
      scoreRef.current = next
      return next
    })
    later(() => {
      setBalloons((items) => items.filter((item) => item.id !== balloon.id))
    }, 300)
  }

  const progress = Math.max(0, Math.min(100, (timeLeft / DURATION) * 100))

  return (
    <section
      id="game"
      aria-labelledby="game-title"
      className={phase === 'playing' ? 'fixed inset-0 z-[80] h-[100dvh] overflow-hidden bg-[#e6f0db] px-0 pb-[env(safe-area-inset-bottom)] pt-[env(safe-area-inset-top)]' : 'section overflow-hidden bg-[#e6f0db]'}
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="dot-grid absolute inset-0 opacity-25" />
        <div className="absolute -right-24 top-16 h-72 w-72 rounded-full bg-berry/25 blur-3xl" />
        <div className="absolute -left-24 bottom-10 h-80 w-80 rounded-full bg-matcha/40 blur-3xl" />
      </div>

      <div className={phase === "playing" ? "relative mx-auto flex h-full w-full max-w-5xl flex-col justify-center px-3" : "shell relative"}>
        {phase !== "playing" && (
          <SectionHeading
            id="game-title"
            kicker={game.kicker}
            title={game.title}
            intro={game.intro}
          />
        )}

        <Reveal delay={0.08}>
          <div className={phase === "playing" ? "mx-auto w-full max-w-none" : "mx-auto mt-9 max-w-3xl"}>
            <div className={phase === "playing" ? "overflow-hidden rounded-[1.6rem] bg-cream/80 p-2 shadow-lift" : "card overflow-hidden p-3 sm:p-4"}>
              <div className={"relative " + (phase === "playing" ? "h-[calc(100dvh-1.5rem)] min-h-0 max-h-none" : "h-[58vh] min-h-[390px] max-h-[560px]") + " overflow-hidden rounded-[1.6rem] bg-gradient-to-b from-[#dcefdc] via-[#eef6e8] to-[#fff4dc]"}>
                {/* sky decoration */}
                <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                  <div className="absolute left-6 top-10 h-10 w-24 rounded-full bg-white/55 blur-md" />
                  <div className="absolute right-10 top-20 h-8 w-20 rounded-full bg-white/45 blur-md" />
                  <div className="absolute bottom-10 left-1/3 h-10 w-28 rounded-full bg-white/40 blur-md" />
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-cream/80 to-transparent" />
                </div>

                {/* HUD */}
                <div className="pointer-events-none absolute inset-x-3 top-3 z-20 flex items-start justify-between gap-2">
                  <div className="flex flex-wrap gap-2">
                    <span className="chip bg-cream/90">
                      <Sparkles size={13} />
                      Skor {score}
                    </span>
                    <span className="chip bg-cream/90">
                      <Trophy size={13} />
                      Rekor {best}
                    </span>
                  </div>
                  <span className="chip bg-cream/90">
                    <Timer size={13} />
                    {timeLeft}s
                  </span>
                </div>

                <div className="absolute inset-x-3 top-[4.2rem] z-20 h-1.5 overflow-hidden rounded-full bg-white/50">
                  <div
                    className="h-full rounded-full bg-berry-deep transition-[width] duration-200"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                {/* balloons */}
                {phase === 'playing' &&
                  balloons.map((balloon) => (
                    <button
                      key={balloon.id}
                      type="button"
                      onClick={(event) => pop(balloon, event)}
                      aria-label={`Pecahkan balon, skor ${score}`}
                      className="absolute z-10 -translate-x-1/2 touch-manipulation"
                      style={{
                        left: `${balloon.left}%`,
                        width: balloon.size,
                        height: balloon.size * 1.18,
                        bottom: reduce ? undefined : '-18%',
                        top: reduce ? `${balloon.top}%` : undefined,
                        animation: reduce
                          ? 'none'
                          : `balloon-rise ${balloon.duration}s linear forwards`,
                        '--drift': `${balloon.drift}px`
                      }}
                    >
                      <BalloonBody color={balloon.color} popped={balloon.popped} />
                    </button>
                  ))}

                {/* start screen */}
                {phase === 'idle' && (
                  <div className="absolute inset-0 z-30 grid place-items-center bg-milk/70 p-4 backdrop-blur-[2px]">
                    <div className="max-w-sm text-center">
                      <span className="chip mx-auto">
                        <Sparkles size={13} />
                        Cukup satu jempol
                      </span>
                      <h3 className="title-md mt-4">Siap, Gress?</h3>
                      <p className="mt-2 text-sm leading-relaxed text-forest/70">
                        Pop {TARGET} balloons in {DURATION} seconds. Tap them before they float
                        away.
                      </p>
                      <button type="button" className="btn btn-primary mt-5" onClick={start}>
                        <Play size={18} />
                        Mulai pecahin
                      </button>
                    </div>
                  </div>
                )}

                {/* result screen */}
                {phase === 'over' && (
                  <div className="absolute inset-0 z-30 grid place-items-center bg-milk/80 p-4 backdrop-blur-[2px]">
                    <motion.div
                      initial={reduce ? false : { scale: 0.9, opacity: 0, y: 16 }}
                      animate={{ scale: 1, opacity: 1, y: 0 }}
                      className="w-full max-w-sm rounded-[1.8rem] border border-forest/10 bg-cream p-5 text-center shadow-lift"
                      aria-live="polite"
                    >
                      <span className="chip mx-auto">
                        {result === 'win' ? <Trophy size={13} /> : <Sparkles size={13} />}
                        {result === 'win' ? 'Berhasil!' : 'Hampir!'}
                      </span>
                      <h3 className="title-md mt-3">
                        {score} / {TARGET} balon
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-forest/70">
                        {result === 'win' ? game.win : game.lose}
                      </p>
                      <p className="mt-3 font-label text-xs uppercase tracking-[0.16em] text-forest/50">
                        Rekor terbaik · {best}
                      </p>
                      <div className="mt-5 flex flex-wrap justify-center gap-2">
                        <button type="button" className="btn btn-primary" onClick={start}>
                          <RotateCcw size={18} />
                          Main lagi
                        </button>
                        <button type="button" className="btn btn-cream" onClick={() => document.getElementById("christmas")?.scrollIntoView({ behavior: "smooth" })}>
                          Lanjut ke Berkat Natal
                        </button>
                      </div>
                    </motion.div>
                  </div>
                )}
              </div>
            </div>

            <p className="mt-4 text-center font-label text-xs leading-relaxed text-forest/50">
              Cukup pakai satu jempol. Tekan balonnya, dengar bunyi pop, lalu lanjut ke bagian berikutnya.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
