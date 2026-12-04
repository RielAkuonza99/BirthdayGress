import { useMemo } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Quote, Snowflake, Star } from 'lucide-react'
import { verses } from '../data/verses'
import { siteConfig } from '../data/siteConfig'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'

const lightColors = ['#FFD27A', '#F5BFC1', '#FFF4DC', '#C9DDBB']

function ChristmasScene() {
  const stars = useMemo(
    () =>
      Array.from({ length: 34 }, (_, index) => ({
        id: index,
        left: (index * 29) % 96,
        top: (index * 17) % 58,
        size: 1 + (index % 3),
        delay: (index * 0.37) % 3.4
      })),
    []
  )

  const snow = useMemo(
    () =>
      Array.from({ length: 20 }, (_, index) => ({
        id: index,
        left: (index * 41) % 98,
        size: 2 + (index % 4),
        duration: 9 + (index % 6) * 2,
        delay: (index * 0.9) % 9,
        drift: (index % 2 === 0 ? 1 : -1) * (10 + (index % 5) * 8)
      })),
    []
  )

  const treeLights = useMemo(
    () =>
      Array.from({ length: 16 }, (_, index) => ({
        id: index,
        x: 40 + ((index * 37) % 140),
        y: 90 + ((index * 23) % 150),
        color: lightColors[index % lightColors.length],
        delay: (index * 0.23) % 2.4
      })),
    []
  )

  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] border border-cream/10 bg-gradient-to-b from-[#08130f] via-[#0d2119] to-[#183528] shadow-lift">
      {/* moon */}
      <div className="absolute right-8 top-8 h-14 w-14 rounded-full bg-cream shadow-glow sm:h-16 sm:w-16">
        <div className="absolute -left-2 top-1 h-3 w-3 rounded-full bg-[#e9dcbd]/50" />
        <div className="absolute left-4 top-8 h-2 w-2 rounded-full bg-[#e9dcbd]/40" />
      </div>
      <div className="absolute right-4 top-4 h-24 w-24 rounded-full bg-cream/10 blur-2xl" />

      {/* stars */}
      <div className="absolute inset-0" aria-hidden="true">
        {stars.map((star) => (
          <span
            key={star.id}
            className="absolute animate-twinkle rounded-full bg-cream"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: star.size,
              height: star.size,
              animationDelay: `${star.delay}s`
            }}
          />
        ))}
      </div>

      {/* snow */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        {snow.map((flake) => (
          <span
            key={flake.id}
            className="absolute top-0 animate-snowfall rounded-full bg-cream/80"
            style={{
              left: `${flake.left}%`,
              width: flake.size,
              height: flake.size,
              animationDuration: `${flake.duration}s`,
              animationDelay: `${flake.delay}s`,
              '--snow-drift': `${flake.drift}px`
            }}
          />
        ))}
      </div>

      {/* ground */}
      <div className="absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-b from-[#f7fbf7] via-[#edf5ef] to-[#dce9e0]" />
      <div className="absolute inset-x-0 bottom-0 h-[28%] overflow-hidden" aria-hidden="true">
        <div className="absolute -bottom-16 left-1/2 h-40 w-[130%] -translate-x-1/2 rounded-[50%] bg-[#f8fbf8] shadow-[0_-10px_35px_rgba(255,255,255,.25)]" />
      </div>

      {/* tree glow */}
      <div className="absolute bottom-[10%] left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-[#2f6b4d]/25 blur-3xl" />

      {/* tree */}
      <svg
        viewBox="0 0 220 300"
        className="absolute bottom-[8%] left-1/2 h-[64%] -translate-x-1/2"
        role="img"
        aria-label={siteConfig.christmas.treeLabel}
      >
        <rect x="100" y="238" width="20" height="42" rx="5" fill="#2a1f16" />
        <polygon points="110,34 178,132 42,132" fill="#123326" stroke="#1e4a36" strokeWidth="2" />
        <polygon points="110,80 190,184 30,184" fill="#0f2c21" stroke="#1b4331" strokeWidth="2" />
        <polygon points="110,128 202,240 18,240" fill="#0c261c" stroke="#173a2a" strokeWidth="2" />

        {/* snow on branches */}
        <path d="M70 118q20 8 40 0t40 0" fill="none" stroke="#FFF4DC" strokeOpacity=".18" strokeWidth="5" strokeLinecap="round" />
        <path d="M58 168q26 9 52 0t52 0" fill="none" stroke="#FFF4DC" strokeOpacity=".16" strokeWidth="5" strokeLinecap="round" />
        <path d="M46 222q32 10 64 0t64 0" fill="none" stroke="#FFF4DC" strokeOpacity=".14" strokeWidth="5" strokeLinecap="round" />

        {/* warm lights */}
        {treeLights.map((light) => (
          <g key={light.id} className="animate-twinkle" style={{ animationDelay: `${light.delay}s` }}>
            <circle cx={light.x} cy={light.y} r="3.2" fill={light.color} />
            <circle cx={light.x} cy={light.y} r="7" fill={light.color} opacity=".18" />
          </g>
        ))}

        {/* star */}
        <g transform="translate(110 30)">
          <polygon
            points="0,-18 5,-5 19,-5 8,3 12,17 0,9 -12,17 -8,3 -19,-5 -5,-5"
            fill="#FFD27A"
          />
          <circle cx="0" cy="0" r="20" fill="#FFD27A" opacity=".14" />
        </g>
      </svg>

      {/* Sosok Yesus simbolis dengan wajah bercahaya. */}
      <svg viewBox="0 0 180 260" className="absolute bottom-[10%] right-[5%] h-[43%]" role="img" aria-label="Sosok Yesus dengan wajah bercahaya">
        <defs>
          <radialGradient id="jesus-halo"><stop offset="0" stopColor="#FFFDF1"/><stop offset=".45" stopColor="#FFE6A8" stopOpacity=".72"/><stop offset="1" stopColor="#FFE6A8" stopOpacity="0"/></radialGradient>
          <linearGradient id="jesus-robe" x1="0" x2="1"><stop stopColor="#FFFDF7"/><stop offset="1" stopColor="#DCE8DC"/></linearGradient>
        </defs>
        <ellipse cx="91" cy="65" rx="70" ry="70" fill="url(#jesus-halo)"/>
        <path d="M67 68q-7-40 21-48 34-8 39 35l-8 27Z" fill="#49382B"/>
        <ellipse cx="92" cy="59" rx="22" ry="27" fill="#D9A77E"/>
        <path d="M69 52q-1-31 23-34 25 2 26 31-10-12-23-13-12 0-26 16" fill="#49382B"/>
        <path d="M80 61q4 3 8 0m10 0q4 3 8 0" stroke="#654532" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <path d="M88 73q4 3 8 0" stroke="#8D5F49" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <path d="M61 94q30-18 61 0l29 130H30Z" fill="url(#jesus-robe)" stroke="#F8EED8" strokeWidth="2"/>
        <path d="M91 94v116m-28-99q-12 33-5 69m57-69q12 33 5 69" stroke="#C7D7C7" strokeWidth="3" fill="none"/>
        <path d="M63 113q-24 12-27 40m83-40q24 12 27 40" stroke="#D9A77E" strokeWidth="11" strokeLinecap="round" fill="none"/>
        <ellipse cx="91" cy="228" rx="57" ry="7" fill="#9BAFA2" opacity=".25"/>
      </svg>
      {/* bottom label */}
      <div className="absolute inset-x-0 bottom-4 flex justify-center">
        <span className="chip chip-dark">
          <Snowflake size={13} />
          Malam Natal
        </span>
      </div>
    </div>
  )
}

