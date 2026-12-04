import { useState } from 'react'
import { Heart, Image as ImageIcon, Maximize2, Sparkles, Star } from 'lucide-react'
import { siteConfig } from '../data/siteConfig'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'
import Lightbox from '../components/ui/Lightbox'

function PosterPlaceholder({ compact = false }) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#dcebd2] via-[#fff4dc] to-[#f5bfc1] p-6 text-center">
      <div className="pointer-events-none absolute inset-4 rounded-[1.4rem] border border-forest/15" />
      <span className="absolute left-5 top-5 h-3 w-3 rounded-full bg-berry-deep/70" />
      <span className="absolute right-7 top-9 h-2 w-2 rounded-full bg-matcha" />
      <span className="absolute bottom-10 left-8 h-2.5 w-2.5 rotate-45 bg-forest/25" />
      <span className="absolute bottom-16 right-6 h-4 w-4 rounded-full bg-cream" />

      <Star size={18} className="text-berry-deep" fill="currentColor" strokeWidth={0} />
      <p className="mt-3 font-label text-[0.6rem] uppercase tracking-[0.24em] text-forest/55">
        04 · 12 · 2026
      </p>
      <p className={`font-display leading-none text-forest ${compact ? 'text-6xl' : 'text-7xl sm:text-8xl'}`}>
        16
      </p>
      <p className="mt-1 font-display text-2xl text-forest">Gress</p>
      <p className="mt-2 font-label text-[0.62rem] uppercase tracking-[0.2em] text-forest/60">
        Selamat Ulang Tahun
      </p>

      <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-forest/10 px-3 py-1 font-label text-[0.58rem] uppercase tracking-[0.16em] text-forest/55">
        <Heart size={11} fill="currentColor" strokeWidth={0} />
        Tempat desain
      </span>
      <span className="absolute bottom-5 left-0 right-0 font-label text-[0.55rem] uppercase tracking-[0.18em] text-forest/40">
        1080 × 1350
      </span>
    </div>
  )
}

export default function BirthdayPoster() {
  const { poster } = siteConfig
  const [failed, setFailed] = useState(!poster.src)
  const [open, setOpen] = useState(false)

  return (
    <section
      id="poster"
      aria-labelledby="poster-title"
      className="section overflow-hidden bg-cream"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="dot-grid absolute inset-0 opacity-30" />
        <div className="absolute -left-24 top-16 h-72 w-72 rounded-full bg-pistachio/40 blur-3xl" />
        <div className="absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-berry/25 blur-3xl" />
      </div>

      <div className="shell relative grid items-center gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
        <div>
          <SectionHeading
            id="poster-title"
            kicker={poster.kicker}
            title={poster.title}
            intro={poster.intro}
            align="left"
          />

          <Reveal delay={0.16}>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="chip">
                <ImageIcon size={13} />
                4 : 5
              </span>
              <span className="chip">1080 × 1350</span>
            </div>
          </Reveal>

          <Reveal delay={0.22}>
            <div className="mt-7 rounded-2xl border border-forest/10 bg-white/45 p-4 sm:max-w-md">
              <p className="flex items-start gap-2 text-sm leading-relaxed text-forest/70">
                <Sparkles size={16} className="mt-0.5 shrink-0 text-berry-deep" />
                Tap the frame to see the artwork at full size. It is made to sit beautifully on a
                phone screen or a printed wall.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.28}>
            <button type="button" className="btn btn-primary mt-6" onClick={() => setOpen(true)}>
              <Maximize2 size={18} />
              {poster.openLabel}
            </button>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="relative mx-auto w-full max-w-sm">
            <div className="pointer-events-none absolute -inset-5 -z-10 rounded-[2.6rem] bg-gradient-to-br from-pistachio/50 via-transparent to-berry/30 blur-2xl" />
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={`${poster.openLabel}: ${poster.alt}`}
              className="group relative block w-full overflow-hidden rounded-[1.8rem] border border-forest/10 bg-milk shadow-lift transition duration-300 hover:-translate-y-1 hover:shadow-lift focus-visible:-translate-y-1"
            >
              <div className="aspect-[4/5] w-full">
                {failed ? (
                  <PosterPlaceholder />
                ) : (
                  <img
                    src={poster.src}
                    alt={poster.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                    onError={() => setFailed(true)}
                  />
                )}
              </div>
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-forest/70 to-transparent p-4 pt-10 text-cream">
                <span className="font-label text-[0.62rem] uppercase tracking-[0.16em]">
                  {poster.caption}
                </span>
                <span className="grid h-8 w-8 place-items-center rounded-full bg-cream/20 backdrop-blur-sm">
                  <Maximize2 size={14} />
                </span>
              </span>
            </button>
          </div>
        </Reveal>
      </div>

      {import.meta.env.DEV && (
        <p className="shell relative mt-8 text-center font-label text-xs leading-relaxed text-forest/45">
          Dev note: place the real artwork at <code>public/assets/images/poster/gressia-birthday-poster.webp</code>{' '}
          (1080 × 1350, 4:5). Until then, the designed placeholder is shown.
        </p>
      )}

      <Lightbox
        open={open}
        onClose={() => setOpen(false)}
        label="Birthday artwork viewer"
      >
        <div className="overflow-hidden rounded-[1.6rem] bg-milk shadow-lift">
          <div className="grid max-h-[74vh] min-h-[46vh] place-items-center bg-forest/95 p-3 sm:p-5">
            <div className="aspect-[4/5] max-h-[68vh] w-full max-w-md overflow-hidden rounded-[1.2rem]">
              {failed ? (
                <PosterPlaceholder compact />
              ) : (
                <img
                  src={poster.src}
                  alt={poster.alt}
                  className="h-full w-full object-contain"
                  onError={() => setFailed(true)}
                />
              )}
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 p-4">
            <p className="font-display text-lg text-forest">{poster.placeholderTitle}</p>
            <p className="font-label text-xs uppercase tracking-[0.16em] text-forest/50">
              {poster.caption}
            </p>
          </div>
        </div>
      </Lightbox>
    </section>
  )
}
