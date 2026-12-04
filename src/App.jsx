import { useCallback, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import BirthdayOpening from './sections/BirthdayOpening'
import GreetingCard from './sections/GreetingCard'
import BirthdayCake from './sections/BirthdayCake'
import MemoriesGallery from './sections/MemoriesGallery'
import BalloonGame from './sections/BalloonGame'
import ChristmasBlessings from './sections/ChristmasBlessings'
import SecretLetter from './sections/SecretLetter'
import BirthdayPoster from './sections/BirthdayPoster'
import FinalCelebration from './sections/FinalCelebration'
import Navigation from './components/layout/Navigation'
import MusicPlayer from './components/layout/MusicPlayer'
import ErrorBoundary from './components/ui/ErrorBoundary'
import { siteConfig } from './data/siteConfig'

function SectionFallback({ name }) {
  return (
    <section className="section shell text-center">
      <p className="mx-auto max-w-md rounded-[2rem] border border-forest/10 bg-cream/75 p-6 font-label text-sm leading-relaxed text-forest/60">
        Bagian kecil ini{name ? ` (${name})` : ''} lagi bermasalah. Muat ulang halaman buat mencobanya lagi. ♡
      </p>
    </section>
  )
}

function Guarded({ name, children }) {
  return (
    <ErrorBoundary fallback={<SectionFallback name={name} />}>{children}</ErrorBoundary>
  )
}

function OpeningFallback({ onEnter }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-milk px-6 text-center">
      <div>
        <h1 className="title-lg text-forest">Happy Birthday, Gressia!</h1>
        <p className="lead mx-auto mt-3 max-w-sm">
          Dunia kecil yang dibuat khusus buat kamu. Tekan tombol di bawah buat masuk.
        </p>
        <button type="button" className="btn btn-primary mt-6" onClick={onEnter}>
          Enter Gress&apos;s World ♡
        </button>
      </div>
    </div>
  )
}

export default function App() {
  const [entered, setEntered] = useState(false)

  const enter = useCallback(() => {
    setEntered(true)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  const replay = useCallback(() => {
    setEntered(false)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  return (
    <div className="min-h-screen">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:font-display focus:text-cream"
      >
        Lewati ke isi halaman
      </a>

      <ErrorBoundary fallback={entered ? null : <OpeningFallback onEnter={enter} />}>
        <AnimatePresence>
          {!entered && <BirthdayOpening key="opening" onEnter={enter} />}
        </AnimatePresence>
      </ErrorBoundary>

      {entered && (
        <>
          <ErrorBoundary fallback={null}>
            <Navigation />
          </ErrorBoundary>

          <main id="main">
            <span id="opening" className="sr-only" aria-hidden="true" />

            <Guarded name="the greeting">
              <GreetingCard />
            </Guarded>
            <Guarded name="the cake">
              <BirthdayCake />
            </Guarded>
            {siteConfig.features.gallery !== false && (
              <Guarded name="the gallery">
                <MemoriesGallery />
              </Guarded>
            )}
            {siteConfig.features.game !== false && (
              <Guarded name="the balloon game">
                <BalloonGame />
              </Guarded>
            )}
            {siteConfig.features.christmas !== false && (
              <Guarded name="the Christmas blessings">
                <ChristmasBlessings />
              </Guarded>
            )}
            {siteConfig.features.letter !== false && (
              <Guarded name="the secret letter">
                <SecretLetter />
              </Guarded>
            )}
            {siteConfig.features.poster !== false && (
              <Guarded name="the artwork">
                <BirthdayPoster />
              </Guarded>
            )}
            <Guarded name="the finale">
              <FinalCelebration onReplay={replay} />
            </Guarded>
          </main>

          <ErrorBoundary fallback={null}>
            <MusicPlayer />
          </ErrorBoundary>
        </>
      )}
    </div>
  )
}
