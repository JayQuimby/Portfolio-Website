const KEYWORDS = /\b(const|let|var|function|return|import|export|from|class|if|else|for|while|async|await|new|this|true|false|null|undefined|try|catch|throw|typeof|instanceof|default|switch|case|break|continue|do|in|of|yield|void|delete|with|static|extends|super|implements|interface|enum|type|public|private|protected|readonly|abstract|declare|module|namespace|require)\b/g

const STRING_RE = /(["'`])(?:(?!\1|\\).|\\.)*?\1/g
const COMMENT_RE = /(\/\/.*$|\/\*[\s\S]*?\*\/|#\s.*$)/gm
const NUMBER_RE = /\b(\d+\.?\d*)\b/g

function tokenize(text) {
  const tokens = []
  let remaining = text

  // First extract comments (highest priority)
  const commentRanges = []
  let m
  const commentRe = new RegExp(COMMENT_RE.source, 'gm')
  while ((m = commentRe.exec(text)) !== null) {
    commentRanges.push({ start: m.index, end: m.index + m[0].length, text: m[0], type: 'comment' })
  }

  // Then strings
  const stringRanges = []
  const stringRe = new RegExp(STRING_RE.source, 'g')
  while ((m = stringRe.exec(text)) !== null) {
    const inComment = commentRanges.some(c => m.index >= c.start && m.index < c.end)
    if (!inComment) {
      stringRanges.push({ start: m.index, end: m.index + m[0].length, text: m[0], type: 'string' })
    }
  }

  // Merge all special ranges
  const allRanges = [...commentRanges, ...stringRanges].sort((a, b) => a.start - b.start)

  // Build token list
  let pos = 0
  for (const range of allRanges) {
    if (range.start > pos) {
      // Process plain text between ranges for keywords and numbers
      tokens.push(...tokenizePlain(text.slice(pos, range.start)))
    }
    tokens.push({ text: range.text, type: range.type })
    pos = range.end
  }
  if (pos < text.length) {
    tokens.push(...tokenizePlain(text.slice(pos)))
  }

  return tokens
}

function tokenizePlain(text) {
  if (!text) return []
  const tokens = []
  // Split on keywords and numbers, preserving order
  const combined = new RegExp(`(${KEYWORDS.source}|${NUMBER_RE.source})`, 'g')
  let lastIndex = 0
  let m
  const re = new RegExp(combined.source, 'g')
  while ((m = re.exec(text)) !== null) {
    if (m.index > lastIndex) {
      tokens.push({ text: text.slice(lastIndex, m.index), type: 'plain' })
    }
    const isKeyword = new RegExp(`^${KEYWORDS.source}$`).test(m[0])
    tokens.push({ text: m[0], type: isKeyword ? 'keyword' : 'number' })
    lastIndex = m.index + m[0].length
  }
  if (lastIndex < text.length) {
    tokens.push({ text: text.slice(lastIndex), type: 'plain' })
  }
  return tokens
}

const STYLE_MAP = {
  keyword: { color: 'var(--primary)' },
  string: { color: '#ce9178' },
  comment: { color: 'var(--text-dim)', fontStyle: 'italic' },
  number: { color: '#b5cea8' },
  plain: { color: 'var(--text)' },
}

export default function CodeLine({ text }) {
  const tokens = tokenize(text || '')

  return (
    <div className="t-line text" style={{ whiteSpace: 'pre-wrap' }}>
      {tokens.map((tok, i) => (
        <span key={i} style={STYLE_MAP[tok.type] || STYLE_MAP.plain}>{tok.text}</span>
      ))}
    </div>
  )
}
