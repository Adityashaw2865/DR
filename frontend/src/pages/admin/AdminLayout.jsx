import { useState } from 'react'

const C = {
  emerald:    '#064E3B',
  emeraldMed: '#059669',
  emeraldPale:'#ECFDF5',
  dark:       '#0B1120',
  charcoal:   '#1E293B',
  gray:       '#64748B',
  grayLight:  '#F8FAFC',
  border:     '#E2E8F0',
  white:      '#fff',
}

const NAV = [
  { key: 'dashboard',     icon: '📊', label: 'Dashboard' },
  { key: 'appointments',  icon: '📅', label: 'Appointments' },
  { key: 'blog',          icon: '📝', label: 'Blog Posts' },
  { key: 'services',      icon: '🩺', label: 'Services' },
  { key: 'testimonials',  icon: '⭐', label: 'Testimonials' },
  { key: 'contacts',      icon: '✉️',  label: 'Contact Forms' },
]

export default function AdminLayout({ activePage, setActivePage, onLogout, children }) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: "'Nunito',sans-serif", background: C.grayLight }}>

      {/* ── Sidebar ── */}
      <aside style={{
        width: collapsed ? 68 : 240, flexShrink: 0,
        background: C.dark, transition: 'width .3s ease',
        display: 'flex', flexDirection: 'column',
        position: 'fixed', top: 0, left: 0, bottom: 0, zIndex: 100,
      }}>
        {/* Logo */}
        <div style={{ padding: '20px 16px', borderBottom: '1px solid rgba(255,255,255,.08)', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg,#064E3B,#059669)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <span style={{ color: '#fff', fontSize: 14 }}>✦</span>
          </div>
          {!collapsed && (
            <div>
              <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 15, fontWeight: 700, color: '#fff', lineHeight: 1.1 }}>Dr. Subhoneel</div>
              <div style={{ fontSize: 9, color: '#10B981', letterSpacing: 2, textTransform: 'uppercase', fontWeight: 800 }}>Admin Panel</div>
            </div>
          )}
        </div>

        {/* Nav Items */}
        <nav style={{ flex: 1, padding: '12px 0', overflowY: 'auto' }}>
          {NAV.map(item => {
            const active = activePage === item.key
            return (
              <div key={item.key} onClick={() => setActivePage(item.key)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  padding: collapsed ? '13px 16px' : '13px 20px',
                  margin: '2px 8px', borderRadius: 10, cursor: 'pointer',
                  background: active ? 'rgba(5,150,105,.25)' : 'transparent',
                  borderLeft: active ? '3px solid #059669' : '3px solid transparent',
                  transition: 'all .2s',
                }}
                onMouseEnter={e => { if (!active) e.currentTarget.style.background = 'rgba(255,255,255,.06)' }}
                onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent' }}
              >
                <span style={{ fontSize: 18, flexShrink: 0 }}>{item.icon}</span>
                {!collapsed && <span style={{ fontSize: 14, fontWeight: active ? 700 : 600, color: active ? '#10B981' : 'rgba(255,255,255,.75)' }}>{item.label}</span>}
              </div>
            )
          })}
        </nav>

        {/* Logout */}
        <div style={{ padding: '12px 8px', borderTop: '1px solid rgba(255,255,255,.08)' }}>
          <div onClick={onLogout}
            style={{ display: 'flex', alignItems: 'center', gap: 12, padding: collapsed ? '12px 16px' : '12px 20px', borderRadius: 10, cursor: 'pointer', transition: 'all .2s' }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,.15)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <span style={{ fontSize: 18 }}>🚪</span>
            {!collapsed && <span style={{ fontSize: 14, fontWeight: 600, color: 'rgba(255,255,255,.6)' }}>Logout</span>}
          </div>
        </div>
      </aside>

      {/* ── Main Content ── */}
      <div style={{ flex: 1, marginLeft: collapsed ? 68 : 240, transition: 'margin-left .3s ease', display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>

        {/* Top Bar */}
        <header style={{ background: '#fff', borderBottom: `1px solid ${C.border}`, padding: '14px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 50 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <button onClick={() => setCollapsed(c => !c)} style={{ background: C.grayLight, border: 'none', borderRadius: 8, width: 36, height: 36, cursor: 'pointer', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {collapsed ? '→' : '←'}
            </button>
            <div>
              <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '1.3rem', fontWeight: 700, color: C.dark }}>
                {NAV.find(n => n.key === activePage)?.label || 'Dashboard'}
              </h2>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ background: C.emeraldPale, borderRadius: 99, padding: '6px 14px', fontSize: 13, color: C.emeraldMed, fontWeight: 700 }}>
              👤 Dr. Subhoneel
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main style={{ flex: 1, padding: '28px', overflowY: 'auto' }}>
          {children}
        </main>
      </div>
    </div>
  )
}
