export default function AboutSection({ data }) {
  const paragraphs = (data || '').split(/\n\n+/).filter(Boolean)

  return (
    <div>
      <div className="card-title">Jack Quimby</div>
      <div className="section-body">
        {paragraphs.map((p, i) => (
          <p key={i} style={{ marginBottom: i < paragraphs.length - 1 ? '1rem' : 0 }}>
            {p.replace(/\n/g, ' ').trim()}
          </p>
        ))}
      </div>
    </div>
  )
}
