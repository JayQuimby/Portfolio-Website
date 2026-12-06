import { useRef, useEffect } from 'react'

export default function CommandInput({ onSubmit, onHistoryNav, onTabComplete, disabled, prompt }) {
  const inputRef = useRef()
  const p = prompt || { user: 'jack', host: 'portfolio', path: '~', symbol: '$' }

  // Keep input focused when clicking anywhere on the terminal
  useEffect(() => {
    const handler = (e) => {
      // Don't steal focus from links or buttons
      if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON') return
      inputRef.current?.focus()
    }
    document.addEventListener('click', handler)
    return () => document.removeEventListener('click', handler)
  }, [])

  // Autofocus
  useEffect(() => {
    if (!disabled) {
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [disabled])

  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault()
      if (onTabComplete) {
        const completed = onTabComplete(e.target.value)
        if (completed !== e.target.value) e.target.value = completed
      }
    } else if (e.key === 'Enter') {
      const val = e.target.value
      e.target.value = ''
      onSubmit(val)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      const prev = onHistoryNav('up')
      if (prev !== null) e.target.value = prev
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const prev = onHistoryNav('down')
      if (prev !== null) e.target.value = prev
    }
  }

  return (
    <div className="input-area">
      <div className="input-row">
        <span className="prompt-line" style={{ flexShrink: 0 }}>
          <span className="prompt-user">{p.user}</span>
          <span className="prompt-at">@</span>
          <span className="prompt-host">{p.host}</span>
          <span className="prompt-colon">:</span>
          <span className="prompt-path">{p.path}</span>
          <span className="prompt-dollar">{p.symbol} </span>
        </span>
        <input
          ref={inputRef}
          className="input-field"
          type="text"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck="false"
          onKeyDown={handleKeyDown}
          disabled={disabled}
          aria-label="Terminal input"
        />
      </div>
    </div>
  )
}
