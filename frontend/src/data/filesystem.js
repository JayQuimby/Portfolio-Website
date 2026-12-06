const line = (text, type = 'text') => ({ text, type })
const blank = () => ({ text: '', type: 'blank' })

/**
 * Build an in-memory filesystem tree from portfolio data.
 * Each node: { name, type: 'file'|'dir', children?: {}, content?: () => lines[] }
 */
export function buildFilesystem(data) {
  if (!data) return makeRoot()

  const root = makeRoot()
  const home = root.children['~']

  // about.txt
  home.children['about.txt'] = {
    name: 'about.txt',
    type: 'file',
    content: () => {
      const text = data.About_Me || 'No data.'
      return [blank(), ...text.split(/\n/).map(l => line('  ' + l, 'text')), blank()]
    },
  }

  // education/
  const eduDir = { name: 'education', type: 'dir', children: {} }
  ;(data.Education || []).forEach(edu => {
    const slug = (edu.institution || 'school').toLowerCase().replace(/[^a-z0-9]+/g, '-')
    eduDir.children[`${slug}.json`] = {
      name: `${slug}.json`,
      type: 'file',
      content: () => formatJsonFile(edu),
    }
  })
  home.children['education'] = eduDir

  // experience/
  const expDir = { name: 'experience', type: 'dir', children: {} }
  ;(data.Professional_Experience || []).forEach(job => {
    const slug = (job.company || 'company').toLowerCase().replace(/[^a-z0-9]+/g, '-')
    expDir.children[`${slug}.json`] = {
      name: `${slug}.json`,
      type: 'file',
      content: () => formatJsonFile(job),
    }
  })
  home.children['experience'] = expDir

  // projects/
  const projDir = { name: 'projects', type: 'dir', children: {} }
  ;(data.Personal_Projects || []).forEach(proj => {
    const slug = (proj.name || 'project').toLowerCase().replace(/[^a-z0-9]+/g, '-')
    const projSubDir = { name: slug, type: 'dir', children: {} }
    projSubDir.children['README.md'] = {
      name: 'README.md',
      type: 'file',
      content: () => {
        const lines = [blank(), line(`  # ${proj.name}`, 'primary')]
        if (proj.role) lines.push(line(`  ${proj.role}`, 'dim'))
        if (proj.description) {
          lines.push(blank())
          proj.description.match(/.{1,60}/g)?.forEach(l => lines.push(line(`  ${l.trim()}`, 'text')))
        }
        if (proj.achievements?.length) {
          lines.push(blank())
          proj.achievements.forEach(a => lines.push(line(`  + ${a}`, 'text')))
        }
        lines.push(blank())
        return lines
      },
    }
    if (proj.technologies?.length) {
      projSubDir.children['stack.txt'] = {
        name: 'stack.txt',
        type: 'file',
        content: () => [blank(), ...proj.technologies.map(t => line(`  ${t}`, 'text')), blank()],
      }
    }
    projDir.children[slug] = projSubDir
  })
  home.children['projects'] = projDir

  // hobbies.txt
  home.children['hobbies.txt'] = {
    name: 'hobbies.txt',
    type: 'file',
    content: () => {
      const lines = [blank()]
      ;(data.Hobbies || []).forEach(h => {
        lines.push(line(`  ${h.name?.toUpperCase()}`, 'primary'))
        if (h.description) {
          h.description.match(/.{1,60}/g)?.forEach(l => lines.push(line(`  ${l.trim()}`, 'text')))
        }
        lines.push(blank())
      })
      return lines
    },
  }

  // contact.txt
  home.children['contact.txt'] = {
    name: 'contact.txt',
    type: 'file',
    content: () => {
      const lines = [blank()]
      ;(data.contact || []).forEach(item => {
        lines.push(line(`  ${(item.name || '').padEnd(12)} ${item.value}`, 'text'))
      })
      lines.push(blank())
      return lines
    },
  }

  // .secrets
  home.children['.secrets'] = {
    name: '.secrets',
    type: 'file',
    content: () => [
      blank(),
      line('  ┌──────────────────────────────────────────────┐', 'warning'),
      line('  │  YOU FOUND THE SECRET FILE!                   │', 'warning'),
      line('  ├──────────────────────────────────────────────┤', 'warning'),
      line('  │                                              │', 'dim'),
      line('  │  - Favorite debugger: console.log             │', 'text'),
      line('  │  - Times said "it works on my machine": 847  │', 'text'),
      line('  │  - Tabs vs spaces: tabs (fight me)           │', 'text'),
      line('  │  - Secret talent: can exit vim                │', 'text'),
      line('  │  - Coffee consumed (cups): ∞                 │', 'text'),
      line('  │  - Merge conflicts resolved: all of them     │', 'text'),
      line('  │  - Stack Overflow reputation: lurker          │', 'dim'),
      line('  │                                              │', 'dim'),
      line('  └──────────────────────────────────────────────┘', 'warning'),
      blank(),
    ],
  }

  // resume.pdf
  home.children['resume.pdf'] = {
    name: 'resume.pdf',
    type: 'file',
    content: () => [
      blank(),
      line('  resume.pdf: binary file, cannot display in terminal', 'dim'),
      line('  Use: xdg-open resume.pdf', 'dim'),
      blank(),
    ],
  }

  return root
}

