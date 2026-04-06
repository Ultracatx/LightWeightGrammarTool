interface RefinementBoxProps {
  refinementInput: string
  setRefinementInput: (v: string) => void
  onRefine: () => void
  isLoading: boolean
}

export function RefinementBox({
  refinementInput,
  setRefinementInput,
  onRefine,
  isLoading,
}: RefinementBoxProps) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !isLoading && refinementInput.trim()) {
      e.preventDefault()
      onRefine()
    }
  }

  return (
    <div className="panel refinement-panel fade-in">
      <label className="field-label" htmlFor="refinement">
        Refine further
      </label>
      <div className="refinement-row">
        <input
          id="refinement"
          className="refinement-input"
          type="text"
          value={refinementInput}
          onChange={e => setRefinementInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder='e.g. "make it more casual", "shorten this", "use bullet points"'
          disabled={isLoading}
        />
        <button
          className="btn btn-primary"
          onClick={onRefine}
          disabled={isLoading || !refinementInput.trim()}
        >
          {isLoading ? 'Refining…' : 'Refine'}
        </button>
      </div>
    </div>
  )
}
