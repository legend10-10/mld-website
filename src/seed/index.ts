/**
 * Loads the starting content (from the MLD Company Profile) into an empty database.
 *
 *   pnpm seed            – seed an empty database
 *   pnpm seed -- --force – delete existing content first (DESTRUCTIVE)
 *
 * Optional: SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD create the first administrator.
 * Without them, open /studio and Payload will ask you to create the first user.
 */
import path from 'path'
import { fileURLToPath } from 'url'
import { getPayload, type Payload } from 'payload'
import config from '../payload.config'
import { images, sectors, type ImageKey } from './content'
import { b, copyIds, pick } from './helpers'
import { pages } from './pages'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const ctx = { skipRevalidate: true }

type Ids = { media: Record<string, number | string>; pages: Record<string, number | string>; sectors: Record<string, number | string> }

/** Replace {__img} and {__ref} placeholders with real ids. */
const resolve = (value: unknown, ids: Ids): unknown => {
  if (Array.isArray(value)) return value.map((v) => resolve(v, ids))
  if (value && typeof value === 'object' && !(value.constructor && value.constructor.name === 'Both')) {
    const v = value as Record<string, unknown>
    if ('__img' in v) return ids.media[v.__img as string]
    if ('__ref' in v) {
      const { collection, slug } = v.__ref as { collection: 'pages' | 'sectors'; slug: string }
      const id = ids[collection][slug]
      return id ? { relationTo: collection, value: id } : null
    }
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, resolve(x, ids)]))
  }
  if (value && typeof value === 'object') {
    const both = value as { en: unknown; zh: unknown }
    return b(resolve(both.en, ids), resolve(both.zh, ids))
  }
  return value
}

/** Create a document in English, then fill the Chinese locale on the same rows. */
async function createBilingual(
  payload: Payload,
  collection: 'pages' | 'sectors' | 'projects' | 'team',
  data: Record<string, unknown>,
) {
  const en = pick(data, 'en') as Record<string, unknown>
  const created = await payload.create({ collection, locale: 'en', data: en as never, context: ctx })
  const zh = copyIds(pick(data, 'zh'), created)
  await payload.update({ collection, id: created.id, locale: 'zh', data: zh as never, context: ctx })
  return created
}

async function updateGlobalBilingual(payload: Payload, slug: 'settings' | 'header' | 'footer', data: Record<string, unknown>) {
  const saved = await payload.updateGlobal({ slug, locale: 'en', data: pick(data, 'en') as never, context: ctx })
  await payload.updateGlobal({ slug, locale: 'zh', data: copyIds(pick(data, 'zh'), saved) as never, context: ctx })
}

