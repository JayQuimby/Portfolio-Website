function formatDate(str) {
  if (!str) return ''
  const [year, month] = str.split('-')
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  return month ? `${months[parseInt(month, 10) - 1]} ${year}` : year
}

export default function EducationSection({ data }) {
  const items = data || []

  return (
    <div>
      <div className="card-title">Education</div>
      {items.map((edu, i) => (
        <div key={i} className="section-item">
          <div className="item-header">
            <div className="item-title">{edu.institution}</div>
            <div className="item-date">
              {formatDate(edu.start_date)} – {formatDate(edu.end_date)}
            </div>
          </div>
          <div className="item-subtitle">
            {edu.degree}{edu.field_of_study ? ` · ${edu.field_of_study}` : ''}
            {edu.gpa ? ` · GPA ${edu.gpa}` : ''}
          </div>
          {edu.coursework?.length > 0 && (
            <div className="tag-list">
              {edu.coursework.map((c, j) => (
                <span key={j} className="tag">{c}</span>
              ))}
            </div>
          )}
          {edu.extracurriculars?.length > 0 && (
            <ul className="bullet-list" style={{ marginTop: '0.6rem' }}>
              {edu.extracurriculars.map((e, j) => (
                <li key={j}>{e}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  )
}
