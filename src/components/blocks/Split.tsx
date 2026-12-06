import { LinkRow } from '../CMSLink'
import { Media } from '../Media'
import { RichText } from '../RichText'
import type { Locale } from '@/lib/locales'
import type { BlockOf } from './types'
import { Section } from './Section'

export function Split({ block, locale }: { block: BlockOf<'split'>; locale: Locale }) {
  return (
    <Section tone={block.tone} anchor={block.anchor}>
      <div className={`split container split--image-${block.imagePosition || 'right'}`}>
        <div className="split__text" data-reveal>
          {block.eyebrow && <p className="eyebrow">{block.eyebrow}</p>}
          <h2 className="split__title">{block.heading}</h2>
          <RichText data={block.body} />
          <LinkRow links={block.links} locale={locale} />
        </div>
        <div className="split__media" data-reveal>
          <Media resource={block.image} sizes="(min-width: 1068px) 50vw, 100vw" size="large" />
        </div>
      </div>
    </Section>
  )
}