async function run() {
  const payload = await getPayload({ config })
  const force = process.argv.includes('--force')

  const existing = await payload.count({ collection: 'pages' })
  if (existing.totalDocs > 0 && !force) {
    payload.logger.warn('Content already exists. Nothing seeded. Use --force to wipe and reseed.')
    process.exit(0)
  }
  if (force) {
    payload.logger.warn('--force: deleting existing pages, sectors, projects, team members and media')
    for (const c of ['pages', 'sectors', 'projects', 'team', 'news', 'media'] as const) {
      await payload.delete({ collection: c, where: { id: { exists: true } }, context: ctx })
    }
  }

  // Administrator
  const { SEED_ADMIN_EMAIL, SEED_ADMIN_PASSWORD } = process.env
  if (SEED_ADMIN_EMAIL && SEED_ADMIN_PASSWORD) {
    const users = await payload.count({ collection: 'users', where: { email: { equals: SEED_ADMIN_EMAIL } } })
    if (!users.totalDocs) {
      await payload.create({
        collection: 'users',
        data: { email: SEED_ADMIN_EMAIL, password: SEED_ADMIN_PASSWORD, role: 'admin', name: 'Administrator' },
      })
      payload.logger.info(`Created administrator ${SEED_ADMIN_EMAIL}`)
    }
  }

  // Media
  const ids: Ids = { media: {}, pages: {}, sectors: {} }
  for (const [key, def] of Object.entries(images)) {
    const doc = await payload.create({
      collection: 'media',
      locale: 'en',
      data: { alt: def.alt.en, credit: 'From MLD Company Profile 2026 – confirm licence before launch' },
      filePath: path.resolve(dirname, 'media', def.file),
      context: ctx,
    })
    await payload.update({ collection: 'media', id: doc.id, locale: 'zh', data: { alt: def.alt.zh }, context: ctx })
    ids.media[key] = doc.id
  }
  payload.logger.info(`Uploaded ${Object.keys(ids.media).length} images`)

  // Sectors
  for (const s of sectors) {
    const { image, gallery, ...rest } = s as typeof s & { gallery?: ImageKey[] }
    const doc = await createBilingual(payload, 'sectors', {
      ...rest,
      heroImage: ids.media[image],
      gallery: gallery?.map((g) => ids.media[g]),
      _status: 'published',
    })
    ids.sectors[s.slug] = doc.id
  }
  payload.logger.info(`Created ${sectors.length} sectors`)

  // Pages (create all first so internal links can point at each other)
  for (const p of pages) {
    const doc = await createBilingual(payload, 'pages', {
      title: p.title,
      slug: p.slug,
      _status: 'published',
    })
    ids.pages[p.slug] = doc.id
  }
  for (const p of pages) {
    const data = resolve({ layout: p.layout, seo: 'seo' in p ? p.seo : undefined }, ids) as Record<string, unknown>
    const en = pick(data, 'en') as Record<string, unknown>
    const saved = await payload.update({
      collection: 'pages',
      id: ids.pages[p.slug],
      locale: 'en',
      data: { ...en, _status: 'published' } as never,
      context: ctx,
    })
    await payload.update({
      collection: 'pages',
      id: ids.pages[p.slug],
      locale: 'zh',
      data: { ...(copyIds(pick(data, 'zh'), saved) as object), _status: 'published' } as never,
      context: ctx,
    })
  }
  payload.logger.info(`Created ${pages.length} pages`)

  // Example project (draft, not public) so editors can see how a project is structured
  await createBilingual(payload, 'projects', {
    title: b('Example project – replace with a real project', '示例项目 – 请替换为真实项目'),
    slug: 'example-project',
    country: b('Country', '国家'),
    year: '2025',
    status: 'completed',
    sector: ids.sectors['solar-energy'],
    summary: b(
      'This is a draft example showing the fields available for a project. It is not visible on the website. Duplicate it or create a new project, then publish.',
      '此为示例草稿，用于展示项目可填写的字段，不会在网站上显示。请复制或新建项目后发布。',
    ),
    heroImage: ids.media.solarPark,
    facts: [
      { label: b('Capacity', '装机容量'), value: b('e.g. 20 MW', '例如 20 兆瓦') },
      { label: b('Partner', '合作方'), value: b('e.g. Ministry of Energy', '例如 能源部') },
    ],
    _status: 'draft',
  })

  // Team: the two founders named in the company profile, hidden until confirmed by the admin.
  await createBilingual(payload, 'team', {
    name: b('Xue Haiping', '薛海平'),
    position: b('Co-founder and Managing Director', '联合创始人、董事总经理'),
    group: 'leadership',
    order: 1,
    visible: false,
  })
  await createBilingual(payload, 'team', {
    name: b('Zhang Min', '张敏'),
    position: b('Co-founder and Chief Executive Officer', '联合创始人、首席执行官'),
    shortBio: b(
      'Founder of MP Express Telecom Limited (2012), Zhang Min leads MLD’s work connecting British and Chinese technology and enterprise.',
      '张敏先生于2012年创立MP Express Telecom Limited，现领导MLD推动中英技术与企业的对接合作。',
    ),
    group: 'leadership',
    order: 2,
    visible: false,
  })

  // Globals
  const internal = (label: ReturnType<typeof b>, collection: 'pages' | 'sectors', slug: string) => ({
    label,
    type: 'internal',
    reference: { relationTo: collection, value: ids[collection][slug] },
  })

  await updateGlobalBilingual(payload, 'settings', {
    siteName: b('MLD', 'MLD'),
    tagline: b('Integrity & Pragmatism, Unity of Purpose', '诚信务实 方向一致'),
    logo: ids.media.mark,
    logoDark: ids.media.mark,
    defaultShareImage: ids.media.solarHero,
    defaultDescription: b(
      'MLD Star Chain Cloud Technology (UK) Co., Ltd: sustainable technology connecting the UK, China and partners worldwide.',
      'MLD星链云科技（英国）有限公司：以可持续技术连接英国、中国与全球合作伙伴。',
    ),
    phones: [{ label: b('Office', '办公室'), number: '+44 20 7287 9800' }],
    email: 'mldtechnologyuk168888@hotmail.com',
    address: b('11 Little Newport Street\nLondon WC2H 7JJ\nUnited Kingdom', '英国伦敦\n11 Little Newport Street\n邮编 WC2H 7JJ'),
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=11+Little+Newport+Street+London+WC2H+7JJ',
    legalName: 'MLD Star Chain Cloud Technology (UK) Co., Ltd',
    legalNameZh: 'MLD星链云科技（英国）有限公司',
  })

  await updateGlobalBilingual(payload, 'header', {
    items: [
      internal(b('About', '关于我们'), 'pages', 'about'),
      internal(b('What we do', '业务领域'), 'pages', 'what-we-do'),
      internal(b('Projects', '项目'), 'pages', 'projects'),
      internal(b('Our Team', '我们的团队'), 'pages', 'team'),
      internal(b('News', '新闻'), 'pages', 'news'),
      internal(b('Contact', '联系我们'), 'pages', 'contact'),
    ],
  })

  await updateGlobalBilingual(payload, 'footer', {
    statement: b(
      'MLD Star Chain Cloud Technology (UK) Co., Ltd is a UK-based company dedicated to sustainable technology solutions, connecting the UK, China and global partners.',
      'MLD星链云科技（英国）有限公司是一家总部位于英国、致力于可持续技术解决方案的公司，连接英国、中国及全球合作伙伴。',
    ),
    columns: [
      {
        heading: b('Company', '公司'),
        links: [
          internal(b('About', '关于我们'), 'pages', 'about'),
          internal(b('Our Team', '我们的团队'), 'pages', 'team'),
          internal(b('Projects', '项目'), 'pages', 'projects'),
          internal(b('News', '新闻'), 'pages', 'news'),
          internal(b('Contact', '联系我们'), 'pages', 'contact'),
        ],
      },
      {
        heading: b('What we do', '业务领域'),
        links: sectors.map((s) => internal(s.title, 'sectors', s.slug)),
      },
    ],
    legalLinks: [
      internal(b('Privacy notice', '隐私声明'), 'pages', 'privacy'),
      internal(b('Cookies', 'Cookie 声明'), 'pages', 'cookies'),
      internal(b('Terms of use', '使用条款'), 'pages', 'terms'),
    ],
  })

  payload.logger.info('Seed complete.')
  process.exit(0)
}

// `payload run` only waits for top-level await, so await the whole seed here.
try {
  await run()
} catch (err) {
  console.error(err)
  process.exit(1)
}
