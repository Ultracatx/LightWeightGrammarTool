import { AIProvider, Message } from './types'
import { SYSTEM_PROMPT, buildFirstPrompt, buildRefinementPrompt } from './prompt'

export class AnthropicProvider implements AIProvider {
  name = 'Claude (Anthropic)'

  async improve(
    originalText: string,
    instructions: string,
    history: Message[],
    _apiKey: string
  ): Promise<string> {
    const messages: Message[] =
      history.length === 0
        ? [{ role: 'user', content: buildFirstPrompt(originalText, instructions) }]
        : [...history, { role: 'user', content: buildRefinementPrompt(originalText) }]

    const response = await fetch('/api/anthropic', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-opus-4-5',
        max_tokens: 4096,
        system: SYSTEM_PROMPT,
        messages,
      }),
    })

    if (!response.ok) {
      const err = await response.json().catch(() => ({}))
      throw new Error((err as { error?: { message?: string } }).error?.message ?? `HTTP ${response.status}`)
    }

    const data = await response.json() as { content: Array<{ type: string; text: string }> }
    const text = data.content.find(b => b.type === 'text')?.text
    if (!text) throw new Error('Empty response from Claude')
    return text
  }
}
