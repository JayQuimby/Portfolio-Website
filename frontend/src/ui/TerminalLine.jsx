import ProgressBar from './ProgressBar'
import CodeLine from './CodeLine'

export default function TerminalLine({ entry }) {
  const { text, type } = entry

  if (type === 'blank') return <div className="t-line blank" />
  if (type === 'separator') return <div className="t-line separator">{text}</div>

  if (type === 'progress-bar') {
    return <ProgressBar label={entry.label} target={entry.target} level={entry.level} delay={entry.delay || 0} />
  }

  if (type === 'code-line') {
    return <CodeLine text={text} />
  }

  if (type === 'link-line') {
    return (
      <div className="t-line text">
        <span style={{ color: 'var(--text-dim)' }}>│  {entry.label} ─────── </span>
        <a href={entry.url} target="_blank" rel="noreferrer" className="section-box-link">
          {entry.url}
        </a>
      </div>
    )
  }

  if (type === 'contact-row') {
    return (
      <div className="t-line text">
        <span style={{ color: 'var(--text-dim)' }}>{entry.key}</span>
        {entry.href ? (
          <a href={entry.href} target={entry.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
            {entry.value}
          </a>
        ) : (
          <span>{entry.value}</span>
        )}
      </div>
    )
  }

  if (type === 'help-table') {
    return (
      <div>
        {entry.rows.map(([cmd, desc], i) => (
          <div key={i} className="t-line help-row" style={{ display: 'flex' }}>
            <span className="help-cmd" style={{ color: 'var(--primary)', minWidth: '24ch' }}>{cmd}</span>
            <span className="help-desc" style={{ color: 'var(--text-dim)' }}>{desc}</span>
          </div>
        ))}
      </div>
    )
  }

  if (type === 'neofetch') {
    return (
      <div className="neofetch-container">
        <pre className="neofetch-ascii">{entry.ascii}</pre>
        <div className="neofetch-info">
          {entry.info.map(([k, v], i) => (
            <div key={i} className="t-line text">
              <span className="neofetch-key" style={{ color: 'var(--primary)', minWidth: '14ch', display: 'inline-block' }}>{k}</span>
              <span className="neofetch-val">: {v}</span>
            </div>
          ))}
        </div>
      </div>
    )
  }

  const classMap = {
    primary: 't-line primary',
    dim: 't-line dim',
    text: 't-line text',
    error: 't-line error',
    success: 't-line success',
    warning: 't-line warning',
  }

  return <div className={classMap[type] || 't-line text'}>{text}</div>
}
