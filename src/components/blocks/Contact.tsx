import { getDictionary } from '@/lib/dictionary'
import type { Locale } from '@/lib/locales'
import { getSettings } from '@/lib/payload'
import { Mail, Phone, Pin } from '../Icons'
import { isMedia, Media } from '../Media'
import { ContactForm } from './ContactForm'
import type { BlockOf } from './types'
import { Section, SectionHead } from './Section'

export async function Contact({ block, locale }: { block: BlockOf<'contact'>; locale: Locale }) {
  const s = await getSettings(locale)
  const t = getDictionary(locale)
  return (
    <Section tone={block.tone} anchor={block.anchor}>
      <div className="container">
        <SectionHead eyebrow={block.eyebrow} heading={block.heading} intro={block.intro} />
        {isMedia(block.image) && (
          <div className="contact__image" data-reveal>
            <Media resource={block.image} sizes="100vw" size="xlarge" />
          </div>
        )}
        <div className="contact">
          <ul className="contact__details" data-reveal>
            {!!s.phones?.length && (
              <li>
                <Phone />
                <div>
                  <h3>{t.contact.phone}</h3>
                  {s.phones.map((p, i) => (
                    <p key={i}>
                      {p.label && <span className="muted">{p.label} </span>}
                      <a href={`tel:${p.number.replace(/[^+\d]/g, '')}`}>{p.number}</a>
                    </p>
                  ))}
                </div>
              </li>
            )}
            {s.email && (
              <li>
                <Mail />
                <div>
                  <h3>{t.contact.email}</h3>
                  <p>
                    <a href={`mailto:${s.email}`}>{s.email}</a>
                  </p>
                </div>
              </li>
            )}
            {s.address && (
              <li>
                <Pin />
                <div>
                  <h3>{t.contact.address}</h3>
                  <address>
                    {s.address.split('\n').map((l, i) => (
                      <span key={i}>
                        {l}
                        <br />
                      </span>
                    ))}
                  </address>
                  {s.mapUrl && (
                    <p>
                      <a className="link-arrow" href={s.mapUrl} target="_blank" rel="noopener noreferrer">
                        <span>{t.contact.directions}</span>
                      </a>
                    </p>
                  )}
                </div>
              </li>
            )}
          </ul>
          {block.showForm !== false && (
            <div className="contact__form" data-reveal>
              {block.formIntro && <p className="contact__form-intro">{block.formIntro}</p>}
              <ContactForm
                locale={locale}
                t={t.contact.form}
                successMessage={block.successMessage}
                privacyHref={`/${locale}/privacy`}
              />
            </div>
          )}
        </div>
      </div>
    </Section>
  )
}
