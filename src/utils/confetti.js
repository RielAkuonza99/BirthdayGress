import confetti from 'canvas-confetti'

const colors = ['#A8C69F', '#C9DDBB', '#FFF4DC', '#F5BFC1', '#344B3B']

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

export function burst(origin = { y: 0.65 }, options = {}) {
  if (prefersReducedMotion()) return
  confetti({
    particleCount: 70,
    spread: 75,
    origin,
    colors,
    scalar: 0.9,
    ...options
  })
}

/** Tiny burst used when a balloon pops. */
export function popBurst(origin = { y: 0.5 }) {
  if (prefersReducedMotion()) return
  confetti({
    particleCount: 16,
    spread: 46,
    startVelocity: 22,
    gravity: 1.1,
    ticks: 90,
    origin,
    colors,
    scalar: 0.55
  })
}

/** A short two-sided shower for wins and the final celebration. */
export function celebrate() {
  if (prefersReducedMotion()) return
  const end = Date.now() + 1400
  const frame = () => {
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.68 },
      colors
    })
    confetti({
      particleCount: 5,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.68 },
      colors
    })
    if (Date.now() < end) requestAnimationFrame(frame)
  }
  frame()
}

/** Soft fireworks for the final section, intentionally short and light. */
export function fireworks() {
  if (prefersReducedMotion()) return
  const end = Date.now() + 2200
  const frame = () => {
    confetti({
      particleCount: 3,
      angle: 90,
      spread: 360,
      startVelocity: 18,
      origin: { x: 0.2 + Math.random() * 0.6, y: 0.15 + Math.random() * 0.25 },
      colors,
      scalar: 0.8,
      ticks: 120
    })
    if (Date.now() < end) requestAnimationFrame(frame)
  }
  frame()
}
