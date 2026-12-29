import {
  gateEnabled,
  gatePage,
  isPublicGateAsset,
  isUnlocked,
} from './server/gate-core.mjs'

export const config = {
  matcher: ['/((?!api/unlock).*)'],
}

export default async function middleware(request: Request) {
  if (!gateEnabled()) return undefined

  const url = new URL(request.url)
  if (isPublicGateAsset(url.pathname)) return undefined

  const unlocked = await isUnlocked(request.headers.get('cookie') ?? '')
  if (unlocked) return undefined

  return new Response(gatePage(url.searchParams.get('error') === '1'), {
    status: 200,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'private, no-store',
    },
  })
}
