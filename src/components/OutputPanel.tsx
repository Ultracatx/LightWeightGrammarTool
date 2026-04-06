import { useState } from 'react'

interface OutputPanelProps {
  outputText: string
  isLoading: boolean
}

export function OutputPanel({ outputText, isLoading }: OutputPanelProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(outputText)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (isLoading && !outputText) {
    return (
      <div className="panel output-panel">
        <div className="output-header">
          <span className="field-label">Improved text</span>
        </div>
        <div className="loading-placeholder">
          <span className="loading-dots">Thinking</span>
        </div>
      </div>
    )
  }

  if (!outputText) return null

  return (
    <div className="panel output-panel fade-in">
      <div className="output-header">
        <span className="field-label">Improved text</span>
        <button className="btn btn-copy" onClick={handleCopy}>
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <div className="output-text">{outputText}</div>
    </div>
  )
}
