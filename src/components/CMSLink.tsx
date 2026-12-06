import Link from 'next/link'
import { isExternal, resolveHref, type CMSLink as LinkData } from '@/lib/links'
import type { Locale } from '@/lib/locales'
import { Chevron } from './Icons'

type Props = {
  link: LinkData | null | undefined
  locale: Locale
  className?: string
  /** Force a visual style regardless of the CMS value. */
  appearance?: 'link' | 'button' | 'outline' | 'plain'
  children?: React.ReactNode
}

export function CMSLink({ link, locale, className, appearance, children }: Props) {
  const href = resolveHref(link, locale)
  if (!href) return null
  const style = appearance ?? link?.appearance ?? 'link'
  const content = children ?? link?.label
  const cls = [style === 'plain' ? '' : style === 'link' ? 'link-arrow' : `btn btn-${style}`, className]
    .filter(Boolean)
    .join(' ')
  const inner = (
    <>
      <span>{content}</span>
      {style === 'link' && <Chevron className="link-arrow__icon" />}
    </>
  )
  if (isExternal(href) || href.startsWith('mailto:') || href.startsWith('tel:')) {
    return (
      <a href={href} className={cls} {...(isExternal(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {inner}
      </a>
    )
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  )
}

export function LinkRow({ links, locale }: { links?: LinkData[] | null; locale: Locale }) {
  if (!links?.length) return null
  return (
    <div className="link-row">
      {links.map((l, i) => (
        <CMSLink key={i} link={l} locale={locale} />
      ))}
    </div>
  )
}
