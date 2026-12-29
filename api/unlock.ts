import {
  cookieHeader,
  gateEnabled,
  passwordsMatch,
  sessionToken,
  sitePassword,
} from '../server/gate-core.mjs'

export async function POST(request: Request) {
  if (!gateEnabled()) {
    return Response.redirect(new URL('/', request.url), 303)
  }

  const form = await request.formData()
  const password = String(form.get('password') ?? '')
  const secret = sitePassword()
  const ok = await passwordsMatch(password, secret)
  if (!ok) {
    return new Response(null, {
      status: 303,
      headers: { Location: '/?error=1' },
    })
  }

  const token = await sessionToken(secret)
  const secure = new URL(request.url).protocol === 'https:'
  return new Response(null, {
    status: 303,
    headers: {
      Location: '/',
      'Set-Cookie': cookieHeader(token, secure),
    },
  })
}
