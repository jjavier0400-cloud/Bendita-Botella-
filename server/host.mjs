import { createServer } from 'node:http'
import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  cookieHeader,
  gateEnabled,
  gatePage,
  isPublicGateAsset,
  isUnlocked,
  passwordsMatch,
  sessionToken,
  sitePassword,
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
  return Buffer.concat(chunks).toString('utf8')
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', `http://${req.headers.host ?? '127.0.0.1'}`)
  const cookie = req.headers.cookie ?? ''
  const enabled = gateEnabled()
  const unlocked = enabled ? await isUnlocked(cookie) : true
  const secure = req.headers['x-forwarded-proto'] === 'https'

  if (req.method === 'POST' && url.pathname === '/api/unlock') {
    if (!enabled) {
      res.writeHead(303, { Location: '/' })
      res.end()
      return
    }
    const raw = await readBody(req)
    const params = new URLSearchParams(raw)
    const ok = await passwordsMatch(params.get('password') ?? '', sitePassword())
    if (!ok) {
      res.writeHead(303, { Location: '/?error=1' })
      res.end()
      return
    }
    const token = await sessionToken(sitePassword())
    res.writeHead(303, {
      Location: '/',
      'Set-Cookie': cookieHeader(token, secure),
    })
    res.end()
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
