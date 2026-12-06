import { LinkRow } from '../CMSLink'
import { isMedia, Media } from '../Media'
import type { Locale } from '@/lib/locales'
import type { BlockOf } from './types'

export function Tiles({ block, locale }: { block: BlockOf<'tiles'>; locale: Locale }) {
  const cols = block.columns || '2'
  return (
    <section id={block.anchor || undefined} className="tiles-section">
      {block.heading && (
        <h2 className="section-title section-title--tiles" data-reveal>
          {block.heading}
        </h2>
      )}
      <div className={`tiles tiles--${cols}`}>
        {block.tiles?.map((tile, i) => {
          const hasImage = isMedia(tile.image)
          const text = tile.textColour === 'auto' || !tile.textColour ? (hasImage ? 'light' : 'auto') : tile.textColour
          return (
            <article key={tile.id ?? i} className={`tile tile--text-${text}${hasImage ? ' tile--image' : ''}`} data-reveal>
              {hasImage && (
                <div className="tile__media">
                  <Media
                    resource={tile.image}
                    sizes={cols === '1' ? '100vw' : cols === '3' ? '(min-width: 1068px) 33vw, 100vw' : '(min-width: 834px) 50vw, 100vw'}
                    size={cols === '1' ? 'xlarge' : 'large'}
                  />
                </div>
              )}
              <div className="tile__content">
                {tile.eyebrow && <p className="eyebrow">{tile.eyebrow}</p>}
                <h3 className="tile__title">{tile.title}</h3>
                {tile.text && <p className="tile__text">{tile.text}</p>}
                <LinkRow links={tile.links} locale={locale} />
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
