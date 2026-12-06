import { useReducer, useCallback } from 'react'
import { executeCommand } from '../data/commands'

const DEFAULT_PROMPT = { user: 'jack', host: 'portfolio', path: '~', symbol: '$' }

const INITIAL_STATE = {
  entries: [],
  commandHistory: [],
  historyIndex: -1,
  theme: 'green',
  matrixActive: false,
  // Dynamic prompt
  promptConfig: { ...DEFAULT_PROMPT },
  // Filesystem
  cwd: '~',
  // SSH mode
  sshMode: false,
  sshHost: '',
  preSshTheme: 'green',
  // God mode (Konami)
  godMode: false,
}

let nextId = 1

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_ENTRIES':
      return { ...state, entries: [...state.entries, ...action.entries], historyIndex: -1 }
    case 'CLEAR':
      return { ...state, entries: [], historyIndex: -1 }
    case 'SET_THEME':
      return { ...state, theme: action.theme }
    case 'TOGGLE_MATRIX':
      return { ...state, matrixActive: !state.matrixActive }
    case 'SET_MATRIX':
      return { ...state, matrixActive: action.value }
    case 'ADD_COMMAND_HISTORY':
      return {
        ...state,
        commandHistory: [...state.commandHistory.slice(-99), action.command],
        historyIndex: -1,
      }
    case 'SET_HISTORY_INDEX':
      return { ...state, historyIndex: action.index }
    case 'SET_CWD': {
      const path = action.cwd === '~' ? '~' : action.cwd
      return {
        ...state,
        cwd: action.cwd,
        promptConfig: { ...state.promptConfig, path },
      }
    }
    case 'SET_PROMPT':
      return { ...state, promptConfig: { ...state.promptConfig, ...action.prompt } }
    case 'SET_SSH_MODE':
      if (action.active) {
        return {
          ...state,
          sshMode: true,
          sshHost: action.host || 'quimbits.com',
          preSshTheme: state.theme,
          promptConfig: { user: 'jack', host: action.host || 'quimbits.com', path: '~', symbol: '$' },
        }
      }
      return {
        ...state,
        sshMode: false,
        sshHost: '',
        promptConfig: {
          user: state.godMode ? 'root' : 'jack',
          host: 'portfolio',
          path: state.cwd,
          symbol: state.godMode ? '#' : '$',
        },
      }
    case 'SET_GOD_MODE':
      return {
        ...state,
        godMode: action.value,
        promptConfig: {
          ...state.promptConfig,
          user: action.value ? 'root' : 'jack',
          symbol: action.value ? '#' : '$',
        },
      }
    default:
      return state
  }
}

export default function useTerminal(portfolioData, filesystem) {
  const [state, dispatch] = useReducer(reducer, INITIAL_STATE)

  const addEntries = useCallback((entries) => {
    dispatch({ type: 'ADD_ENTRIES', entries })
  }, [])

  const runCommand = useCallback((input) => {
    if (!input.trim()) return null

    // Snapshot prompt at time of command
    const commandEntry = {
      id: nextId++,
      type: 'command',
      command: input,
      prompt: { ...state.promptConfig },
    }

    dispatch({ type: 'ADD_COMMAND_HISTORY', command: input })

    const context = {
      portfolioData,
      commandHistory: state.commandHistory,
      cwd: state.cwd,
      sshMode: state.sshMode,
      godMode: state.godMode,
      filesystem,
    }

    const result = executeCommand(input, context)

    const outputEntries = [commandEntry]
    if (result.lines.length) {
      outputEntries.push({ id: nextId++, type: 'output', lines: result.lines })
    }

    if (result.action !== '__clear__') {
      dispatch({ type: 'ADD_ENTRIES', entries: outputEntries })
    }

    // Handle cwd change
    if (result.newCwd !== undefined) {
      dispatch({ type: 'SET_CWD', cwd: result.newCwd })
    }

    return result.action || null
  }, [portfolioData, state.commandHistory, state.cwd, state.sshMode, state.godMode, state.promptConfig, filesystem])

  const clear = useCallback(() => {
    dispatch({ type: 'CLEAR' })
  }, [])

  const setTheme = useCallback((theme) => {
    dispatch({ type: 'SET_THEME', theme })
    document.documentElement.setAttribute('data-theme', theme)
  }, [])

  const setMatrix = useCallback((val) => {
    dispatch({ type: 'SET_MATRIX', value: val })
  }, [])

  const setCwd = useCallback((cwd) => {
    dispatch({ type: 'SET_CWD', cwd })
  }, [])

  const setSshMode = useCallback((active, host) => {
    dispatch({ type: 'SET_SSH_MODE', active, host })
  }, [])

  const setGodMode = useCallback((value) => {
    dispatch({ type: 'SET_GOD_MODE', value })
  }, [])

  const setPrompt = useCallback((prompt) => {
    dispatch({ type: 'SET_PROMPT', prompt })
  }, [])

  const navigateHistory = useCallback((direction) => {
    const hist = state.commandHistory
    if (!hist.length) return null
    let newIndex = state.historyIndex
    if (direction === 'up') {
      newIndex = newIndex < hist.length - 1 ? newIndex + 1 : newIndex
    } else {
      newIndex = newIndex > -1 ? newIndex - 1 : -1
    }
    dispatch({ type: 'SET_HISTORY_INDEX', index: newIndex })
    return newIndex === -1 ? '' : hist[hist.length - 1 - newIndex]
  }, [state.commandHistory, state.historyIndex])

  return {
    state,
    runCommand,
    clear,
    setTheme,
    setMatrix,
    setCwd,
    setSshMode,
    setGodMode,
    setPrompt,
    addEntries,
    navigateHistory,
  }
}
