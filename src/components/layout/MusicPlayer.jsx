import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Music, Pause, Play, Volume1, Volume2, VolumeX } from 'lucide-react'
import { siteConfig } from '../../data/siteConfig'

export default function MusicPlayer({ enabled = false }) {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [volume, setVolume] = useState(0.6)
  const [hidden, setHidden] = useState(false)
  const [message, setMessage] = useState('Musik siap diputar setelah kamu masuk')

  useEffect(() => {
    let cancelled = false
    const audio = new Audio(siteConfig.music.src)
    audio.preload = 'auto'
    audio.loop = true
    audio.volume = volume
    audioRef.current = audio

    const onPlay = () => { setPlaying(true); setMessage('Musik lagi diputar') }
    const onPause = () => { setPlaying(false); setMessage('Musik dijeda') }
    const onError = () => { setPlaying(false); setMessage('File musiknya belum ada') }
    const stopAudio = () => audio.pause()
    const stopWhenHidden = () => { if (document.visibilityState !== 'visible') audio.pause() }
    const startFromEnter = () => {
      if (cancelled) return
      audio.currentTime = 0
      audio.play().catch(() => {
        if (!cancelled) setMessage('Tekan putar buat mulai musiknya')
      })
    }

    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('error', onError)
    window.addEventListener('birthday-enter', startFromEnter)
    window.addEventListener('birthday-stop', stopAudio)
    window.addEventListener('pagehide', stopAudio)
    window.addEventListener('beforeunload', stopAudio)
    document.addEventListener('visibilitychange', stopWhenHidden)
    audio.load()

    return () => {
      cancelled = true
      audio.pause()
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('error', onError)
      window.removeEventListener('birthday-enter', startFromEnter)
      window.removeEventListener('birthday-stop', stopAudio)
      window.removeEventListener('pagehide', stopAudio)
      window.removeEventListener('beforeunload', stopAudio)
      document.removeEventListener('visibilitychange', stopWhenHidden)
      audio.removeAttribute('src')
      audio.load()
      audioRef.current = null
    }
  }, [])


  useEffect(() => {
    if (!audioRef.current) return
    audioRef.current.volume = volume
    audioRef.current.muted = muted
  }, [volume, muted])

  const toggle = async () => {
    const audio = audioRef.current
    if (!audio) return
    if (!audio.paused) {
      audio.pause()
      return
    }
    try {
      await audio.play()
    } catch {
      setMessage('File musiknya belum ada')
    }
  }

  if (!enabled) return null

  if (hidden) {
    return (
      <button
        type="button"
        aria-label="Tampilkan pemutar musik"
        onClick={() => setHidden(false)}
        className="btn btn-cream btn-icon fixed right-3 z-40 shadow-lift md:left-3 md:right-auto"
        style={{ bottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
      >
        <Music size={20} />
        {playing && (
          <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-cream bg-matcha" />
        )}
      </button>
    )
  }

  return (
    <div
      role="group"
      aria-label="Pemutar musik"
      className="fixed right-3 z-40 flex max-w-[calc(100vw-1.5rem)] items-center gap-1.5 rounded-full border border-forest/10 bg-cream/95 p-1.5 shadow-lift backdrop-blur-sm md:left-3 md:right-auto"
      style={{ bottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
    >
      <button
        type="button"
        className="btn btn-primary btn-icon h-11 w-11 shrink-0"
        onClick={toggle}
        aria-label={playing ? 'Jeda musik' : 'Putar musik'}
        title={playing ? 'Jeda musik' : 'Putar musik'}
      >
        {playing ? <Pause size={19} /> : <Play size={19} />}
      </button>

      <div className="hidden min-w-0 flex-col px-1 sm:flex">
        <span className="font-label text-[0.55rem] uppercase tracking-[0.18em] text-forest/45">
          Musik
        </span>
        <span className="max-w-[7.5rem] truncate font-display text-xs text-forest/80">
          {siteConfig.music.title}
        </span>
      </div>

      <div className="flex h-5 w-5 items-end gap-0.5 px-0.5" aria-hidden="true">
        {[0, 1, 2].map((bar) => (
          <span
            key={bar}
            className={`w-1 rounded-full bg-matcha ${playing ? 'animate-bounce' : ''}`}
            style={{
              height: playing ? undefined : 5 + bar * 2,
              animationDelay: `${bar * 120}ms`,
              animationDuration: '0.9s'
            }}
          />
        ))}
      </div>

      <span
        role="status"
        aria-live="polite"
        className="sr-only min-[460px]:not-sr-only min-[460px]:w-28 min-[460px]:truncate min-[460px]:text-xs min-[460px]:text-forest/60"
      >
        {message}
      </span>

      <button
        type="button"
        className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-forest/75 transition hover:bg-pistachio/60 hover:text-forest"
        onClick={() => setMuted((current) => !current)}
        aria-label={muted ? 'Nyalakan suara' : 'Matikan suara'}
        title={muted ? 'Nyalakan suara' : 'Matikan suara'}
      >
        {muted ? <VolumeX size={19} /> : volume < 0.35 ? <Volume1 size={19} /> : <Volume2 size={19} />}
      </button>

      <input
        type="range"
        min="0"
        max="1"
        step="0.05"
        value={volume}
        onChange={(event) => setVolume(Number(event.target.value))}
        aria-label="Volume musik"
        className="w-14 accent-[#344B3B] sm:w-16"
      />

      <button
        type="button"
        className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-forest/75 transition hover:bg-pistachio/60 hover:text-forest"
        onClick={() => setHidden(true)}
        aria-label="Sembunyikan pemutar musik"
        title="Sembunyikan pemutar"
      >
        <ChevronDown size={19} />
      </button>
    </div>
  )
}
