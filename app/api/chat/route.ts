import { z } from 'zod'
import { ChatBusyError, chatProvider, streamAnthropic, streamGroq } from '@/lib/chat-providers'
import { clientIp, rateLimit } from '@/lib/rate-limit'

const ChatSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().trim().min(1).max(2000),
      }),
    )
    .min(1)
    .max(12)
    .refine((m) => m[0].role === 'user' && m[m.length - 1].role === 'user', {
      message: 'Conversation must start and end with a user message.',
    })
    .refine((m) => m.every((msg, i) => msg.role === (i % 2 === 0 ? 'user' : 'assistant')), {
      message: 'Roles must alternate.',
    }),
})

const encoder = new TextEncoder()

export async function POST(request: Request) {
  const provider = chatProvider()
  if (!provider) {
    return Response.json({ error: 'offline' }, { status: 503 })
  }
  if (!rateLimit(`chat:${clientIp(request)}`, 20, 60 * 60 * 1000)) {
    return Response.json(
      { error: 'You’ve asked a lot of questions! Please try again later or use the contact form.' },
      { status: 429 },
    )
  }

  const parsed = ChatSchema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) {
    return Response.json({ error: 'Invalid request.' }, { status: 400 })
  }

  const abort = new AbortController()
  const chunks = (provider === 'groq' ? streamGroq : streamAnthropic)(
    parsed.data.messages,
    abort.signal,
  )

  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        for await (const text of chunks) controller.enqueue(encoder.encode(text))
      } catch (error) {
        if (error instanceof ChatBusyError) {
          controller.enqueue(
            encoder.encode(
              'I’m getting a lot of questions right now. Please try again in a minute, or send Yamil a message in #contact.',
            ),
          )
        } else if (!abort.signal.aborted) {
          console.error(`Chat (${provider}) failed:`, error)
          controller.enqueue(
            encoder.encode('\n\nSorry, something went wrong. Please try again in a moment.'),
          )
        }
      } finally {
        if (!abort.signal.aborted) controller.close()
      }
    },
    cancel() {
      abort.abort()
    },
  })

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
  })
}
