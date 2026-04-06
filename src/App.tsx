import { useState } from 'react'
import { InputPanel } from './components/InputPanel'
import { OutputPanel } from './components/OutputPanel'
import { RefinementBox } from './components/RefinementBox'
import { useGrammarSession } from './hooks/useGrammarSession'
import type { ProviderName } from './types'
import './styles/app.css'

const ENV_OPENAI_KEY = import.meta.env.VITE_OPENAI_API_KEY as string | undefined

export default function App() {
  const [inputText, setInputText] = useState('')
  const [instructions, setInstructions] = useState('')
  const [refinementInput, setRefinementInput] = useState('')
  const [provider, setProvider] = useState<ProviderName>('claude')
  const [runtimeKey, setRuntimeKey] = useState('')

  const apiKey = provider === 'openai' ? (ENV_OPENAI_KEY || runtimeKey) : ''
  const showKeyField = provider === 'openai' && !ENV_OPENAI_KEY

  const { outputText, isLoading, error, improve, refine, reset } = useGrammarSession(
    provider,
    apiKey
  )

  const handleImprove = () => {
    if (!inputText.trim()) return
    reset()
    setRefinementInput('')
    improve(inputText, instructions)
  }

  const handleRefine = () => {
    if (!refinementInput.trim()) return
    refine(refinementInput)
    setRefinementInput('')
  }

  const showRefinement = !!outputText && !isLoading

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">Grammar Tool</h1>
        <div className="header-controls">
          <select
            className="provider-select"
            value={provider}
            onChange={e => {
              setProvider(e.target.value as ProviderName)
              reset()
            }}
          >
            <option value="claude">Claude (Anthropic)</option>
            <option value="openai">GPT-4o (OpenAI)</option>
          </select>

          {showKeyField && (
            <input
              className="key-input"
              type="password"
              value={runtimeKey}
              onChange={e => setRuntimeKey(e.target.value)}
              placeholder="OpenAI API key"
              autoComplete="off"
            />
          )}
        </div>
      </header>

      <main className="app-main">
        <InputPanel
          inputText={inputText}
          setInputText={v => { setInputText(v); if (outputText) reset() }}
          instructions={instructions}
          setInstructions={setInstructions}
          onSubmit={handleImprove}
          isLoading={isLoading}
        />

        {error && <div className="error-message">{error}</div>}

        <OutputPanel outputText={outputText} isLoading={isLoading} />

        {showRefinement && (
          <RefinementBox
            refinementInput={refinementInput}
            setRefinementInput={setRefinementInput}
            onRefine={handleRefine}
            isLoading={isLoading}
          />
        )}
      </main>
    </div>
  )
}
