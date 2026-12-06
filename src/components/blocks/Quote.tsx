import { isMedia, Media } from '../Media'
import type { BlockOf } from './types'
import { Section } from './Section'

export function Quote({ block }: { block: BlockOf<'quote'> }) {
  return (
    <Section tone={block.tone} anchor={block.anchor}>
      <figure className="quote container" data-reveal>
        <blockquote className="quote__text">
          <p>{block.quote}</p>
        </blockquote>
        {(block.author || block.role) && (
          <figcaption className="quote__cite">
            {isMedia(block.portrait) && (
              <span className="quote__portrait">
                <Media resource={block.portrait} sizes="64px" size="thumbnail" />
              </span>
            )}
            <span>
              {block.author && <strong>{block.author}</strong>}
              {block.role && <span>{block.role}</span>}
            </span>
          </figcaption>
        )}
      </figure>
    </Section>
  )
}
