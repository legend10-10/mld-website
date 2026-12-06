import type { Field } from 'payload'

export const seoField: Field = {
  name: 'seo',
  type: 'group',
  label: { en: 'Search engines & sharing', zh: '搜索引擎与分享' },
  admin: { position: 'sidebar' },
  fields: [
    { name: 'title', type: 'text', localized: true, label: { en: 'Meta title', zh: '页面标题' } },
    {
      name: 'description',
      type: 'textarea',
      localized: true,
      maxLength: 300,
      label: { en: 'Meta description', zh: '页面描述' },
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      localized: true,
      label: { en: 'Share image', zh: '分享图片' },
    },
  ],
}
