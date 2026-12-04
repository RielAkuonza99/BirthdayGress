// SFX kecil dibuat langsung dengan Web Audio, jadi nggak ada file suara
// tambahan yang perlu diunduh dan nggak ada masalah lisensi.
let context = null

function getContext() {
  if (typeof window === 'undefined') return null
  const AudioCtor = window.AudioContext || window.webkitAudioContext
  if (!AudioCtor) return null
  if (!context) context = new AudioCtor()
  if (context.state === 'suspended') context.resume().catch(() => {})
  return context
}

/** Panggil dari gesture pertama (tombol Enter) supaya audio siap dipakai. */
export function primeSfx() {
  getContext()
}

function tone({ frequency, endFrequency, duration, type = 'sine', volume = 0.12, delay = 0 }) {
  const ctx = getContext()
  if (!ctx) return
  const start = ctx.currentTime + delay
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(frequency, start)
  if (endFrequency) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFrequency), start + duration)
  }
  gain.gain.setValueAtTime(0.0001, start)
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.012)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)
  osc.connect(gain).connect(ctx.destination)
  osc.start(start)
  osc.stop(start + duration + 0.02)
}

function noise({ duration = 0.12, volume = 0.08, delay = 0, frequency = 1200 }) {
  const ctx = getContext()
  if (!ctx) return
  const start = ctx.currentTime + delay
  const length = Math.max(1, Math.floor(ctx.sampleRate * duration))
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < length; i += 1) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / length)
  }
  const source = ctx.createBufferSource()
  source.buffer = buffer
  const filter = ctx.createBiquadFilter()
  filter.type = 'bandpass'
  filter.frequency.value = frequency
  filter.Q.value = 0.8
  const gain = ctx.createGain()
  gain.gain.setValueAtTime(volume, start)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)
  source.connect(filter).connect(gain).connect(ctx.destination)
  source.start(start)
}

/** Bunyi "pop" waktu balon pecah. */
export function playPop() {
  try {
    noise({ duration: 0.09, volume: 0.1, frequency: 1800 })
    tone({ frequency: 520, endFrequency: 110, duration: 0.13, type: 'triangle', volume: 0.16 })
  } catch {
    /* audio nggak tersedia */
  }
}

/** Bunyi lembut waktu kartu atau surat dibuka. */
export function playOpen() {
  try {
    noise({ duration: 0.22, volume: 0.035, frequency: 900 })
    tone({ frequency: 740, duration: 0.22, type: 'sine', volume: 0.07 })
    tone({ frequency: 1108, duration: 0.3, type: 'sine', volume: 0.06, delay: 0.07 })
    tone({ frequency: 1480, duration: 0.36, type: 'sine', volume: 0.045, delay: 0.14 })
  } catch {
    /* audio nggak tersedia */
  }
}

/** Bunyi kecil waktu hasil game keluar. */
export function playWin() {
  try {
    ;[523, 659, 784, 1046].forEach((frequency, index) => {
      tone({
        frequency,
        duration: 0.26,
        type: 'triangle',
        volume: 0.08,
        delay: index * 0.09
      })
    })
  } catch {
    /* audio nggak tersedia */
  }
}
