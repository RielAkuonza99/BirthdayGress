import { useMemo } from 'react'
import { Heart } from 'lucide-react'

const colors = ['#F5BFC1', '#E79A9D', '#C9DDBB', '#A8C69F', '#FFF4DC']

/**
 * Decorative floating hearts. Purely visual (aria-hidden) and disabled when
 * the user prefers reduced motion through the global CSS rule.
 */
export default function FloatingHearts({ count = 10, className = '' }) {
  const hearts = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: 6 + ((i * 37) % 88),
        size: 10 + ((i * 7) % 16),
        delay: (i * 0.21) % 2.2,
        duration: 2.4 + ((i * 0.17) % 1.6),
        drift: (i % 2 === 0 ? 1 : -1) * (8 + ((i * 5) % 26)),
        color: colors[i % colors.length]
      })),
    [count]
  )

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="absolute bottom-6 animate-heart-float"
          style={{
            left: `${heart.left}%`,
            color: heart.color,
            animationDelay: `${heart.delay}s`,
            animationDuration: `${heart.duration}s`,
            '--hx': `${heart.drift}px`
          }}
        >
          <Heart size={heart.size} fill="currentColor" strokeWidth={0} />
        </span>
      ))}
    </div>
  )
}
