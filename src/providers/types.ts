export interface Message {
  role: 'user' | 'assistant'
  content: string
}

export interface AIProvider {
  name: string
  improve(
    originalText: string,
    instructions: string,
    history: Message[],
    apiKey: string
  ): Promise<string>
}
