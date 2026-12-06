import type { Field } from 'payload'

export const formatSlug = (value: string): string =>
  value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

export const slugField = (from = 'title'): Field => ({
  name: 'slug',
  type: 'text',
  required: true,
  unique: true,
  index: true,
  label: { en: 'URL slug', zh: '网址标识' },
  admin: {
    position: 'sidebar',
    description: {
      en: 'Lower-case letters, numbers and hyphens only. Generated from the English title if left empty.',
      zh: '仅限小写字母、数字和连字符。留空时将根据英文标题自动生成。',
    },
  },
  hooks: {
    beforeValidate: [
      ({ value, data }) => {
        if (typeof value === 'string' && value.trim()) return formatSlug(value)
        const source = data?.[from]
        if (typeof source === 'string') return formatSlug(source)
        if (source && typeof source === 'object' && typeof source.en === 'string')
          return formatSlug(source.en)
        return value
      },
    ],
  },
})
