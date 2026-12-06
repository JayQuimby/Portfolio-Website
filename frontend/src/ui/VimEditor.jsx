import { useState, useEffect, useCallback, useRef } from 'react'
import { motion } from 'framer-motion'

const FUNNY_CONTENT = [
  '// Portfolio of Jack Quimby',
  '// WARNING: This code is self-aware',
  '',
  'const developer = {',
  '  name: "Jack Quimby",',
  '  title: "Software Engineer",',
  '  fuel: "coffee",',
  '  bugs_created: 0,  // lies',
  '  bugs_fixed: Infinity,',
  '};',
  '',
  'function hire(candidate) {',
  '  if (candidate.name === "Jack Quimby") {',
  '    return "IMMEDIATELY";',
  '  }',
  '  return "maybe later";',
  '}',
  '',
  '// TODO: fix this before the interview',
  '// TODO: remove all the TODOs',
  '// FIXME: this works but I don\'t know why',
  '// HACK: temporary fix (added 2 years ago)',
  '',
  'while (true) {',
  '  drinkCoffee();',
  '  writeCode();',
  '  if (Math.random() > 0.99) break;',
  '}',
  '',
  '// If you\'re reading this, you should hire me',
  '// Also, good luck exiting vim :)',
]

export default function VimEditor({ filename, onExit }) {
  const [mode, setMode] = useState('normal') // normal | insert | command
  const [commandBuffer, setCommandBuffer] = useState('')
  const [cursorRow, setCursorRow] = useState(0)
  const [cursorCol, setCursorCol] = useState(0)
  const [content, setContent] = useState(FUNNY_CONTENT)
  const [statusMessage, setStatusMessage] = useState('')
  const [insertedChars, setInsertedChars] = useState(0)
  const containerRef = useRef()
  const entryTime = useRef(Date.now())

  useEffect(() => {
    containerRef.current?.focus()
  }, [])

  const showStatus = useCallback((msg, duration = 2000) => {
    setStatusMessage(msg)
    if (duration) setTimeout(() => setStatusMessage(''), duration)
  }, [])

  const handleExit = useCallback((message) => {
    const elapsed = Math.round((Date.now() - entryTime.current) / 1000)
    onExit(elapsed, message)
  }, [onExit])

  const executeVimCommand = useCallback((cmd) => {
    const c = cmd.trim()
    if (c === 'q') {
      showStatus('E37: No write since last change (add ! to override)')
    } else if (c === 'q!' || c === 'qa!') {
      handleExit('Force quit vim')
    } else if (c === 'wq' || c === 'x' || c === 'wq!') {
      handleExit('Saved to /dev/null')
    } else if (c === 'w') {
      showStatus(`"${filename}" written to /dev/null — 0 bytes saved`)
    } else if (c === 'help') {
      showStatus('E149: Sorry, no help for you. Try :q! to exit.')
    } else if (c.startsWith('!')) {
      showStatus('E145: Shell commands disabled in this terminal')
    } else {
      showStatus(`E492: Not an editor command: ${c}`)
    }
    setMode('normal')
    setCommandBuffer('')
  }, [filename, showStatus, handleExit])

  useEffect(() => {
    const handler = (e) => {
      e.stopPropagation()

      if (mode === 'command') {
        if (e.key === 'Enter') {
          e.preventDefault()
          executeVimCommand(commandBuffer)
        } else if (e.key === 'Escape') {
          e.preventDefault()
          setMode('normal')
          setCommandBuffer('')
        } else if (e.key === 'Backspace') {
          e.preventDefault()
          if (commandBuffer.length === 0) {
            setMode('normal')
          } else {
            setCommandBuffer(prev => prev.slice(0, -1))
          }
        } else if (e.key.length === 1) {
          e.preventDefault()
          setCommandBuffer(prev => prev + e.key)
        }
        return
      }

      if (mode === 'insert') {
        if (e.key === 'Escape') {
          e.preventDefault()
          setMode('normal')
        } else if (e.key.length === 1) {
          e.preventDefault()
          setInsertedChars(prev => prev + 1)
          // Visual feedback only — don't actually modify content significantly
        } else if (e.key === 'Enter') {
          e.preventDefault()
          setInsertedChars(prev => prev + 1)
        }
        return
      }

      // Normal mode
      e.preventDefault()
      switch (e.key) {
        case 'i':
          setMode('insert')
          break
        case 'a':
          setMode('insert')
          setCursorCol(prev => prev + 1)
          break
        case 'o':
          setMode('insert')
          setCursorRow(prev => Math.min(prev + 1, content.length - 1))
          break
        case ':':
          setMode('command')
          setCommandBuffer('')
          break
        case 'h':
        case 'ArrowLeft':
          setCursorCol(prev => Math.max(0, prev - 1))
          break
        case 'l':
        case 'ArrowRight':
          setCursorCol(prev => prev + 1)
          break
        case 'j':
        case 'ArrowDown':
          setCursorRow(prev => Math.min(prev + 1, content.length - 1))
          break
        case 'k':
        case 'ArrowUp':
          setCursorRow(prev => Math.max(0, prev - 1))
          break
        case 'g':
          setCursorRow(0)
          setCursorCol(0)
          break
        case 'G':
          setCursorRow(content.length - 1)
          break
        case 'Escape':
          break
        default:
          break
      }
    }

    window.addEventListener('keydown', handler, true)
    return () => window.removeEventListener('keydown', handler, true)
  }, [mode, commandBuffer, content, executeVimCommand])

  const visibleLines = 24

  // Keep cursor in view by computing a scroll offset
  const scrollOffset = (() => {
    if (cursorRow < visibleLines) return 0
    return cursorRow - visibleLines + 1
  })()

  return (
    <motion.div
      ref={containerRef}
      className="vim-editor"
      tabIndex={-1}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
    >
      {/* Content area */}
      <div className="vim-content">
        {Array.from({ length: visibleLines }, (_, i) => {
          const lineNum = scrollOffset + i
          const hasContent = lineNum < content.length
          const lineText = hasContent ? content[lineNum] : ''
          const isCursorLine = lineNum === cursorRow

          return (
            <div key={i} className={`vim-line ${isCursorLine ? 'cursor-line' : ''}`}>
              <span className="vim-linenum">
                {hasContent ? String(lineNum + 1).padStart(4) : '   ~'}
              </span>
              <span className="vim-linetext">
                {hasContent ? (
                  <>
                    {lineText.slice(0, isCursorLine ? cursorCol : lineText.length)}
                    {isCursorLine && <span className="vim-cursor">{lineText[cursorCol] || ' '}</span>}
                    {isCursorLine && lineText.slice(cursorCol + 1)}
                    {!isCursorLine && ''}
                  </>
                ) : ''}
              </span>
            </div>
          )
        })}
      </div>

      {/* Status bar */}
      <div className="vim-statusbar">
        <span className="vim-filename">
          {' '}{filename}{insertedChars > 0 ? ' [+]' : ''}
        </span>
        <span className="vim-position">
          {cursorRow + 1},{cursorCol + 1}{'   '} All
        </span>
      </div>

      {/* Command / mode line */}
      <div className="vim-modeline">
        {mode === 'command' && (
          <span>:{commandBuffer}<span className="vim-cmd-cursor">█</span></span>
        )}
        {mode === 'insert' && !statusMessage && (
          <span className="vim-insert-indicator">-- INSERT --</span>
        )}
        {mode === 'normal' && statusMessage && (
          <span className="vim-status-msg">{statusMessage}</span>
        )}
        {mode === 'normal' && !statusMessage && (
          <span className="vim-normal-hint"> </span>
        )}
      </div>

      {/* Mobile exit */}
      <button className="vim-mobile-exit" onClick={() => handleExit('Tapped exit button')}>
        :q! Exit
      </button>
    </motion.div>
  )
}
