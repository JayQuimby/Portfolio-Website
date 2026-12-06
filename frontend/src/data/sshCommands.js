const line = (text, type = 'text') => ({ text, type })
const blank = () => ({ text: '', type: 'blank' })

const SSH_HELP = [
  blank(),
  line('Available commands on remote server:', 'primary'),
  blank(),
  { text: '', type: 'help-table', rows: [
    ['ls',        'List files'],
    ['cat [file]','Read a file'],
    ['whoami',    'Current user'],
    ['hostname',  'Server hostname'],
    ['uptime',    'Server uptime'],
    ['uname',     'System info'],
    ['pwd',       'Working directory'],
    ['help',      'Show this help'],
    ['exit',      'Disconnect'],
  ]},
  blank(),
]

const SSH_FILES = {
  'welcome.txt': [
    blank(),
    line('  ╔════════════════════════════════════════════╗', 'primary'),
    line('  ║  Welcome to quimbits.com remote server     ║', 'primary'),
    line('  ║  Authorized personnel only.                ║', 'primary'),
    line('  ╚════════════════════════════════════════════╝', 'primary'),
    blank(),
    line('  This server hosts Jack Quimby\'s portfolio', 'text'),
    line('  infrastructure and various side projects.', 'text'),
    blank(),
  ],
  'status.log': [
    blank(),
    line('  [2024-03-18 09:14:22] Portfolio deployed successfully', 'success'),
    line('  [2024-03-18 09:14:20] Docker containers healthy (3/3)', 'success'),
    line('  [2024-03-18 09:14:18] SSL certificate valid (expires 2025-01-15)', 'text'),
    line('  [2024-03-18 08:00:00] Daily backup completed', 'dim'),
    line('  [2024-03-17 23:59:59] Intrusion detection: 0 threats', 'success'),
    line('  [2024-03-17 14:22:11] ML model checkpoint saved', 'text'),
    line('  [2024-03-17 08:00:00] Daily backup completed', 'dim'),
    blank(),
  ],
  'motd': [
    blank(),
    line('  "The server is always running. Just like Jack\'s', 'dim'),
    line('   coffee machine." — /etc/motd', 'dim'),
    blank(),
  ],
  '.ssh_config': [
    blank(),
    line('  Host portfolio', 'text'),
    line('    HostName quimbits.com', 'text'),
    line('    User jack', 'text'),
    line('    Port 22', 'text'),
    line('    IdentityFile ~/.ssh/id_ed25519', 'text'),
    line('    ForwardAgent yes', 'text'),
    line('    ServerAliveInterval 60', 'text'),
    blank(),
  ],
}

const SSH_LS = [
  blank(),
  line('total 4', 'dim'),
  line('-rw-r--r--  welcome.txt', 'text'),
  line('-rw-r--r--  status.log', 'text'),
  line('-rw-r--r--  motd', 'text'),
  line('-rw-------  .ssh_config', 'dim'),
  blank(),
]

export function executeSshCommand(input, context) {
  const raw = input.trim()
  const lower = raw.toLowerCase()
  const args = raw.split(/\s+/).slice(1).join(' ')

  if (!raw) return { lines: [] }

  if (lower === 'exit' || lower === 'logout' || lower === 'quit') {
    return { lines: [], action: '__ssh-exit__' }
  }

  if (lower === 'help' || lower === '?') return { lines: SSH_HELP }
  if (lower === 'ls' || lower === 'ls -la') return { lines: SSH_LS }
  if (lower === 'pwd') return { lines: [blank(), line('  /home/jack', 'text'), blank()] }
  if (lower === 'whoami') return { lines: [blank(), line('  jack', 'text'), blank()] }
  if (lower === 'hostname') return { lines: [blank(), line('  quimbits.com', 'text'), blank()] }
  if (lower === 'uname' || lower === 'uname -a') {
    return { lines: [blank(), line('  Linux quimbits 5.15.0-91-generic #101-Ubuntu SMP x86_64 GNU/Linux', 'text'), blank()] }
  }
  if (lower === 'uptime') {
    const days = Math.floor(Math.random() * 200) + 100
    return { lines: [blank(), line(`  up ${days} days, 14:22, 1 user, load average: 0.42, 0.31, 0.28`, 'text'), blank()] }
  }

  if (lower.startsWith('cat ')) {
    const file = args.trim()
    if (SSH_FILES[file]) return { lines: SSH_FILES[file] }
    return { lines: [blank(), line(`cat: ${file}: No such file or directory`, 'error'), blank()] }
  }

  if (lower === 'clear') return { lines: [], action: '__clear__' }

  return { lines: [blank(), line(`-bash: ${raw}: command not found`, 'error'), blank()] }
}
