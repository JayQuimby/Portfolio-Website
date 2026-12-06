function getHref(name, value) {
  if (!value) return null
  if (value.startsWith('http')) return value
  if (value.includes('@')) return `mailto:${value}`
  if (name?.toLowerCase() === 'phone') return `tel:${value.replace(/\s/g,'')}`
  return null
}

export default function ContactSection({ data }) {
  const items = data || []

  return (
    <div>
      <div className="card-title">Contact</div>
      {items.map((item, i) => {
        const href = getHref(item.name, item.value)
        return (
          <div key={i} className="contact-row">
            <div className="contact-label">{item.name}</div>
            <div className="contact-value">
              {href ? (
                <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                  {item.value}
                </a>
              ) : item.value}
            </div>
          </div>
        )
      })}
    </div>
  )
}
