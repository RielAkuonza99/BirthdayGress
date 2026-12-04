import { useCallback, useEffect, useRef, useState } from 'react'
import { siteConfig } from '../data/siteConfig'

// status: idle | requesting | listening | denied | unsupported | error
// A blow = RMS above threshold continuously for SUSTAIN_MS. Short claps/taps
// are ignored. The level meter is throttled so the whole app does not re-render
// at 60 fps while the microphone is open.
const SUSTAIN_MS = 250
const LEVEL_INTERVAL_MS = 100

export function useMicrophoneBlow(onBlow) {
  const [status, setStatus] = useState('idle')
  const [level, setLevel] = useState(0)
  const res = useRef({})
  const session = useRef(0)
  const mounted = useRef(true)
  const cb = useRef(onBlow)
  cb.current = onBlow

  const release = useCallback((nextStatus) => {
    const r = res.current
    res.current = {}
    if (r.raf) cancelAnimationFrame(r.raf)
    if (r.stream) {
      r.stream.getTracks().forEach((track) => {
        try {
          track.stop()
        } catch {
          /* already stopped */
        }
      })
    }
    if (r.ctx && r.ctx.state !== 'closed') {
      r.ctx.close().catch(() => {})
    }
    setLevel(0)
    if (mounted.current && nextStatus) setStatus(nextStatus)
  }, [])

  const stop = useCallback(() => {
    session.current += 1
    release('idle')
  }, [release])

  const start = useCallback(async () => {
    if (res.current.stream || res.current.pending) return
    if (typeof window === 'undefined' || typeof navigator === 'undefined') return

    const media = navigator.mediaDevices
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!media?.getUserMedia || !AudioCtx) {
      setStatus('unsupported')
      return
    }
    // getUserMedia only works in a secure context (HTTPS or localhost).
    if (window.isSecureContext === false) {
      setStatus('unsupported')
      return
    }

    const mySession = ++session.current
    res.current = { pending: true }
    setStatus('requesting')

    let stream
    try {
      stream = await media.getUserMedia({
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false }
      })
    } catch (error) {
      if (session.current === mySession && mounted.current) {
        const denied =
          error?.name === 'NotAllowedError' || error?.name === 'SecurityError'
        setStatus(denied ? 'denied' : 'error')
      }
      if (session.current === mySession) res.current = {}
      return
    }

    // The component may have unmounted, or the user may have pressed stop while
    // the permission prompt was still open. Never leave a live track behind.
    if (session.current !== mySession || !mounted.current) {
      stream.getTracks().forEach((track) => {
        try {
          track.stop()
        } catch {
          /* noop */
        }
      })
      return
    }

    let ctx
    try {
      ctx = new AudioCtx()
      if (ctx.state === 'suspended') await ctx.resume().catch(() => {})
      const source = ctx.createMediaStreamSource(stream)
      const analyser = ctx.createAnalyser()
      analyser.fftSize = 1024
      analyser.smoothingTimeConstant = 0.6
      source.connect(analyser)

      const data = new Float32Array(analyser.fftSize)
      const { threshold, cooldownMs } = siteConfig.mic
      let since = null
      let lastTrigger = 0
      let lastLevelAt = 0

      const runtime = { stream, ctx, analyser }
      res.current = runtime
      setStatus('listening')

      const tick = (now) => {
        if (res.current !== runtime) return
        analyser.getFloatTimeDomainData(data)
        let sum = 0
        for (let i = 0; i < data.length; i += 1) sum += data[i] * data[i]
        const rms = Math.sqrt(sum / data.length)

        if (now - lastLevelAt > LEVEL_INTERVAL_MS) {
          lastLevelAt = now
          setLevel(Math.min(1, rms / (threshold * 2)))
        }

        if (rms > threshold) {
          if (since === null) since = now
          if (now - since >= SUSTAIN_MS && now - lastTrigger >= cooldownMs) {
            lastTrigger = now
            since = null
            cb.current?.()
          }
        } else {
          since = null
        }
        runtime.raf = requestAnimationFrame(tick)
      }
      runtime.raf = requestAnimationFrame(tick)
    } catch {
      try {
        ctx?.close()
      } catch {
        /* noop */
      }
      stream.getTracks().forEach((track) => {
        try {
          track.stop()
        } catch {
          /* noop */
        }
      })
      if (session.current === mySession && mounted.current) setStatus('error')
      if (session.current === mySession) res.current = {}
    }
  }, [])

  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      session.current += 1
      const r = res.current
      res.current = {}
      if (r.raf) cancelAnimationFrame(r.raf)
      if (r.stream) {
        r.stream.getTracks().forEach((track) => {
          try {
            track.stop()
          } catch {
            /* noop */
          }
        })
      }
      if (r.ctx && r.ctx.state !== 'closed') r.ctx.close().catch(() => {})
    }
  }, [])

  return { status, level, start, stop }
}
