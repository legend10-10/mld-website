import type { Field } from 'payload'

/**
 * Upload field that is localised: the Chinese version falls back to the English
 * image when left empty, so a separate Chinese image is optional.
 */
export const imageField = (
  name: string,
  label: { en: string; zh: string },
  opts: { required?: boolean; description?: { en: string; zh: string } } = {},
): Field => ({
  name,
  type: 'upload',
  relationTo: 'media',
  localized: true,
  required: opts.required,
  label,
  admin: {
    description: opts.description ?? {
      en: 'Optional: switch to 中文 to upload a different image for the Chinese site. If empty, the English image is used.',
      zh: '可选：如中文网站需要不同图片，请在此上传；留空则使用英文版图片。',
    },
  },
})
