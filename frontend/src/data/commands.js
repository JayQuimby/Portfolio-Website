// Line types: 'primary' | 'dim' | 'text' | 'error' | 'success' | 'warning' | 'blank' | 'separator'
//             'progress-bar' | 'code-line' | 'help-table' | 'neofetch' | 'link-line' | 'contact-row'
const line = (text, type = 'text') => ({ text, type })
const blank = () => ({ text: '', type: 'blank' })

function wordWrap(text, maxLen) {
  const words = text.split(' ')
  const result = []
  let current = ''
  for (const word of words) {
    if (current.length === 0) {
      current = word
    } else if (current.length + 1 + word.length <= maxLen) {
      current += ' ' + word
    } else {
      result.push(current)
      current = word
    }
  }
  if (current.length > 0) result.push(current)
  return result
}
const sep = (char = '─', len = 60) => ({ text: char.repeat(len), type: 'separator' })

// ─────────────────────────────────────────────────────────────────────────────
// HELP
// ─────────────────────────────────────────────────────────────────────────────
const HELP_OUTPUT = [
  blank(),
  line('Available commands:', 'primary'),
  blank(),
  { text: '', type: 'help-table', rows: [
    ['whoami',         'About me'],
    ['cat about.txt',  'About me (alias)'],
    ['cat education.json',  'Education history'],
    ['cat experience.json', 'Work experience'],
    ['cat projects.json',   'Personal projects'],
    ['cat hobbies.txt',     'Hobbies & interests'],
    ['cat contact.txt',     'Contact information'],
    ['ls',            'List files in current directory'],
    ['cd [dir]',      'Change directory'],
    ['pwd',           'Print working directory'],
    ['clear',         'Clear the terminal'],
    ['history',       'Show command history'],
    ['theme [name]',  'Change theme: green | amber | cyan | red | white | crt'],
    ['neofetch',      'System information'],
    ['git log',       'Commit history'],
    ['skills',        'Skill tree'],
    ['sudo hire-me',  'You know what this does'],
    ['matrix',        'Toggle matrix rain'],
    ['hack',          'Initiate hack sequence'],
    ['htop',          'Live process monitor'],
    ['vim [file]',    'Open file in vim (good luck)'],
    ['ssh user@host', 'Connect to remote server'],
    ['man jack',      'Read the manual'],
    ['fortune',       'Developer wisdom'],
    ['cowsay [text]', 'Classic utility'],
    ['ping',          'Ping the server'],
  ]},
  blank(),
  line('Tip: use ↑↓ arrows to navigate command history', 'dim'),
  blank(),
]

// ─────────────────────────────────────────────────────────────────────────────
// NEOFETCH
// ─────────────────────────────────────────────────────────────────────────────
const NEOFETCH_ASCII = `     _____
    |     |
    | J Q |
    |_____|
   /       \\
  /  JACK   \\
 /  QUIMBY   \\
/_____________\\`

const NEOFETCH_OUTPUT = [
  blank(),
  { type: 'neofetch', ascii: NEOFETCH_ASCII, info: [
    ['OS',       'JackOS 3.4.0 x86_64'],
    ['Host',     'quimbits.com'],
    ['Kernel',   '5.15.0-experience'],
    ['Uptime',   '26 years, 9 months'],
    ['Shell',    'bash + Python + JavaScript'],
    ['CPU',      'Human Brain @ variable GHz'],
    ['Memory',   '16 GB (mostly coffee-powered)'],
    ['Packages', '9+ years programming experience'],
    ['Editor',   'VS Code (reformed vim user)'],
    ['Location', 'Pittsburgh, PA'],
  ]},
  blank(),
]

