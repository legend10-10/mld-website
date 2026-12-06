import { RichText } from '../RichText'
import type { BlockOf } from './types'
import { Section } from './Section'

export function RichTextBlock({ block }: { block: BlockOf<'richText'> }) {
  return (
    <Section tone={block.tone} anchor={block.anchor}>
      <div className={`container ${block.width === 'wide' ? '' : 'container-narrow'}`} data-reveal>
        {block.eyebrow && <p className="eyebrow">{block.eyebrow}</p>}
        {block.heading && <h2 className="section-title section-title--start">{block.heading}</h2>}
        <RichText data={block.content} className="prose--large" />
      </div>
    </Section>
  )
}
