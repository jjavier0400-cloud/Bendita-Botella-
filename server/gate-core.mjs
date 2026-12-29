const encoder = new TextEncoder()

export const COOKIE_NAME = 'bb_preview_session'
export const COOKIE_MAX_AGE = 60 * 60 * 12
const SESSION_PAYLOAD = 'bendita-botella-preview'

export function submittedPassword(value) {
  return String(value ?? '')
    .replace(/^\uFEFF/, '')
    .replace(/\r/g, '')
    .trim()
}

export function sitePassword(override) {
  return submittedPassword(override ?? process.env.SITE_PASSWORD)
}

export function gateEnabled(override) {
  return Boolean(sitePassword(override))
}

export function parseCookies(header) {
  const out = {}
  if (!header) return out
  for (const part of String(header).split(';')) {
    const index = part.indexOf('=')
    if (index === -1) continue
    const key = part.slice(0, index).trim()
    let value = part.slice(index + 1).trim()
    if (value.startsWith('"') && value.endsWith('"') && value.length >= 2) {
      value = value.slice(1, -1)
    }
    try {
      out[key] = decodeURIComponent(value)
    } catch {
      out[key] = value
    }
  }
  return out
}

function toBase64Url(bytes) {
  let binary = ''
  for (const byte of bytes) binary += String.fromCharCode(byte)
  return btoa(binary).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '')
}

async function hmac(secret, payload) {
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  )
  const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(payload))
  return toBase64Url(new Uint8Array(signature))
}

export async function sessionToken(secret = sitePassword()) {
  return hmac(secret, SESSION_PAYLOAD)
}

async function digest(value) {
  const buffer = await crypto.subtle.digest('SHA-256', encoder.encode(value))
  return new Uint8Array(buffer)
}

export async function passwordsMatch(input, expected) {
  const left = await digest(submittedPassword(input))
  const right = await digest(submittedPassword(expected))
  let diff = 0
  for (let i = 0; i < left.length; i += 1) diff |= left[i] ^ right[i]
  return diff === 0
}

export async function isUnlocked(cookieHeader, secret = sitePassword()) {
  if (!secret) return true
  const token = parseCookies(cookieHeader)[COOKIE_NAME]
  if (!token) return false
  const expected = await sessionToken(secret)
  return token === expected
}

export function isPublicGateAsset(pathname) {
  return pathname === '/images/logo-stacked-white.png'
}

export function requestIsHttps(request, fallbackProto) {
  const header =
    request?.headers?.get?.('x-forwarded-proto') ||
    fallbackProto ||
    ''
  const proto = String(header).split(',')[0].trim().toLowerCase()
  if (proto) return proto === 'https'
  try {
    return new URL(request.url).protocol === 'https:'
  } catch {
    return false
  }
}

export function cookieHeader(token, secure) {
  const expires = new Date(Date.now() + COOKIE_MAX_AGE * 1000).toUTCString()
  const parts = [
    `${COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${COOKIE_MAX_AGE}`,
    `Expires=${expires}`,
  ]
  if (secure) parts.push('Secure')
  return parts.join('; ')
}

async function readPasswordFromRequest(request) {
  const contentType = request.headers.get('content-type') || ''
  try {
    if (contentType.includes('application/json')) {
      const body = await request.json()
      return submittedPassword(body?.password)
    }
    const form = await request.formData()
    return submittedPassword(form.get('password'))
  } catch {
    return ''
  }
}

export function unlockRedirectPage() {
  return `<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta http-equiv="refresh" content="0;url=/" />
    <title>Entrando…</title>
  </head>
  <body>
    <script>location.replace('/')</script>
    <p><a href="/">Continuar</a></p>
  </body>
</html>`
}

