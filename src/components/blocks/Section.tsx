type Props = {
  tone?: string | null
  anchor?: string | null
  className?: string
  children: React.ReactNode
  labelledBy?: string
}

export function Section({ tone, anchor, className, children, labelledBy }: Props) {
  return (
    <section
      id={anchor || undefined}
      className={['section', `tone-${tone || 'default'}`, className].filter(Boolean).join(' ')}
      aria-labelledby={labelledBy}
    >
      {children}
    </section>
  )
}

export function SectionHead({
  eyebrow,
  heading,
  intro,
  id,
  align = 'center',
}: {
  eyebrow?: string | null
  heading?: string | null
  intro?: string | null
  id?: string
  align?: 'center' | 'start'
}) {
  if (!eyebrow && !heading && !intro) return null
  return (
    <header className={`section-head section-head--${align}`} data-reveal>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      {heading && (
        <h2 id={id} className="section-title">
          {heading}
        </h2>
      )}
      {intro && <p className="section-intro">{intro}</p>}
    </header>
  )
}
