import Reveal from './Reveal'

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  dark = false,
  className = '',
}) {
  const alignment = align === 'left' ? 'items-start text-left' : 'items-center text-center'

  return (
    <Reveal className={`flex flex-col gap-4 ${alignment} ${className}`}>
      {eyebrow && (
        <span
          className={`text-sm font-bold uppercase tracking-[0.2em] ${dark ? 'text-gold-300' : 'text-gold-700'}`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-balance font-serif text-3xl leading-tight sm:text-4xl lg:text-5xl ${
          dark ? 'text-ivory-50' : 'text-heading'
        }`}
      >
        {title}
      </h2>
      <div className="gold-rule w-16" />
      {subtitle && (
        <p
          className={`max-w-2xl text-balance text-base sm:text-lg ${dark ? 'text-ivory-100/85' : 'text-brown-800'}`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  )
}
