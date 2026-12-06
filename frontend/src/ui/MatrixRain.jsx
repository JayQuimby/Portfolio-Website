import { useEffect, useRef } from 'react'

const CHARS = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'

export default function MatrixRain({ onDone }) {
  const canvasRef = useRef()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const fontSize = 14
    const cols = Math.floor(canvas.width / fontSize)
    const drops = new Array(cols).fill(1)

    // Get current theme primary color
    const primary = getComputedStyle(document.documentElement).getPropertyValue('--primary').trim() || '#00ff41'

    let frame = 0
    let opacity = 1
    const FADE_START = 200

    const draw = () => {
      frame++
      if (frame > FADE_START) {
        opacity = Math.max(0, 1 - (frame - FADE_START) / 60)
      }
      if (opacity <= 0) {
        onDone?.()
        return
      }

      ctx.fillStyle = `rgba(0,0,0,0.05)`
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      ctx.font = `${fontSize}px 'JetBrains Mono', monospace`
      ctx.globalAlpha = opacity

      drops.forEach((y, i) => {
        const char = CHARS[Math.floor(Math.random() * CHARS.length)]
        const x = i * fontSize

        // Bright head
        ctx.fillStyle = '#ffffff'
        ctx.fillText(char, x, y * fontSize)

        // Trail
        ctx.fillStyle = primary
        ctx.fillText(CHARS[Math.floor(Math.random() * CHARS.length)], x, (y - 1) * fontSize)

        if (y * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0
        }
        drops[i]++
      })

      ctx.globalAlpha = 1
      raf = requestAnimationFrame(draw)
    }

    let raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [onDone])

  return (
    <canvas
      ref={canvasRef}
      className="matrix-overlay"
      style={{ opacity: 1 }}
    />
  )
}
