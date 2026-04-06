import { AIProvider, Message } from './types'
import { SYSTEM_PROMPT, buildFirstPrompt, buildRefinementPrompt } from './prompt'

export class OpenAIProvider implements AIProvider {
  name = 'GPT-4o (OpenAI)'

  async improve(
    originalText: string,
    instructions: string,
    history: Message[],
    apiKey: string
  ): Promise<string> {
    if (!apiKey) throw new Error('OpenAI API key is required')

    const userMessages: Message[] =
      history.length === 0
        ? [{ role: 'user', content: buildFirstPrompt(originalText, instructions) }]
        : [...history, { role: 'user', content: buildRefinementPrompt(originalText) }]

    const messages = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...userMessages,
    ]

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages,
        max_tokens: 4096,
      }),
    })

    if (!response.ok) {
      const err = await response.json().catch(() => ({}))
      throw new Error(
        (err as { error?: { message?: string } }).error?.message ?? `HTTP ${response.status}`
      )
    }

    const data = await response.json() as {
      choices: Array<{ message: { content: string } }>
    }
    const text = data.choices[0]?.message?.content
    if (!text) throw new Error('Empty response from OpenAI')
    return text
  }
}
