import { useEffect, useRef } from 'react'

const KONAMI_SEQUENCE = [
  'ArrowUp', 'ArrowUp',
  'ArrowDown', 'ArrowDown',
  'ArrowLeft', 'ArrowRight',
  'ArrowLeft', 'ArrowRight',
  'b', 'a',
]

export default function useKonami(onActivate, enabled = true) {
  const bufferRef = useRef([])

  useEffect(() => {
    if (!enabled) return

    const handler = (e) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      bufferRef.current.push(key)

      // Keep only the last N keys where N is the sequence length
      if (bufferRef.current.length > KONAMI_SEQUENCE.length) {
        bufferRef.current = bufferRef.current.slice(-KONAMI_SEQUENCE.length)
      }

      // Check for match
      if (bufferRef.current.length === KONAMI_SEQUENCE.length) {
        const match = bufferRef.current.every((k, i) => k === KONAMI_SEQUENCE[i])
        if (match) {
          bufferRef.current = []
          onActivate()
        }
      }
    }

    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onActivate, enabled])
}
