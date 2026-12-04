import { Camera } from 'lucide-react'

const palettes = [
  ['#DCEBD2', '#F8F0DB'],
  ['#F7DCDD', '#EEF6E8'],
  ['#E7EEDB', '#FBE8E3'],
  ['#D8E9D5', '#F6EFD6'],
  ['#F4E2D8', '#E6F0DE'],
  ['#E3EEDC', '#F7E1E4'],
  ['#F6EAD3', '#DDEBD8'],
  ['#F3DEE0', '#EAF3E1']
]

/**
 * Designed placeholder for photo/artwork slots whose real asset has not been
 * supplied yet. It deliberately never pretends to be a real photograph.
 */
export default function PhotoPlaceholder({
  index = 0,
  label = 'Foto menyusul',
  className = '',
  compact = false
}) {
  const [from, to] = palettes[index % palettes.length]
  return (
    <div
      className={`relative grid place-items-center overflow-hidden ${className}`}
      style={{ background: `linear-gradient(140deg, ${from}, ${to})` }}
      role="img"
      aria-label={`${label} — slot ${index + 1}`}
    >
      <div className="pointer-events-none absolute -left-6 -top-8 h-28 w-28 rounded-full bg-white/45 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-10 -right-6 h-32 w-32 rounded-full bg-white/35 blur-2xl" />
      <div className="pointer-events-none absolute inset-3 rounded-[1.4rem] border border-white/45" />

      <div className="relative flex flex-col items-center gap-2 px-4 text-center text-forest/55">
        <Camera size={compact ? 18 : 24} strokeWidth={1.6} />
        <span className="font-label text-[0.62rem] uppercase tracking-[0.18em]">{label}</span>
      </div>

      <span className="absolute left-3 top-2 font-display text-sm text-forest/35">
        {String(index + 1).padStart(2, '0')}
      </span>
    </div>
  )
}
