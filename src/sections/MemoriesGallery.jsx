import { useCallback, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Camera, Heart, Maximize2 } from 'lucide-react'
import { gallery } from '../data/gallery'
import { siteConfig } from '../data/siteConfig'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'
import Lightbox from '../components/ui/Lightbox'
import PhotoPlaceholder from '../components/ui/PhotoPlaceholder'

function MemoryVisual({ photo, index, className = '' }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <PhotoPlaceholder
        index={index}
        label={siteConfig.gallery.slotLabel}
        className={`h-full w-full ${className}`}
      />
    )
  }

  return (
    <img
      src={photo.src}
      alt={photo.alt}
      loading="lazy"
      decoding="async"
      className={`h-full w-full object-cover transition duration-700 group-hover:scale-[1.04] ${className}`}
      onError={() => setFailed(true)}
    />
  )
}

export default function MemoriesGallery() {
  const { gallery: galleryCopy } = siteConfig
  const [active, setActive] = useState(null)
  const [activeFailed, setActiveFailed] = useState(false)

  const open = (index) => {
    setActiveFailed(false)
    setActive(index)
  }

  const next = useCallback(() => {
    setActive((current) => (current === null ? current : (current + 1) % gallery.length))
    setActiveFailed(false)
  }, [])

  const previous = useCallback(() => {
    setActive((current) =>
      current === null ? current : (current - 1 + gallery.length) % gallery.length
    )
    setActiveFailed(false)
  }, [])

  const activePhoto = active === null ? null : gallery[active]

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-title"
      className="section overflow-hidden bg-milk"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-20 top-20 h-64 w-64 rounded-full bg-pistachio/50 blur-3xl" />
        <div className="absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-berry/20 blur-3xl" />
      </div>

      <div className="shell relative">
        <SectionHeading
          id="gallery-title"
          kicker={galleryCopy.kicker}
          title={galleryCopy.title}
          intro={galleryCopy.intro}
        />

        <Reveal delay={0.1}>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <span className="chip">
              <Camera size={13} />
              16 foto kenangan
            </span>
            <span className="chip">
              <Maximize2 size={13} />
              Tekan untuk membuka
            </span>
          </div>
        </Reveal>

        <div className="mt-8 grid auto-rows-[9rem] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[10.5rem] sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {gallery.map((photo, index) => {
            const featured = index === 0
            return (
              <Reveal
                key={photo.id}
                delay={Math.min(index * 0.025, 0.25)}
                className={featured ? 'col-span-2 row-span-2' : ''}
              >
                <button
                  type="button"
                  onClick={() => open(index)}
                  aria-label={`${galleryCopy.openLabel} ${index + 1}: ${photo.alt}`}
                  className={`group relative h-full w-full overflow-hidden rounded-[1.4rem] bg-pistachio/40 text-left shadow-soft ring-1 ring-forest/10 transition duration-300 hover:-translate-y-0.5 hover:shadow-lift focus-visible:-translate-y-0.5 ${
                    featured ? 'rounded-[1.8rem]' : ''
                  }`}
                >
                  <MemoryVisual photo={photo} index={index} />

                  <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest/65 via-forest/0 to-transparent opacity-80 transition group-hover:opacity-95" />

                  <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 sm:p-4">
                    <span>
                      <span className="block font-display text-sm text-cream sm:text-base">
                        {photo.caption}
                      </span>
                      <span className="mt-0.5 block font-label text-[0.6rem] uppercase tracking-[0.16em] text-cream/70">
                        Kenangan {String(index + 1).padStart(2, '0')}
                      </span>
                    </span>
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-cream/20 text-cream backdrop-blur-sm">
                      <Maximize2 size={14} />
                    </span>
                  </span>

                  <span className="pointer-events-none absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-cream/25 text-cream backdrop-blur-sm">
                    <Heart size={14} fill="currentColor" strokeWidth={0} />
                  </span>
                </button>
              </Reveal>
            )
          })}
        </div>

        {import.meta.env.DEV && (
          <p className="mt-6 text-center font-label text-xs leading-relaxed text-forest/45">
            Catatan dev: tambah foto ke <code>public/assets/images/memories/photo-01.webp</code> …{' '}
            <code>photo-16.webp</code>. Foto yang belum ada diganti placeholder cantik.
          </p>
        )}
      </div>

      <Lightbox
        open={active !== null}
        onClose={() => setActive(null)}
        onPrev={previous}
        onNext={next}
        counter={active !== null ? `${String(active + 1).padStart(2, '0')} / 16` : ''}
        label="Lihat kenangan"
      >
        {activePhoto && (
          <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activePhoto.id}
            initial={{ opacity: 0, x: 24, scale: 0.985 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -18, scale: 0.99 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden rounded-[1.6rem] bg-milk shadow-lift"
          >
            <div className="relative grid max-h-[68vh] min-h-[42vh] place-items-center bg-forest/95">
              {activeFailed ? (
                <PhotoPlaceholder
                  index={active}
                  label={siteConfig.gallery.slotLabel}
                  className="h-full min-h-[42vh] w-full"
                />
              ) : (
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  className="max-h-[68vh] w-full object-contain"
                  onError={() => setActiveFailed(true)}
                />
              )}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:p-5">
              <div>
                <p className="font-display text-lg text-forest">{activePhoto.caption}</p>
                <p className="mt-0.5 font-label text-xs uppercase tracking-[0.16em] text-forest/50">
                  Kenangan {String(active + 1).padStart(2, '0')} {galleryCopy.counterSuffix}
                </p>
              </div>
              <p className="max-w-xs text-sm leading-relaxed text-forest/60">{activePhoto.alt}</p>
            </div>
          </motion.div>
          </AnimatePresence>
        )}
      </Lightbox>
    </section>
  )
}
