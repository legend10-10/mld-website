import { isMedia, Media } from '../Media'
import type { BlockOf } from './types'
import { Section } from './Section'

export function GalleryStrip({ images }: { images: unknown[] | null | undefined }) {
  const items = (images ?? []).filter(isMedia)
  if (!items.length) return null
  return (
    <div className="gallery" tabIndex={0} role="region" aria-label="Gallery">
      <ul className="gallery__track">
        {items.map((img) => (
          <li key={img.id} className="gallery__item">
            <figure>
              <div className="gallery__media">
                <Media resource={img} sizes="(min-width: 834px) 60vw, 85vw" size="large" />
              </div>
              {img.caption && <figcaption>{img.caption}</figcaption>}
            </figure>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Gallery({ block }: { block: BlockOf<'gallery'> }) {
  return (
    <Section tone={block.tone} anchor={block.anchor}>
      {block.heading && (
        <div className="container">
          <h2 className="section-title section-title--start" data-reveal>
            {block.heading}
          </h2>
        </div>
      )}
      <GalleryStrip images={block.images as unknown[]} />
    </Section>
  )
}
