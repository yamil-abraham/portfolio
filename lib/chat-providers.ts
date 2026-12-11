import Anthropic from '@anthropic-ai/sdk'
import Groq from 'groq-sdk'
import { CHAT_SYSTEM_PROMPT } from './chat-prompt'

export type ChatMessage = { role: 'user' | 'assistant'; content: string }

/** Thrown when the provider is out of quota; the UI shows a friendly message. */
export class ChatBusyError extends Error {}

/**
 * Which provider answers the chat. GROQ_API_KEY wins (free tier), then
 * ANTHROPIC_API_KEY. Set CHAT_PROVIDER=anthropic|groq to force one.
 */
export function chatProvider(): 'groq' | 'anthropic' | null {
  const forced = process.env.CHAT_PROVIDER
  if (forced === 'groq' && process.env.GROQ_API_KEY) return 'groq'
  if (forced === 'anthropic' && process.env.ANTHROPIC_API_KEY) return 'anthropic'
  if (process.env.GROQ_API_KEY) return 'groq'
  if (process.env.ANTHROPIC_API_KEY) return 'anthropic'
  return null
}

export async function* streamGroq(messages: ChatMessage[], signal: AbortSignal) {
  const client = new Groq()
  try {
    const stream = await client.chat.completions.create(
      {
        model: process.env.CHAT_MODEL || 'openai/gpt-oss-120b',
        messages: [{ role: 'system', content: CHAT_SYSTEM_PROMPT }, ...messages],
        stream: true,
        reasoning_effort: 'medium',
        temperature: 0.3,
        reasoning_format: 'hidden',
        max_completion_tokens: 1024,
      },
      { signal },
    )
    for await (const chunk of stream) {
      const text = chunk.choices[0]?.delta?.content
      if (text) yield text
    }
  } catch (error) {
    if (error instanceof Groq.RateLimitError) throw new ChatBusyError()
    throw error
  }
}

export async function* streamAnthropic(messages: ChatMessage[], signal: AbortSignal) {
  const client = new Anthropic()
  const stream = client.messages.stream(
    {
      model: process.env.CHAT_MODEL || 'claude-haiku-5-5',
      max_tokens: 2048, // answers are deliberately short; this also caps cost
      output_config: { effort: 'low' },
      system: [{ type: 'text', text: CHAT_SYSTEM_PROMPT, cache_control: { type: 'ephemeral' } }],
      messages,
    },
    { signal },
  )
  try {
    for await (const event of stream) {
      if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
        yield event.delta.text
      }
    }
    const final = await stream.finalMessage()
    if (final.stop_reason === 'refusal') {
      yield '\n\nI can’t help with that one. Ask me about Yamil’s work instead!'
    }
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) throw new ChatBusyError()
    throw error
  }
}
