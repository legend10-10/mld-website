import Link from 'next/link'
import { getDictionary } from '@/lib/dictionary'
import { pathFor } from '@/lib/links'
import type { Locale } from '@/lib/locales'
import { getSectors } from '@/lib/payload'
import { Chevron } from '../Icons'
import { isMedia, Media } from '../Media'
import type { BlockOf } from './types'
import { Section, SectionHead } from './Section'

export async function SectorsList({ block, locale }: { block: BlockOf<'sectors'>; locale: Locale }) {
  const sectors = await getSectors(locale)
  const t = getDictionary(locale)
  const style = block.style || 'tiles'
  return (
    <Section tone={block.tone} anchor={block.anchor}>
      <div className="container">
        <SectionHead eyebrow={block.eyebrow} heading={block.heading} intro={block.intro} />
      </div>
      {style === 'tiles' ? (
        <div className="tiles tiles--3 tiles--compact">
          {sectors.map((s) => (
            <Link key={s.id} href={pathFor('sectors', s.slug, locale)} className="tile tile--link tile--image tile--text-light" data-reveal>
              {isMedia(s.heroImage) && (
                <div className="tile__media">
                  <Media resource={s.heroImage} sizes="(min-width: 1068px) 33vw, (min-width: 734px) 50vw, 100vw" size="card" />
                </div>
              )}
              <div className="tile__content tile__content--bottom">
                <h3 className="tile__title tile__title--sm">{s.title}</h3>
                {s.tagline && <p className="tile__text">{s.tagline}</p>}
                <span className="link-arrow">
                  <span>{t.learnMore}</span>
                  <Chevron className="link-arrow__icon" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <ul className="index-list container">
          {sectors.map((s, i) => (
            <li key={s.id} data-reveal>
              <Link href={pathFor('sectors', s.slug, locale)}>
                <span className="index-list__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="index-list__title">{s.title}</span>
                <span className="index-list__text">{s.summary}</span>
                <Chevron className="index-list__icon" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Section>
  )
}
