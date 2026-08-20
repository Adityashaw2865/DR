
// NOTE: constants.js is at src/constants.js  →  one level up from src/components/
import { useState, useEffect } from 'react'
import { C } from '../constants.js'
import { api } from '../utils/api.js'

export default function Footer({ navigate }) {
  const [services, setServices] = useState([])

  useEffect(() => {
    api.get('/services').then(setServices).catch(() => {})
  }, [])

  const hoverGreen = (e) => { e.currentTarget.style.color = C.emeraldBright }
  const hoverReset = (e) => { e.currentTarget.style.color = 'rgba(255,255,255,.75)' }

  return (
    <footer style={{ background:C.dark, color:'rgba(255,255,255,.75)', paddingTop:64, paddingBottom:32 }}>
      <div style={{ maxWidth:1200, margin:'0 auto', padding:'0 24px' }}>

        {/* Grid */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(190px,1fr))', gap:40, marginBottom:48 }}>

          {/* Brand */}
          <div>
            <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:16 }}>
              <div style={{ width:40, height:40, borderRadius:'50%', background:'linear-gradient(135deg,#064E3B,#059669)', display:'flex', alignItems:'center', justifyContent:'center' }}>
                <span style={{ color:'#fff', fontSize:16 }}>✦</span>
              </div>
              <div>
                <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:18, fontWeight:700, color:'#fff' }}>Dr. Subhoneel</div>
                <div style={{ fontSize:9, color:C.emeraldBright, letterSpacing:2, textTransform:'uppercase', fontWeight:800 }}>Clinic</div>
              </div>
            </div>
            <p style={{ fontSize:14, lineHeight:1.8, marginBottom:20 }}>
              Delivering compassionate, expert general physician care with a commitment to your dignity and wellbeing.
            </p>
            <div style={{ display:'flex', gap:10 }}>
              {['FB','IN','YT','TW'].map(s => (
                <div key={s} style={{ width:36, height:36, borderRadius:'50%', border:'1px solid rgba(255,255,255,.2)', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', fontSize:10, fontWeight:800, color:'rgba(255,255,255,.7)', transition:'all .2s' }}
                  onMouseEnter={e => { e.currentTarget.style.background = C.emeraldMed; e.currentTarget.style.borderColor = C.emeraldMed }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(255,255,255,.2)' }}>
                  {s}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:18, fontWeight:700, color:'#fff', marginBottom:16 }}>Quick Links</div>
            {['home','about','services','team','blog','contact'].map(p => (
              <div key={p} onClick={() => navigate(p)} style={{ fontSize:14, marginBottom:10, cursor:'pointer', textTransform:'capitalize', transition:'color .2s' }}
                onMouseEnter={hoverGreen} onMouseLeave={hoverReset}>
                → {p}
              </div>
            ))}
          </div>

          {/* Services */}
          <div>
            <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:18, fontWeight:700, color:'#fff', marginBottom:16 }}>Our Services</div>
            {services.slice(0,5).map(s => (
              <div key={s._id} onClick={() => navigate('services')} style={{ fontSize:14, marginBottom:10, cursor:'pointer', transition:'color .2s' }}
                onMouseEnter={hoverGreen} onMouseLeave={hoverReset}>
                → {s.name}
              </div>
            ))}
            {services.length === 0 && (
              <div style={{ fontSize:13, color:'rgba(255,255,255,.4)' }}>Loading…</div>
            )}
          </div>

          {/* Contact */}
          <div>
            <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:18, fontWeight:700, color:'#fff', marginBottom:16 }}>Contact Info</div>
            {[
              ['📍','123 Medical Lane, Kolkata, West Bengal 700001'],
              ['📞','+91 98765 43210'],
              ['✉️','info@drsubhoneelclinic.com'],
              ['🕐','Mon – Sat: 9AM – 6PM'],
            ].map(([icon, text]) => (
              <div key={text} style={{ display:'flex', gap:10, fontSize:14, marginBottom:12, alignItems:'flex-start' }}>
                <span>{icon}</span>
                <span style={{ lineHeight:1.6 }}>{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{ borderTop:'1px solid rgba(255,255,255,.1)', paddingTop:24, display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:12 }}>
          <p style={{ fontSize:13 }}>© 2025 Dr. Subhoneel Clinic. All Rights Reserved.</p>
          <div style={{ display:'flex', gap:20 }}>
            {['Privacy Policy','Terms of Service','Cookie Policy'].map(l => (
              <span key={l} style={{ fontSize:13, cursor:'pointer', transition:'color .2s' }}
                onMouseEnter={hoverGreen} onMouseLeave={hoverReset}>
                {l}
              </span>
            ))}
          </div>
        </div>

        {/* Developer Credit */}
        <div style={{
          borderTop:'1px solid rgba(255,255,255,.06)', marginTop:20, paddingTop:16,
          textAlign:'center',
        }}>
          <span style={{
            fontSize:13, color:'rgba(255,255,255,.35)',
            display:'inline-flex', alignItems:'center', gap:6,
          }}>
            Designed & Developed with ❤️ by
            <span style={{
              color:'#10B981', fontWeight:800, letterSpacing:.3,
              fontFamily:"'Cormorant Garamond',serif", fontSize:15,
            }}>
              Aditya
            </span>
            · Built using React + Vite
          </span>
        </div>
      </div>
    </footer>
  )
}
