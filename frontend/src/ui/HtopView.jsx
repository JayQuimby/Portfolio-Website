import { useState, useEffect, useCallback, useRef } from 'react'
import { motion } from 'framer-motion'

const PROCESSES = [
  { pid: 1, user: 'jack', pri: 20, ni: 0, virt: '169M', res: '12M', shr: '8.4M', s: 'S', cpu: 0.0, mem: 0.1, time: '42:13.07', cmd: '/sbin/init' },
  { pid: 420, user: 'jack', pri: 20, ni: 0, virt: '2.1G', res: '340M', shr: '45M', s: 'S', cpu: 12.5, mem: 8.4, time: '1337:42.00', cmd: 'coffee-daemon --drip --strong' },
  { pid: 421, user: 'jack', pri: 20, ni: 0, virt: '890M', res: '166M', shr: '22M', s: 'S', cpu: 8.2, mem: 4.1, time: '999:59.99', cmd: 'vim (cannot exit) [9 instances]' },
  { pid: 500, user: 'jack', pri: 10, ni: -10, virt: '8.4G', res: '4.2G', shr: '1.1G', s: 'R', cpu: 45.3, mem: 52.2, time: '420:69.13', cmd: 'python3 ml-model-training --epochs=∞' },
  { pid: 501, user: 'jack', pri: 20, ni: 0, virt: '512M', res: '89M', shr: '34M', s: 'R', cpu: 4.1, mem: 2.8, time: '24:07.55', cmd: 'node portfolio.exe --impressive' },
  { pid: 502, user: 'jack', pri: 39, ni: 19, virt: '45M', res: '12M', shr: '8M', s: 'S', cpu: 0.0, mem: 0.1, time: '0:00.01', cmd: 'todo-list (never completes)' },
  { pid: 666, user: 'jack', pri: 20, ni: 0, virt: '1.2G', res: '256M', shr: '67M', s: 'T', cpu: 0.0, mem: 6.3, time: '168:00.00', cmd: '[side-projects] <defunct>' },
  { pid: 777, user: 'jack', pri: 20, ni: 0, virt: '2.8G', res: '890M', shr: '120M', s: 'R', cpu: 18.7, mem: 11.1, time: '88:44.22', cmd: 'docker compose up --build' },
  { pid: 888, user: 'jack', pri: 20, ni: 0, virt: '320M', res: '78M', shr: '24M', s: 'S', cpu: 2.4, mem: 1.9, time: '12:34.56', cmd: 'stackoverflow-tab --tabs=47' },
  { pid: 999, user: 'jack', pri: 20, ni: 0, virt: '156M', res: '45M', shr: '12M', s: 'S', cpu: 1.1, mem: 0.5, time: '3:14.15', cmd: 'imposter-syndrome --persistent' },
  { pid: 1001, user: 'jack', pri: 20, ni: 0, virt: '89M', res: '23M', shr: '9M', s: 'S', cpu: 0.3, mem: 0.3, time: '7:07.07', cmd: 'git commit -m "fix: final fix v47"' },
  { pid: 1337, user: 'root', pri: 0, ni: -20, virt: '4M', res: '1M', shr: '0.5M', s: 'S', cpu: 0.0, mem: 0.0, time: '0:00.42', cmd: '[kworker/u8:0-events_unbound]' },
]

function randomWalk(value, min, max, volatility = 2) {
  const delta = (Math.random() - 0.5) * volatility * 2
  return Math.max(min, Math.min(max, value + delta))
}

function buildBar(value, width, label) {
  const filled = Math.round((value / 100) * width)
  const segments = []
  for (let i = 0; i < width; i++) {
    if (i < filled) {
      // Color gradient: green -> yellow -> red
      const pct = i / width
      if (pct < 0.5) segments.push({ char: '|', color: 'var(--primary)' })
      else if (pct < 0.8) segments.push({ char: '|', color: '#ffaa00' })
      else segments.push({ char: '|', color: '#ff4444' })
    } else {
      segments.push({ char: ' ', color: 'transparent' })
    }
  }
  return { segments, label, value }
}

