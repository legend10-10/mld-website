import configPromise from '@payload-config'
import { draftMode } from 'next/headers'
import { getPayload, type Where } from 'payload'
import { cache } from 'react'
import type { Locale } from './locales'

export const getPayloadClient = () => getPayload({ config: configPromise })

export const isDraft = async () => {
  try {
    return (await draftMode()).isEnabled
  } catch {
    return false
  }
}

const published = (draft: boolean): Where | undefined =>
  draft ? undefined : { _status: { equals: 'published' } }

export const getSettings = cache(async (locale: Locale) => {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'settings', locale, depth: 1 })
})

export const getHeader = cache(async (locale: Locale) => {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'header', locale, depth: 1 })
})

export const getFooter = cache(async (locale: Locale) => {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'footer', locale, depth: 1 })
})

export const getPage = cache(async (slug: string, locale: Locale) => {
  const draft = await isDraft()
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'pages',
    locale,
    draft,
    depth: 2,
    limit: 1,
    overrideAccess: draft,
    where: { and: [{ slug: { equals: slug } }, ...(published(draft) ? [published(draft)!] : [])] },
  })
  return res.docs[0] ?? null
})

export const getBySlug = cache(
  async <C extends 'sectors' | 'projects' | 'news'>(collection: C, slug: string, locale: Locale) => {
    const draft = await isDraft()
    const payload = await getPayloadClient()
    const res = await payload.find({
      collection,
      locale,
      draft,
      depth: 2,
      limit: 1,
      overrideAccess: draft,
      where: { and: [{ slug: { equals: slug } }, ...(published(draft) ? [published(draft)!] : [])] },
    })
    return res.docs[0] ?? null
  },
)

export const getSectors = cache(async (locale: Locale) => {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'sectors',
    locale,
    depth: 1,
    limit: 50,
    sort: 'order',
    where: { _status: { equals: 'published' } },
  })
  return res.docs
})

export const getProjects = cache(async (locale: Locale, opts: { featuredOnly?: boolean; limit?: number } = {}) => {
  const payload = await getPayloadClient()
  const where: Where = {
    and: [
      { _status: { equals: 'published' } },
      ...(opts.featuredOnly ? [{ featured: { equals: true } }] : []),
    ],
  }
  const res = await payload.find({
    collection: 'projects',
    locale,
    depth: 1,
    limit: opts.limit ?? 48,
    sort: 'order',
    where,
  })
  return res.docs
})

export const getTeam = cache(async (locale: Locale, group?: string) => {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'team',
    locale,
    depth: 1,
    limit: 200,
    sort: 'order',
    where: {
      and: [
        { visible: { equals: true } },
        ...(group && group !== 'all' ? [{ group: { equals: group } }] : []),
      ],
    },
  })
  return res.docs
})

export const getNews = cache(async (locale: Locale, limit = 6) => {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'news',
    locale,
    depth: 1,
    limit,
    sort: '-publishedDate',
    where: { _status: { equals: 'published' } },
  })
  return res.docs
})