// ─────────────────────────────────────────────────────────────────────────────
// GIT LOG
// ─────────────────────────────────────────────────────────────────────────────
const GIT_LOG_OUTPUT = [
  blank(),
  line('commit a3f9d2b  (HEAD -> main, origin/main)', 'warning'),
  line('Author: Jack Quimby <jack.quimby54@gmail.com>', 'dim'),
  line('Date:   Mon Mar 18 2024', 'dim'),
  blank(),
  line('    feat: deployed ML models worth $25MM in value', 'text'),
  blank(),
  line('commit 7c2a891', 'warning'),
  line('Author: Jack Quimby <jack.quimby54@gmail.com>', 'dim'),
  line('Date:   Tue Nov 21 2023', 'dim'),
  blank(),
  line('    refactor: replaced spaghetti code with linguine code', 'text'),
  blank(),
  line('commit b5e4129', 'warning'),
  line('Author: Jack Quimby <jack.quimby54@gmail.com>', 'dim'),
  line('Date:   Mon Mar 6 2023', 'dim'),
  blank(),
  line('    fix: resolved merge conflict between work and sleep', 'text'),
  blank(),
  line('commit d8f3c45', 'warning'),
  line('Author: Jack Quimby <jack.quimby54@gmail.com>', 'dim'),
  line('Date:   Wed Nov 9 2022', 'dim'),
  blank(),
  line('    chore: survived first client meeting at Deloitte', 'text'),
  blank(),
  line('commit f1a2b3c', 'warning'),
  line('Author: Jack Quimby <jack.quimby54@gmail.com>', 'dim'),
  line('Date:   Mon Sep 6 2021', 'dim'),
  blank(),
  line('    feat: enrolled in AI & ML coursework', 'text'),
  blank(),
  line('commit 0000001', 'warning'),
  line('Author: Jack Quimby <jack.quimby54@gmail.com>', 'dim'),
  line('Date:   Mon Sep 2 2019', 'dim'),
  blank(),
  line('    init: started Auburn University, shipped to prod', 'text'),
  blank(),
]

// ─────────────────────────────────────────────────────────────────────────────
// MAN JACK
// ─────────────────────────────────────────────────────────────────────────────
const MAN_OUTPUT = [
  blank(),
  line('JACK(1)                  User Commands                  JACK(1)', 'dim'),
  blank(),
  line('NAME', 'primary'),
  line('       jack - full-stack software engineer, problem solver', 'text'),
  blank(),
  line('SYNOPSIS', 'primary'),
  line('       jack [OPTIONS] [PROBLEM...]', 'text'),
  blank(),
  line('DESCRIPTION', 'primary'),
  line('       jack is a passionate software engineer with 9+ years of', 'text'),
  line('       programming experience. Compiles cleanly under pressure.', 'text'),
  line('       Handles concurrency well (coffee-dependent).', 'text'),
  blank(),
  line('OPTIONS', 'primary'),
  line('       --full-stack   Enable full-stack development mode', 'text'),
  line('       --ml           Activate machine learning pipelines', 'text'),
  line('       --ship-it      Skip bikeshedding, deploy immediately', 'text'),
  line('       --coffee       Required flag. Always pass this.', 'text'),
  blank(),
  line('EXIT CODES', 'primary'),
  line('       0   Problem solved successfully', 'text'),
  line('       1   Needs more coffee', 'text'),
  line('       2   Stack Overflow is down', 'text'),
  blank(),
  line('SEE ALSO', 'primary'),
  line('       github(1), linkedin(1), coffee(8)', 'text'),
  blank(),
  line('AUTHOR', 'primary'),
  line('       Jack Quimby <jack.quimby54@gmail.com>', 'text'),
  blank(),
]

