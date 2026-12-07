import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { processChatRequest } from './chatHandler.mjs'
import {
  GP_IDENTITY,
  GP_KNOWLEDGE,
  GP_SYSTEM_PROMPT,
  formatKnowledgeForPrompt,
} from '../src/data/gpKnowledge.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const PROJECT_ROOT = path.resolve(__dirname, '..')

function syncKnowledgeJson() {
  const outDir = path.join(PROJECT_ROOT, 'public', 'api')
  fs.mkdirSync(outDir, { recursive: true })
  const outPath = path.join(outDir, 'gp-knowledge.json')
  const payload = {
    identity: GP_IDENTITY,
    systemPrompt: GP_SYSTEM_PROMPT,
    knowledgeText: formatKnowledgeForPrompt(),
    knowledge: GP_KNOWLEDGE,
  }
  fs.writeFileSync(outPath, JSON.stringify(payload, null, 2), 'utf8')
}

function attachChatMiddleware(middlewares) {
  middlewares.use(async (req, res, next) => {
    const urlPath = (req.url || '').split('?')[0]
    if (urlPath !== '/api/chat.php' && urlPath !== '/api/chat') {
      return next()
    }

    const chunks = []
    let totalBytes = 0
    let aborted = false

    req.on('data', (chunk) => {
      totalBytes += chunk.length
      if (totalBytes > 20 * 1024) {
        aborted = true
        res.statusCode = 413
        res.setHeader('Content-Type', 'application/json; charset=utf-8')
        res.end(JSON.stringify({ error: 'Request payload is too large.' }))
        req.destroy()
        return
      }
      chunks.push(chunk)
    })

    req.on('end', async () => {
      if (aborted) return
      const bodyText = Buffer.concat(chunks).toString('utf8')
      const forwardedFor = req.headers['x-forwarded-for']
      const clientIp =
        typeof forwardedFor === 'string'
          ? forwardedFor.split(',')[0].trim()
          : req.socket?.remoteAddress || '127.0.0.1'

      try {
        const result = await processChatRequest({
          method: req.method || 'GET',
          bodyText,
          clientIp,
        })
        res.statusCode = result.status
        res.setHeader('Content-Type', 'application/json; charset=utf-8')
        res.setHeader('Cache-Control', 'no-store')
        res.end(JSON.stringify(result.body))
      } catch {
        res.statusCode = 500
        res.setHeader('Content-Type', 'application/json; charset=utf-8')
        res.end(
          JSON.stringify({
            error: GP_IDENTITY.serviceErrorFallback,
          })
        )
      }
    })
  })
}

export function getViteCacheDir() {
  return path.join(os.tmpdir(), 'gp-llc-vite-cache')
}

export function gpGuideBackendPlugin() {
  return {
    name: 'gp-guide-backend',
    buildStart() {
      syncKnowledgeJson()
    },
    configureServer(server) {
      syncKnowledgeJson()
      attachChatMiddleware(server.middlewares)
    },
    configurePreviewServer(server) {
      attachChatMiddleware(server.middlewares)
    },
  }
}
