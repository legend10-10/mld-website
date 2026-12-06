'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export function LanguageSwitch({ locale, label, ariaLabel }: { locale: 'en' | 'zh'; label: string; ariaLabel: string }) {
  const pathname = usePathname() || `/${locale}`
  const target = locale === 'en' ? 'zh' : 'en'
  const parts = pathname.split('/')
  parts[1] = target
  const href = parts.join('/') || `/${target}`
  return (
    <Link href={href} className="lang-switch" hrefLang={target === 'zh' ? 'zh-Hans' : 'en-GB'} lang={target === 'zh' ? 'zh-Hans' : 'en-GB'} aria-label={ariaLabel} prefetch={false}>
      {label}
    </Link>
  )
}
