const encoder = new TextEncoder()

export const COOKIE_NAME = 'bb_preview_session'
export const COOKIE_MAX_AGE = 60 * 60 * 12
const SESSION_PAYLOAD = 'bendita-botella-preview'

export function sitePassword() {
  const value = process.env.SITE_PASSWORD
  return value && value.trim() ? value : ''
}

export function gateEnabled() {
  return Boolean(sitePassword())
}

export function parseCookies(header) {
  const out = {}
  if (!header) return out
  for (const part of header.split(';')) {
    const index = part.indexOf('=')
    if (index === -1) continue
    const key = part.slice(0, index).trim()
    const value = part.slice(index + 1).trim()
    out[key] = decodeURIComponent(value)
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

export async function sessionToken(secret) {
  return hmac(secret, SESSION_PAYLOAD)
}

async function digest(value) {
  const buffer = await crypto.subtle.digest('SHA-256', encoder.encode(value))
  return new Uint8Array(buffer)
}

export async function passwordsMatch(input, expected) {
  const left = await digest(input)
  const right = await digest(expected)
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

export function cookieHeader(token, secure) {
  const parts = [
    `${COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${COOKIE_MAX_AGE}`,
  ]
  if (secure) parts.push('Secure')
  return parts.join('; ')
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
      input {
        height: 50px;
        border: 1px solid rgba(126, 158, 216, 0.28);
        background: #07090F;
        color: #F8FAFC;
        padding: 0 14px;
        font-size: 15px;
        font-family: inherit;
      }
      button {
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
      <form method="post" action="/api/unlock">
        <label for="password">Contraseña</label>
        <input id="password" type="password" name="password" autocomplete="current-password" required />
        <button type="submit">Entrar</button>
      </form>
    </main>
  </body>
</html>`
}
