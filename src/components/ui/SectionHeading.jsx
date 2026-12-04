import Reveal from './Reveal'

export default function SectionHeading({
  id,
  kicker,
  title,
  intro,
  align = 'center',
  tone = 'light',
  className = ''
}) {
  const dark = tone === 'dark'
  return (
    <div
      className={`${align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-xl'} ${className}`}
    >
      {kicker && (
        <Reveal>
          <p className={`eyebrow ${dark ? 'eyebrow-dark' : ''}`}>{kicker}</p>
        </Reveal>
      )}
      <Reveal delay={0.06}>
        <h2
          id={id}
          className={`title-lg mt-3 text-balance ${dark ? 'text-cream' : 'text-forest'}`}
        >
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.12}>
          <p className={`mt-4 text-pretty ${dark ? 'lead lead-dark' : 'lead'}`}>{intro}</p>
        </Reveal>
      )}
    </div>
  )
}
