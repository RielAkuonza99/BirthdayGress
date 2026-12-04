/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        matcha: '#A8C69F',
        pistachio: '#C9DDBB',
        milk: '#EDF3E5',
        cream: '#FFF4DC',
        berry: '#F5BFC1',
        'berry-deep': '#E79A9D',
        forest: '#344B3B',
        night: '#0C1B16',
        'night-soft': '#14291F',
        moon: '#FFF4DC'
      },
      fontFamily: {
        display: ['Fredoka', 'sans-serif'],
        body: ['Nunito', 'sans-serif'],
        label: ['Quicksand', 'sans-serif']
      },
      borderRadius: {
        gummy: '2rem',
        blob: '42% 58% 60% 40% / 45% 42% 58% 55%'
      },
      opacity: {
        15: '0.15',
        18: '0.18',
        35: '0.35',
        45: '0.45',
        55: '0.55',
        65: '0.65',
        85: '0.85',
        92: '0.92'
      },
      boxShadow: {
        gummy:
          'inset 0 -6px 0 rgba(52,75,59,.14), inset 0 4px 0 rgba(255,255,255,.55), 0 18px 30px -14px rgba(52,75,59,.4)',
        soft: '0 18px 40px -24px rgba(52,75,59,.45)',
        lift: '0 30px 60px -28px rgba(52,75,59,.55)',
        glow: '0 0 50px rgba(255,244,220,.28)'
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translate3d(0,0,0) rotate(-2deg)' },
          '50%': { transform: 'translate3d(0,-18px,0) rotate(2deg)' }
        },
        sway: {
          '0%, 100%': { transform: 'translate3d(-6px,0,0) rotate(-3deg)' },
          '50%': { transform: 'translate3d(6px,-10px,0) rotate(3deg)' }
        },
        twinkle: {
          '0%, 100%': { opacity: '.25', transform: 'scale(.8)' },
          '50%': { opacity: '1', transform: 'scale(1.15)' }
        },
        snowfall: {
          '0%': { transform: 'translate3d(0,-10%,0)', opacity: '0' },
          '10%': { opacity: '.8' },
          '100%': { transform: 'translate3d(var(--snow-drift, 20px),110vh,0)', opacity: '0' }
        },
        'balloon-rise': {
          '0%': { transform: 'translate3d(0,0,0) rotate(-3deg)', opacity: '0' },
          '8%': { opacity: '1' },
          '100%': { transform: 'translate3d(var(--drift, 20px),-120vh,0) rotate(5deg)', opacity: '1' }
        },
        'balloon-pop': {
          '0%': { transform: 'scale(1)', opacity: '1' },
          '45%': { transform: 'scale(1.35)', opacity: '.85' },
          '100%': { transform: 'scale(.2)', opacity: '0' }
        },
        'pop-particle': {
          '0%': { transform: 'translate3d(0,0,0) scale(1)', opacity: '1' },
          '100%': {
            transform: 'translate3d(var(--px, 0), var(--py, 0), 0) scale(.2)',
            opacity: '0'
          }
        },
        'heart-float': {
          '0%': { transform: 'translate3d(0,10px,0) scale(.7)', opacity: '0' },
          '20%': { opacity: '1' },
          '100%': { transform: 'translate3d(var(--hx, 10px),-120px,0) scale(1)', opacity: '0' }
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' }
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translate3d(0,18px,0)' },
          '100%': { opacity: '1', transform: 'translate3d(0,0,0)' }
        }
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
        sway: 'sway 7s ease-in-out infinite',
        twinkle: 'twinkle 3.2s ease-in-out infinite',
        snowfall: 'snowfall 12s linear infinite',
        'balloon-rise': 'balloon-rise 6s linear forwards',
        'balloon-pop': 'balloon-pop .28s ease-out forwards',
        'pop-particle': 'pop-particle .55s ease-out forwards',
        'heart-float': 'heart-float 2.6s ease-out forwards',
        shimmer: 'shimmer 2.4s linear infinite',
        'fade-up': 'fade-up .6s cubic-bezier(.22,1,.36,1) both'
      }
    }
  },
  plugins: []
}