// ─────────────────────────────────────────────────────────────────────────────
// SKILLS (with animated progress bars)
// ─────────────────────────────────────────────────────────────────────────────
const SKILLS_OUTPUT = [
  blank(),
  line('── Languages ────────────────────────────────', 'separator'),
  { type: 'progress-bar', label: 'Python', target: 100, level: 'expert', delay: 0 },
  { type: 'progress-bar', label: 'JavaScript', target: 80, level: 'advanced', delay: 150 },
  { type: 'progress-bar', label: 'SQL', target: 75, level: 'advanced', delay: 300 },
  { type: 'progress-bar', label: 'Bash', target: 60, level: 'proficient', delay: 450 },
  blank(),
  line('── ML / AI ──────────────────────────────────', 'separator'),
  { type: 'progress-bar', label: 'Model Dev', target: 100, level: 'expert', delay: 600 },
  { type: 'progress-bar', label: 'Spark/BigData', target: 80, level: 'advanced', delay: 750 },
  { type: 'progress-bar', label: 'GenAI/LLMs', target: 75, level: 'advanced', delay: 900 },
  blank(),
  line('── Infrastructure ───────────────────────────', 'separator'),
  { type: 'progress-bar', label: 'Docker', target: 80, level: 'advanced', delay: 1050 },
  { type: 'progress-bar', label: 'Linux/Debian', target: 75, level: 'advanced', delay: 1200 },
  { type: 'progress-bar', label: 'OpenShift', target: 60, level: 'proficient', delay: 1350 },
  blank(),
  line('── Web ──────────────────────────────────────', 'separator'),
  { type: 'progress-bar', label: 'Flask/APIs', target: 100, level: 'expert', delay: 1500 },
  { type: 'progress-bar', label: 'React', target: 75, level: 'advanced', delay: 1650 },
  blank(),
]

// ─────────────────────────────────────────────────────────────────────────────
// FORTUNE
// ─────────────────────────────────────────────────────────────────────────────
const FORTUNES = [
  '"Any fool can write code that a computer can understand. Good programmers write code that humans can understand." — Martin Fowler',
  '"It works on my machine." — Every developer, always',
  '"The best code is no code at all." — Jeff Atwood',
  '"First, solve the problem. Then, write the code." — John Johnson',
  '"It\'s not a bug — it\'s an undocumented feature." — Anonymous',
  '"Talk is cheap. Show me the code." — Linus Torvalds',
  '"In order to be irreplaceable, one must always be different." — Coco Chanel',
  '"The only way to do great work is to love what you do." — Steve Jobs',
  '"Make it work, make it right, make it fast." — Kent Beck',
  '"Weeks of coding can save you hours of planning." — Unknown',
]

// ─────────────────────────────────────────────────────────────────────────────
// PING
// ─────────────────────────────────────────────────────────────────────────────
const PING_OUTPUT = [
  blank(),
  line('PING jack.quimby (brain.local): 56 data bytes', 'text'),
  line('64 bytes from brain.local: icmp_seq=0 ttl=64 time=4.20ms', 'success'),
  line('64 bytes from brain.local: icmp_seq=1 ttl=64 time=3.14ms', 'success'),
  line('64 bytes from brain.local: icmp_seq=2 ttl=64 time=2.71ms', 'success'),
  blank(),
  line('--- jack.quimby ping statistics ---', 'dim'),
  line('3 packets transmitted, 3 received, 0% packet loss', 'text'),
  line('round-trip min/avg/max = 2.71/3.35/4.20ms', 'dim'),
  blank(),
]

// ─────────────────────────────────────────────────────────────────────────────
// RM -RF /
// ─────────────────────────────────────────────────────────────────────────────
const RM_OUTPUT = [
  blank(),
  line('rm: cannot remove \'/\': Permission denied', 'error'),
  line('rm: cannot remove \'/usr\': Permission denied', 'error'),
  line('rm: cannot remove \'/home\': Permission denied', 'error'),
  blank(),
  line('Nice try. This incident has been logged.', 'warning'),
  line('Forwarding to FBI cybercrime division...', 'dim'),
  line('Just kidding. But seriously, don\'t do that.', 'dim'),
  blank(),
]

// ─────────────────────────────────────────────────────────────────────────────
// UNAME
// ─────────────────────────────────────────────────────────────────────────────
const UNAME_OUTPUT = [
  blank(),
  line('JackOS 3.4.0-experience #1 SMP PREEMPT coffee-powered x86_64 GNU/Linux', 'text'),
  blank(),
]

// ─────────────────────────────────────────────────────────────────────────────
// EXIT
// ─────────────────────────────────────────────────────────────────────────────
const EXIT_OUTPUT = [
  blank(),
  line('logout', 'dim'),
  line('Connection to portfolio.quimbits.com closed.', 'dim'),
  blank(),
  line('(Just kidding — you can\'t leave this easily)', 'text'),
  blank(),
]

