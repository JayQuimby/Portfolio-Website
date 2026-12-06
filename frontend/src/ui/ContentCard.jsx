import { AnimatePresence, motion } from 'framer-motion'
import STOPS from '../data/stops.config'
import '../styles/card.css'

export default function ContentCard({ activeStop, portfolioData }) {
  if (activeStop < 0 || activeStop >= STOPS.length || !portfolioData) return null

  const stop = STOPS[activeStop]
  const SectionComponent = stop.SectionComponent
  const sectionData = portfolioData[stop.dataKey]

  return (
    <div className="card-wrapper">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStop}
          className="content-card"
          style={{ '--accent': stop.accentColor }}
          initial={{ opacity: 0, x: -16, filter: 'blur(4px)' }}
          animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, x: -16, filter: 'blur(4px)' }}
          transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
          onWheel={e => e.stopPropagation()}
          onTouchStart={e => e.stopPropagation()}
          onTouchMove={e => e.stopPropagation()}
        >
          <div className="card-eyebrow">{stop.id} // {stop.label}</div>
          <SectionComponent data={sectionData} />
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
