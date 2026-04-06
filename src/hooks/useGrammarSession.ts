import { useState, useCallback } from 'react'
import { getProvider, type Message } from '../providers/index'
import { buildFirstPrompt, buildRefinementPrompt } from '../providers/prompt'
import type { ProviderName } from '../types'

interface GrammarSession {
  outputText: string
  isLoading: boolean
  error: string | null
  improve: (inputText: string, instructions: string) => Promise<void>
  refine: (refinementText: string) => Promise<void>
  reset: () => void
}

export function useGrammarSession(providerName: ProviderName, apiKey: string): GrammarSession {
  const [outputText, setOutputText] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [history, setHistory] = useState<Message[]>([])

  const improve = useCallback(
    async (inputText: string, instructions: string) => {
      setIsLoading(true)
      setError(null)
      const provider = getProvider(providerName)
      const userMessage = buildFirstPrompt(inputText, instructions)

      try {
        const result = await provider.improve(inputText, instructions, [], apiKey)
        const newHistory: Message[] = [
          { role: 'user', content: userMessage },
          { role: 'assistant', content: result },
        ]
        setHistory(newHistory)
        setOutputText(result)
      } catch (err) {
        setError(err instanceof Error ? err.message : String(err))
      } finally {
        setIsLoading(false)
      }
    },
    [providerName, apiKey]
  )

  const refine = useCallback(
    async (refinementText: string) => {
      if (history.length === 0) return
      setIsLoading(true)
      setError(null)
      const provider = getProvider(providerName)
      const refinementMessage = buildRefinementPrompt(refinementText)
      const updatedHistory: Message[] = [
        ...history,
        { role: 'user', content: refinementMessage },
      ]

      try {
        // For refinement we pass the refinement text as originalText,
        // and full history so the provider knows to append rather than start fresh
        const result = await provider.improve(refinementText, '', history, apiKey)
        const finalHistory: Message[] = [
          ...updatedHistory,
          { role: 'assistant', content: result },
        ]
        setHistory(finalHistory)
        setOutputText(result)
      } catch (err) {
        setError(err instanceof Error ? err.message : String(err))
      } finally {
        setIsLoading(false)
      }
    },
    [history, providerName, apiKey]
  )

  const reset = useCallback(() => {
    setOutputText('')
    setHistory([])
    setError(null)
  }, [])

  return { outputText, isLoading, error, improve, refine, reset }
}
