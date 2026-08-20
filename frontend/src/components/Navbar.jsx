// NOTE: constants.js is at src/constants.js  →  one level up from src/components/
import { useState, useEffect } from 'react'
import { C } from '../constants.js'

const NAV_LINKS = ['home','about','services','team','blog','contact']

export default function Navbar({ page, navigate }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const go = (p) => { navigate(p); setMenuOpen(false) }

  return (
    <>
      {/* ── Desktop / Tablet Nav ── */}
      <nav style={{
        position:'fixed', top:0, left:0, right:0, zIndex:1000,
        background: scrolled ? 'rgba(255,255,255,.97)' : 'transparent',
        backdropFilter: scrolled ? 'blur(18px)' : 'none',
        boxShadow: scrolled ? '0 1px 24px rgba(6,78,59,.1)' : 'none',
        transition:'all .35s ease',
        padding:`${scrolled ? 12 : 20}px 32px`,
        display:'flex', alignItems:'center', justifyContent:'space-between',
      }}>
        {/* Logo */}
        <div
          style={{ display:'flex', alignItems:'center', gap:10, cursor:'pointer' }}
          onClick={() => go('home')}
        >
          <div style={{
            width:40, height:40, borderRadius:'50%',
            background:'linear-gradient(135deg,#064E3B,#059669)',
            display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0,
          }}>
            <span style={{ color:'#fff', fontSize:16 }}>✦</span>
          </div>
          <div>
            <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:18, fontWeight:700, color:C.dark, lineHeight:1.1 }}>
              Dr. Subhoneel
            </div>
            <div style={{ fontSize:9, color:C.emeraldMed, fontWeight:800, letterSpacing:2.5, textTransform:'uppercase' }}>
              Clinic
            </div>
          </div>
        </div>

        {/* Desktop Links */}
        <div className="hide-mobile" style={{ display:'flex', gap:28, alignItems:'center' }}>
          {NAV_LINKS.map(p => (
            <span
              key={p}
              className="nav-link"
              onClick={() => go(p)}
              style={{
                color: page === p ? C.emerald : C.charcoal,
                borderBottom: page === p ? `2px solid ${C.emeraldMed}` : '2px solid transparent',
              }}
            >
              {p}
            </span>
          ))}
          <button className="btn-primary" onClick={() => go('booking')} style={{ padding:'10px 22px', fontSize:14 }}>
            Book Appointment
          </button>
        </div>

        {/* Hamburger */}
        <div
          style={{ cursor:'pointer', padding:6 }}
          className="show-mobile"
          onClick={() => setMenuOpen(o => !o)}
        >
          {[0,1,2].map(i => (
            <div key={i} style={{ width:24, height:2, background:C.dark, marginBottom: i < 2 ? 5 : 0 }} />
          ))}
        </div>
      </nav>

      {/* ── Mobile Drawer ── */}
      {menuOpen && (
        <div style={{
          position:'fixed', top:70, left:0, right:0, background:'#fff', zIndex:999,
          padding:'20px 24px 28px',
          boxShadow:'0 8px 32px rgba(0,0,0,.12)',
          borderBottom:`3px solid ${C.emeraldMed}`,
        }}>
          {NAV_LINKS.map(p => (
            <div
              key={p}
              onClick={() => go(p)}
              style={{
                padding:'12px 0', fontSize:16, fontWeight:700,
                color: page === p ? C.emerald : C.charcoal,
                borderBottom:`1px solid ${C.border}`,
                textTransform:'capitalize', cursor:'pointer',
              }}
            >
              {p}
            </div>
          ))}
          <button className="btn-primary" onClick={() => go('booking')} style={{ width:'100%', marginTop:16 }}>
            Book Appointment
          </button>
        </div>
      )}
    </>
  )
}
