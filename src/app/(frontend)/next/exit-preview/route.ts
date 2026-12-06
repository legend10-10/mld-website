import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'

export async function GET(req: Request) {
  ;(await draftMode()).disable()
  const back = req.headers.get('referer')
  const path = back ? new URL(back).pathname : '/'
  redirect(path)
}
