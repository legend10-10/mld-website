/** Helpers for writing bilingual seed content. */

export class Both<T = unknown> {
  constructor(
    public en: T,
    public zh: T,
  ) {}
}
export const b = <T>(en: T, zh: T) => new Both(en, zh)

/** Resolve every Both() leaf to one language. */
export const pick = (value: unknown, locale: 'en' | 'zh'): unknown => {
  if (value instanceof Both) return pick(value[locale], locale)
  if (Array.isArray(value)) return value.map((v) => pick(v, locale))
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, pick(v, locale)]))
  }
  return value
}

/**
 * Copy array/block row ids from the saved English document onto the Chinese data,
 * so updating the Chinese locale fills the same rows instead of creating new ones.
 */
export const copyIds = (target: unknown, saved: unknown): unknown => {
  if (Array.isArray(target) && Array.isArray(saved)) return target.map((t, i) => copyIds(t, saved[i]))
  if (target && typeof target === 'object' && saved && typeof saved === 'object' && !Array.isArray(target)) {
    const out: Record<string, unknown> = { ...(target as Record<string, unknown>) }
    const s = saved as Record<string, unknown>
    for (const [k, v] of Object.entries(out)) if (k in s) out[k] = copyIds(v, s[k])
    if (typeof s.id === 'string' && !('id' in out)) out.id = s.id
    return out
  }
  return target
}

// ---------- Lexical rich text ----------
type Node = Record<string, unknown>
const text = (t: string, format = 0): Node => ({
  type: 'text',
  text: t,
  format,
  detail: 0,
  mode: 'normal',
  style: '',
  version: 1,
})
const el = (type: string, children: Node[], extra: Node = {}): Node => ({
  type,
  children,
  direction: 'ltr',
  format: '',
  indent: 0,
  version: 1,
  ...extra,
})

/** Inline **bold** support. */
const inline = (s: string): Node[] =>
  s
    .split(/(\*\*[^*]+\*\*)/)
    .filter(Boolean)
    .map((part) => (part.startsWith('**') ? text(part.slice(2, -2), 1) : text(part)))

/**
 * Build Lexical JSON from a tiny markdown subset:
 * "## Heading", "### Heading", "- bullet", "> quote", blank-line separated paragraphs.
 */
export const rt = (src: string) => {
  const blocks = src.trim().split(/\n\s*\n/)
  const children: Node[] = blocks.map((block) => {
    const lines = block.split('\n').map((l) => l.trim())
    if (lines.every((l) => l.startsWith('- '))) {
      return el(
        'list',
        lines.map((l, i) => el('listitem', inline(l.slice(2)), { value: i + 1 })),
        { listType: 'bullet', start: 1, tag: 'ul' },
      )
    }
    const first = lines[0]
    if (first.startsWith('### ')) return el('heading', inline(first.slice(4)), { tag: 'h3' })
    if (first.startsWith('## ')) return el('heading', inline(first.slice(3)), { tag: 'h2' })
    if (first.startsWith('> ')) return el('quote', inline(lines.map((l) => l.replace(/^> /, '')).join(' ')))
    return el('paragraph', inline(lines.join(' ')), { textFormat: 0, textStyle: '' })
  })
  return { root: el('root', children) }
}
