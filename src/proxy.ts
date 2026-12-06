import { NextResponse, type NextRequest } from 'next/server'

const LOCALES = ['en', 'zh']
const LOCALE_COOKIE = 'mld-locale'

const preferredLocale = (req: NextRequest): string => {
  const cookie = req.cookies.get(LOCALE_COOKIE)?.value
  if (cookie && LOCALES.includes(cookie)) return cookie
  const header = req.headers.get('accept-language') || ''
  // Pick the highest-weighted language we support.
  const ranked = header
    .split(',')
    .map((part) => {
      const [tag, q] = part.trim().split(';q=')
      return { tag: tag.toLowerCase(), q: q ? Number(q) : 1 }
    })
    .sort((a, b) => b.q - a.q)
  for (const { tag } of ranked) {
    if (tag.startsWith('zh')) return 'zh'
    if (tag.startsWith('en')) return 'en'
  }
  return 'en'
}

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl
  const first = pathname.split('/')[1]

  if (LOCALES.includes(first)) {
    const res = NextResponse.next()
    // Remember the visitor's language choice for a year.
    if (req.cookies.get(LOCALE_COOKIE)?.value !== first) {
      res.cookies.set(LOCALE_COOKIE, first, { path: '/', maxAge: 60 * 60 * 24 * 365, sameSite: 'lax' })
    }
    return res
  }

  const url = req.nextUrl.clone()
  url.pathname = `/${preferredLocale(req)}${pathname === '/' ? '' : pathname}`
  return NextResponse.redirect(url)
}

export const config = {
  // Everything except the admin, API, Next internals, preview routes and files with an extension.
  matcher: ['/((?!studio|api|next|_next|favicon|robots.txt|sitemap.xml|.*\\..*).*)'],
}