// ─────────────────────────────────────────────────────────────────────────────
// PS AUX
// ─────────────────────────────────────────────────────────────────────────────
const PS_OUTPUT = [
  blank(),
  line('USER       PID  %CPU  %MEM   COMMAND', 'dim'),
  line('jack         1   0.0   0.1   /sbin/init', 'text'),
  line('jack       420  12.5   8.4   coffee-daemon', 'text'),
  line('jack       421   8.2   4.1   vim (9 processes in background)', 'text'),
  line('jack       500  22.3  15.2   ml-model-training', 'text'),
  line('jack       501   4.1   2.8   portfolio.exe', 'success'),
  line('jack       502   0.0   0.1   todo-list (never completes)', 'dim'),
  line('jack       666   0.0   0.0   [side-projects]', 'warning'),
  blank(),
]

// ─────────────────────────────────────────────────────────────────────────────
// CLASSIFIED (God mode only)
// ─────────────────────────────────────────────────────────────────────────────
const CLASSIFIED_OUTPUT = [
  blank(),
  line('╔══════════════════════════════════════════════════════════╗', 'error'),
  line('║              T O P   S E C R E T                        ║', 'error'),
  line('║          CLASSIFICATION: ULTRA / JACKOS-7                ║', 'error'),
  line('╠══════════════════════════════════════════════════════════╣', 'error'),
  blank(),
  line('  PROJECT PROMETHEUS — ML Pipeline Deployment', 'primary'),
  line('  Status:     OPERATIONAL', 'success'),
  line('  Value:      $35,000,000+ in validated business impact', 'text'),
  line('  Clearance:  [REDACTED] / Principal Engineer', 'warning'),
  line('  Details:    Built and deployed production ML models that', 'text'),
  line('              [████████████████████████████████████████]', 'dim'),
  line('              [REDACTED — CLASSIFIED UNDER NDA]', 'dim'),
  blank(),
  line('  PROJECT ATLAS — Enterprise Data Infrastructure', 'primary'),
  line('  Status:     ACTIVE', 'success'),
  line('  Scope:      [REDACTED] production systems across', 'text'),
  line('              [████████] business units', 'dim'),
  line('  Stack:      Spark, Hadoop, [REDACTED], Python, Docker', 'text'),
  line('  Impact:     Reduced pipeline runtime by [███]%', 'dim'),
  blank(),
  line('  PROJECT ORACLE — Predictive Analytics Platform', 'primary'),
  line('  Status:     [REDACTED]', 'warning'),
  line('  Accuracy:   [██]% on [REDACTED] dataset', 'dim'),
  line('  Note:       "The model knows things it shouldn\'t"', 'dim'),
  line('              — Anonymous reviewer, peer review board', 'dim'),
  blank(),
  line('  AGENT DOSSIER', 'primary'),
  line('  ─────────────────────────────────────────────', 'separator'),
  line('  Name:       Quimby, Jack', 'text'),
  line('  Alias:      JayQuimby', 'text'),
  line('  Threat Lvl: EXTREME (to competitors)', 'warning'),
  line('  Skills:     [SEE REDACTED APPENDIX F]', 'dim'),
  line('  Weakness:   Coffee supply chain disruption', 'dim'),
  line('  Status:     AVAILABLE FOR RECRUITMENT', 'success'),
  blank(),
  line('╚══════════════════════════════════════════════════════════╝', 'error'),
  line('  This document will self-destruct in 60 seconds.', 'dim'),
  blank(),
]