function makeRoot() {
  return {
    name: '/',
    type: 'dir',
    children: {
      '~': { name: '~', type: 'dir', children: {} },
    },
  }
}

function formatJsonFile(obj) {
  const lines = [blank()]
  const jsonStr = JSON.stringify(obj, null, 2)
  jsonStr.split('\n').forEach(l => {
    lines.push({ type: 'code-line', text: '  ' + l })
  })
  lines.push(blank())
  return lines
}

/**
 * Resolve a path relative to cwd. Returns the filesystem node or null.
 */
export function resolvePath(root, cwd, path) {
  const parts = normalizePath(cwd, path)
  let node = root.children['~']
  if (!node) return null

  for (const part of parts) {
    if (!node || node.type !== 'dir') return null
    if (part === '..') {
      // Can't go above ~
      continue
    }
    node = node.children?.[part]
    if (!node) return null
  }
  return node
}

/**
 * Get absolute path string after resolving.
 */
export function getAbsPath(cwd, path, root) {
  const parts = normalizePath(cwd, path)
  if (parts.length === 0) return '~'
  return '~/' + parts.join('/')
}

/**
 * Normalize a path into an array of segments relative to ~.
 */
function normalizePath(cwd, path) {
  let segments
  if (path.startsWith('~') || path.startsWith('/')) {
    // Absolute
    segments = path.replace(/^~\/?/, '').replace(/^\//, '').split('/').filter(Boolean)
  } else {
    // Relative to cwd
    const cwdParts = cwd.replace(/^~\/?/, '').split('/').filter(Boolean)
    const pathParts = path.split('/').filter(Boolean)
    segments = [...cwdParts, ...pathParts]
  }

  // Resolve . and ..
  const resolved = []
  for (const s of segments) {
    if (s === '.') continue
    if (s === '..') { resolved.pop(); continue }
    resolved.push(s)
  }
  return resolved
}

/**
 * List directory contents formatted as terminal lines.
 */
export function listDir(node) {
  if (!node || node.type !== 'dir') return [line('Not a directory', 'error')]

  const entries = Object.keys(node.children).sort((a, b) => {
    // Dirs first, then files
    const aDir = node.children[a].type === 'dir' ? 0 : 1
    const bDir = node.children[b].type === 'dir' ? 0 : 1
    if (aDir !== bDir) return aDir - bDir
    return a.localeCompare(b)
  })

  const lines = [blank(), line(`total ${entries.length}`, 'dim')]
  entries.forEach(name => {
    const child = node.children[name]
    const isDir = child.type === 'dir'
    const perms = isDir ? 'drwxr-xr-x' : '-rw-r--r--'
    const display = isDir ? `${name}/` : name
    const type = isDir ? 'primary' : (name.startsWith('.') ? 'dim' : 'text')
    lines.push(line(`${perms}  ${display}`, type))
  })
  lines.push(blank())
  return lines
}

/**
 * Read file contents.
 */
export function readFile(node) {
  if (!node || node.type !== 'file') return [line('Not a file', 'error')]
  if (typeof node.content === 'function') return node.content()
  return [blank(), line(String(node.content || ''), 'text'), blank()]
}