export default function HtopView({ onExit }) {
  const [cpus, setCpus] = useState([42, 28, 65, 15])
  const [mem, setMem] = useState(62)
  const [swap, setSwap] = useState(8)
  const [procs, setProcs] = useState(() => PROCESSES.map(p => ({ ...p })))
  const [uptime, setUptime] = useState(0)
  const containerRef = useRef()

  // Animate values
  useEffect(() => {
    const interval = setInterval(() => {
      setCpus(prev => prev.map(v => randomWalk(v, 3, 97, 8)))
      setMem(prev => randomWalk(prev, 40, 85, 1.5))
      setSwap(prev => randomWalk(prev, 2, 20, 0.5))
      setProcs(prev => prev.map(p => ({
        ...p,
        cpu: Math.max(0, randomWalk(p.cpu, 0, p.cpu > 10 ? p.cpu + 15 : 5, p.cpu > 10 ? 3 : 0.5)),
      })))
      setUptime(prev => prev + 1)
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  // Key handler
  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'q' || e.key === 'Q' || e.key === 'F10' || e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        onExit()
      }
    }
    window.addEventListener('keydown', handler, true)
    return () => window.removeEventListener('keydown', handler, true)
  }, [onExit])

  // Focus container
  useEffect(() => {
    containerRef.current?.focus()
  }, [])

  const formatUptime = () => {
    const days = Math.floor(uptime / 86400) + 142
    const h = Math.floor((uptime % 86400) / 3600)
    const m = Math.floor((uptime % 3600) / 60)
    return `${days} days, ${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`
  }

  const bars = [
    ...cpus.map((v, i) => ({ ...buildBar(v, 30, `CPU${i}`), pct: v })),
    { ...buildBar(mem, 30, 'Mem'), pct: mem, total: '16.0G', used: `${(mem / 100 * 16).toFixed(1)}G` },
    { ...buildBar(swap, 30, 'Swp'), pct: swap, total: '4.0G', used: `${(swap / 100 * 4).toFixed(1)}G` },
  ]

  return (
    <motion.div
      ref={containerRef}
      className="htop-view"
      tabIndex={-1}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      {/* CPU / Memory bars */}
      <div className="htop-header">
        {bars.map((bar, bi) => (
          <div key={bi} className="htop-bar-row">
            <span className="htop-bar-label">{bar.label.padEnd(4)}</span>
            <span className="htop-bar-bracket">[</span>
            {bar.segments.map((s, si) => (
              <span key={si} style={{ color: s.color }}>{s.char}</span>
            ))}
            <span className="htop-bar-bracket">]</span>
            <span className="htop-bar-pct">
              {bar.used ? ` ${bar.used}/${bar.total}` : ` ${bar.pct.toFixed(1)}%`}
            </span>
          </div>
        ))}
        <div className="htop-summary">
          Tasks: <span style={{ color: 'var(--primary)' }}>{procs.length}</span>,
          {' '}{procs.filter(p => p.s === 'R').length} running;
          {' '}Uptime: {formatUptime()};
          {' '}Load: {(cpus.reduce((a,b) => a+b, 0) / 400 * 4).toFixed(2)}, {(cpus.reduce((a,b) => a+b, 0) / 400 * 3.5).toFixed(2)}, {(cpus.reduce((a,b) => a+b, 0) / 400 * 3).toFixed(2)}
        </div>
      </div>

      {/* Process table */}
      <div className="htop-table">
        <div className="htop-table-header">
          {'  PID'.padEnd(7)}{'USER'.padEnd(8)}{'PRI'.padStart(4)}{'  NI'.padEnd(5)}{'  VIRT'.padEnd(7)}{'  RES'.padEnd(7)}{'  SHR'.padEnd(7)}{'S'.padEnd(3)}{'%CPU'.padStart(6)}{'%MEM'.padStart(6)}{'  TIME+'.padEnd(13)}{'COMMAND'}
        </div>
        {procs.map(p => (
          <div
            key={p.pid}
            className={`htop-table-row ${p.s === 'R' ? 'running' : ''}`}
          >
            {String(p.pid).padStart(5).padEnd(7)}
            {p.user.padEnd(8)}
            {String(p.pri).padStart(4)}
            {('  ' + String(p.ni)).padEnd(5)}
            {('  ' + p.virt).padEnd(7)}
            {('  ' + p.res).padEnd(7)}
            {('  ' + p.shr).padEnd(7)}
            {(p.s + ' ').padEnd(3)}
            {p.cpu.toFixed(1).padStart(6)}
            {p.mem.toFixed(1).padStart(6)}
            {'  ' + p.time.padEnd(13)}
            {p.cmd}
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="htop-footer">
        <span className="htop-fkey">F1</span>Help
        <span className="htop-fkey">F2</span>Setup
        <span className="htop-fkey">F3</span>Search
        <span className="htop-fkey">F4</span>Filter
        <span className="htop-fkey">F5</span>Tree
        <span className="htop-fkey">F6</span>SortBy
        <span className="htop-fkey">F9</span>Kill
        <span className="htop-fkey">F10</span>Quit
        <span className="htop-quit-hint"> (or press q)</span>
      </div>

      {/* Mobile exit button */}
      <button className="htop-mobile-exit" onClick={onExit}>
        Exit (q)
      </button>
    </motion.div>
  )
}
