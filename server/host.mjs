import { createServer } from 'node:http'
import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  gateEnabled,
  gatePage,
  handleUnlockRequest,
  isPublicGateAsset,
  isUnlocked,
} from './gate-core.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const port = Number(process.env.PORT ?? 4173)
const host = process.env.HOST ?? '127.0.0.1'

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
}

function send(res, status, body, headers = {}) {
  res.writeHead(status, headers)
  res.end(body)
}

function safeJoin(base, pathname) {
  const decoded = decodeURIComponent(pathname.split('?')[0])
  const resolved = path.resolve(base, `.${decoded}`)
  if (!resolved.startsWith(base)) return null
  return resolved
}

async function serveFile(res, filePath) {
  try {
    const info = await stat(filePath)
    if (!info.isFile()) return false
    const type = TYPES[path.extname(filePath).toLowerCase()] ?? 'application/octet-stream'
    res.writeHead(200, { 'content-type': type, 'cache-control': 'private, no-store' })
    createReadStream(filePath).pipe(res)
    return true
  } catch {
    return false
  }
}

async function readBody(req) {
  const chunks = []
  for await (const chunk of req) chunks.push(chunk)
  return Buffer.concat(chunks)
}

function headerValue(value) {
  if (value == null) return ''
  return Array.isArray(value) ? value.join(', ') : String(value)
}

async function toFetchRequest(req, url) {
  const headers = new Headers()
  for (const [key, value] of Object.entries(req.headers)) {
    if (value == null) continue
    headers.set(key, headerValue(value))
  }
  const init = { method: req.method ?? 'GET', headers }
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    init.body = await readBody(req)
    init.duplex = 'half'
  }
  return new Request(url, init)
}

async function sendFetch(res, response) {
  const headers = {}
  response.headers.forEach((value, key) => {
    if (key.toLowerCase() === 'set-cookie') return
    headers[key] = value
  })
  const cookies =
    typeof response.headers.getSetCookie === 'function'
      ? response.headers.getSetCookie()
      : [response.headers.get('set-cookie')].filter(Boolean)
  if (cookies.length === 1) headers['Set-Cookie'] = cookies[0]
  else if (cookies.length > 1) headers['Set-Cookie'] = cookies
  const body = Buffer.from(await response.arrayBuffer())
  res.writeHead(response.status, headers)
  res.end(body)
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', `http://${req.headers.host ?? '127.0.0.1'}`)
  const cookie = headerValue(req.headers.cookie)
  const enabled = gateEnabled()
  const unlocked = enabled ? await isUnlocked(cookie) : true
  const proto = headerValue(req.headers['x-forwarded-proto'])

  if (req.method === 'POST' && url.pathname === '/api/unlock') {
    const request = await toFetchRequest(req, url)
    const response = await handleUnlockRequest(request, proto, process.env.SITE_PASSWORD)
    await sendFetch(res, response)
    return
  }

  if (req.method === 'GET' && url.pathname === '/api/session') {
    send(res, 200, JSON.stringify({ locked: enabled && !unlocked }), {
      'content-type': 'application/json',
      'cache-control': 'private, no-store',
    })
    return
  }

  if (enabled && !unlocked && !isPublicGateAsset(url.pathname)) {
    send(res, 200, gatePage(url.searchParams.get('error') === '1'), {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'private, no-store',
    })
    return
  }

  const filePath =
    url.pathname === '/'
      ? path.join(dist, 'index.html')
      : safeJoin(dist, url.pathname)
  if (filePath && (await serveFile(res, filePath))) return
  if (await serveFile(res, path.join(dist, 'index.html'))) return
  send(res, 404, 'Not found')
})

server.listen(port, host, () => {
  console.log(`Bendita Botella preview on http://${host}:${port}`)
})
