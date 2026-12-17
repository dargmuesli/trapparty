import { defineEventHandler } from 'nuxt/server'

import type { TwinFeedMatch } from '../../../shared/types/twin.ts'

const KEEPALIVE_MS = 25 * 1000

export default defineEventHandler(async (event) => {
  const { feed } = await twinStoreRead()
  const encoder = new TextEncoder()
  let cleanup = () => {}

  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      const send = (text: string) => {
        try {
          controller.enqueue(encoder.encode(text))
        } catch {
          cleanup()
        }
      }
      const sendMatch = (match: TwinFeedMatch) =>
        send(`event: match\ndata: ${JSON.stringify(match)}\n\n`)

      for (const match of feed) sendMatch(match)

      // proxies close idle connections, so a comment keeps it open
      const keepalive = setInterval(() => send(': keepalive\n\n'), KEEPALIVE_MS)
      const unlisten = twinFeedListen(sendMatch)
      cleanup = () => {
        clearInterval(keepalive)
        unlisten()
      }
      event.req.signal?.addEventListener('abort', () => cleanup())
    },
    cancel() {
      cleanup()
    },
  })

  return new Response(stream, {
    headers: {
      'cache-control': 'no-cache',
      'content-type': 'text/event-stream',
      'x-accel-buffering': 'no',
    },
  })
})