export async function handleUnlockRequest(request, fallbackProto, secretOverride) {
  const secret = sitePassword(secretOverride)
  if (!secret) {
    return new Response(null, { status: 303, headers: { Location: '/' } })
  }

  const password = await readPasswordFromRequest(request)
  const ok = await passwordsMatch(password, secret)
  if (!ok) {
    return new Response(gatePage(true), {
      status: 200,
      headers: {
        'content-type': 'text/html; charset=utf-8',
        'cache-control': 'private, no-store',
      },
    })
  }

  const token = await sessionToken(secret)
  const secure = requestIsHttps(request, fallbackProto)
  return new Response(unlockRedirectPage(), {
    status: 200,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'private, no-store',
      'Set-Cookie': cookieHeader(token, secure),
    },
  })
}

export function gatePage(invalid) {
  const error = invalid
    ? '<p class="error">Contraseña incorrecta. Inténtalo de nuevo.</p>'
    : ''
  return `<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex, nofollow" />
    <title>Acceso Privado · Bendita Botella</title>
    <link rel="icon" href="/images/logo-stacked-white.png" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
    <style>
      :root { color-scheme: dark; }
      * { box-sizing: border-box; }
      html, body { min-height: 100%; margin: 0; }
      body {
        min-height: 100vh;
        display: grid;
        place-items: center;
        background: #07090F;
        color: #F8FAFC;
        font-family: "Plus Jakarta Sans", system-ui, sans-serif;
        padding: 24px;
      }
      .card {
        width: min(440px, 100%);
        background: #0b0e16;
        border: 1px solid rgba(126, 158, 216, 0.22);
        padding: 36px 28px 28px;
        text-align: center;
      }
      img { height: 92px; width: auto; margin: 0 auto 22px; display: block; }
      h1 {
        margin: 0;
        font-family: "Cormorant Garamond", Georgia, serif;
        font-weight: 500;
        font-size: 40px;
        line-height: 1;
      }
      p { color: #C9D2DF; line-height: 1.55; font-size: 15px; }
      .error { color: #F3C6C6; }
      form { margin-top: 22px; display: grid; gap: 10px; }
      label {
        text-align: left;
        color: #7E9ED8;
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.16em;
        text-transform: uppercase;
      }
      .pw-row {
        display: grid;
        grid-template-columns: 1fr auto;
        gap: 8px;
      }
      input {
        height: 50px;
        width: 100%;
        border: 1px solid rgba(126, 158, 216, 0.28);
        background: #07090F;
        color: #F8FAFC;
        padding: 0 14px;
        font-size: 15px;
        font-family: inherit;
      }
      .toggle {
        height: 50px;
        padding: 0 12px;
        border: 1px solid rgba(126, 158, 216, 0.28);
        background: transparent;
        color: #7E9ED8;
        font-size: 12px;
        font-weight: 600;
        font-family: inherit;
        cursor: pointer;
      }
      button[type="submit"] {
        height: 50px;
        border: 0;
        background: #7E9ED8;
        color: #07090F;
        font-size: 15px;
        font-weight: 700;
        font-family: inherit;
        cursor: pointer;
      }
    </style>
  </head>
  <body>
    <main class="card">
      <img src="/images/logo-stacked-white.png" alt="Bendita Botella" />
      <h1>Acceso Privado</h1>
      <p>Ingresa la contraseña para ver la vista previa de Bendita Botella</p>
      ${error}
      <form method="post" action="/api/unlock" autocomplete="on">
        <label for="password">Contraseña</label>
        <div class="pw-row">
          <input id="password" type="password" name="password" autocomplete="current-password" required />
          <button class="toggle" type="button" id="toggle-password" aria-controls="password" aria-label="Mostrar contraseña">Mostrar</button>
        </div>
        <button type="submit">Entrar</button>
      </form>
    </main>
    <script>
      (function () {
        var input = document.getElementById('password');
        var toggle = document.getElementById('toggle-password');
        if (!input || !toggle) return;
        toggle.addEventListener('click', function () {
          var hidden = input.type === 'password';
          input.type = hidden ? 'text' : 'password';
          toggle.textContent = hidden ? 'Ocultar' : 'Mostrar';
          toggle.setAttribute('aria-label', hidden ? 'Ocultar contraseña' : 'Mostrar contraseña');
        });
      })();
    </script>
  </body>
</html>`
}
