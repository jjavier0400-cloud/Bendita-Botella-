import { gateEnabled, isUnlocked } from '../server/gate-core.mjs'

export async function GET(request: Request) {
  const unlocked = await isUnlocked(request.headers.get('cookie') ?? '')
  return Response.json(
    { locked: gateEnabled() && !unlocked },
    { headers: { 'cache-control': 'private, no-store' } },
  )
}
