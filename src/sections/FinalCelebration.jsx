import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { Check, Download, Heart, PartyPopper, RotateCcw, Share2, Sparkles, X } from 'lucide-react'
import { gallery } from '../data/gallery'
import { siteConfig } from '../data/siteConfig'
import { fireworks } from '../utils/confetti'
import Reveal from '../components/ui/Reveal'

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
  const [cardBlob, setCardBlob] = useState(null)
  const [cardUrl, setCardUrl] = useState('')
  const [selectedMemory, setSelectedMemory] = useState(null)
  const [generating, setGenerating] = useState(false)

  const closeCard = () => {
    if (cardUrl) URL.revokeObjectURL(cardUrl)
    setCardUrl('')
    setCardBlob(null)
  }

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

  useEffect(() => {
    if (!cardUrl) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event) => {
      if (event.key === 'Escape') closeCard()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      document.removeEventListener('keydown', onKey)
    }
  }, [cardUrl])

  const makeGreetingCard = async () => {
    setGenerating(true)
    try {
      const photo = gallery[Math.floor(Math.random() * gallery.length)]
      const image = new Image()
      image.src = photo.src
      await new Promise((resolve, reject) => {
        image.onload = resolve
        image.onerror = reject
      })

      const canvas = document.createElement('canvas')
      canvas.width = 1080
      canvas.height = 1350
      const ctx = canvas.getContext('2d')
      if (!ctx) throw new Error('Canvas tidak tersedia')

      const scale = Math.max(canvas.width / image.width, canvas.height / image.height)
      const width = image.width * scale
      const height = image.height * scale
      ctx.drawImage(image, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height)

      const shade = ctx.createLinearGradient(0, 500, 0, 1350)
      shade.addColorStop(0, 'rgba(20,42,30,0)')
      shade.addColorStop(.35, 'rgba(20,42,30,.55)')
      shade.addColorStop(1, 'rgba(20,42,30,.94)')
      ctx.fillStyle = shade
      ctx.fillRect(0, 0, 1080, 1350)

      ctx.strokeStyle = 'rgba(255,244,220,.8)'
      ctx.lineWidth = 5
      ctx.strokeRect(42, 42, 996, 1266)
      ctx.textAlign = 'center'
      ctx.fillStyle = '#FFF4DC'
      ctx.font = '600 34px Arial'
      ctx.fillText('SELAMAT ULANG TAHUN', 540, 1010)
      ctx.font = 'bold 92px Arial'
      ctx.fillText('GRESSIA', 540, 1120)
      ctx.font = '25px Arial'
      ctx.fillText('INDRIANA MIKA GRESSIA SIAGIAN', 540, 1162)
      ctx.font = '31px Arial'
      ctx.fillText('4 DESEMBER 2026', 540, 1210)
      ctx.font = 'italic 31px Arial'
      ctx.fillText('Dengan sayang, Abang ♡', 540, 1262)

      const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png', 0.95))
      if (!blob) throw new Error('Gagal membuat gambar')
      const url = URL.createObjectURL(blob)
      setCardBlob(blob)
      setCardUrl(url)
      setSelectedMemory(photo)
    } catch (error) {
      setToast('Foto belum bisa dimuat untuk kartu. Coba lagi ya.')
    } finally {
      setGenerating(false)
    }
  }

  const downloadCard = () => {
    if (!cardUrl) return
    const link = document.createElement('a')
    link.href = cardUrl
    link.download = final.downloadName || 'kartu-ulang-tahun-gress.png'
    document.body.appendChild(link)
    link.click()
    link.remove()
    setToast('Kartu berhasil disimpan ♡')
  }

  const shareCard = async () => {
    if (!cardBlob) return
    const file = new File([cardBlob], final.downloadName || 'kartu-ulang-tahun-gress.png', { type: 'image/png' })
    try {
      if (navigator.canShare?.({ files: [file] }) && navigator.share) {
        await navigator.share({ files: [file], title: final.shareTitle, text: final.shareText })
      } else {
        downloadCard()
        setToast('Gambar disimpan. Kamu bisa unggah ke aplikasi pilihanmu.')
      }
    } catch (error) {
      if (error?.name !== 'AbortError') setToast('Gagal membuka menu berbagi.')
    }
  }

  const shareLink = async () => {
    const url = window.location.href
    const copied = await copyToClipboard(url)
    setToast(copied ? 'Link website berhasil disalin ♡' : url)
  }

  const openWhatsApp = () => {
    const text = encodeURIComponent(`${final.shareText} ${window.location.href}`)
    window.open(`https://wa.me/?text=${text}`, '_blank', 'noopener,noreferrer')
  }

  const openFacebook = () => {
    const url = encodeURIComponent(window.location.href)
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank', 'noopener,noreferrer')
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
              {final.cardDate} · {recipient.age} tahun
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button type="button" className="btn btn-primary" onClick={onReplay}>
              <RotateCcw size={18} />
              {final.replayLabel}
            </button>
            <button type="button" className="btn btn-cream" onClick={makeGreetingCard}>
              <Share2 size={18} />
              {generating ? 'Lagi bikin kartu…' : final.shareLabel}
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
              Dunia kecil yang Abang buat khusus buat kamu · 2026
            </p>
          </div>
        </Reveal>
      </div>

      <AnimatePresence>
        {cardUrl && (
          <motion.div className="fixed inset-0 z-[100] grid place-items-center bg-forest/75 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="share-card-title" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="relative max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-[2rem] bg-cream p-4 shadow-lift sm:p-6" initial={{ y: 22, scale: .97 }} animate={{ y: 0, scale: 1 }} exit={{ y: 16, opacity: 0 }}>
              <button type="button" className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-pistachio text-forest" aria-label="Tutup kartu" onClick={closeCard}><X size={18}/></button>
              <h3 id="share-card-title" className="title-md pr-12 text-forest">Kartu ucapanmu udah jadi!</h3>
              <p className="mt-1 text-sm text-forest/65">Foto kenangan dipilih secara acak dari 16 foto di galeri.</p>
              <img src={cardUrl} alt="Kartu ucapan ulang tahun Gressia" className="mx-auto mt-4 max-h-[52dvh] w-auto rounded-xl shadow-soft"/>
              {selectedMemory && <p className="mt-2 text-center text-xs text-forest/55">Foto sorotan: {selectedMemory.caption}</p>}
              <div className="mt-4 grid grid-cols-2 gap-2">
                <button type="button" className="btn btn-primary" onClick={downloadCard}><Download size={17}/> Simpan gambar</button>
                <button type="button" className="btn btn-cream" onClick={shareCard}><Share2 size={17}/> Bagikan gambar</button>
                <button type="button" className="btn btn-cream" onClick={openWhatsApp}>WhatsApp</button>
                <button type="button" className="btn btn-cream" onClick={openFacebook}>Facebook · link</button>
                <button type="button" className="btn btn-cream col-span-2" onClick={shareCard}>Instagram · bagikan gambar</button>
                <button type="button" className="btn btn-cream col-span-2" onClick={shareLink}>Salin link website</button>
              </div>
              <p className="mt-3 text-center text-xs leading-relaxed text-forest/55">Untuk Instagram, bagikan gambar lewat menu berbagi HP atau simpan dulu lalu unggah dari aplikasi Instagram. Website tidak bisa memposting langsung ke akunmu.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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
