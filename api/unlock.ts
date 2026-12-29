import { handleUnlockRequest } from '../server/gate-core.mjs'

export async function POST(request: Request) {
  return handleUnlockRequest(request, undefined, process.env.SITE_PASSWORD)
}
