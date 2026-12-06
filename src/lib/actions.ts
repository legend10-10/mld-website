'use server'
import { headers } from 'next/headers'
import { isLocale } from './locales'
import { getPayloadClient } from './payload'

export type EnquiryState = { status: 'idle' | 'success' | 'error' | 'invalid' }

const hits = new Map<string, number[]>()
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5

const tooMany = (key: string) => {
  const now = Date.now()
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(key, recent)
  return recent.length > MAX_PER_WINDOW
}

const clean = (v: FormDataEntryValue | null, max: number) =>
  typeof v === 'string' ? v.replace(/\u0000/g, '').trim().slice(0, max) : ''

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

export async function submitEnquiry(_prev: EnquiryState, form: FormData): Promise<EnquiryState> {
  // Honeypot: real visitors never fill this hidden field.
  if (clean(form.get('website'), 200)) return { status: 'success' }
  // Submissions faster than 3 seconds after the page loaded are almost certainly bots.
  const started = Number(form.get('started'))
  if (Number.isFinite(started) && Date.now() - started < 3000) return { status: 'success' }

  const name = clean(form.get('name'), 120)
  const email = clean(form.get('email'), 200)
  const message = clean(form.get('message'), 5000)
  const organisation = clean(form.get('organisation'), 200)
  const phone = clean(form.get('phone'), 60)
  const topic = clean(form.get('topic'), 200)
  const consent = form.get('consent') === 'on'
  const localeRaw = clean(form.get('locale'), 5)
  const locale = isLocale(localeRaw) ? localeRaw : 'en'

  if (!name || !message || !consent || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { status: 'invalid' }

  const h = await headers()
  const ip = (h.get('x-forwarded-for') || '').split(',')[0].trim() || h.get('x-real-ip') || 'unknown'
  if (tooMany(ip)) return { status: 'error' }

  try {
    const payload = await getPayloadClient()
    await payload.create({
      collection: 'enquiries',
      overrideAccess: true,
      data: { name, email, organisation, phone, topic, message, locale, status: 'new' },
    })

    const settings = await payload.findGlobal({ slug: 'settings', locale })
    const to = settings.enquiryRecipients
      ?.split(',')
      .map((s) => s.trim())
      .filter(Boolean)
    if (to?.length && process.env.SMTP_HOST) {
      const rows: [string, string][] = [
        ['Name', name],
        ['Email', email],
        ['Organisation', organisation],
        ['Phone', phone],
        ['Subject', topic],
        ['Site language', locale === 'zh' ? 'Chinese' : 'English'],
      ]
      await payload
        .sendEmail({
          to,
          replyTo: email,
          subject: `Website enquiry: ${topic || name}`,
          html: `<table>${rows
            .filter(([, v]) => v)
            .map(([k, v]) => `<tr><th align="left">${k}</th><td>${escapeHtml(v)}</td></tr>`)
            .join('')}</table><p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>`,
        })
        .catch((err: unknown) => payload.logger.error({ err }, 'Enquiry notification email failed'))
    }
    return { status: 'success' }
  } catch (err) {
    console.error('Enquiry submission failed', err)
    return { status: 'error' }
  }
}
