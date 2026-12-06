import STOPS from '../data/stops.config'
import '../styles/nav.css'

export default function NavDots({ activeStop, onNavigate }) {
  return (
    <nav className="nav-rail" aria-label="Portfolio sections">
      {STOPS.map((stop, i) => (
        <button
          key={stop.id}
          className={`nav-item ${activeStop === i ? 'active' : ''}`}
          style={{ '--accent': stop.accentColor }}
          onClick={() => onNavigate(i)}
          aria-label={`Navigate to ${stop.label}`}
          aria-current={activeStop === i ? 'location' : undefined}
        >
          <span className="nav-dot" />
          <span className="nav-label">{stop.label}</span>
        </button>
      ))}
    </nav>
  )
}
