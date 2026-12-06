export const locales = ['en', 'zh'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'en'

export const isLocale = (value: string | undefined | null): value is Locale =>
  Boolean(value && (locales as readonly string[]).includes(value))

/** BCP 47 tags used for <html lang> and hreflang. */
export const htmlLang: Record<Locale, string> = { en: 'en-GB', zh: 'zh-Hans' }
export const ogLocale: Record<Locale, string> = { en: 'en_GB', zh: 'zh_CN' }