export default function ChristmasBlessings() {
  const { christmas } = siteConfig
  const reduce = useReducedMotion()

  return (
    <section
      id="christmas"
      aria-labelledby="christmas-title"
      className="section relative overflow-hidden bg-night text-cream"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(60rem_40rem_at_20%_0%,rgba(47,107,77,.28),transparent_60%)]" />
        <div className="dot-grid-light absolute inset-0 opacity-40" />
        <div className="absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-[#2f6b4d]/20 blur-3xl" />
        <div className="absolute -right-24 top-10 h-80 w-80 rounded-full bg-berry/10 blur-3xl" />
      </div>

      <div className="shell relative grid items-center gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:gap-14">
        <Reveal className="order-2 lg:order-1">
          <ChristmasScene />
        </Reveal>

        <div className="order-1 lg:order-2">
          <SectionHeading
            id="christmas-title"
            kicker={christmas.kicker}
            title={christmas.title}
            intro={christmas.intro}
            align="left"
            tone="dark"
          />

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {verses.map((verse, index) => (
              <Reveal key={verse.id} delay={0.08 + index * 0.07}>
                <article className="flex h-full flex-col rounded-[1.5rem] border border-cream/10 bg-cream p-4 text-forest shadow-soft sm:p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm text-berry-deep">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <Star size={16} className="text-matcha" fill="currentColor" strokeWidth={0} />
                  </div>
                  <h3 className="mt-2 font-label text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-forest/55">
                    {verse.reference}
                  </h3>
                  <div className="mt-2 flex gap-2">
                    <Quote size={15} className="mt-0.5 shrink-0 text-berry-deep/70" />
                    <p lang="id" className="text-sm leading-relaxed text-forest/85">
                      {verse.text}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.4}>
            <p className="mt-6 flex items-center gap-2 font-display text-lg text-cream/85">
              <Snowflake size={17} className="text-matcha" />
              {christmas.closing}
            </p>
          </Reveal>
        </div>
      </div>

      {!reduce && (
        <motion.div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cream/30 to-transparent"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        />
      )}
    </section>
  )
}
