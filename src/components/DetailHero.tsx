import Link from 'next/link'
import { ChevronLeft } from './Icons'
import { Media } from './Media'

export function DetailHero({
  back,
  eyebrow,
  title,
  lead,
  image,
  meta,
}: {
  back: { href: string; label: string }
  eyebrow?: string | null
  title: string
  lead?: string | null
  image?: unknown
  meta?: React.ReactNode
}) {
  return (
    <>
      <section className="detail-hero container">
        <Link href={back.href} className="back-link">
          <ChevronLeft />
          <span>{back.label}</span>
        </Link>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="detail-hero__title">{title}</h1>
        {lead && <p className="detail-hero__lead">{lead}</p>}
        {meta}
      </section>
      {image ? (
        <div className="detail-hero__media container-wide">
          <div className="detail-hero__frame">
            <Media resource={image as never} priority sizes="(min-width: 1440px) 1400px, 100vw" size="xlarge" />
          </div>
        </div>
      ) : null}
    </>
  )
}