function cowsay(text) {
  const msg = text || 'Moo'
  const border = '_'.repeat(msg.length + 2)
  return [
    blank(),
    line(` ${border}`, 'text'),
    line(`< ${msg} >`, 'text'),
    line(` ${'─'.repeat(msg.length + 2)}`, 'text'),
    line('        \\   ^__^', 'text'),
    line('         \\  (oo)\\_______', 'text'),
    line('            (__)\\       )\\/\\', 'text'),
    line('                ||----w |', 'text'),
    line('                ||     ||', 'text'),
    blank(),
  ]
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTION FORMATTERS
// These take portfolio data and return line arrays
// ─────────────────────────────────────────────────────────────────────────────

function formatDate(str) {
  if (!str) return ''
  const lower = str.toLowerCase()
  if (lower === 'present' || lower === 'current') return 'Present'
  const [year, month] = str.split('-')
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  return month ? `${months[parseInt(month,10)-1]} ${year}` : year
}

function padRight(str, len) {
  return String(str).padEnd(len)
}

export function formatAbout(text) {
  if (!text) return [line('No data found.', 'error')]
  const paragraphs = text.split(/\n\n+/).filter(Boolean)
  const lines = [blank()]
  paragraphs.forEach((p, i) => {
    wordWrap(p.replace(/\n/g, ' ').trim(), 72).forEach(l => {
      lines.push(line('  ' + l, 'text'))
    })
    if (i < paragraphs.length - 1) lines.push(blank())
  })
  lines.push(blank())
  return lines
}

export function formatEducation(education) {
  if (!education?.length) return [line('No education records found.', 'error')]
  const lines = [blank()]
  education.forEach(edu => {
    const dates = `${formatDate(edu.start_date)} — ${formatDate(edu.end_date)}`
    const titleLine = `┌─ ${edu.institution?.toUpperCase()} `
    const borderLen = Math.max(60, titleLine.length + dates.length + 4)
    lines.push(line(titleLine + '─'.repeat(Math.max(2, borderLen - titleLine.length - dates.length - 2)) + ' ' + dates, 'separator'))
    lines.push(line(`│  ${edu.degree} · ${edu.field_of_study}${edu.gpa ? `  ·  GPA ${edu.gpa} / 4.0` : ''}`, 'text'))
    if (edu.coursework?.length) {
      lines.push(line('│', 'separator'))
      const chunks = []
      let row = []
      edu.coursework.forEach(c => {
        row.push(c)
        if (row.join(' · ').length > 52) { chunks.push(row.join(' · ')); row = [] }
      })
      if (row.length) chunks.push(row.join(' · '))
      lines.push(line(`│  coursework ─── ${chunks[0] || ''}`, 'dim'))
      chunks.slice(1).forEach(c => lines.push(line(`│               ${c}`, 'dim')))
    }
    if (edu.extracurriculars?.length) {
      lines.push(line('│', 'separator'))
      lines.push(line('│  activities ───', 'dim'))
      edu.extracurriculars.forEach(e => lines.push(line(`│    > ${e}`, 'dim')))
    }
    lines.push(line('└' + '─'.repeat(62), 'separator'))
    lines.push(blank())
  })
  return lines
}

export function formatExperience(experience) {
  if (!experience?.length) return [line('No experience records found.', 'error')]
  const lines = [blank()]
  experience.forEach(job => {
    const dates = `${formatDate(job.start_date)} — ${formatDate(job.end_date)}`
    const header = `┌─ ${job.company?.toUpperCase()} `
    const fill = '─'.repeat(Math.max(2, 56 - header.length - dates.length)) + ' '
    lines.push(line(header + fill + dates, 'separator'))
    lines.push(line(`│  ${job.title}${job.location ? ' · ' + job.location : ''}`, 'text'))
    if (job.responsibilities?.length) {
      lines.push(line('│', 'separator'))
      job.responsibilities.forEach(r => {
        lines.push(line(`│  > ${r}`, 'dim'))
      })
    }
    if (job.achievements?.length) {
      lines.push(line('│', 'separator'))
      job.achievements.forEach(a => {
        lines.push(line(`│  + ${a}`, 'text'))
      })
    }
    const techs = job.technologies || job.tools
    if (techs?.length) {
      lines.push(line('│', 'separator'))
      lines.push(line(`│  stack ─── ${techs.join(' · ')}`, 'dim'))
    }
    lines.push(line('└' + '─'.repeat(62), 'separator'))
    lines.push(blank())
  })
  return lines
}

export function formatProjects(projects) {
  if (!projects?.length) return [line('No projects found.', 'error')]
  const lines = [blank()]
  projects.forEach(proj => {
    const dates = proj.start_date ? `${formatDate(proj.start_date)} — ${formatDate(proj.end_date)}` : ''
    const header = `┌─ ${proj.name?.toUpperCase()} `
    const fill = dates ? '─'.repeat(Math.max(2, 58 - header.length - dates.length)) + ' ' : '─'.repeat(Math.max(2, 60 - header.length))
    lines.push(line(header + fill + dates, 'separator'))
    if (proj.role) lines.push(line(`│  ${proj.role}`, 'dim'))
    if (proj.description) {
      lines.push(line('│', 'separator'))
      wordWrap(proj.description, 58).forEach(l => lines.push(line(`│  ${l}`, 'text')))
    }
    if (proj.achievements?.length) {
      lines.push(line('│', 'separator'))
      proj.achievements.forEach(a => lines.push(line(`│  + ${a}`, 'text')))
    }
    if (proj.technologies?.length) {
      lines.push(line('│', 'separator'))
      lines.push({ type: 'code-line', text: `│  stack ─── ${proj.technologies.join(' · ')}` })
    }
    const links = []
    if (proj.live_demo) links.push({ label: 'demo', url: proj.live_demo })
    if (proj.repository) links.push({ label: 'repo', url: proj.repository })
    if (links.length) {
      lines.push(line('│', 'separator'))
      links.forEach(l => lines.push({ type: 'link-line', label: l.label, url: l.url }))
    }
    lines.push(line('└' + '─'.repeat(62), 'separator'))
    lines.push(blank())
  })
  return lines
}

export function formatHobbies(hobbies) {
  if (!hobbies?.length) return [line('No hobbies found. Concerning.', 'warning')]
  const lines = [blank()]
  hobbies.forEach(h => {
    lines.push(line(`  ${h.name?.toUpperCase()}`, 'primary'))
    lines.push(line('  ' + '─'.repeat(40), 'separator'))
    wordWrap(h.description || '', 60).forEach(l => lines.push(line(`  ${l}`, 'text')))
    lines.push(blank())
  })
  return lines
}

export function formatContact(contact) {
  if (!contact?.length) return [line('No contact info found.', 'error')]
  const lines = [blank()]
  contact.forEach(item => {
    const key = padRight((item.name || '') + ' ', 12)
    const isUrl = String(item.value).startsWith('http')
    const isEmail = String(item.value).includes('@') && !String(item.value).startsWith('http')
    const isPhone = (item.name || '').toLowerCase() === 'phone'
    let href = null
    if (isUrl) href = item.value
    else if (isEmail) href = `mailto:${item.value}`
    else if (isPhone) href = `tel:${String(item.value).replace(/\s/g,'')}`
    lines.push({ type: 'contact-row', key: `  ${key}──  `, value: item.value, href })
  })
  lines.push(blank())
  return lines
}

// ─────────────────────────────────────────────────────────────────────────────
// COMMAND EXECUTOR
// Returns: { lines, action, newCwd? }
// context: { portfolioData, commandHistory, cwd, sshMode, godMode, filesystem }
// ─────────────────────────────────────────────────────────────────────────────

import { executeSshCommand } from './sshCommands'
import { resolvePath, listDir, readFile, getAbsPath } from './filesystem'

export function executeCommand(input, context) {
  const { portfolioData, commandHistory, cwd, sshMode, godMode, filesystem } = context

  // Route SSH mode to separate command set
  if (sshMode) {
    return executeSshCommand(input, context)
  }

  const raw = input.trim()
  const lower = raw.toLowerCase()
  const args = raw.split(/\s+/).slice(1).join(' ')

  if (!raw) return { lines: [] }

  // ── Navigation / section commands ──────────────────────────────────────
  if (lower === 'whoami' || lower === 'cat about.txt' || lower === 'cat about') {
    return { lines: formatAbout(portfolioData?.About_Me), action: '__scroll:about' }
  }
  if (lower === 'cat education.json' || lower === 'cat education') {
    return { lines: formatEducation(portfolioData?.Education), action: '__scroll:education' }
  }
  if (lower === 'cat experience.json' || lower === 'cat experience') {
    return { lines: formatExperience(portfolioData?.Professional_Experience), action: '__scroll:experience' }
  }
  if (lower === 'cat projects.json' || lower === 'cat projects') {
    return { lines: formatProjects(portfolioData?.Personal_Projects), action: '__scroll:projects' }
  }
  if (lower === 'cat hobbies.txt' || lower === 'cat hobbies') {
    return { lines: formatHobbies(portfolioData?.Hobbies), action: '__scroll:hobbies' }
  }
  if (lower === 'cat contact.txt' || lower === 'cat contact') {
    return { lines: formatContact(portfolioData?.contact), action: '__scroll:contact' }
  }

  // ── Filesystem commands ────────────────────────────────────────────────
  if (lower === 'pwd') {
    return { lines: [blank(), line(`  ${cwd}`, 'text'), blank()] }
  }

  if (lower === 'ls' || lower === 'ls -la' || lower === 'ls -l' || lower === 'ls -a' || lower === 'dir') {
    if (filesystem) {
      const node = resolvePath(filesystem, cwd, '.')
      if (node && node.type === 'dir') {
        return { lines: listDir(node) }
      }
    }
    // Fallback if no filesystem
    return { lines: [
      blank(),
      line('total 6', 'dim'),
      line('drwxr-xr-x  about.txt', 'text'),
      line('drwxr-xr-x  education.json', 'text'),
      line('drwxr-xr-x  experience.json', 'text'),
      line('drwxr-xr-x  projects.json', 'text'),
      line('drwxr-xr-x  hobbies.txt', 'text'),
      line('drwxr-xr-x  contact.txt', 'text'),
      blank(),
    ]}
  }

  if (lower.startsWith('ls ')) {
    const target = args.trim()
    if (filesystem) {
      const node = resolvePath(filesystem, cwd, target)
      if (!node) return { lines: [blank(), line(`ls: cannot access '${target}': No such file or directory`, 'error'), blank()] }
      if (node.type === 'dir') return { lines: listDir(node) }
      return { lines: [blank(), line(node.name, 'text'), blank()] }
    }
    return { lines: [blank(), line(`ls: cannot access '${target}': No such file or directory`, 'error'), blank()] }
  }

  // cd navigation
  if (lower === 'cd' || lower === 'cd ~' || lower === 'cd /') {
    return { lines: [], newCwd: '~' }
  }

  if (lower.startsWith('cd ')) {
    const target = lower.slice(3).trim()
    if (filesystem) {
      const node = resolvePath(filesystem, cwd, target)
      if (!node) {
        return { lines: [blank(), line(`cd: ${args}: No such file or directory`, 'error'), blank()] }
      }
      if (node.type !== 'dir') {
        return { lines: [blank(), line(`cd: ${args}: Not a directory`, 'error'), blank()] }
      }
      const newPath = getAbsPath(cwd, target, filesystem)
      // Also scroll if navigating to a section at top level
      const sectionMap = { about: 'about', education: 'education', experience: 'experience', projects: 'projects', hobbies: 'hobbies', contact: 'contact' }
      const action = sectionMap[target] ? `__scroll:${target}` : undefined
      return { lines: [], newCwd: newPath, action }
    }
    // Fallback: section-based navigation
    const sectionMap = { about: 'about', education: 'education', experience: 'experience', projects: 'projects', hobbies: 'hobbies', contact: 'contact' }
    if (sectionMap[target]) {
      return { lines: [blank(), line(`Navigating to ${target}...`, 'dim'), blank()], action: `__scroll:${target}` }
    }
    return { lines: [blank(), line(`cd: ${args}: No such directory (try: about, education, experience, projects, hobbies, contact)`, 'error'), blank()] }
  }

  // cat with filesystem
  if (lower.startsWith('cat ') && filesystem) {
    const target = args.trim()
    // Skip known section shortcuts handled above
    const sectionFiles = ['about.txt', 'about', 'education.json', 'education', 'experience.json', 'experience', 'projects.json', 'projects', 'hobbies.txt', 'hobbies', 'contact.txt', 'contact']
    if (!sectionFiles.includes(target.toLowerCase())) {
      const node = resolvePath(filesystem, cwd, target)
      if (!node) {
        return { lines: [blank(), line(`cat: ${target}: No such file or directory`, 'error'), blank()] }
      }
      if (node.type === 'dir') {
        return { lines: [blank(), line(`cat: ${target}: Is a directory`, 'error'), blank()] }
      }
      return { lines: readFile(node) }
    }
  }

  // ── Utilities ──────────────────────────────────────────────────────────
  if (lower === 'clear') return { lines: [], action: '__clear__' }
  if (lower === 'help' || lower === '?') return { lines: HELP_OUTPUT }
  if (lower === 'neofetch') return { lines: NEOFETCH_OUTPUT }
  if (lower === 'git log' || lower === 'git log --oneline') return { lines: GIT_LOG_OUTPUT }
  if (lower === 'skills') return { lines: SKILLS_OUTPUT }
  if (lower === 'man jack' || lower === 'man') return { lines: MAN_OUTPUT }
  if (lower === 'ping jack' || lower === 'ping') return { lines: PING_OUTPUT }
  if (lower === 'uname -a' || lower === 'uname') return { lines: UNAME_OUTPUT }
  if (lower === 'ps aux' || lower === 'ps') return { lines: PS_OUTPUT }
  if (lower === 'exit' || lower === 'quit' || lower === 'logout') return { lines: EXIT_OUTPUT }
  if (lower === 'matrix') return { lines: [blank(), line('Initiating matrix...', 'primary'), blank()], action: '__matrix__' }
  if (lower === 'hack') return { lines: [], action: '__hack__' }
  if (lower === 'htop' || lower === 'top') return { lines: [], action: '__htop__' }

  // vim / vi
  if (lower === 'vim' || lower === 'vi' || lower.startsWith('vim ') || lower.startsWith('vi ')) {
    const filename = args || 'untitled.txt'
    return { lines: [], action: `__vim__:${filename}` }
  }

  // ssh
  if (lower.startsWith('ssh ')) {
    return { lines: [], action: '__ssh__' }
  }

  if (lower === 'sudo hire-me' || lower === 'hire-me') return { lines: [], action: '__hire-me__' }

  if (lower.startsWith('theme ')) {
    const t = args.trim()
    const valid = ['green', 'amber', 'cyan', 'red', 'white', 'crt']
    if (valid.includes(t)) {
      return { lines: [blank(), line(`Theme changed to: ${t}`, 'success'), blank()], action: `__theme:${t}` }
    }
    return { lines: [blank(), line(`Unknown theme. Available: ${valid.join(', ')}`, 'error'), blank()] }
  }

  if (lower === 'history') {
    const hist = commandHistory.slice(-20)
    if (!hist.length) return { lines: [blank(), line('No command history yet.', 'dim'), blank()] }
    return { lines: [blank(), ...hist.map((cmd, i) => line(`  ${String(i+1).padStart(3)}  ${cmd}`, 'dim')), blank()] }
  }

  if (lower.startsWith('fortune')) {
    const f = FORTUNES[Math.floor(Math.random() * FORTUNES.length)]
    return { lines: [blank(), line('  ' + f, 'text'), blank()] }
  }

  if (lower.startsWith('cowsay')) {
    return { lines: cowsay(args || 'Hire me!') }
  }

  if (lower === 'rm -rf /' || lower === 'rm -rf' || lower === 'sudo rm -rf /') {
    return { lines: RM_OUTPUT }
  }

  // classified (god mode only)
  if (lower === 'classified') {
    if (!godMode) {
      return { lines: [blank(), line('Access denied: insufficient clearance.', 'error'), line('Try harder.', 'dim'), blank()] }
    }
    return { lines: CLASSIFIED_OUTPUT }
  }

  if (lower === 'sudo' || lower.startsWith('sudo ')) {
    if (!lower.includes('hire-me') && !lower.includes('rm')) {
      return { lines: [blank(), line(`[sudo] password for jack: `, 'text'), line('Sorry, try again.', 'error'), line('Sorry, try again.', 'error'), line('sudo: 3 incorrect password attempts', 'error'), blank()] }
    }
  }

  // Unknown command
  return { lines: [blank(), line(`command not found: ${raw}`, 'error'), line(`Type 'help' to see available commands.`, 'dim'), blank()] }
}

export {
  NEOFETCH_ASCII,
  FORTUNES,
}
