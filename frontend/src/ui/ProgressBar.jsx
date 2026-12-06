import { useState, useEffect, useRef } from 'react'

const BAR_WIDTH = 20
const FILL_CHAR = '█'
const EMPTY_CHAR = '░'
const DURATION = 800 // ms to animate from 0 to target

export default function ProgressBar({ label, target, level, delay = 0 }) {
  const [current, setCurrent] = useState(0)
  const hasAnimated = useRef(false)

  useEffect(() => {
    if (hasAnimated.current) return
    hasAnimated.current = true

    const timeout = setTimeout(() => {
      const start = performance.now()
      const animate = (now) => {
        const elapsed = now - start
        const progress = Math.min(elapsed / DURATION, 1)
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3)
        setCurrent(Math.round(target * eased))
        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }
      requestAnimationFrame(animate)
    }, delay)

    return () => clearTimeout(timeout)
  }, [target, delay])

  const filled = Math.round((current / 100) * BAR_WIDTH)
  const empty = BAR_WIDTH - filled
  const bar = FILL_CHAR.repeat(filled) + EMPTY_CHAR.repeat(empty)
  const labelPad = (label || '').padEnd(14)

  // Color class based on percentage
  const getBarColor = () => {
    if (current >= 90) return 'var(--primary)'
    if (current >= 70) return 'var(--primary-dim)'
    return 'var(--text-dim)'
  }

  return (
    <div className="t-line text" style={{ display: 'flex', gap: 0 }}>
      <span style={{ minWidth: '14ch', color: 'var(--text)' }}>{labelPad}</span>
      <span style={{ color: getBarColor(), letterSpacing: '0.5px' }}>{bar}</span>
      <span style={{ color: 'var(--text-dim)', marginLeft: '6px' }}>{level}</span>
    </div>
  )
}
