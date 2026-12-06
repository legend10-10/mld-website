import type { BlockOf } from './types'
import { Section } from './Section'

export function Stats({ block }: { block: BlockOf<'stats'> }) {
  return (
    <Section tone={block.tone} anchor={block.anchor}>
      <div className="container">
        {block.heading && (
          <h2 className="section-title" data-reveal>
            {block.heading}
          </h2>
        )}
        <dl className={`stats stats--${Math.min(block.items?.length || 1, 4)}`}>
          {block.items?.map((item, i) => (
            <div key={item.id ?? i} className="stat" data-reveal>
              <dt className="stat__label">{item.label}</dt>
              <dd className="stat__value">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
