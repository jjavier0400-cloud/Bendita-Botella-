import { gateEnabled, isUnlocked, sitePassword } from '../server/gate-core.mjs'

export async function GET(request: Request) {
  const secret = process.env.SITE_PASSWORD
  const unlocked = await isUnlocked(request.headers.get('cookie') ?? '', sitePassword(secret))
  return Response.json(
    { locked: gateEnabled(secret) && !unlocked },
    { headers: { 'cache-control': 'private, no-store' } },
  )
}
