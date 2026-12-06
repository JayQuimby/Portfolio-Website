function formatDate(str) {
  if (!str || str === 'Present') return str || ''
  const [year, month] = str.split('-')
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  return month ? `${months[parseInt(month, 10) - 1]} ${year}` : year
}

export default function ExperienceSection({ data }) {
  const items = data || []

  return (
    <div>
      <div className="card-title">Experience</div>
      {items.map((job, i) => (
        <div key={i} className="section-item">
          <div className="item-header">
            <div className="item-title">{job.company}</div>
            <div className="item-date">
              {formatDate(job.start_date)} – {formatDate(job.end_date)}
            </div>
          </div>
          <div className="item-subtitle">
            {job.title}{job.location ? ` · ${job.location}` : ''}
          </div>
          {job.responsibilities?.length > 0 && (
            <ul className="bullet-list">
              {job.responsibilities.map((r, j) => <li key={j}>{r}</li>)}
            </ul>
          )}
          {job.achievements?.length > 0 && (
            <ul className="bullet-list" style={{ marginTop: '0.5rem' }}>
              {job.achievements.map((a, j) => <li key={j}>{a}</li>)}
            </ul>
          )}
          {(job.technologies || job.tools)?.length > 0 && (
            <div className="tag-list">
              {(job.technologies || job.tools).map((t, j) => (
                <span key={j} className="tag">{t}</span>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
