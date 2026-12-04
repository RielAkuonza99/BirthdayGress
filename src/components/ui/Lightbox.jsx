import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

/**
 * Accessible modal used by the gallery and the poster section.
 * Handles Escape, arrow keys, body scroll lock, focus restore and a
 * lightweight focus trap.
 */
export default function Lightbox({
  open,
  onClose,
  onPrev,
  onNext,
  counter,
  label = 'Penampil gambar',
  children
}) {
  const closeRef = useRef(null)
  const handlers = useRef({ onClose, onPrev, onNext })
  handlers.current = { onClose, onPrev, onNext }

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 60)

    const onKey = (event) => {
      if (event.key === 'Escape') {
        handlers.current.onClose?.()
        return
      }
      if (event.key === 'ArrowLeft' && handlers.current.onPrev) {
        event.preventDefault()
        handlers.current.onPrev()
        return
      }
      if (event.key === 'ArrowRight' && handlers.current.onNext) {
        event.preventDefault()
        handlers.current.onNext()
        return
      }
      if (event.key !== 'Tab') return
      const focusable = Array.from(
        document.querySelectorAll(
          '[data-lightbox] button:not([disabled]), [data-lightbox] a[href], [data-lightbox] [tabindex]:not([tabindex="-1"])'
        )
      )
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)

    return () => {
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
      if (previous && typeof previous.focus === 'function') previous.focus()
    }
  }, [open])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          data-lightbox
          className="fixed inset-0 z-[80] grid place-items-center bg-forest/92 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={label}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => handlers.current.onClose?.()}
        >
          <motion.div
            className="relative w-full max-w-4xl"
            initial={{ scale: 0.94, y: 18, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.96, y: 10, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 220, damping: 26 }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              ref={closeRef}
              type="button"
              className="btn btn-cream btn-icon absolute -top-2 right-0 z-10 shadow-lift sm:-right-2"
              aria-label="Tutup penampil"
              onClick={() => handlers.current.onClose?.()}
            >
              <X size={20} />
            </button>

            {children}

            {(onPrev || onNext || counter) && (
              <div className="mt-3 flex items-center justify-between gap-3 text-cream">
                {onPrev ? (
                  <button
                    type="button"
                    className="btn btn-ghost-light btn-icon"
                    aria-label="Gambar sebelumnya"
                    onClick={() => handlers.current.onPrev?.()}
                  >
                    <ChevronLeft size={22} />
                  </button>
                ) : (
                  <span />
                )}
                {counter && (
                  <p className="font-label text-xs tracking-[0.2em] text-cream/75">{counter}</p>
                )}
                {onNext ? (
                  <button
                    type="button"
                    className="btn btn-ghost-light btn-icon"
                    aria-label="Gambar berikutnya"
                    onClick={() => handlers.current.onNext?.()}
                  >
                    <ChevronRight size={22} />
                  </button>
                ) : (
                  <span />
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
