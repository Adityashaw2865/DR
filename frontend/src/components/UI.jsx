// NOTE: constants.js is at src/constants.js  →  one level up from src/components/
import { C } from '../constants.js'

export const SectionTag = ({ children }) => (
  <span className="section-tag">{children}</span>
)

export const Divider = () => (
  <div className="divider" />
)

export const StarRating = ({ rating = 5 }) => (
  <div style={{ color:'#F59E0B', fontSize:16, letterSpacing:2 }}>
    {'★'.repeat(rating)}{'☆'.repeat(5 - rating)}
  </div>
)

export const PageHeader = ({ tag, title, subtitle }) => (
  <div style={{
    background:`linear-gradient(160deg,${C.emeraldPale},#fff)`,
    padding:'90px 24px 64px', textAlign:'center',
  }}>
    <SectionTag>{tag}</SectionTag>
    <h1 className="section-title" style={{ fontSize:'clamp(2rem,5vw,3.2rem)', margin:'0 auto 16px' }}>
      {title}
    </h1>
    {subtitle && <p className="section-sub" style={{ margin:'0 auto' }}>{subtitle}</p>}
  </div>
)
