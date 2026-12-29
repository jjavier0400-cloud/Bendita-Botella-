import {
  gateEnabled,
  gatePage,
  handleUnlockRequest,
  isPublicGateAsset,
  isUnlocked,
  sitePassword,
} from './server/gate-core.mjs'

export const config = {
  matcher: ['/:path*'],
}

export default async function middleware(request: Request) {
  const secret = process.env.SITE_PASSWORD
  const url = new URL(request.url)

  if (request.method === 'POST' && url.pathname === '/api/unlock') {
    return handleUnlockRequest(request, undefined, secret)
  }

  if (!gateEnabled(secret)) return undefined

  if (isPublicGateAsset(url.pathname)) return undefined

  const cookie =
    request.headers.get('cookie') ?? request.headers.get('Cookie') ?? ''
  const unlocked = await isUnlocked(cookie, sitePassword(secret))
  if (unlocked) return undefined

  return new Response(gatePage(url.searchParams.get('error') === '1'), {
    status: 200,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'private, no-store',
    },
  })
}
