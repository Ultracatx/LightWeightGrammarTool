import { AnthropicProvider } from './anthropic'
import { OpenAIProvider } from './openai'
import type { AIProvider } from './types'
import type { ProviderName } from '../types'

const providers: Record<ProviderName, AIProvider> = {
  claude: new AnthropicProvider(),
  openai: new OpenAIProvider(),
}

export function getProvider(name: ProviderName): AIProvider {
  return providers[name]
}

export type { AIProvider }
export type { Message } from './types'
