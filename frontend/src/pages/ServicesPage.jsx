import { useState, useEffect } from 'react'
import { C } from '../constants.js'
import { PageHeader } from '../components/UI.jsx'
import { api } from '../utils/api.js'

export default function ServicesPage({ navigate }) {
  const [services, setServices] = useState([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState('')
  const [expanded, setExpanded] = useState(null)

  useEffect(() => {
    (async () => {
      try {
        const rows = await api.get('/services')
        setServices(rows)
      } catch (err) {
        setError(err.message || 'Failed to load services')
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  return (
    <div>
      <PageHeader
        tag="Our Services"
        title="Comprehensive Clinical Services"
        subtitle="Every service is delivered with the same commitment to quality, precision, and compassionate care."
      />

      <div style={{ maxWidth:880, margin:'0 auto', padding:'64px 24px' }}>
        {loading && <p style={{ textAlign:'center', color:C.gray }}>Loading services…</p>}
        {error && !loading && <p style={{ textAlign:'center', color:'#DC2626' }}>{error}</p>}
        {!loading && !error && services.length === 0 && (
          <p style={{ textAlign:'center', color:C.gray }}>No services listed yet. Please check back soon.</p>
        )}

        {services.map((s, i) => (
          <div key={s._id} className="card" style={{ marginBottom:18, overflow:'hidden' }}>
            {/* Header row */}
            <div
              style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'22px 26px', cursor:'pointer' }}
              onClick={() => setExpanded(expanded === i ? null : i)}
            >
              <div style={{ display:'flex', gap:14, alignItems:'center' }}>
                <div style={{ width:50, height:50, borderRadius:12, background:C.emeraldPale, display:'flex', alignItems:'center', justifyContent:'center', fontSize:20, flexShrink:0 }}>{s.icon || '🩺'}</div>
                <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:19, fontWeight:700, color:C.dark }}>{s.name}</h3>
              </div>
              <div style={{ width:32, height:32, borderRadius:'50%', background: expanded === i ? C.emerald : C.emeraldPale, color: expanded === i ? '#fff' : C.emerald, display:'flex', alignItems:'center', justifyContent:'center', fontSize:18, flexShrink:0, transition:'all .3s', fontWeight:700 }}>
                {expanded === i ? '−' : '+'}
              </div>
            </div>

            {/* Expanded content */}
            {expanded === i && (
              <div style={{ padding:'0 26px 26px', borderTop:`1px solid ${C.border}` }}>
                <p style={{ fontSize:15, color:C.gray, lineHeight:1.8, marginTop:18, marginBottom:18 }}>{s.description}</p>
                {(s.price || s.duration) && (
                  <div style={{ display:'grid', gridTemplateColumns: s.price && s.duration ? '1fr 1fr' : '1fr', gap:16, marginBottom:20 }} className="two-col">
                    {s.price && (
                      <div style={{ background:C.emeraldPale, borderRadius:12, padding:14 }}>
                        <div style={{ fontSize:11, color:C.emerald, fontWeight:800, letterSpacing:1, textTransform:'uppercase', marginBottom:7 }}>Price</div>
                        <p style={{ fontSize:14, color:C.charcoal, lineHeight:1.7 }}>{s.price}</p>
                      </div>
                    )}
                    {s.duration && (
                      <div style={{ background:C.grayLight, borderRadius:12, padding:14 }}>
                        <div style={{ fontSize:11, color:C.emerald, fontWeight:800, letterSpacing:1, textTransform:'uppercase', marginBottom:7 }}>Duration</div>
                        <p style={{ fontSize:14, color:C.charcoal, lineHeight:1.7 }}>{s.duration}</p>
                      </div>
                    )}
                  </div>
                )}
                <button className="btn-primary" onClick={() => navigate('booking')}>Book This Consultation</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}