import Anthropic from '@anthropic-ai/sdk'
import { z } from 'zod'
import { CHAT_SYSTEM_PROMPT } from '@/lib/chat-prompt'
import { clientIp, rateLimit } from '@/lib/rate-limit'

const MODEL = process.env.CHAT_MODEL || 'claude-haiku-5-5'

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
  if (!process.env.ANTHROPIC_API_KEY) {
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

  const client = new Anthropic()
  const messages: Anthropic.MessageParam[] = parsed.data.messages

  const stream = client.messages.stream({
    model: MODEL,
    max_tokens: 2048, // answers are deliberately short; this also caps cost
    output_config: { effort: 'low' },
    system: [{ type: 'text', text: CHAT_SYSTEM_PROMPT, cache_control: { type: 'ephemeral' } }],
    messages,
  })

  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        for await (const event of stream) {
          if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
            controller.enqueue(encoder.encode(event.delta.text))
          }
        }
        const final = await stream.finalMessage()
        if (final.stop_reason === 'refusal') {
          controller.enqueue(
            encoder.encode('\n\nI can’t help with that one. Ask me about Yamil’s work instead!'),
          )
        }
      } catch (error) {
        if (error instanceof Anthropic.RateLimitError) {
          console.error('Chat rate limited by API')
        } else if (error instanceof Anthropic.APIError) {
          console.error(`Chat API error ${error.status}:`, error.message)
        } else {
          console.error('Chat stream failed:', error)
        }
        controller.enqueue(
          encoder.encode('\n\nSorry, something went wrong. Please try again in a moment.'),
        )
      } finally {
        controller.close()
      }
    },
    cancel() {
      stream.abort()
    },
  })

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
  })
}
