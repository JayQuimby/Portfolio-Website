import { useEffect, useRef, useState, useCallback, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useTerminal from '../hooks/useTerminal'
import usePortfolioData from '../hooks/usePortfolioData'
import useKonami from '../hooks/useKonami'
import { buildFilesystem, resolvePath } from '../data/filesystem'
import CommandInput from './CommandInput'
import TerminalLine from './TerminalLine'
import MatrixRain from './MatrixRain'
import HtopView from './HtopView'
import VimEditor from './VimEditor'
import {
  formatAbout, formatEducation, formatExperience,
  formatProjects, formatHobbies, formatContact
} from '../data/commands'

const BOOT_LINES = [
  { text: 'JackOS v3.4.0 (quimbits.com)', type: 'primary' },
  { text: 'Kernel 5.15.0-experience #1 SMP PREEMPT coffee-powered', type: 'dim' },
  { text: '', type: 'blank' },
  { text: 'Loading modules...', type: 'dim' },
  { text: '[  0.000] System initialized', type: 'dim' },
  { text: '[  0.042] Mounting portfolio filesystem...', type: 'dim' },
  { text: '[  0.087] Loading experience records...', type: 'dim' },
  { text: '[  0.134] Importing contact database...', type: 'dim' },
  { text: '[  0.201] All systems nominal.', type: 'success' },
  { text: '', type: 'blank' },
  { text: "Type 'help' for available commands. Scroll to explore.", type: 'dim' },
  { text: '', type: 'blank' },
]

const SECTIONS = [
  { id: 'about',      label: 'About',      cmd: 'whoami',              formatter: (d) => formatAbout(d?.About_Me) },
  { id: 'education',  label: 'Education',  cmd: 'cat education.json',  formatter: (d) => formatEducation(d?.Education) },
  { id: 'experience', label: 'Experience', cmd: 'cat experience.json', formatter: (d) => formatExperience(d?.Professional_Experience) },
  { id: 'projects',   label: 'Projects',   cmd: 'cat projects.json',   formatter: (d) => formatProjects(d?.Personal_Projects) },
  { id: 'hobbies',    label: 'Hobbies',    cmd: 'cat hobbies.txt',     formatter: (d) => formatHobbies(d?.Hobbies) },
  { id: 'contact',    label: 'Contact',    cmd: 'cat contact.txt',     formatter: (d) => formatContact(d?.contact) },
]

// ─── Animated hire-me sequence ───────────────────────────────────────────────
const HIRE_ME_SEQUENCE = [
  { text: '', type: 'blank', delay: 0 },
  { text: '[sudo] password for recruiter: ', type: 'text', delay: 0 },
  { text: '· · · · · · · ·', type: 'dim', delay: 1000 },
  { text: '', type: 'blank', delay: 300 },
  { text: 'Connecting to talent.quimbits.com...', type: 'dim', delay: 200 },
  { text: '[AUTH 00:01] Establishing secure channel... TLS 1.3 ✓', type: 'dim', delay: 350 },
  { text: '[AUTH 00:02] Loading candidate profile: jack-quimby', type: 'dim', delay: 200 },
  { text: '[AUTH 00:03] Running employment history validator...', type: 'dim', delay: 250 },
  { text: '[AUTH 00:04]   > PNC Bank — Technology Engineer ......... VERIFIED ✓', type: 'success', delay: 150 },
  { text: '[AUTH 00:05]   > Deloitte — Applied AI Analyst ........... VERIFIED ✓', type: 'success', delay: 150 },
  { text: '[AUTH 00:06]   > Auburn University — B.S. Computer Sci ... VERIFIED ✓', type: 'success', delay: 150 },
  { text: '[AUTH 00:07] Running skills assessment...', type: 'dim', delay: 250 },
  { type: 'progress-bar', label: 'Python', target: 100, level: 'expert', delay: 0 },
  { type: 'progress-bar', label: 'JavaScript', target: 80, level: 'advanced', delay: 0 },
  { type: 'progress-bar', label: 'ML / AI', target: 100, level: 'expert', delay: 0 },
  { type: 'progress-bar', label: 'Docker', target: 80, level: 'advanced', delay: 0 },
  { type: 'progress-bar', label: 'Spark / SQL', target: 75, level: 'advanced', delay: 0 },
  { type: 'progress-bar', label: 'Coffee intake', target: 100, level: '∞ / 100', delay: 0 },
  { text: '[AUTH 00:14] Calculating composite score...', type: 'dim', delay: 300 },
  { text: '[AUTH 00:15]   Technical skills  ............. 94 / 100', type: 'text', delay: 130 },
  { text: '[AUTH 00:16]   Experience quality ............ 96 / 100', type: 'text', delay: 130 },
  { text: '[AUTH 00:17]   Project portfolio ............. 91 / 100', type: 'text', delay: 130 },
  { text: '[AUTH 00:18]   ML value delivered ........... $35M+', type: 'text', delay: 130 },
  { text: '[AUTH 00:19]   COMPOSITE SCORE: 93.7 / 100 — EXCEPTIONAL', type: 'primary', delay: 250 },
  { text: '', type: 'blank', delay: 500 },
  { text: '  ████████████████████████████████████████████████████', type: 'success', delay: 0 },
  { text: '  ██                                                ██', type: 'success', delay: 0 },
  { text: '  ██      A C C E S S    G R A N T E D             ██', type: 'success', delay: 0 },
  { text: '  ██                                                ██', type: 'success', delay: 0 },
  { text: '  ████████████████████████████████████████████████████', type: 'success', delay: 0 },
  { text: '', type: 'blank', delay: 400 },
  { text: '  Candidate:   JACK QUIMBY', type: 'primary', delay: 100 },
  { text: '  Status:      HIRE IMMEDIATELY', type: 'primary', delay: 80 },
  { text: '  Risk Level:  LOW (unless you don\'t hire him)', type: 'primary', delay: 80 },
  { text: '  Clearance:   TOP SECRET ($35MM+ ML pipeline value)', type: 'primary', delay: 80 },
  { text: '', type: 'blank', delay: 250 },
  { text: 'Initiating contact protocol...', type: 'dim', delay: 200 },
  { text: '  ► Email:     jack.quimby54@gmail.com', type: 'text', delay: 130 },
  { text: '  ► LinkedIn:  linkedin.com/in/jack-quimby-46b63a202/', type: 'text', delay: 130 },
  { text: '  ► GitHub:    github.com/JayQuimby', type: 'text', delay: 130 },
  { text: '  ► Phone:     +1 (703)-403-2634', type: 'text', delay: 130 },
  { text: '', type: 'blank', delay: 250 },
  { text: '  Reference ID: HIRE-2024-JACKQUIMBY-001', type: 'dim', delay: 100 },
  { text: '  Opening LinkedIn profile...', type: 'dim', delay: 200 },
  { text: '  Process completed. Make the right call.', type: 'dim', delay: 100 },
  { text: '', type: 'blank' },
]

// ─── Animated hack sequence ───────────────────────────────────────────────────
const HACK_SEQUENCE = [
  { text: '', type: 'blank', delay: 0 },
  { text: '[00:00.001] Starting recon on target: portfolio.quimbits.com', type: 'dim', delay: 0 },
  { text: '[00:00.023] Running: nmap -sV -A -p- --script vuln', type: 'dim', delay: 100 },
  { text: '[00:00.045] Scanning 65535 ports...', type: 'dim', delay: 200 },
  { text: '[00:00.067] PORT       STATE    SERVICE    VERSION', type: 'dim', delay: 300 },
  { text: '[00:00.068]  22/tcp    open     ssh        OpenSSH 8.9p1 Ubuntu', type: 'text', delay: 60 },
  { text: '[00:00.069]  80/tcp    open     http       nginx 1.22.0', type: 'text', delay: 60 },
  { text: '[00:00.070]  443/tcp   open     https      nginx 1.22.0 (TLS 1.3)', type: 'text', delay: 60 },
  { text: '[00:00.071]  54088/tcp filtered portfolio   JackOS v3.4.0', type: 'text', delay: 60 },
  { text: '[00:00.089] Scanning for known CVEs...', type: 'dim', delay: 200 },
  { text: '[00:00.112] CVE-2024-3094 (XZ backdoor) .......... Not vulnerable ✓', type: 'success', delay: 90 },
  { text: '[00:00.134] CVE-2024-6387 (OpenSSH RCE) .......... Patched ✓', type: 'success', delay: 90 },
  { text: '[00:00.156] CVE-2023-44487 (HTTP/2 Rapid Reset) .. Not vulnerable ✓', type: 'success', delay: 90 },
  { text: '[00:00.178] CVE-2022-0847  (DirtyPipe) ........... Not vulnerable ✓', type: 'success', delay: 90 },
  { text: '[00:00.201] CVE-2021-44228 (Log4Shell) ........... Not vulnerable ✓', type: 'success', delay: 90 },
  { text: '[00:00.223] Total CVEs found: 0', type: 'success', delay: 150 },
  { text: '[00:00.245] Launching brute-force module (rockyou.txt, 14M passwords)...', type: 'dim', delay: 200 },
  { type: 'progress-bar', label: 'Brute-force', target: 20, level: 'admin:password', delay: 0 },
  { type: 'progress-bar', label: 'Brute-force', target: 40, level: 'root:123456', delay: 0 },
  { type: 'progress-bar', label: 'Brute-force', target: 60, level: 'jack:coffee123', delay: 0 },
  { type: 'progress-bar', label: 'Brute-force', target: 80, level: 'jack:p@ssw0rd!', delay: 0 },
  { type: 'progress-bar', label: 'Brute-force', target: 100, level: '14,344,392 failed', delay: 0 },
  { text: '[00:00.489] ERROR: Brute-force module exhausted.', type: 'error', delay: 120 },
  { text: '[00:00.512] Falling back to Metasploit Framework...', type: 'dim', delay: 250 },
  { text: '[00:00.534] msf6 > use exploit/multi/handler', type: 'dim', delay: 100 },
  { text: '[00:00.556] msf6 exploit > set RHOST portfolio.quimbits.com', type: 'dim', delay: 100 },
  { text: '[00:00.578] msf6 exploit > set PAYLOAD python/meterpreter/reverse_tcp', type: 'dim', delay: 100 },
  { text: '[00:00.601] msf6 exploit > run', type: 'dim', delay: 100 },
  { text: '[00:00.623] [-] Error: JackOS immune to all known Metasploit modules', type: 'error', delay: 250 },
  { text: '[00:00.645] [-] Target code is apparently well-written and maintained', type: 'error', delay: 100 },
  { text: '[00:00.667] Attempting SQL injection on /api/all...', type: 'dim', delay: 200 },
  { text: "[00:00.689] Payload: ' OR 1=1; DROP TABLE portfolio; --", type: 'dim', delay: 100 },
  { text: '[00:00.712] Response: {"success": true, "data": {"About_Me": "please just hire me"}}', type: 'warning', delay: 200 },
  { text: '[00:00.734] NOTE: SQL injection returned accurate career data. Classified as feature.', type: 'success', delay: 120 },
  { text: '', type: 'blank', delay: 250 },
  { text: '  ╔════════════════════════════════════════════════════╗', type: 'warning', delay: 0 },
  { text: '  ║   PENETRATION TEST REPORT — portfolio.quimbits.com ║', type: 'warning', delay: 0 },
  { text: '  ╠════════════════════════════════════════════════════╣', type: 'warning', delay: 0 },
  { text: '  ║   Critical vulnerabilities:  0                     ║', type: 'text', delay: 80 },
  { text: '  ║   High vulnerabilities:      0                     ║', type: 'text', delay: 80 },
  { text: '  ║   Medium vulnerabilities:    0                     ║', type: 'text', delay: 80 },
  { text: '  ║   Low vulnerabilities:       0                     ║', type: 'text', delay: 80 },
  { text: '  ║   Recommendation:  HIRE THE DEVELOPER              ║', type: 'success', delay: 150 },
  { text: '  ╚════════════════════════════════════════════════════╝', type: 'warning', delay: 80 },
  { text: '', type: 'blank' },
]

// ─── SSH handshake sequence ──────────────────────────────────────────────────
const SSH_HANDSHAKE = [
  { text: '', type: 'blank', delay: 0 },
  { text: 'ssh jack@quimbits.com', type: 'dim', delay: 0 },
  { text: 'The authenticity of host \'quimbits.com (104.21.73.42)\' can\'t be established.', type: 'text', delay: 300 },
  { text: 'ED25519 key fingerprint is SHA256:aB3cD4eF5gH6iJ7kL8mN9oP0qR1sT2uV3wX4yZ5a.', type: 'text', delay: 200 },
  { text: 'Are you sure you want to continue connecting (yes/no/[fingerprint])? yes', type: 'text', delay: 500 },
  { text: 'Warning: Permanently added \'quimbits.com\' (ED25519) to the list of known hosts.', type: 'warning', delay: 300 },
  { text: 'jack@quimbits.com\'s password: ', type: 'text', delay: 200 },
  { text: '· · · · · · ·', type: 'dim', delay: 800 },
  { text: '', type: 'blank', delay: 200 },
  { text: 'Welcome to Ubuntu 22.04.3 LTS (GNU/Linux 5.15.0-91-generic x86_64)', type: 'text', delay: 100 },
  { text: '', type: 'blank', delay: 0 },
  { text: ' * Documentation:  https://help.ubuntu.com', type: 'dim', delay: 60 },
  { text: ' * Management:     https://landscape.canonical.com', type: 'dim', delay: 60 },
  { text: ' * Support:        https://ubuntu.com/advantage', type: 'dim', delay: 60 },
  { text: '', type: 'blank', delay: 0 },
  { text: 'Last login: Mon Mar 18 09:14:22 2024 from 192.168.1.42', type: 'dim', delay: 200 },
  { text: '', type: 'blank', delay: 0 },
  { text: 'Type \'help\' for available commands. Type \'exit\' to disconnect.', type: 'dim', delay: 100 },
  { text: '', type: 'blank' },
]

// ─── SSH disconnect sequence ─────────────────────────────────────────────────
const SSH_DISCONNECT = [
  { text: '', type: 'blank', delay: 0 },
  { text: 'logout', type: 'dim', delay: 0 },
  { text: 'Connection to quimbits.com closed.', type: 'dim', delay: 200 },
  { text: '', type: 'blank' },
]

export default function TerminalScreen() {
  const { data: portfolioData, loading } = usePortfolioData()
  const filesystem = useMemo(() => buildFilesystem(portfolioData), [portfolioData])
  const {
    state, runCommand, clear, setTheme, setMatrix, setSshMode, setGodMode,
    addEntries, navigateHistory,
  } = useTerminal(portfolioData, filesystem)

  // ── Tab completion ────────────────────────────────────────────────────────
  const TAB_COMMANDS = [
    'cat', 'ls', 'cd', 'pwd', 'clear', 'history', 'theme', 'neofetch',
    'git', 'skills', 'sudo', 'matrix', 'hack', 'htop', 'vim', 'ssh',
    'man', 'fortune', 'cowsay', 'ping', 'help', 'load', 'go', 'uname',
    'whoami',
  ]
  const TAB_ARGS = {
    theme: ['green', 'amber', 'cyan', 'red', 'white', 'crt'],
    go: ['about', 'education', 'experience', 'projects', 'hobbies', 'contact'],
    sudo: ['hire-me'],
    git: ['log'],
    man: ['jack'],
    vim: ['about.txt', 'hobbies.txt', 'contact.txt', 'education.json', 'experience.json', 'projects.json'],
  }
  const PATH_CMDS = new Set(['cat', 'ls', 'cd', 'vim'])

  function tabCommonPrefix(strings) {
    if (!strings.length) return ''
    let prefix = strings[0]
    for (let i = 1; i < strings.length; i++) {
      while (!strings[i].startsWith(prefix)) prefix = prefix.slice(0, -1)
      if (!prefix) return ''
    }
    return prefix
  }

  const handleTabComplete = useCallback((value) => {
    const spaceIdx = value.indexOf(' ')

    // ── Argument / path completion ────────────────────────────────────────
    if (spaceIdx !== -1) {
      const cmd = value.slice(0, spaceIdx).toLowerCase()
      const argPart = value.slice(spaceIdx + 1)

      // Known static arg completions (theme, go, sudo, git, man, vim)
      if (TAB_ARGS[cmd]) {
        const matches = TAB_ARGS[cmd].filter(a => a.startsWith(argPart))
        if (matches.length === 1) return `${cmd} ${matches[0]} `
        const common = tabCommonPrefix(matches)
        if (common.length > argPart.length) return `${cmd} ${common}`
        if (matches.length > 1) {
          addEntries([{ id: Date.now(), type: 'output', lines: [{ text: '  ' + matches.join('  '), type: 'dim' }] }])
        }
        return value
      }

      // Path completion for cat / ls / cd
      if (PATH_CMDS.has(cmd) && filesystem) {
        const lastSlash = argPart.lastIndexOf('/')
        const dirPart = lastSlash >= 0 ? argPart.slice(0, lastSlash + 1) : ''
        const namePart = lastSlash >= 0 ? argPart.slice(lastSlash + 1) : argPart
        const searchNode = resolvePath(filesystem, state.cwd, dirPart || '.')
        if (!searchNode || searchNode.type !== 'dir') return value
        const candidates = Object.keys(searchNode.children).filter(name => {
          if (!name.startsWith(namePart)) return false
          if (cmd === 'cd') return searchNode.children[name].type === 'dir'
          return true
        })
        if (candidates.length === 0) return value
        if (candidates.length === 1) {
          const isDir = searchNode.children[candidates[0]].type === 'dir'
          return `${cmd} ${dirPart}${candidates[0]}${isDir ? '/' : ' '}`
        }
        const common = tabCommonPrefix(candidates)
        if (common.length > namePart.length) return `${cmd} ${dirPart}${common}`
        addEntries([{ id: Date.now(), type: 'output', lines: [{ text: '  ' + candidates.join('  '), type: 'dim' }] }])
        return value
      }

      return value
    }

    // ── Command completion ────────────────────────────────────────────────
    if (!value) return value
    const lower = value.toLowerCase()
    const matches = TAB_COMMANDS.filter(c => c.startsWith(lower))
    if (matches.length === 0) return value
    if (matches.length === 1) return matches[0] + ' '
    const common = tabCommonPrefix(matches)
    if (common.length > lower.length) return common
    addEntries([{ id: Date.now(), type: 'output', lines: [{ text: '  ' + matches.join('  '), type: 'dim' }] }])
    return value
  }, [filesystem, state.cwd, addEntries])

  const bodyRef = useRef()
  const sectionRefs = useRef({})
  const [booted, setBooted] = useState(false)
  const [inputDisabled, setInputDisabled] = useState(true)
  const [activeSection, setActiveSection] = useState(null)
  const [animLines, setAnimLines] = useState([])
  const [showAnim, setShowAnim] = useState(false)
  const [overlay, setOverlay] = useState(null) // { type: 'htop'|'vim', props? }
  const [glitchActive, setGlitchActive] = useState(false)
  const preSshThemeRef = useRef('green')

  // ── Konami Code ────────────────────────────────────────────────────────
  const handleKonami = useCallback(() => {
    if (overlay) return // Don't trigger during overlays

    // 1. Glitch effect
    setGlitchActive(true)
    setTimeout(() => setGlitchActive(false), 600)

    // 2. Matrix rain for 2 seconds
    setTimeout(() => {
      setMatrix(true)
      setTimeout(() => {
        setMatrix(false)
        // 3. God mode
        setGodMode(true)
        setTheme('god')
        addEntries([{
          id: Date.now(),
          type: 'output',
          lines: [
            { text: '', type: 'blank' },
            { text: '  ╔════════════════════════════════════════════╗', type: 'error' },
            { text: '  ║       G O D   M O D E   A C T I V E       ║', type: 'error' },
            { text: '  ╠════════════════════════════════════════════╣', type: 'error' },
            { text: '  ║  Root access granted.                      ║', type: 'primary' },
            { text: '  ║  Try: classified                           ║', type: 'primary' },
            { text: '  ╚════════════════════════════════════════════╝', type: 'error' },
            { text: '', type: 'blank' },
          ],
        }])
      }, 2000)
    }, 600)
  }, [overlay, setMatrix, setGodMode, setTheme, addEntries])

  useKonami(handleKonami, !overlay)

  // ── Intersection observer for nav dots ─────────────────────────────────
  useEffect(() => {
    const observers = []
    SECTIONS.forEach(({ id }) => {
      const el = sectionRefs.current[id]
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id) },
        { root: bodyRef.current, threshold: 0.3 }
      )
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach(o => o.disconnect())
  }, [booted])

  // ── Boot sequence ─────────────────────────────────────────────────────
  useEffect(() => {
    if (loading) return

    let cancelled = false
    let delay = 0

    BOOT_LINES.forEach((bootLine, i) => {
      setTimeout(() => {
        if (cancelled) return
        addEntries([{ id: Date.now() + i, type: 'output', lines: [bootLine] }])
      }, delay)
      delay += 40
    })

    setTimeout(() => {
      if (cancelled) return

      const allEntries = []
      let entryId = Date.now()

      allEntries.push({ id: entryId++, type: 'command', command: 'load --all', prompt: { ...state.promptConfig } })

      SECTIONS.forEach(section => {
        allEntries.push({
          id: entryId++,
          type: 'section',
          sectionId: section.id,
          lines: [
            { text: '', type: 'blank' },
            { text: `jack@portfolio:~$ ${section.cmd}`, type: 'prompt-echo' },
            ...section.formatter(portfolioData),
          ],
        })
      })

      addEntries(allEntries)

      setTimeout(() => {
        if (cancelled) return
        setBooted(true)
        setInputDisabled(false)
        scrollToBottom()
      }, 300)
    }, delay + 200)

    return () => { cancelled = true }
  }, [loading])

  // ── Scroll helpers ─────────────────────────────────────────────────────
  const scrollToBottom = useCallback(() => {
    requestAnimationFrame(() => {
      if (bodyRef.current) {
        bodyRef.current.scrollTop = bodyRef.current.scrollHeight
      }
    })
  }, [])

  const scrollToSection = useCallback((sectionId) => {
    const el = sectionRefs.current[sectionId]
    if (el && bodyRef.current) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  // ── Play animated sequence (generic) ──────────────────────────────────
  const playSequence = useCallback((sequence, onComplete) => {
    setShowAnim(true)
    setAnimLines([])
    setInputDisabled(true)
    let delay = 0
    sequence.forEach((item, i) => {
      delay += (item.delay ?? 0)
      setTimeout(() => {
        setAnimLines(prev => [...prev, item])
        scrollToBottom()
      }, delay + i * 80)
    })
    setTimeout(() => {
      addEntries([{ id: Date.now(), type: 'output', lines: sequence }])
      setShowAnim(false)
      setAnimLines([])
      setInputDisabled(false)
      scrollToBottom()
      onComplete?.()
    }, delay + sequence.length * 80 + 500)
  }, [scrollToBottom, addEntries])

  // ── Handle command submission ──────────────────────────────────────────
  const handleSubmit = useCallback((input) => {
    if (!input.trim()) return
    const action = runCommand(input)
    scrollToBottom()

    if (!action) return

    if (action === '__clear__') { clear(); return }
    if (action === '__matrix__') { setMatrix(true); return }
    if (action === '__htop__') { setOverlay({ type: 'htop' }); return }

    if (action.startsWith('__vim__:')) {
      const filename = action.slice(7)
      setOverlay({ type: 'vim', filename })
      return
    }

    if (action === '__hire-me__') {
      playSequence(HIRE_ME_SEQUENCE, () => {
        window.open('https://linkedin.com/in/jack-quimby-46b63a202/', '_blank')
      })
      return
    }

    if (action === '__hack__') {
      playSequence(HACK_SEQUENCE)
      return
    }

    if (action === '__ssh__') {
      preSshThemeRef.current = state.theme
      playSequence(SSH_HANDSHAKE, () => {
        setSshMode(true, 'quimbits.com')
        setTheme('cyan')
      })
      return
    }

    if (action === '__ssh-exit__') {
      playSequence(SSH_DISCONNECT, () => {
        setSshMode(false)
        setTheme(preSshThemeRef.current)
      })
      return
    }

    if (action.startsWith('__theme:')) { setTheme(action.slice(8)); return }
    if (action.startsWith('__scroll:')) {
      const sid = action.slice(9)
      setTimeout(() => scrollToSection(sid), 150)
    }
  }, [runCommand, clear, setMatrix, setTheme, setSshMode, playSequence, scrollToSection, scrollToBottom, state.theme])

  // ── Auto-scroll on entries change ─────────────────────────────────────
  useEffect(() => {
    scrollToBottom()
  }, [state.entries])

  // ── Render a single entry ─────────────────────────────────────────────
  const renderEntry = (entry) => {
    if (entry.type === 'command') {
      const p = entry.prompt || state.promptConfig
      return (
        <div key={entry.id} className="prompt-line">
          <span className="prompt-user">{p.user}</span>
          <span className="prompt-at">@</span>
          <span className="prompt-host">{p.host}</span>
          <span className="prompt-colon">:</span>
          <span className="prompt-path">{p.path}</span>
          <span className="prompt-dollar">{p.symbol} </span>
          <span className="prompt-cmd">{entry.command}</span>
        </div>
      )
    }

    if (entry.type === 'section') {
      return (
        <div
          key={entry.id}
          ref={el => { sectionRefs.current[entry.sectionId] = el }}
          data-section={entry.sectionId}
          id={`section-${entry.sectionId}`}
        >
          {entry.lines.map((ln, i) => {
            if (ln.type === 'prompt-echo') {
              return <div key={i} className="t-line dim">{ln.text}</div>
            }
            return <TerminalLine key={i} entry={ln} />
          })}
        </div>
      )
    }

    if (entry.type === 'output') {
      return (
        <div key={entry.id}>
          {entry.lines.map((ln, i) => <TerminalLine key={i} entry={ln} />)}
        </div>
      )
    }

    return null
  }

  // ── Overlay exit handlers ─────────────────────────────────────────────
  const handleHtopExit = useCallback(() => setOverlay(null), [])

  const handleVimExit = useCallback((seconds, message) => {
    setOverlay(null)
    addEntries([{
      id: Date.now(),
      type: 'output',
      lines: [
        { text: '', type: 'blank' },
        { text: `  User escaped vim after ${seconds}s. ${seconds < 5 ? 'Impressive.' : seconds < 30 ? 'Not bad.' : 'Were you stuck?'}`, type: 'dim' },
        { text: `  ${message}`, type: 'dim' },
        { text: '', type: 'blank' },
      ],
    }])
  }, [addEntries])

  return (
    <div className={`terminal-window ${glitchActive ? 'glitch-active' : ''}`}>
      {/* Title bar */}
      <div className="terminal-titlebar">
        <div className="titlebar-dots">
          <div className="titlebar-dot red" />
          <div className="titlebar-dot yellow" />
          <div className="titlebar-dot green" />
        </div>
        <div className="titlebar-label">
          {state.sshMode
            ? `jack@${state.sshHost} — ssh — 120×40`
            : `${state.promptConfig.user}@${state.promptConfig.host} — zsh — 120×40`
          }
        </div>
      </div>

      {/* Scrollable body */}
      <div className="terminal-body" ref={bodyRef}>
        {overlay ? (
          <AnimatePresence>
            {overlay.type === 'htop' && (
              <HtopView key="htop" onExit={handleHtopExit} />
            )}
            {overlay.type === 'vim' && (
              <VimEditor key="vim" filename={overlay.filename} onExit={handleVimExit} />
            )}
          </AnimatePresence>
        ) : (
          <div className="terminal-content">
            {state.entries.map(renderEntry)}

            {/* Animated sequence */}
            {showAnim && (
              <div>
                {animLines.map((ln, i) => <TerminalLine key={i} entry={ln} />)}
              </div>
            )}

            <div style={{ height: 16 }} />
          </div>
        )}
      </div>

      {/* Command input (hidden during overlays) */}
      {!overlay && (
        <CommandInput
          onSubmit={handleSubmit}
          onHistoryNav={navigateHistory}
          onTabComplete={handleTabComplete}
          disabled={inputDisabled}
          prompt={state.promptConfig}
        />
      )}

      {/* Nav rail */}
      {!overlay && (
        <nav className="nav-rail" aria-label="Sections">
          {SECTIONS.map(s => (
            <button
              key={s.id}
              className={`nav-pip ${activeSection === s.id ? 'active' : ''}`}
              onClick={() => scrollToSection(s.id)}
              aria-label={s.label}
            >
              <span className="nav-pip-label">{s.label}</span>
            </button>
          ))}
        </nav>
      )}

      {/* Matrix rain overlay */}
      <AnimatePresence>
        {state.matrixActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="matrix-overlay"
          >
            <MatrixRain onDone={() => setMatrix(false)} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
