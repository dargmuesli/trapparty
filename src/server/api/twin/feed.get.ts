import { defineEventHandler } from 'nuxt/server'

const KEEPALIVE_MS = 25 * 1000
const REPLAY_COUNT = 10

export default defineEventHandler(async (event) => {
  const { eventId } = await twinRound(twinQueryGameId(event))
  const running = await twinRoundActive(eventId)
  const state = running ? await twinStateLoad(running.id) : undefined
  const replay = (state?.pairs ?? [])
    .filter((p) => p.matchedAt)
    .sort((x, y) => x.matchedAt! - y.matchedAt!)
    .slice(-REPLAY_COUNT)
    .map((p) => ({
      at: p.matchedAt!,
      names: [state!.players[p.a]!.name, state!.players[p.b]!.name] as [
        string,
        string,
      ],
      points: p.points,
      symbol: p.symbol,
    }))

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
      const sendMessage = (message: Parameters<typeof twinFeedPush>[1]) =>
        send(
          `event: ${message.event}\ndata: ${JSON.stringify(message.data)}\n\n`,
        )

      for (const match of replay) sendMessage({ data: match, event: 'match' })

      // proxies close idle connections, so a comment keeps it open
      const keepalive = setInterval(() => send(': keepalive\n\n'), KEEPALIVE_MS)
      const unlisten = twinFeedListen(eventId, sendMessage)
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
