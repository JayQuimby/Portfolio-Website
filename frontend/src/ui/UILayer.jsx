import ContentCard from './ContentCard'
import NavDots from './NavDots'

export default function UILayer({ activeStop, portfolioData, onNavigate }) {
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 10, pointerEvents: 'none' }}>
      <ContentCard activeStop={activeStop} portfolioData={portfolioData} />
      <NavDots activeStop={activeStop} onNavigate={onNavigate} />
    </div>
  )
}
