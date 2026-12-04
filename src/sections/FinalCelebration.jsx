import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { Check, Heart, PartyPopper, RotateCcw, Share2, Sparkles } from 'lucide-react'
import { siteConfig } from '../data/siteConfig'
import { fireworks } from '../utils/confetti'
import Reveal from '../components/ui/Reveal'
import { gallery } from '../data/gallery'

async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    try {
      const area = document.createElement('textarea')
      area.value = text
      area.setAttribute('readonly', '')
      area.style.position = 'fixed'
      area.style.opacity = '0'
      document.body.appendChild(area)
      area.select()
      const ok = document.execCommand('copy')
      document.body.removeChild(area)
      return ok
    } catch {
      return false
    }
  }
}

export default function FinalCelebration({ onReplay }) {
  const { final, signature, tagline, recipient } = siteConfig
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })
  const reduce = useReducedMotion()
  const fired = useRef(false)
  const [toast, setToast] = useState('')
  const [shareOpen, setShareOpen] = useState(false)
  const [cardUrl, setCardUrl] = useState('')
  const [cardBlob, setCardBlob] = useState(null)
  const [generating, setGenerating] = useState(false)

  useEffect(() => {
    if (!inView || fired.current) return
    fired.current = true
    fireworks()
  }, [inView])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(''), 2400)
    return () => window.clearTimeout(timer)
  }, [toast])

  const loadRandomPhoto = async () => {
    const candidates = [...gallery].sort(() => Math.random() - 0.5)
    for (const photo of candidates) {
      try {
        const image = await new Promise((resolve, reject) => {
          const candidate = new Image()
          candidate.onload = () => resolve(candidate)
          candidate.onerror = reject
          candidate.src = photo.src
        })
        return image
      } catch {
        // Skip missing personal photos and try another slot.
      }
    }
    return null
  }

  const createBirthdayCard = async () => {
    setGenerating(true)
    try {
      const canvas = document.createElement('canvas')
      canvas.width = 1080
      canvas.height = 1350
      const ctx = canvas.getContext('2d')
      if (!ctx) throw new Error('Canvas is unavailable')

      const background = ctx.createLinearGradient(0, 0, 1080, 1350)
      background.addColorStop(0, '#EDF3E5')
      background.addColorStop(0.55, '#FFF4DC')
      background.addColorStop(1, '#C9DDBB')
      ctx.fillStyle = background
      ctx.fillRect(0, 0, 1080, 1350)

      ctx.fillStyle = 'rgba(255,255,255,.62)'
      ctx.beginPath()
      ctx.roundRect(48, 48, 984, 1254, 52)
      ctx.fill()
      ctx.strokeStyle = 'rgba(52,75,59,.14)'
      ctx.lineWidth = 3
      ctx.stroke()

      const photo = await loadRandomPhoto()
      ctx.save()
      ctx.beginPath()
      ctx.roundRect(100, 112, 880, 650, 36)
      ctx.clip()
      if (photo) {
        const scale = Math.max(880 / photo.width, 650 / photo.height)
        const width = photo.width * scale
        const height = photo.height * scale
        ctx.drawImage(photo, 100 + (880 - width) / 2, 112 + (650 - height) / 2, width, height)
      } else {
        const placeholder = ctx.createLinearGradient(100, 112, 980, 762)
        placeholder.addColorStop(0, '#C9DDBB')
        placeholder.addColorStop(1, '#F5BFC1')
        ctx.fillStyle = placeholder
        ctx.fillRect(100, 112, 880, 650)
        ctx.fillStyle = '#344B3B'
        ctx.textAlign = 'center'
        ctx.font = '600 42px sans-serif'
        ctx.fillText('Kenangan Gress', 540, 445)
        ctx.font = '28px sans-serif'
        ctx.fillText('Foto bisa ditambahkan nanti ♡', 540, 500)
      }
      ctx.restore()

      ctx.textAlign = 'center'
      ctx.fillStyle = '#344B3B'
      ctx.font = '700 74px sans-serif'
      ctx.fillText('Selamat Ulang Tahun', 540, 890)
      ctx.font = '700 112px sans-serif'
      ctx.fillText('Gressia!', 540, 1015)
      ctx.font = '36px sans-serif'
      ctx.fillStyle = 'rgba(52,75,59,.82)'
      ctx.fillText('Semoga sehat, bahagia, dan terus berani', 540, 1100)
      ctx.fillText('meraih semua cita-citamu.', 540, 1150)
      ctx.font = '600 32px sans-serif'
      ctx.fillText('Dari Abang, dengan doa dan dukungan ♡', 540, 1240)
      ctx.font = '26px sans-serif'
      ctx.fillStyle = 'rgba(52,75,59,.56)'
      ctx.fillText('04 · 12 · 2026', 540, 1285)

      const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'))
      if (!blob) throw new Error('Gagal membuat gambar')
      if (cardUrl) URL.revokeObjectURL(cardUrl)
      setCardBlob(blob)
      setCardUrl(URL.createObjectURL(blob))
      setShareOpen(true)
    } catch {
      setToast('Kartu belum bisa dibuat. Coba lagi ya.')
    } finally {
      setGenerating(false)
    }
  }

  const saveCard = () => {
    if (!cardUrl) return
    const link = document.createElement('a')
    link.href = cardUrl
    link.download = 'kartu-ulang-tahun-gressia.png'
    document.body.appendChild(link)
    link.click()
    link.remove()
    setToast('Kartu ucapan tersimpan ♡')
  }

  const shareImage = async () => {
    if (!cardBlob) return
    const file = new File([cardBlob], 'kartu-ulang-tahun-gressia.png', { type: 'image/png' })
    try {
      if (navigator.canShare?.({ files: [file] }) && navigator.share) {
        await navigator.share({ files: [file], title: 'Kartu ulang tahun Gressia', text: final.shareText })
        return
      }
    } catch (error) {
      if (error?.name === 'AbortError') return
    }
    saveCard()
    setToast('Gambar disimpan. Kamu bisa unggah atau kirim dari Galeri.')
  }

  const shareLink = async () => {
    const copied = await copyToClipboard(window.location.href)
    setToast(copied ? 'Link website berhasil disalin ♡' : 'Belum bisa menyalin link.')
  }

  const shareWhatsApp = () => {
    const text = encodeURIComponent(final.shareText + ' ' + window.location.href)
    window.open('https://wa.me/?text=' + text, '_blank', 'noopener,noreferrer')
  }

  const shareFacebook = () => {
    const url = encodeURIComponent(window.location.href)
    window.open('https://www.facebook.com/sharer/sharer.php?u=' + url, '_blank', 'noopener,noreferrer')
  }

  const shareInstagram = () => {
    saveCard()
    setToast('Kartunya tersimpan. Buka Instagram lalu unggah dari Galeri ya.')
  }

  return (
    <section
      id="final"
      ref={ref}
      aria-labelledby="final-title"
      className="section relative overflow-hidden bg-gradient-to-b from-cream via-[#eaf2df] to-[#cfe2c2]"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="dot-grid absolute inset-0 opacity-25" />
        <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-berry/25 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-matcha/40 blur-3xl" />
        <div className="absolute left-1/2 top-10 h-64 w-64 -translate-x-1/2 rounded-full bg-cream/60 blur-3xl" />
      </div>

      <div className="shell relative text-center">
        <Reveal>
          <span className="chip mx-auto">
            <PartyPopper size={14} />
            {final.kicker}
          </span>
        </Reveal>

        <Reveal delay={0.06}>
          <h2 id="final-title" className="title-xl mx-auto mt-5 max-w-3xl text-forest text-balance">
            {final.title}
          </h2>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="lead mx-auto mt-5 max-w-2xl text-pretty">{final.message}</p>
        </Reveal>

        <Reveal delay={0.18}>
          <div className="mx-auto mt-8 flex max-w-md flex-col items-center gap-3 rounded-[2rem] border border-forest/10 bg-cream/80 p-6 shadow-soft">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-berry/50 text-forest">
              <Heart size={24} fill="currentColor" strokeWidth={0} />
            </span>
            <p className="font-display text-lg text-forest">{signature}</p>
            <p className="font-label text-xs uppercase tracking-[0.16em] text-forest/50">
              {recipient.fullName}
            </p>
            <p className="font-label text-[0.65rem] uppercase tracking-[0.2em] text-forest/45">
              04 · 12 · 2026 · {recipient.age} tahun
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button type="button" className="btn btn-primary" onClick={onReplay}>
              <RotateCcw size={18} />
              {final.replayLabel}
            </button>
            <button type="button" className="btn btn-cream" onClick={createBirthdayCard} disabled={generating}>
              <Share2 size={18} />
              {generating ? "Lagi bikin kartu…" : final.shareLabel}
            </button>
          </div>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-10 flex flex-col items-center gap-2">
            <span className="flex items-center gap-2 font-label text-[0.65rem] uppercase tracking-[0.22em] text-forest/45">
              <Sparkles size={13} />
              {tagline}
            </span>
            <p className="font-label text-[0.6rem] uppercase tracking-[0.18em] text-forest/35">
              Dunia kecil yang dibuat khusus buat kamu · 2026
            </p>
          </div>
        </Reveal>
      </div>

      {/* CSS fireworks decoration */}
      {!reduce && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {[
            { left: '12%', top: '18%', delay: '0s', color: '#F5BFC1' },
            { left: '82%', top: '14%', delay: '1.2s', color: '#A8C69F' },
            { left: '70%', top: '58%', delay: '2.1s', color: '#FFF4DC' },
            { left: '22%', top: '64%', delay: '0.7s', color: '#E79A9D' }
          ].map((burst, index) => (
            <motion.span
              key={index}
              className="absolute h-2 w-2 rounded-full"
              style={{ left: burst.left, top: burst.top, background: burst.color }}
              animate={{ scale: [0, 1, 0], opacity: [0, 0.7, 0] }}
              transition={{
                duration: 2.4,
                delay: Number.parseFloat(burst.delay),
                repeat: Infinity,
                repeatDelay: 2.4,
                ease: 'easeOut'
              }}
            />
          ))}
        </div>
      )}

      <AnimatePresence>
        {shareOpen && (
          <motion.div
            className="fixed inset-0 z-[100] grid place-items-center bg-forest/65 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShareOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="share-card-title"
              className="max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-[2rem] bg-cream p-5 shadow-lift"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 id="share-card-title" className="font-display text-2xl text-forest">Kartu ucapan udah jadi!</h3>
                  <p className="mt-1 text-sm text-forest/65">Pilih mau disimpan atau dibagikan ke mana.</p>
                </div>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShareOpen(false)}>Tutup</button>
              </div>
              {cardUrl && <img src={cardUrl} alt="Kartu ucapan ulang tahun Gressia" className="mt-4 max-h-[42vh] w-full rounded-2xl object-contain shadow-soft" />}
              <div className="mt-4 grid grid-cols-2 gap-2">
                <button type="button" className="btn btn-primary" onClick={saveCard}>Simpan gambar</button>
                <button type="button" className="btn btn-matcha" onClick={shareImage}>Bagikan gambar</button>
                <button type="button" className="btn btn-cream" onClick={shareWhatsApp}>WhatsApp</button>
                <button type="button" className="btn btn-cream" onClick={shareFacebook}>Facebook</button>
                <button type="button" className="btn btn-cream" onClick={shareInstagram}>Instagram</button>
                <button type="button" className="btn btn-ghost" onClick={shareLink}>Salin link</button>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-forest/55">Instagram tidak mengizinkan website menerbitkan posting langsung. Simpan kartu ini, lalu unggah melalui aplikasi Instagram. Bagikan gambar memakai menu berbagi HP untuk memilih aplikasi yang mendukung.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            className="fixed bottom-24 left-1/2 z-[90] -translate-x-1/2 rounded-full bg-forest px-5 py-3 font-label text-sm text-cream shadow-lift"
            role="status"
            aria-live="polite"
            initial={reduce ? false : { opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
          >
            <span className="inline-flex items-center gap-2">
              <Check size={16} />
              {toast}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
