interface InputPanelProps {
  inputText: string
  setInputText: (v: string) => void
  instructions: string
  setInstructions: (v: string) => void
  onSubmit: () => void
  isLoading: boolean
}

export function InputPanel({
  inputText,
  setInputText,
  instructions,
  setInstructions,
  onSubmit,
  isLoading,
}: InputPanelProps) {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault()
      if (!isLoading && inputText.trim()) onSubmit()
    }
  }

  return (
    <div className="panel input-panel">
      <div className="field-label-row">
        <label className="field-label" htmlFor="input-text">
          Text to improve
        </label>
        {inputText && (
          <button
            className="btn-clear"
            type="button"
            onClick={() => setInputText('')}
            aria-label="Clear input"
          >
            Clear
          </button>
        )}
      </div>
      <textarea
        id="input-text"
        className="textarea main-textarea"
        value={inputText}
        onChange={e => setInputText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Paste your text here..."
        spellCheck={false}
      />

      <label className="field-label" htmlFor="instructions">
        Instructions <span className="field-optional">(optional)</span>
      </label>
      <textarea
        id="instructions"
        className="textarea instructions-textarea"
        value={instructions}
        onChange={e => setInstructions(e.target.value)}
        placeholder="e.g. make it more professional, shorten it, use formal tone..."
        maxLength={300}
        rows={2}
      />

      <button
        className="btn btn-primary"
        onClick={onSubmit}
        disabled={isLoading || !inputText.trim()}
      >
        {isLoading ? 'Improving…' : 'Improve Grammar'}
        {!isLoading && <span className="btn-hint">Ctrl+Enter</span>}
      </button>
    </div>
  )
}
