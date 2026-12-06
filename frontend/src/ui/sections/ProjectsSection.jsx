function formatDate(str) {
  if (!str) return ''
  if (str.toLowerCase() === 'present' || str.toLowerCase() === 'current') return 'Present'
  const [year, month] = str.split('-')
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  return month ? `${months[parseInt(month, 10) - 1]} ${year}` : year
}

export default function ProjectsSection({ data }) {
  const items = data || []

  return (
    <div>
      <div className="card-title">Projects</div>
      {items.map((proj, i) => (
        <div key={i} className="section-item">
          <div className="item-header">
            <div className="item-title">{proj.name}</div>
            {proj.start_date && (
              <div className="item-date">
                {formatDate(proj.start_date)} – {formatDate(proj.end_date)}
              </div>
            )}
          </div>
          {proj.role && <div className="item-subtitle">{proj.role}</div>}
          {proj.description && (
            <div className="section-body" style={{ marginBottom: '0.5rem', fontSize: '0.75rem' }}>
              {proj.description}
            </div>
          )}
          {proj.achievements?.length > 0 && (
            <ul className="bullet-list">
              {proj.achievements.map((a, j) => <li key={j}>{a}</li>)}
            </ul>
          )}
          {proj.technologies?.length > 0 && (
            <div className="tag-list">
              {proj.technologies.map((t, j) => <span key={j} className="tag">{t}</span>)}
            </div>
          )}
          <div>
            {proj.live_demo && (
              <a className="item-link" href={proj.live_demo} target="_blank" rel="noreferrer">
                ↗ live demo
              </a>
            )}
            {proj.repository && (
              <a className="item-link" href={proj.repository} target="_blank" rel="noreferrer">
                ↗ repository
              </a>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
