import type { Metadata } from 'next'
import type { Media } from '@/payload-types'
import { htmlLang, ogLocale, type Locale } from './locales'
import { getSettings } from './payload'

const siteUrl = () => (process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000').replace(/\/$/, '')

export async function buildMetadata({
  locale,
  path,
  title,
  description,
  image,
}: {
  locale: Locale
  /** Path without the locale prefix, e.g. "" or "/about" */
  path: string
  title?: string | null
  description?: string | null
  image?: Media | number | string | null
}): Promise<Metadata> {
  const s = await getSettings(locale)
  const siteName = s.siteName || 'MLD'
  const img = (image && typeof image === 'object' ? image : null) ||
    (s.defaultShareImage && typeof s.defaultShareImage === 'object' ? (s.defaultShareImage as Media) : null)
  const desc = description || s.defaultDescription || undefined
  return {
    metadataBase: new URL(siteUrl()),
    title: title ? `${title} – ${siteName}` : siteName,
    description: desc,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: {
        [htmlLang.en]: `/en${path}`,
        [htmlLang.zh]: `/zh${path}`,
        'x-default': `/en${path}`,
      },
    },
    openGraph: {
      type: 'website',
      siteName,
      title: title || siteName,
      description: desc,
      locale: ogLocale[locale],
      alternateLocale: [ogLocale[locale === 'en' ? 'zh' : 'en']],
      url: `/${locale}${path}`,
      images: img?.url ? [{ url: img.sizes?.large?.url || img.url, alt: img.alt }] : undefined,
    },
  }
}
