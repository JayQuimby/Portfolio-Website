export default function HobbiesSection({ data }) {
  const items = data || []

  return (
    <div>
      <div className="card-title">Interests</div>
      {items.map((h, i) => (
        <div key={i} className="section-item">
          <div className="item-title" style={{ textTransform: 'capitalize', marginBottom: '0.4rem' }}>
            {h.name}
          </div>
          <div className="section-body">{h.description}</div>
        </div>
      ))}
    </div>
  )
}
